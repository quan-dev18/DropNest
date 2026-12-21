"use strict";

const I18N = {
  vi: {
    tagline: "Nơi lưu và chia sẻ file gọn gàng, xem trước nhanh chóng.",
    files_count: "{n} tệp đang có",
    local_space: "Không gian chia sẻ cục bộ",
    scan_title: "Quét mã để mở nhanh",
    scan_hint: "Dùng camera hoặc ứng dụng quét mã để truy cập trang này trên thiết bị khác.",
    copy_link: "Sao chép link",
    copied: "Đã sao chép",
    upload_title: "Tải file lên",
    upload_desc: "Chọn một hoặc nhiều file để thêm vào kho chia sẻ.",
    pick_files: "Chạm để chọn file",
    pick_hint: "Chọn nhiều ảnh, video hoặc tài liệu cùng lúc",
    picked_many: "Đã chọn {n} file",
    upload_btn: "Tải lên",
    uploading: "Đang tải lên...",
    tip_html: "💡 <b>Mẹo:</b> Chọn nhiều file cùng lúc (mọi định dạng). File được gửi nguyên bản, <b>không nén/giảm chất lượng</b>. Với ảnh, bấm <b>Xem trước</b> để mở ảnh gốc; trên điện thoại nhấn giữ ảnh để lưu về thư viện.",
    library_title: "Thư viện file",
    library_desc: "Xem trước, mở hoặc tải xuống bất kỳ tệp nào.",
    files_badge: "{n} tệp",
    download_all: "Tải tất cả",
    rename: "Đổi tên nhanh",
    rename_title: "Đổi tên nhanh theo mẫu",
    rename_desc: "Đặt tên theo khối: [Tiền tố] + [Phần giữa] + [Nhãn số] + [Số/Chữ] + [Hậu tố]. Xem trước rồi mới áp dụng.",
    rename_prefix: "Ô 1 - Tiền tố",
    rename_middle: "Ô 2 - Phần giữa (tuỳ chọn)",
    rename_seq_label: "Nhãn số (vd: số, lần)",
    rename_suffix: "Hậu tố (trước đuôi file)",
    rename_start: "Bắt đầu từ",
    rename_pad: "Độ dài số (0 = tự)",
    rename_sep: "Ký tự nối",
    rename_case: "Kiểu thứ tự",
    rename_case_num: "1, 2, 3...",
    rename_case_alpha: "A, B, C...",
    rename_apply: "Áp dụng đổi tên",
    rename_preview: "Xem trước",
    rename_nochange: "Không có thay đổi.",
    rename_done: "Đã đổi tên {n} tệp.",
    rename_failed: "Đổi tên thất bại.",
    rename_scope: "Phạm vi",
    rename_scope_all: "Tất cả file",
    rename_scope_selected: "Chỉ file đã chọn",
    rename_select: "Chọn",
    rename_conflict: "Tên mới bị trùng. Hãy đổi mẫu.",
    empty_title: "Chưa có file nào",
    empty_desc: "Tải file lên bằng biểu mẫu phía trên, hoặc thêm file vào thư mục <b>shared_files</b>.",
    preview: "Xem trước",
    download: "Tải xuống",
    open_new: "Mở tab mới",
    close: "Đóng",
    delete: "Xóa",
    confirm_delete: "Xóa tệp \"{name}\"?",
    delete_failed: "Không thể xóa tệp. Vui lòng thử lại.",
    no_preview: "Định dạng này chưa có bản xem trước trực quan.",
    footer: "DropNest • Chia sẻ file đơn giản trong mạng nội bộ",
    qr_unavailable: "QR không khả dụng",
    upload_failed: "Tải lên thất bại. Vui lòng thử lại.",
    lang_label: "Ngôn ngữ"
  },
  en: {
    tagline: "A tidy place to share files, with quick previews.",
    files_count: "{n} files here",
    local_space: "Local sharing space",
    scan_title: "Scan to open instantly",
    scan_hint: "Use a camera or QR scanner to open this page on another device.",
    copy_link: "Copy link",
    copied: "Copied",
    upload_title: "Upload files",
    upload_desc: "Pick one or more files to add to the shared library.",
    pick_files: "Tap to choose files",
    pick_hint: "Select multiple photos, videos, or documents at once",
    picked_many: "{n} files selected",
    upload_btn: "Upload",
    uploading: "Uploading...",
    tip_html: "💡 <b>Tip:</b> Select multiple files of any type at once. Files are sent as-is with <b>no compression or quality loss</b>. For images, click <b>Preview</b> to open the original; on mobile, press and hold an image to save it.",
    library_title: "File library",
    library_desc: "Preview, open, or download any file.",
    files_badge: "{n} files",
    download_all: "Download all",
    rename: "Quick rename",
    rename_title: "Bulk rename by pattern",
    rename_desc: "Build names from blocks: [prefix][middle][number/order]. Preview before applying.",
    rename_prefix: "Box 1 - Prefix",
    rename_middle: "Box 2 - Middle (optional)",
    rename_suffix: "Suffix (before extension)",
    rename_start: "Start at",
    rename_pad: "Number padding (01, 001)",
    rename_sep: "Separator",
    rename_case: "Sequence",
    rename_case_num: "1, 2, 3...",
    rename_case_alpha: "A, B, C...",
    rename_apply: "Apply rename",
    rename_preview: "Preview",
    rename_nochange: "No changes.",
    rename_done: "Renamed {n} files.",
    rename_failed: "Rename failed.",
    rename_scope: "Scope",
    rename_scope_all: "All files",
    rename_scope_selected: "Selected files only",
    rename_select: "Select",
    empty_title: "No files yet",
    empty_desc: "Upload files using the form above, or add them to the <b>shared_files</b> folder.",
    preview: "Preview",
    download: "Download",
    open_new: "Open in new tab",
    close: "Close",
    delete: "Delete",
    confirm_delete: "Delete \"{name}\"?",
    delete_failed: "Could not delete the file. Please try again.",
    no_preview: "This file type doesn't have a visual preview yet.",
    footer: "DropNest • Simple file sharing on your local network",
    qr_unavailable: "QR unavailable",
    upload_failed: "Upload failed. Please try again.",
    lang_label: "Language"
  }
};

let currentLang = localStorage.getItem('dropnest_lang') || ((navigator.language || '').toLowerCase().startsWith('vi') ? 'vi' : 'en');
let shareUrl = '';
let currentFiles = [];
let lastFingerprint = '';
let refreshTimer = null;
let isUploading = false;

function t(key, vars) {
  const dict = I18N[currentLang] || I18N.vi;
  let str = (dict && dict[key]) || (I18N.en[key] || key);
  if (vars) {
    Object.keys(vars).forEach(k => { str = str.replace('{' + k + '}', vars[k]); });
  }
  return str;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function setLang(lang) {
  currentLang = I18N[lang] ? lang : 'vi';
  localStorage.setItem('dropnest_lang', currentLang);
  document.documentElement.lang = currentLang;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
  applyStaticText();
  renderFiles(currentFiles, true);
  updateFileLabel();
}

function applyStaticText() {
  const map = {
    't-tagline': 'tagline',
    't-files-count-suffix': null,
    't-local-space': 'local_space',
    't-scan-title': 'scan_title',
    't-scan-hint': 'scan_hint',
    't-upload-title': 'upload_title',
    't-upload-desc': 'upload_desc',
    't-pick-files': 'pick_files',
    't-library-title': 'library_title',
    't-library-desc': 'library_desc',
    't-footer': 'footer'
  };
  Object.keys(map).forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === 't-files-count-suffix') {
      return;
    }
    el.textContent = t(map[id]);
  });
  document.getElementById('copyBtn').textContent = t('copy_link');
  const uploadBtn = document.getElementById('uploadBtn');
  if (!isUploading) uploadBtn.textContent = t('upload_btn');
  document.getElementById('t-tip').innerHTML = t('tip_html');
  document.getElementById('modalDownload').textContent = t('download');
  document.getElementById('modalOpen').textContent = t('open_new');
  document.getElementById('modalClose').textContent = t('close');
  const delBtn = document.getElementById('modalDelete');
  if (delBtn) delBtn.textContent = t('delete');
  renderCounts();
}

function renderCounts() {
  const n = currentFiles.length;
  document.getElementById('fileCountPill').textContent = n;
  const suffix = currentLang === 'vi' ? 't?p ?ang c?' : 'files here';
  document.getElementById('t-files-count-suffix').textContent = suffix;
  document.getElementById('fileCountBadge').textContent = t('files_badge', { n });
  const dlAll = document.getElementById('downloadAllBtn');
  if (dlAll) {
    dlAll.textContent = t('download_all');
    dlAll.classList.toggle('disabled', n === 0);
    dlAll.setAttribute('aria-disabled', n === 0 ? 'true' : 'false');
    dlAll.tabIndex = n === 0 ? -1 : 0;
    dlAll.href = n === 0 ? '#' : ('/api/download-all?t=' + Date.now());
  }
  const rnBtn = document.getElementById('renameOpenBtn');
  if (rnBtn) { rnBtn.textContent = t('rename'); rnBtn.disabled = n === 0; }
}

function fileKind(ext) {
  ext = (ext || '').toLowerCase();
  if (['png','jpg','jpeg','gif','webp','bmp','svg','avif','heic','heif'].includes(ext)) return 'image';
  if (['mp4','webm','mov','m4v'].includes(ext)) return 'video';
  if (['mp3','wav','m4a','aac','flac','ogg'].includes(ext)) return 'audio';
  if (ext === 'pdf') return 'pdf';
  return 'other';
}

function humanSize(bytes) {
  const units = ['B','KB','MB','GB','TB'];
  let size = Number(bytes || 0);
  let i = 0;
  while (size >= 1024 && i < units.length - 1) { size /= 1024; i++; }
  return (i === 0 ? String(Math.round(size)) : size.toFixed(1)) + ' ' + units[i];
}

function fingerprint(files) {
  return JSON.stringify((files || []).map(f => [f.name, f.size, f.mtime || 0].join('|')));
}

function renderFiles(files, force) {
  const next = files || [];
  const fp = fingerprint(next);
  const changed = fp !== lastFingerprint;
  currentFiles = next;
  lastFingerprint = fp;
  renderCounts();
  if (!changed && !force) return;

  const body = document.getElementById('libraryBody');
  if (!currentFiles.length) {
    body.innerHTML = '<div class="empty"><div class="empty-icon">📁</div><h3>' + escapeHtml(t('empty_title')) + '</h3><p>' + t('empty_desc') + '</p></div>';
    return;
  }
  const grid = document.createElement('div');
  grid.className = 'grid';
  currentFiles.forEach((f, idx) => {
    const kind = fileKind(f.ext);
    const ver = f.mtime ? ('?v=' + encodeURIComponent(f.mtime)) : '';
    const viewUrl = '/files/' + encodeURIComponent(f.name) + ver;
    const dlUrl = '/files/' + encodeURIComponent(f.name) + '?download=1' + (f.mtime ? '&v=' + encodeURIComponent(f.mtime) : '');
    const card = document.createElement('article');
    card.className = 'card';
    card.style.animationDelay = Math.min(idx * 0.03, 0.3) + 's';

    let thumbInner = '';
    if (kind === 'image') {
      thumbInner = '<img src="' + viewUrl + '" alt="' + escapeHtml(f.name) + '" loading="lazy" decoding="async">';
    } else if (kind === 'video') {
      thumbInner = '<div class="file-icon video">▶</div><div class="video-hint">Video</div>';
    } else if (kind === 'audio') {
      thumbInner = '<div class="file-icon audio">♪</div>';
    } else if (kind === 'pdf') {
      thumbInner = '<div class="file-icon pdf">PDF</div>';
    } else {
      thumbInner = '<div class="file-icon other">📄</div>';
    }

    card.innerHTML = ''
      + '<div class="thumb" data-name="' + escapeHtml(f.name) + '" data-url="' + viewUrl + '" data-download="' + dlUrl + '" data-kind="' + kind + '">'
      +   '<span class="badge">' + escapeHtml(f.ext || kind) + '</span>'
      +   thumbInner
      + '</div>'
      + '<div class="card-body">'
      +   '<p class="name" title="' + escapeHtml(f.name) + '">' + escapeHtml(f.name) + '</p>'
      +   '<div class="size">' + escapeHtml(f.size_text || humanSize(f.size)) + '</div>'
      +   '<div class="actions">'
      +     '<button type="button" class="btn btn-view" data-name="' + escapeHtml(f.name) + '" data-url="' + viewUrl + '" data-download="' + dlUrl + '" data-kind="' + kind + '">' + escapeHtml(t('preview')) + '</button>'
      +     '<a class="btn btn-dl" href="' + dlUrl + '">' + escapeHtml(t('download')) + '</a>'
      +     '<button type="button" class="btn btn-danger btn-delete" data-name="' + escapeHtml(f.name) + '" title="' + escapeHtml(t('delete')) + '">✕</button>'
      +   '</div>'
      + '</div>';

    const thumb = card.querySelector('.thumb');
    thumb.addEventListener('click', function() { openPreview(this); });
    card.querySelector('.btn-view').addEventListener('click', function() { openPreview(this); });
    card.querySelector('.btn-delete').addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      deleteFile(this.dataset.name || '');
    });

    const img = card.querySelector('img');
    if (img) {
      img.addEventListener('error', function() {
        const wrap = this.closest('.thumb');
        if (!wrap) return;
        this.remove();
        const fallback = document.createElement('div');
        fallback.className = 'file-icon other';
        fallback.textContent = '🖼';
        wrap.appendChild(fallback);
      }, { once: true });
    }

    grid.appendChild(card);
  });
  body.innerHTML = '';
  body.appendChild(grid);
}

let currentPreview = null;

function openPreview(el) {
  const name = el.dataset.name || '';
  const url = el.dataset.url || '';
  const download = el.dataset.download || url;
  const kind = el.dataset.kind || 'other';
  currentPreview = { name, url, download, kind };
  const modal = document.getElementById('previewModal');
  document.getElementById('modalTitle').textContent = name;
  document.getElementById('modalDownload').href = download;
  document.getElementById('modalOpen').href = url;
  const delBtn = document.getElementById('modalDelete');
  if (delBtn) delBtn.dataset.name = name;
  const content = document.getElementById('modalContent');
  let html = '';
  if (kind === 'image') {
    html = '<img src="' + url + '" alt="' + escapeHtml(name) + '" decoding="async">';
  } else if (kind === 'video') {
    html = '<video src="' + url + '" controls autoplay playsinline preload="metadata"></video>';
  } else if (kind === 'audio') {
    html = '<div style="width:min(100%,560px);text-align:center;">'
      + '<div class="file-icon audio" style="margin:0 auto 18px;width:84px;height:84px;font-size:34px;">♪</div>'
      + '<p style="margin:0 0 16px;color:#4b5563;font-weight:600;word-break:break-word;">' + escapeHtml(name) + '</p>'
      + '<audio src="' + url + '" controls autoplay style="width:100%;"></audio></div>';
  } else if (kind === 'pdf') {
    html = '<iframe src="' + url + '" title="' + escapeHtml(name) + '"></iframe>';
  } else {
    html = '<div class="generic-preview"><div class="big-icon">📄</div><p><strong>' + escapeHtml(name) + '</strong><br>' + escapeHtml(t('no_preview')) + '</p><a class="icon-btn" href="' + download + '">' + escapeHtml(t('download')) + '</a></div>';
  }
  content.innerHTML = html;

  const img = content.querySelector('img');
  if (img) {
    img.addEventListener('error', function() {
      content.innerHTML = '<div class="generic-preview"><div class="big-icon">🖼</div><p><strong>' + escapeHtml(name) + '</strong><br>' + escapeHtml(t('no_preview')) + '</p><a class="icon-btn" href="' + download + '">' + escapeHtml(t('download')) + '</a></div>';
    }, { once: true });
  }

  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closePreview() {
  const modal = document.getElementById('previewModal');
  modal.classList.remove('show');
  document.getElementById('modalContent').innerHTML = '';
  document.body.style.overflow = '';
  currentPreview = null;
}

function showToast(msg) {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove('show'), 2000);
}

function updateFileLabel() {
  const input = document.getElementById('fileInput');
  const label = document.getElementById('fileLabel');
  const files = Array.from((input && input.files) || []);
  if (!files.length) {
    label.textContent = t('pick_hint');
    return;
  }
  if (files.length === 1) {
    label.textContent = files[0].name;
  } else {
    label.textContent = t('picked_many', { n: files.length });
  }
}

async function loadInfo() {
  try {
    const res = await fetch('/api/info', { cache: 'no-store' });
    const info = await res.json();
    shareUrl = info.url || window.location.origin;
    document.getElementById('pageUrlText').textContent = shareUrl;
    renderQR(shareUrl);
  } catch (e) {
    shareUrl = window.location.origin;
    document.getElementById('pageUrlText').textContent = shareUrl;
    renderQR(shareUrl);
  }
}

function renderQR(url) {
  const el = document.getElementById('qrcode');
  el.innerHTML = '';
  try {
    if (window.QRCode) {
      new QRCode(el, { text: url, width: 116, height: 116, colorDark: '#1f2937', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
    } else {
      el.innerHTML = '<div style="font-size:12px;color:#6b7280;text-align:center;padding:10px;">' + escapeHtml(t('qr_unavailable')) + '</div>';
    }
  } catch (e) {
    el.innerHTML = '<div style="font-size:12px;color:#6b7280;text-align:center;padding:10px;">' + escapeHtml(t('qr_unavailable')) + '</div>';
  }
}

async function loadFiles(force) {
  try {
    const res = await fetch('/api/files?t=' + Date.now(), { cache: 'no-store' });
    const data = await res.json();
    renderFiles(data.files || [], !!force);
  } catch (e) {
    // keep current list on transient errors
  }
}

async function uploadFiles(ev) {
  ev.preventDefault();
  const input = document.getElementById('fileInput');
  const files = Array.from(input.files || []);
  if (!files.length) return;
  const btn = document.getElementById('uploadBtn');
  isUploading = true;
  btn.disabled = true;
  const total = files.length;
  let done = 0;
  btn.textContent = total > 1 ? (t('uploading') + ' (0/' + total + ')') : t('uploading');
  try {
    for (const f of files) {
      const fd = new FormData();
      fd.append('files', f);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      if (!res.ok) throw new Error('upload failed');
      done += 1;
      if (total > 1) btn.textContent = t('uploading') + ' (' + done + '/' + total + ')';
    }
    input.value = '';
    updateFileLabel();
    await loadFiles(true);
  } catch (e) {
    showToast(t('upload_failed'));
    // refresh to show any files that were uploaded before the error
    await loadFiles(true);
  } finally {
    isUploading = false;
    btn.disabled = false;
    btn.textContent = t('upload_btn');
  }
}

async function deleteFile(name) {
  if (!name) return;
  const ok = window.confirm(t('confirm_delete', { name }));
  if (!ok) return;
  try {
    const res = await fetch('/api/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    if (!res.ok) throw new Error('delete failed');
    if (currentPreview && currentPreview.name === name) closePreview();
    await loadFiles(true);
  } catch (e) {
    showToast(t('delete_failed'));
  }
}

function startAutoRefresh() {
  stopAutoRefresh();
  refreshTimer = setInterval(() => {
    if (document.visibilityState === 'hidden') return;
    loadFiles(false);
  }, 2500);
}

function stopAutoRefresh() {
  if (refreshTimer) {
    clearInterval(refreshTimer);
    refreshTimer = null;
  }
}


let renameSelected = new Set();

function alphaSeq(n) {
  // 0 -> A, 25 -> Z, 26 -> AA
  let s = '';
  n = Math.max(0, Math.floor(n));
  while (true) {
    s = String.fromCharCode(65 + (n % 26)) + s;
    n = Math.floor(n / 26) - 1;
    if (n < 0) break;
  }
  return s;
}

function buildRenamePlan() {
  const prefix = (document.getElementById('rnPrefix').value || '').trim();
  const middle = (document.getElementById('rnMiddle').value || '').trim();
  const seqLabel = (document.getElementById('rnSeqLabel').value || '').trim();
  const suffix = (document.getElementById('rnSuffix').value || '').trim();
  const sepRaw = document.getElementById('rnSep').value;
  const sep = sepRaw === '' ? '_' : sepRaw;
  const start = parseInt(document.getElementById('rnStart').value || '1', 10);
  const padRaw = parseInt(document.getElementById('rnPad').value || '0', 10);
  const pad = isNaN(padRaw) ? 0 : Math.max(0, Math.min(6, padRaw));
  const mode = document.getElementById('rnCase').value || 'num';
  const scopeSel = document.querySelector('input[name="rnScope"]:checked');
  const scope = scopeSel ? scopeSel.value : 'all';

  const source = (scope === 'selected')
    ? currentFiles.filter(f => renameSelected.has(f.name))
    : currentFiles.slice();

  // keep stable, readable ordering for bulk rename (natural-ish by name)
  source.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));

  const total = source.length;
  const autoPad = total > 0 ? String((isNaN(start) ? 1 : start) + total - 1).length : 1;
  const usePad = pad > 0 ? pad : autoPad;

  const used = new Set();
  const plan = [];
  let conflict = false;

  source.forEach((f, idx) => {
    const n = (isNaN(start) ? 1 : start) + idx;
    const seq = mode === 'alpha' ? alphaSeq((isNaN(start) ? 1 : start) - 1 + idx) : String(n).padStart(usePad, '0');
    const parts = [];
    if (prefix) parts.push(prefix);
    if (middle) parts.push(middle);
    // example: label "s?" + seq "1" => "s?1" (or "s? 1" if label already ends with space)
    const seqPart = seqLabel ? (seqLabel + seq) : seq;
    parts.push(seqPart);
    let base = parts.join(sep);
    if (suffix) base = base + sep + suffix;
    // sanitize (Windows-safe) and trim separators/spaces
    base = base.replace(/[\\/:*?"<>|]/g, '_').replace(/\s+/g, ' ').trim();
    if (!base) base = (f.name.replace(/\.[^.]+$/, '') || 'file');
    const ext = f.ext ? ('.' + f.ext) : (f.name.includes('.') ? f.name.slice(f.name.lastIndexOf('.')) : '');
    let newName = base + ext;
    const key = newName.toLowerCase();
    if (used.has(key)) conflict = true;
    used.add(key);
    plan.push({ from: f.name, to: newName, changed: f.name !== newName });
  });

  // conflict with existing files not in scope
  if (!conflict) {
    const sourceNames = new Set(source.map(f => f.name.toLowerCase()));
    const existingOther = new Set(currentFiles.filter(f => !sourceNames.has(f.name.toLowerCase())).map(f => f.name.toLowerCase()));
    for (const it of plan) {
      if (existingOther.has(it.to.toLowerCase())) { conflict = true; break; }
    }
  }

  return { plan, conflict, scope };
}

function renderRenamePreview() {
  const list = document.getElementById('renameList');
  const { plan, conflict } = buildRenamePlan();
  document.getElementById('renameCount').textContent = plan.length ? (plan.filter(p => p.changed).length + '/' + plan.length) : '';
  if (!plan.length) {
    list.innerHTML = '<div class="rename-empty">' + escapeHtml(t('rename_nochange')) + '</div>';
    return;
  }
  const scopeSel = document.querySelector('input[name="rnScope"]:checked');
  const scope = scopeSel ? scopeSel.value : 'all';
  list.innerHTML = plan.map(item => {
    const checked = scope === 'selected' ? 'checked' : (renameSelected.has(item.from) ? 'checked' : '');
    return '<div class="rename-row">'
      + '<div><input type="checkbox" class="rn-sel" data-name="' + escapeHtml(item.from) + '" ' + checked + '></div>'
      + '<div class="old" title="' + escapeHtml(item.from) + '">' + escapeHtml(item.from) + '</div>'
      + '<div class="arrow">?</div>'
      + '<div class="new ' + (item.changed ? 'changed' : '') + '" title="' + escapeHtml(item.to) + '">' + escapeHtml(item.to) + '</div>'
      + '</div>';
  }).join('');
  list.querySelectorAll('.rn-sel').forEach(cb => {
    cb.addEventListener('change', () => {
      const name = cb.dataset.name;
      if (cb.checked) renameSelected.add(name); else renameSelected.delete(name);
      // if user toggles selection while in "all" scope, switch to selected
      const allRadio = document.getElementById('rnScopeAll');
      const selRadio = document.getElementById('rnScopeSelected');
      if (allRadio && allRadio.checked) { selRadio.checked = true; }
      renderRenamePreview();
    });
  });
  const applyBtn = document.getElementById('renameApplyBtn');
  applyBtn.disabled = conflict || plan.every(p => !p.changed);
  applyBtn.dataset.conflict = conflict ? '1' : '0';
}

function openRenameModal() {
  renameSelected = new Set(currentFiles.map(f => f.name));
  document.getElementById('renameTitle').textContent = t('rename_title');
  document.getElementById('renameDesc').textContent = t('rename_desc');
  document.getElementById('lblPrefix').textContent = t('rename_prefix');
  document.getElementById('lblMiddle').textContent = t('rename_middle');
  document.getElementById('lblSeqLabel').textContent = t('rename_seq_label');
  document.getElementById('lblSep').textContent = t('rename_sep');
  document.getElementById('lblStart').textContent = t('rename_start');
  document.getElementById('lblPad').textContent = t('rename_pad');
  document.getElementById('lblCase').textContent = t('rename_case');
  document.getElementById('lblSuffix').textContent = t('rename_suffix');
  document.getElementById('optNum').textContent = t('rename_case_num');
  document.getElementById('optAlpha').textContent = t('rename_case_alpha');
  document.getElementById('lblScope').textContent = t('rename_scope');
  document.getElementById('lblScopeAll').textContent = t('rename_scope_all');
  document.getElementById('lblScopeSelected').textContent = t('rename_scope_selected');
  document.getElementById('lblPreview').textContent = t('rename_preview');
  document.getElementById('renameApplyBtn').textContent = t('rename_apply');
  document.getElementById('renameClose').textContent = t('close');
  document.getElementById('rnScopeAll').checked = true;
  renderRenamePreview();
  const modal = document.getElementById('renameModal');
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeRenameModal() {
  document.getElementById('renameModal').classList.remove('show');
  document.body.style.overflow = '';
}

async function applyRename() {
  const { plan, conflict } = buildRenamePlan();
  if (conflict) { showToast(t('rename_conflict')); return; }
  const changes = plan.filter(p => p.changed).map(p => ({ from: p.from, to: p.to }));
  if (!changes.length) { showToast(t('rename_nochange')); return; }
  const btn = document.getElementById('renameApplyBtn');
  btn.disabled = true;
  try {
    const res = await fetch('/api/rename', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: changes })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || 'rename failed');
    closeRenameModal();
    showToast(t('rename_done', { n: data.renamed ?? changes.length }));
    await loadFiles(true);
  } catch (e) {
    showToast(t('rename_failed'));
  } finally {
    btn.disabled = false;
  }
}
function init() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  document.getElementById('copyBtn').addEventListener('click', async () => {
    const text = shareUrl || window.location.href;
    try {
      await navigator.clipboard.writeText(text);
      const btn = document.getElementById('copyBtn');
      btn.textContent = t('copied');
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = t('copy_link'); btn.classList.remove('copied'); }, 1800);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
      showToast(t('copied'));
    }
  });

  const fileInput = document.getElementById('fileInput');
  const dropzone = document.getElementById('dropzone');
  fileInput.addEventListener('change', updateFileLabel);
  ['dragenter','dragover'].forEach(evt => dropzone.addEventListener(evt, e => { e.preventDefault(); dropzone.classList.add('dragover'); }));
  ['dragleave','drop'].forEach(evt => dropzone.addEventListener(evt, e => { e.preventDefault(); dropzone.classList.remove('dragover'); }));

  document.getElementById('uploadForm').addEventListener('submit', uploadFiles);

  document.getElementById('modalClose').addEventListener('click', closePreview);
  document.getElementById('modalDelete').addEventListener('click', () => {
    if (currentPreview && currentPreview.name) deleteFile(currentPreview.name);
  });

  const dlAllBtn = document.getElementById('downloadAllBtn');
  if (dlAllBtn) {
    dlAllBtn.addEventListener('click', (e) => {
      if (!currentFiles.length) e.preventDefault();
    });
  }

  const renameOpenBtn = document.getElementById('renameOpenBtn');
  if (renameOpenBtn) renameOpenBtn.addEventListener('click', openRenameModal);
  const renameClose = document.getElementById('renameClose');
  if (renameClose) renameClose.addEventListener('click', closeRenameModal);
  const renameModal = document.getElementById('renameModal');
  if (renameModal) renameModal.addEventListener('click', (e) => { if (e.target.id === 'renameModal') closeRenameModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeRenameModal(); });
  const renameApplyBtn = document.getElementById('renameApplyBtn');
  if (renameApplyBtn) renameApplyBtn.addEventListener('click', applyRename);
  ['rnPrefix','rnMiddle','rnSeqLabel','rnSep','rnStart','rnPad','rnCase','rnSuffix'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', renderRenamePreview);
    el.addEventListener('change', renderRenamePreview);
  });
  document.querySelectorAll('input[name="rnScope"]').forEach(r => r.addEventListener('change', renderRenamePreview));
  document.getElementById('previewModal').addEventListener('click', (e) => { if (e.target.id === 'previewModal') closePreview(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePreview(); });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') loadFiles(false);
  });
  window.addEventListener('focus', () => loadFiles(false));

  setLang(currentLang);
  loadInfo();
  loadFiles(true);
  startAutoRefresh();
}

document.addEventListener('DOMContentLoaded', init);

