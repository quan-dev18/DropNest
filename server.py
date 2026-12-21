import os
import socket
from pathlib import Path
from flask import Flask, request, send_from_directory, jsonify

BASE_DIR = Path(__file__).resolve().parent
WEB_DIR = BASE_DIR / "web"
UPLOAD_FOLDER = BASE_DIR / "shared_files"
UPLOAD_FOLDER.mkdir(exist_ok=True)

app = Flask(__name__)
app.config["UPLOAD_FOLDER"] = str(UPLOAD_FOLDER)


def get_local_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
    except Exception:
        ip = "127.0.0.1"
    finally:
        s.close()
    return ip


def human_size(num_bytes):
    size = float(num_bytes)
    for unit in ["B", "KB", "MB", "GB", "TB"]:
        if size < 1024 or unit == "TB":
            if unit == "B":
                return f"{int(size)} {unit}"
            return f"{size:.1f} {unit}"
        size /= 1024
    return f"{num_bytes} B"


def list_files():
    items = []
    for p in sorted(UPLOAD_FOLDER.iterdir(), key=lambda x: x.name.lower()):
        if not p.is_file() or p.name == ".gitkeep":
            continue
        ext = p.suffix.lower().lstrip(".")
        st = p.stat()
        items.append({
            "name": p.name,
            "ext": ext,
            "size": st.st_size,
            "mtime": int(st.st_mtime),
            "size_text": human_size(st.st_size),
        })
    return items


@app.get("/")
def index():
    return send_from_directory(WEB_DIR, "index.html")


@app.get("/style.css")
def style():
    return send_from_directory(WEB_DIR, "style.css")


@app.get("/app.js")
def app_js():
    return send_from_directory(WEB_DIR, "app.js")


@app.get("/qrcode.min.js")
def qrcode_js():
    return send_from_directory(BASE_DIR, "qrcode.min.js")


@app.get("/api/info")
def api_info():
    ip = get_local_ip()
    port = request.host.split(":")[-1] if ":" in request.host else "5000"
    return jsonify({
        "url": f"http://{ip}:{port}",
        "share_dir": str(UPLOAD_FOLDER),
    })


@app.get("/api/files")
def api_files():
    return jsonify({"files": list_files()})


@app.post("/api/upload")
def api_upload():
    uploaded_files = request.files.getlist("files")
    saved = 0
    for file in uploaded_files:
        if file and file.filename:
            filename = os.path.basename(file.filename)
            if filename:
                file.save(UPLOAD_FOLDER / filename)
                saved += 1
    return jsonify({"ok": True, "saved": saved})


@app.post("/api/delete")
def api_delete():
    data = request.get_json(silent=True) or {}
    name = os.path.basename((data.get("name") or "").strip())
    if not name:
        return jsonify({"ok": False, "error": "missing name"}), 400
    target = UPLOAD_FOLDER / name
    if not target.exists() or not target.is_file():
        return jsonify({"ok": False, "error": "not found"}), 404
    try:
        target.unlink()
    except Exception:
        return jsonify({"ok": False, "error": "delete failed"}), 500
    return jsonify({"ok": True})


@app.get("/files/<path:filename>")
def serve_file(filename):
    safe = os.path.basename(filename)
    download = request.args.get("download") == "1"
    return send_from_directory(
        app.config["UPLOAD_FOLDER"],
        safe,
        as_attachment=download,
        conditional=True,
        max_age=0,
    )


if __name__ == "__main__":
    ip = get_local_ip()
    print(f"\n==========================================")
    print(f"DropNest is running!")
    print(f"Shared folder: {UPLOAD_FOLDER}")
    print(f"Open: http://{ip}:5000")
    print(f"==========================================\n")
    app.run(host="0.0.0.0", port=5000, debug=False)


