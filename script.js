/* ====================================================================
   FILE INI MENAMPILKAN ISI DARI data.js KE HALAMAN.
   Tidak perlu diubah kecuali kamu ingin mengubah CARA tampilnya
   (bukan ISI-nya — untuk ISI, edit data.js).
   ==================================================================== */

document.getElementById('nav-logo').textContent = DATA_SITUS.inisial;
document.getElementById('hero-status').textContent = DATA_SITUS.status;
document.getElementById('hero-name').innerHTML = DATA_SITUS.nama.replace(
  /(\S+)$/, '<em>$1</em>'
);
document.getElementById('hero-role').textContent = DATA_SITUS.peran;
document.getElementById('hero-bio').textContent = DATA_SITUS.bio;

const aboutEl = document.getElementById('about-text');
DATA_SITUS.tentang.forEach(par => {
  const p = document.createElement('p');
  p.textContent = par;
  aboutEl.appendChild(p);
});

document.getElementById('project-count').textContent =
  '(' + String(DATA_SITUS.proyek.length).padStart(2,'0') + ')';

const listEl = document.getElementById('project-list');
const floatEl = document.getElementById('preview-float');
const floatImg = document.getElementById('preview-img');

DATA_SITUS.proyek.forEach((p, i) => {
  const li = document.createElement('li');
  li.className = 'project-item';
  li.innerHTML = `
    <span class="p-year mono">${String(i+1).padStart(2,'0')} / ${p.tahun}</span>
    <span class="p-title">${p.judul}</span>
    <span class="p-tag">${p.kategori}</span>
    <span class="p-arrow">→</span>
  `;
  li.addEventListener('click', () => { if(p.tautan) window.open(p.tautan, '_blank'); });
  li.addEventListener('mousemove', (e) => {
    floatEl.style.left = e.clientX + 'px';
    floatEl.style.top = e.clientY + 'px';
  });
  li.addEventListener('mouseenter', () => {
    floatImg.src = p.gambar;
    floatEl.classList.add('on');
  });
  li.addEventListener('mouseleave', () => floatEl.classList.remove('on'));
  listEl.appendChild(li);
});

const skillsWrap = document.getElementById('skills-wrap');
DATA_SITUS.keahlian.forEach(s => {
  const span = document.createElement('span');
  span.className = 'skill-pill';
  span.textContent = s;
  skillsWrap.appendChild(span);
});

document.getElementById('contact-line').textContent = DATA_SITUS.ajakanKontak;
const contactLinks = document.getElementById('contact-links');
DATA_SITUS.kontak.forEach(c => {
  const a = document.createElement('a');
  a.href = c.tautan;
  a.textContent = c.label;
  if(c.tautan.startsWith('http')) a.target = '_blank';
  contactLinks.appendChild(a);
});

document.getElementById('foot-name').textContent = DATA_SITUS.nama;
document.getElementById('foot-year').textContent = '© ' + DATA_SITUS.tahunFooter;
