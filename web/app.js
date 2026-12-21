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
    pick_hint: "Hỗ trợ ảnh, video, tài liệu và nhiều định dạng khác",
    picked_many: "Đã chọn {n} file",
    upload_btn: "Tải lên",
    uploading: "Đang tải lên...",
    tip_html: "💡 <b>Mẹo:</b> Với ảnh, bấm <b>Xem trước</b> để mở ảnh gốc. Trên thiết bị di động, bạn có thể nhấn giữ ảnh để lưu về thư viện.",
    library_title: "Thư viện file",
    library_desc: "Xem trước, mở hoặc tải xuống bất kỳ tệp nào.",
    files_badge: "{n} tệp",
    empty_title: "Chưa có file nào",
    empty_desc: "Tải file lên bằng biểu mẫu phía trên, hoặc thêm file vào thư mục <b>shared_files</b>.",
    preview: "Xem trước",
    download: "Tải xuống",
    open_new: "Mở tab mới",
    close: "Đóng",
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
    pick_hint: "Images, videos, documents, and more",
    picked_many: "{n} files selected",
    upload_btn: "Upload",
    uploading: "Uploading...",
    tip_html: "💡 <b>Tip:</b> For images, click <b>Preview</b> to open the original. On mobile, press and hold an image to save it to your library.",
    library_title: "File library",
    library_desc: "Preview, open, or download any file.",
    files_badge: "{n} files",
    empty_title: "No files yet",
    empty_desc: "Upload files using the form above, or add them to the <b>shared_files</b> folder.",
    preview: "Preview",
    download: "Download",
    open_new: "Open in new tab",
    close: "Close",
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
  renderFiles(currentFiles);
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
      // handled in renderCounts
      return;
    }
    el.textContent = t(map[id]);
  });
  document.getElementById('copyBtn').textContent = t('copy_link');
  document.getElementById('uploadBtn').textContent = t('upload_btn');
  document.getElementById('t-tip').innerHTML = t('tip_html');
  document.getElementById('modalDownload').textContent = t('download');
  document.getElementById('modalOpen').textContent = t('open_new');
  document.getElementById('modalClose').textContent = t('close');
  renderCounts();
}

function renderCounts() {
  const n = currentFiles.length;
  document.getElementById('fileCountPill').textContent = n;
  // files_count is like "{n} tệp đang có" - we split for the pill layout
  const suffix = currentLang === 'vi' ? 'tệp đang có' : 'files here';
  document.getElementById('t-files-count-suffix').textContent = suffix;
  document.getElementById('fileCountBadge').textContent = t('files_badge', { n });
}

function fileKind(ext) {
  ext = (ext || '').toLowerCase();
  if (['png','jpg','jpeg','gif','webp','bmp','svg','avif'].includes(ext)) return 'image';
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

function renderFiles(files) {
  currentFiles = files || [];
  renderCounts();
  const body = document.getElementById('libraryBody');
  if (!currentFiles.length) {
    body.innerHTML = '<div class="empty"><div class="empty-icon">📁</div><h3>' + escapeHtml(t('empty_title')) + '</h3><p>' + t('empty_desc') + '</p></div>';
    return;
  }
  const grid = document.createElement('div');
  grid.className = 'grid';
  currentFiles.forEach((f, idx) => {
    const kind = fileKind(f.ext);
    const viewUrl = '/files/' + encodeURIComponent(f.name);
    const dlUrl = viewUrl + '?download=1';
    const card = document.createElement('article');
    card.className = 'card';
    card.style.animationDelay = (idx * 0.03) + 's';

    let thumbInner = '';
    if (kind === 'image') {
      thumbInner = '<img src="' + viewUrl + '" alt="' + escapeHtml(f.name) + '" loading="lazy">';
    } else if (kind === 'video') {
      thumbInner = '<video src="' + viewUrl + '" preload="metadata" muted playsinline></video>';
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
      +   '</div>'
      + '</div>';

    card.querySelector('.thumb').addEventListener('click', function() { openPreview(this); });
    card.querySelector('.btn-view').addEventListener('click', function() { openPreview(this); });
    grid.appendChild(card);
  });
  body.innerHTML = '';
  body.appendChild(grid);
}

function openPreview(el) {
  const name = el.dataset.name || '';
  const url = el.dataset.url || '';
  const download = el.dataset.download || url;
  const kind = el.dataset.kind || 'other';
  const modal = document.getElementById('previewModal');
  document.getElementById('modalTitle').textContent = name;
  document.getElementById('modalDownload').href = download;
  document.getElementById('modalOpen').href = url;
  const content = document.getElementById('modalContent');
  let html = '';
  if (kind === 'image') {
    html = '<img src="' + url + '" alt="' + escapeHtml(name) + '">';
  } else if (kind === 'video') {
    html = '<video src="' + url + '" controls autoplay playsinline></video>';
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
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closePreview() {
  const modal = document.getElementById('previewModal');
  modal.classList.remove('show');
  document.getElementById('modalContent').innerHTML = '';
  document.body.style.overflow = '';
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
  const files = Array.from(input.files || []);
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
    const res = await fetch('/api/info');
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

async function loadFiles() {
  try {
    const res = await fetch('/api/files');
    const data = await res.json();
    renderFiles(data.files || []);
  } catch (e) {
    renderFiles([]);
  }
}

async function uploadFiles(ev) {
  ev.preventDefault();
  const input = document.getElementById('fileInput');
  const files = Array.from(input.files || []);
  if (!files.length) return;
  const btn = document.getElementById('uploadBtn');
  btn.disabled = true;
  btn.textContent = t('uploading');
  try {
    const fd = new FormData();
    files.forEach(f => fd.append('files', f));
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    if (!res.ok) throw new Error('upload failed');
    input.value = '';
    updateFileLabel();
    await loadFiles();
  } catch (e) {
    showToast(t('upload_failed'));
  } finally {
    btn.disabled = false;
    btn.textContent = t('upload_btn');
  }
}

function init() {
  // Language
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
  // copy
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

  // file input
  const fileInput = document.getElementById('fileInput');
  const dropzone = document.getElementById('dropzone');
  fileInput.addEventListener('change', updateFileLabel);
  ['dragenter','dragover'].forEach(evt => dropzone.addEventListener(evt, e => { e.preventDefault(); dropzone.classList.add('dragover'); }));
  ['dragleave','drop'].forEach(evt => dropzone.addEventListener(evt, e => { e.preventDefault(); dropzone.classList.remove('dragover'); }));

  // upload
  document.getElementById('uploadForm').addEventListener('submit', uploadFiles);

  // modal
  document.getElementById('modalClose').addEventListener('click', closePreview);
  document.getElementById('previewModal').addEventListener('click', (e) => { if (e.target.id === 'previewModal') closePreview(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePreview(); });

  setLang(currentLang);
  loadInfo();
  loadFiles();
}

document.addEventListener('DOMContentLoaded', init);
