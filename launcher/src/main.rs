#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use serde::Serialize;
use std::fs;

use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex};
use tiny_http::{Header, Method, Response, Server, StatusCode};

const INDEX_HTML: &str = include_str!("../../web/index.html");
const STYLE_CSS: &str = include_str!("../../web/style.css");
const APP_JS: &str = include_str!("../../web/app.js");
const QRCODE_JS: &str = include_str!("../../qrcode.min.js");

#[derive(Serialize)]
struct FileInfo {
    name: String,
    ext: String,
    size: u64,
    size_text: String,
    mtime: u64,
}

#[derive(Serialize)]
struct FilesResponse {
    files: Vec<FileInfo>,
}

#[derive(Serialize)]
struct InfoResponse {
    url: String,
    share_dir: String,
}

struct AppState {
    share_dir: PathBuf,
    lan_url: String,
    shutdown: bool,
}

fn crc32(bytes: &[u8]) -> u32 {
    let mut crc: u32 = 0xFFFF_FFFF;
    for &b in bytes {
        crc ^= b as u32;
        for _ in 0..8 {
            let mask = (crc & 1).wrapping_neg();
            crc = (crc >> 1) ^ (0xEDB8_8320 & mask);
        }
    }
    !crc
}
fn write_u16(buf: &mut Vec<u8>, v: u16) { buf.extend_from_slice(&v.to_le_bytes()); }
fn write_u32(buf: &mut Vec<u8>, v: u32) { buf.extend_from_slice(&v.to_le_bytes()); }
fn build_zip(dir: &Path) -> Result<(Vec<u8>, String), String> {
    let mut names: Vec<PathBuf> = fs::read_dir(dir).map_err(|e| e.to_string())?
        .filter_map(|e| e.ok()).map(|e| e.path()).filter(|p| p.is_file())
        .filter(|p| p.file_name().and_then(|n| n.to_str()).map(|n| n != ".gitkeep").unwrap_or(false)).collect();
    names.sort_by(|a, b| a.file_name().unwrap_or_default().to_string_lossy().to_lowercase()
        .cmp(&b.file_name().unwrap_or_default().to_string_lossy().to_lowercase()));
    if names.is_empty() { return Err("no files".into()); }
    let mut out: Vec<u8> = Vec::new();
    let mut central: Vec<u8> = Vec::new();
    let (dos_t, dos_d): (u16, u16) = (0, 0);
    for path in &names {
        let name = path.file_name().and_then(|n| n.to_str()).unwrap_or("file").to_string();
        let data = fs::read(path).map_err(|e| e.to_string())?;
        let crc = crc32(&data);
        let size = data.len() as u32;
        let name_bytes = name.as_bytes();
        let local_off = out.len() as u32;
        write_u32(&mut out, 0x04034b50); write_u16(&mut out, 20); write_u16(&mut out, 0); write_u16(&mut out, 0);
        write_u16(&mut out, dos_t); write_u16(&mut out, dos_d); write_u32(&mut out, crc); write_u32(&mut out, size); write_u32(&mut out, size);
        write_u16(&mut out, name_bytes.len() as u16); write_u16(&mut out, 0); out.extend_from_slice(name_bytes); out.extend_from_slice(&data);
        write_u32(&mut central, 0x02014b50); write_u16(&mut central, 20); write_u16(&mut central, 20); write_u16(&mut central, 0); write_u16(&mut central, 0);
        write_u16(&mut central, dos_t); write_u16(&mut central, dos_d); write_u32(&mut central, crc); write_u32(&mut central, size); write_u32(&mut central, size);
        write_u16(&mut central, name_bytes.len() as u16); write_u16(&mut central, 0); write_u16(&mut central, 0); write_u16(&mut central, 0); write_u16(&mut central, 0);
        write_u32(&mut central, 0); write_u32(&mut central, local_off); central.extend_from_slice(name_bytes);
    }
    let cd_offset = out.len() as u32; let cd_size = central.len() as u32; let count = names.len() as u16;
    out.extend_from_slice(&central);
    write_u32(&mut out, 0x06054b50); write_u16(&mut out, 0); write_u16(&mut out, 0); write_u16(&mut out, count); write_u16(&mut out, count);
    write_u32(&mut out, cd_size); write_u32(&mut out, cd_offset); write_u16(&mut out, 0);
    Ok((out, "DropNest-files.zip".to_string()))
}

fn main() {
    let share_dir = resolve_share_dir();
    if let Err(e) = fs::create_dir_all(&share_dir) {
        eprintln!("Failed to create share dir: {e}");
    }

    let port = pick_port(5000).unwrap_or(5000);
    let lan_ip = local_ip_address::local_ip()
        .map(|ip| ip.to_string())
        .unwrap_or_else(|_| "127.0.0.1".to_string());
    let lan_url = format!("http://{}:{}", lan_ip, port);
    let local_url = format!("http://127.0.0.1:{}", port);

    let server = match Server::http(format!("0.0.0.0:{}", port)) {
        Ok(s) => s,
        Err(e) => {
            eprintln!("Failed to start server: {e}");
            return;
        }
    };

    let state = Arc::new(Mutex::new(AppState {
        share_dir: share_dir.clone(),
        lan_url: lan_url.clone(),
        shutdown: false,
    }));

    let _ = open::that(&local_url);

    for request in server.incoming_requests() {
        let should_shutdown = handle_request(request, &state);
        if should_shutdown {
            let mut st = state.lock().unwrap();
            st.shutdown = true;
            break;
        }
        let shutdown = state.lock().unwrap().shutdown;
        if shutdown {
            break;
        }
    }
}

fn handle_request(mut request: tiny_http::Request, state: &Arc<Mutex<AppState>>) -> bool {
    let method = request.method().clone();
    let url = request.url().to_string();
    let path = url.split('?').next().unwrap_or("/").to_string();
    let query = url.splitn(2, '?').nth(1).unwrap_or("");

    match (method, path.as_str()) {
        (Method::Get, "/") => {
            respond_html(request, INDEX_HTML);
            false
        }
        (Method::Get, "/style.css") => {
            respond_bytes(request, STYLE_CSS.as_bytes(), "text/css; charset=utf-8");
            false
        }
        (Method::Get, "/app.js") => {
            respond_bytes(request, APP_JS.as_bytes(), "application/javascript; charset=utf-8");
            false
        }
        (Method::Get, "/qrcode.min.js") => {
            respond_bytes(request, QRCODE_JS.as_bytes(), "application/javascript; charset=utf-8");
            false
        }
        (Method::Get, "/api/info") => {
            let st = state.lock().unwrap();
            let info = InfoResponse {
                url: st.lan_url.clone(),
                share_dir: st.share_dir.to_string_lossy().to_string(),
            };
            respond_json(request, &info);
            false
        }
        (Method::Get, "/api/download-all") => {
            let share_dir = state.lock().unwrap().share_dir.clone();
            match build_zip(&share_dir) {
                Ok((bytes, name)) => {
                    let mut response = Response::from_data(bytes);
                    response = response.with_header(Header::from_bytes(&b"Content-Type"[..], &b"application/zip"[..]).unwrap());
                    if let Ok(h) = Header::from_bytes(&b"Content-Disposition"[..], format!("attachment; filename=\"{}\"", name).as_bytes()) {
                        response = response.with_header(h);
                    }
                    if let Ok(h) = Header::from_bytes(&b"Cache-Control"[..], &b"no-store"[..]) {
                        response = response.with_header(h);
                    }
                    let _ = request.respond(response);
                }
                Err(_) => {
                    let _ = request.respond(Response::from_string("no files").with_status_code(StatusCode(404)));
                }
            }
            false
        }
        (Method::Get, "/api/files") => {
            let share_dir = state.lock().unwrap().share_dir.clone();
            let files = list_files(&share_dir);
            respond_json(request, &FilesResponse { files });
            false
        }
        (Method::Post, "/api/upload") => {
            let share_dir = state.lock().unwrap().share_dir.clone();
            let content_type = request
                .headers()
                .iter()
                .find(|h| h.field.equiv("Content-Type"))
                .map(|h| h.value.as_str().to_string())
                .unwrap_or_default();
            let mut body: Vec<u8> = Vec::new();
            if request.as_reader().read_to_end(&mut body).is_err() {
                let _ = request.respond(Response::from_string("bad request").with_status_code(StatusCode(400)));
                return false;
            }
            if let Some(b) = extract_boundary(&content_type) {
                let _ = save_multipart(&body, &b, &share_dir);
            }
            respond_json(request, &serde_json::json!({"ok": true}));
            false
        }
        (Method::Post, "/api/delete") => {
            let share_dir = state.lock().unwrap().share_dir.clone();
            let mut body: Vec<u8> = Vec::new();
            if request.as_reader().read_to_end(&mut body).is_err() {
                let _ = request.respond(Response::from_string("bad request").with_status_code(StatusCode(400)));
                return false;
            }
            let name = serde_json::from_slice::<serde_json::Value>(&body)
                .ok()
                .and_then(|v| v.get("name").and_then(|n| n.as_str()).map(|s| s.to_string()))
                .unwrap_or_default();
            let safe = sanitize_filename(&name);
            if safe.is_empty() {
                let _ = request.respond(Response::from_string("missing name").with_status_code(StatusCode(400)));
                return false;
            }
            let target = share_dir.join(&safe);
            if !target.is_file() {
                let _ = request.respond(Response::from_string("not found").with_status_code(StatusCode(404)));
                return false;
            }
            match fs::remove_file(&target) {
                Ok(_) => respond_json(request, &serde_json::json!({"ok": true})),
                Err(_) => {
                    let _ = request.respond(Response::from_string("delete failed").with_status_code(StatusCode(500)));
                }
            }
            false
        }
        (Method::Post, "/api/rename") => {
            let share_dir = state.lock().unwrap().share_dir.clone();
            let mut body: Vec<u8> = Vec::new();
            if request.as_reader().read_to_end(&mut body).is_err() {
                let _ = request.respond(Response::from_string("bad request").with_status_code(StatusCode(400)));
                return false;
            }
            let v: serde_json::Value = match serde_json::from_slice(&body) {
                Ok(v) => v,
                Err(_) => { let _ = request.respond(Response::from_string("bad json").with_status_code(StatusCode(400))); return false; }
            };
            let items = match v.get("items").and_then(|x| x.as_array()) {
                Some(a) if !a.is_empty() => a,
                _ => { let _ = request.respond(Response::from_string("no items").with_status_code(StatusCode(400))); return false; }
            };
            let mut pairs: Vec<(String, String)> = Vec::new();
            let mut seen_src = std::collections::HashSet::new();
            let mut seen_dst = std::collections::HashSet::new();
            for it in items {
                let src = sanitize_filename(it.get("from").and_then(|x| x.as_str()).unwrap_or(""));
                let dst = sanitize_filename(it.get("to").and_then(|x| x.as_str()).unwrap_or(""));
                if src.is_empty() || dst.is_empty() { let _ = request.respond(Response::from_string("invalid name").with_status_code(StatusCode(400))); return false; }
                let sl = src.to_lowercase(); let dl = dst.to_lowercase();
                if !seen_src.insert(sl.clone()) || !seen_dst.insert(dl.clone()) { let _ = request.respond(Response::from_string("duplicate name").with_status_code(StatusCode(400))); return false; }
                pairs.push((src, dst));
            }
            let existing: std::collections::HashSet<String> = fs::read_dir(&share_dir).ok().into_iter().flat_map(|rd| rd.flatten())
                .filter(|e| e.path().is_file()).filter_map(|e| e.file_name().to_str().map(|s| s.to_lowercase())).collect();
            let src_set: std::collections::HashSet<String> = pairs.iter().map(|(s, _)| s.to_lowercase()).collect();
            for (src, dst) in &pairs {
                if !existing.contains(&src.to_lowercase()) { let _ = request.respond(Response::from_string("not found").with_status_code(StatusCode(404))); return false; }
                let dl = dst.to_lowercase();
                if existing.contains(&dl) && !src_set.contains(&dl) { let _ = request.respond(Response::from_string("target exists").with_status_code(StatusCode(409))); return false; }
            }
            let mut temps: Vec<(Option<PathBuf>, String)> = Vec::new();
            let mut ok = true;
            for (i, (src, dst)) in pairs.iter().enumerate() {
                if src == dst { temps.push((None, dst.clone())); continue; }
                let tmp = share_dir.join(format!(".__dropnest_tmp_{}_{}__", std::process::id(), i));
                match fs::rename(share_dir.join(src), &tmp) { Ok(_) => temps.push((Some(tmp), dst.clone())), Err(_) => { ok = false; break; } }
            }
            if ok {
                for (tmp, dst) in &temps {
                    if let Some(t) = tmp { if fs::rename(t, share_dir.join(dst)).is_err() { ok = false; break; } }
                }
            }
            if !ok { let _ = request.respond(Response::from_string("rename failed").with_status_code(StatusCode(500))); return false; }
            let renamed = pairs.iter().filter(|(s, d)| s != d).count();
            respond_json(request, &serde_json::json!({"ok": true, "renamed": renamed}));
            false
        }
        (Method::Get, p) if p.starts_with("/files/") => {
            let name = urlencoding::decode(&p["/files/".len()..])
                .unwrap_or_else(|_| p["/files/".len()..].into())
                .to_string();
            let share_dir = state.lock().unwrap().share_dir.clone();
            serve_file(request, &share_dir, &name, query);
            false
        }
        (Method::Post, "/api/shutdown") => {
            respond_json(request, &serde_json::json!({"ok": true}));
            true
        }
        _ => {
            let _ = request.respond(Response::from_string("Not found").with_status_code(StatusCode(404)));
            false
        }
    }
}

fn respond_html(request: tiny_http::Request, html: &str) {
    let mut resp = Response::from_string(html);
    resp = resp.with_header(Header::from_bytes(&b"Content-Type"[..], &b"text/html; charset=utf-8"[..]).unwrap());
    let _ = request.respond(resp);
}

fn respond_bytes(request: tiny_http::Request, bytes: &[u8], content_type: &str) {
    let mut resp = Response::from_data(bytes.to_vec());
    if let Ok(h) = Header::from_bytes(&b"Content-Type"[..], content_type.as_bytes()) {
        resp = resp.with_header(h);
    }
    let _ = request.respond(resp);
}

fn respond_json<T: Serialize>(request: tiny_http::Request, value: &T) {
    let body = serde_json::to_string(value).unwrap_or_else(|_| "{}".to_string());
    let mut resp = Response::from_string(body);
    resp = resp.with_header(Header::from_bytes(&b"Content-Type"[..], &b"application/json; charset=utf-8"[..]).unwrap());
    let _ = request.respond(resp);
}

fn resolve_share_dir() -> PathBuf {
    if let Ok(exe) = std::env::current_exe() {
        if let Some(dir) = exe.parent() {
            let candidate = dir.join("shared_files");
            if fs::create_dir_all(&candidate).is_ok() {
                let test = candidate.join(".write_test");
                if fs::write(&test, b"ok").is_ok() {
                    let _ = fs::remove_file(&test);
                    return candidate;
                }
            }
        }
    }
    if let Ok(local) = std::env::var("LOCALAPPDATA") {
        let candidate = PathBuf::from(local).join("DropNest").join("shared_files");
        let _ = fs::create_dir_all(&candidate);
        return candidate;
    }
    PathBuf::from("shared_files")
}

fn pick_port(preferred: u16) -> Option<u16> {
    if std::net::TcpListener::bind(("0.0.0.0", preferred)).is_ok() {
        return Some(preferred);
    }
    for p in 5001u16..5010u16 {
        if std::net::TcpListener::bind(("0.0.0.0", p)).is_ok() {
            return Some(p);
        }
    }
    std::net::TcpListener::bind(("0.0.0.0", 0)).ok().and_then(|l| l.local_addr().ok().map(|a| a.port()))
}

fn list_files(dir: &Path) -> Vec<FileInfo> {
    let mut items: Vec<FileInfo> = Vec::new();
    let rd = match fs::read_dir(dir) {
        Ok(r) => r,
        Err(_) => return items,
    };
    for entry in rd.flatten() {
        let path = entry.path();
        if !path.is_file() {
            continue;
        }
        let name = match path.file_name().and_then(|n| n.to_str()) {
            Some(n) => n.to_string(),
            None => continue,
        };
        if name == ".write_test" || name == ".gitkeep" {
            continue;
        }
        let meta = match fs::metadata(&path) {
            Ok(m) => m,
            Err(_) => continue,
        };
        let size = meta.len();
        let mtime = meta
            .modified()
            .ok()
            .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
            .map(|d| d.as_secs())
            .unwrap_or(0);
        let ext = path
            .extension()
            .and_then(|e| e.to_str())
            .unwrap_or("")
            .to_lowercase();
        items.push(FileInfo {
            name,
            ext,
            size,
            size_text: human_size(size),
            mtime,
        });
    }
    items.sort_by(|a, b| a.name.to_lowercase().cmp(&b.name.to_lowercase()));
    items
}

fn human_size(bytes: u64) -> String {
    let units = ["B", "KB", "MB", "GB", "TB"];
    let mut size = bytes as f64;
    let mut i = 0usize;
    while size >= 1024.0 && i < units.len() - 1 {
        size /= 1024.0;
        i += 1;
    }
    if i == 0 {
        format!("{} {}", bytes, units[i])
    } else {
        format!("{:.1} {}", size, units[i])
    }
}

fn extract_boundary(content_type: &str) -> Option<String> {
    for part in content_type.split(';') {
        let part = part.trim();
        if let Some(rest) = part.strip_prefix("boundary=") {
            let b = rest.trim().trim_matches('"');
            if !b.is_empty() {
                return Some(b.to_string());
            }
        }
    }
    None
}

fn save_multipart(body: &[u8], boundary: &str, share_dir: &Path) -> std::io::Result<usize> {
    let marker = format!("--{}", boundary);
    let marker_bytes = marker.as_bytes();
    let mut saved = 0usize;
    let mut pos = 0usize;

    while pos < body.len() {
        let Some(start_rel) = find_bytes(&body[pos..], marker_bytes) else { break; };
        let start = pos + start_rel;
        let after_marker = start + marker_bytes.len();
        if body.get(after_marker..after_marker + 2) == Some(b"--") {
            break;
        }
        let mut header_start = after_marker;
        if body.get(header_start..header_start + 2) == Some(b"\r\n") { header_start += 2; }
        else if body.get(header_start..header_start + 1) == Some(b"\n") { header_start += 1; }

        let Some(headers_end_rel) = find_bytes(&body[header_start..], b"\r\n\r\n") else { break; };
        let headers_end = header_start + headers_end_rel;
        let headers_raw = String::from_utf8_lossy(&body[header_start..headers_end]).to_string();
        let data_start = headers_end + 4;

        let Some(next_rel) = find_bytes(&body[data_start..], marker_bytes) else { break; };
        let mut data_end = data_start + next_rel;
        if data_end >= 2 && &body[data_end - 2..data_end] == b"\r\n" { data_end -= 2; }
        else if data_end >= 1 && body[data_end - 1] == b'\n' { data_end -= 1; }

        if let Some(filename) = parse_filename(&headers_raw) {
            let safe = sanitize_filename(&filename);
            if !safe.is_empty() {
                let dest = share_dir.join(&safe);
                if dest.parent() == Some(share_dir) {
                    fs::write(&dest, &body[data_start..data_end])?;
                    saved += 1;
                }
            }
        }

        pos = data_start + next_rel;
        if body.get(pos..pos + marker_bytes.len()) == Some(marker_bytes)
            && body.get(pos + marker_bytes.len()..pos + marker_bytes.len() + 2) == Some(b"--")
        {
            break;
        }
    }
    Ok(saved)
}

fn find_bytes(haystack: &[u8], needle: &[u8]) -> Option<usize> {
    if needle.is_empty() { return Some(0); }
    haystack.windows(needle.len()).position(|w| w == needle)
}

fn parse_filename(headers: &str) -> Option<String> {
    for line in headers.lines() {
        let lower = line.to_lowercase();
        if !lower.starts_with("content-disposition:") {
            continue;
        }
        if let Some(idx) = line.find("filename=\"") {
            let rest = &line[idx + "filename=\"".len()..];
            if let Some(end) = rest.find('"') {
                return Some(rest[..end].to_string());
            }
        }
        if let Some(idx) = lower.find("filename*=utf-8''") {
            let rest = &line[idx + "filename*=utf-8''".len()..];
            let val = rest.trim().trim_matches(';').trim();
            let decoded = urlencoding::decode(val).unwrap_or_else(|_| val.into()).to_string();
            return Some(decoded);
        }
        if let Some(idx) = line.find("filename=") {
            let rest = &line[idx + "filename=".len()..];
            let val = rest.trim().trim_matches(';').trim_matches('"').trim();
            if !val.is_empty() {
                return Some(val.to_string());
            }
        }
    }
    None
}

fn sanitize_filename(name: &str) -> String {
    let name = name.replace('\\', "/");
    let base = name.rsplit('/').next().unwrap_or(name.as_str());
    let base = base.trim();
    if base.is_empty() || base == "." || base == ".." {
        return String::new();
    }
    base.chars().filter(|c| !c.is_control()).collect()
}

fn serve_file(request: tiny_http::Request, share_dir: &Path, name: &str, query: &str) {
    let safe = sanitize_filename(name);
    if safe.is_empty() {
        let _ = request.respond(Response::from_string("Not found").with_status_code(StatusCode(404)));
        return;
    }
    let path = share_dir.join(&safe);
    if !path.is_file() {
        let _ = request.respond(Response::from_string("Not found").with_status_code(StatusCode(404)));
        return;
    }
    let file = match fs::File::open(&path) {
        Ok(f) => f,
        Err(_) => {
            let _ = request.respond(Response::from_string("Not found").with_status_code(StatusCode(404)));
            return;
        }
    };
    let len = file.metadata().map(|m| m.len()).unwrap_or(0);
    let content_type = guess_content_type(&safe);
    let mut resp = Response::new(
        StatusCode(200),
        vec![Header::from_bytes(&b"Content-Type"[..], content_type.as_bytes()).unwrap()],
        file,
        Some(len as usize),
        None,
    );
    let download = query.split('&').any(|p| p == "download=1" || p.starts_with("download=1"));
    let disp_value = if download {
        format!("attachment; filename=\"{}\"", safe.replace('"', ""))
    } else {
        format!("inline; filename=\"{}\"", safe.replace('"', ""))
    };
    if let Ok(h) = Header::from_bytes(&b"Content-Disposition"[..], disp_value.as_bytes()) {
        resp = resp.with_header(h);
    }
    let _ = request.respond(resp);
}

fn guess_content_type(name: &str) -> String {
    let ext = name.rsplit('.').next().unwrap_or("").to_lowercase();
    match ext.as_str() {
        "html" | "htm" => "text/html; charset=utf-8",
        "css" => "text/css; charset=utf-8",
        "js" => "application/javascript; charset=utf-8",
        "json" => "application/json; charset=utf-8",
        "png" => "image/png",
        "jpg" | "jpeg" => "image/jpeg",
        "gif" => "image/gif",
        "webp" => "image/webp",
        "svg" => "image/svg+xml",
        "avif" => "image/avif",
        "bmp" => "image/bmp",
        "mp4" => "video/mp4",
        "webm" => "video/webm",
        "mov" => "video/quicktime",
        "m4v" => "video/x-m4v",
        "mp3" => "audio/mpeg",
        "wav" => "audio/wav",
        "m4a" => "audio/mp4",
        "aac" => "audio/aac",
        "flac" => "audio/flac",
        "ogg" => "audio/ogg",
        "pdf" => "application/pdf",
        "txt" => "text/plain; charset=utf-8",
        "zip" => "application/zip",
        _ => "application/octet-stream",
    }.to_string()
}



