let activeColor = '#1a1a1a';

function showPage(id) {
  document.querySelectorAll('[id^="page-"]').forEach(p => p.style.display = 'none');
  document.getElementById(id).style.display = 'block';
  window.scrollTo(0, 0);
  if (id === 'page-editor') updatePreview();
  if (id === 'page-checkout') updateCheckoutPreview();
  if (id === 'page-success') {
    const slug = document.getElementById('checkout-slug')?.value || 'yourname';
    document.getElementById('success-slug').textContent = slug || 'yourname';
  }
}

function getLinks() {
  return Array.from(document.querySelectorAll('#links-list .link-item input'))
    .map(i => i.value).filter(v => v.trim());
}

function updatePreview() {
  const name = document.getElementById('inp-name')?.value || 'Your name';
  const bio = document.getElementById('inp-bio')?.value || '';
  const links = getLinks();
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const inner = document.getElementById('preview-inner');
  if (!inner) return;
  inner.innerHTML = `
    <div class="prev-avatar" style="background:${activeColor}">${initials}</div>
    <div class="prev-name">${escHtml(name)}</div>
    ${bio ? `<div class="prev-bio">${escHtml(bio)}</div>` : ''}
    ${links.map(l => `<div class="prev-link" style="background:${activeColor}">${escHtml(l)}</div>`).join('')}
  `;
}

function updateCheckoutPreview() {
  const name = document.getElementById('inp-name')?.value || 'Your name';
  const bio = document.getElementById('inp-bio')?.value || '';
  const links = getLinks();
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const inner = document.getElementById('checkout-preview');
  if (!inner) return;
  inner.innerHTML = `
    <div class="prev-avatar" style="background:${activeColor};width:48px;height:48px;font-size:0.9rem">${initials}</div>
    <div class="prev-name" style="font-size:0.8rem">${escHtml(name)}</div>
    ${bio ? `<div class="prev-bio" style="font-size:0.7rem">${escHtml(bio)}</div>` : ''}
    ${links.map(l => `<div class="prev-link" style="background:${activeColor};font-size:0.7rem;padding:7px">${escHtml(l)}</div>`).join('')}
  `;
}

function selectColor(el) {
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  activeColor = el.dataset.color;
  updatePreview();
}

function addLink() {
  const list = document.getElementById('links-list');
  const div = document.createElement('div');
  div.className = 'link-item';
  div.innerHTML = `
    <span class="drag-handle">⠿</span>
    <input type="text" placeholder="e.g. 🎵 Spotify" oninput="updatePreview()" />
    <button class="btn-remove" onclick="removeLink(this)">✕</button>
  `;
  list.appendChild(div);
  div.querySelector('input').focus();
}

function removeLink(btn) {
  btn.closest('.link-item').remove();
  updatePreview();
}

function copyLink() {
  const slug = document.getElementById('success-slug')?.textContent || 'yourname';
  const url = `https://linkbio.app/${slug}`;
  navigator.clipboard.writeText(url).then(() => {
    const btn = document.querySelector('.success-layout .btn-primary');
    if (btn) { btn.textContent = '✓ Copied!'; setTimeout(() => btn.textContent = 'Copy link →', 2000); }
  });
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

updatePreview();
