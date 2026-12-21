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
  const suffix = currentLang === 'vi' ? 'tệp đang có' : 'files here';
  document.getElementById('t-files-count-suffix').textContent = suffix;
  document.getElementById('fileCountBadge').textContent = t('files_badge', { n });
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

