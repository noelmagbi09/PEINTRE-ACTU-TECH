// Helpers UI, formatage FCFA, génération visuels SVG, téléchargement PDF/document, toasts et modales

function formatFcfa(amount) {
  return `${Number(amount || 0).toLocaleString('fr-FR')} FCFA`;
}

function buildWhatsappUrl(message, customNumber = SITE_CONFIG.whatsappNumber) {
  const clean = String(customNumber).replace(/[^\d]/g, '');
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderStars(note) {
  const full = Math.floor(note);
  const half = note - full >= 0.4;
  let html = '<span class="inline-flex items-center gap-0.5 text-amber-500" aria-label="Note">';
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      html += '<svg class="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>';
    } else if (i === full && half) {
      html += '<svg class="w-4 h-4 fill-current opacity-70" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>';
    } else {
      html += '<svg class="w-4 h-4 text-slate-300 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>';
    }
  }
  html += '</span>';
  return html;
}

function getDisponibiliteBadge(dispo) {
  if (dispo === 'Disponible') {
    return '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Disponible</span>';
  }
  if (dispo === 'En mission') {
    return '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>En mission</span>';
  }
  return '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200"><span class="w-1.5 h-1.5 rounded-full bg-sky-500"></span>Sur RDV</span>';
}

// Visuels SVG haute qualité pour les œuvres du portfolio (zéro lien cassé)
function renderPortfolioArtwork(item) {
  if (item.dataUrl) {
    return `<img src="${item.dataUrl}" alt="${escapeHtml(item.titre)}" class="w-full h-full object-cover" />`;
  }
  const [c1, c2, c3] = item.palette || ['#c2410c', '#fef3c7', '#0f172a'];
  const v = item.variant || 0;
  if (v === 0) {
    return `
      <svg viewBox="0 0 400 260" class="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="${c2}"/>
        <path d="M0 180 Q100 120 200 175 T400 150 L400 260 L0 260 Z" fill="${c1}" opacity="0.9"/>
        <circle cx="310" cy="70" r="38" fill="${c3}" opacity="0.85"/>
        <rect x="42" y="42" width="130" height="160" rx="12" fill="#ffffff" opacity="0.35"/>
        <path d="M60 170 L110 90 L160 170 Z" fill="${c3}" opacity="0.7"/>
      </svg>`;
  }
  if (v === 1) {
    return `
      <svg viewBox="0 0 400 260" class="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="${c1}"/>
        <circle cx="110" cy="130" r="85" fill="${c2}" opacity="0.9"/>
        <rect x="200" y="35" width="160" height="190" rx="18" fill="${c3}" opacity="0.85"/>
        <path d="M220 180 L280 80 L340 180" stroke="${c2}" stroke-width="10" fill="none" stroke-linecap="round"/>
      </svg>`;
  }
  if (v === 2) {
    return `
      <svg viewBox="0 0 400 260" class="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="${c3}"/>
        <rect x="24" y="24" width="352" height="212" rx="16" fill="${c2}"/>
        <path d="M24 140 C120 90, 260 200, 376 110 L376 236 L24 236 Z" fill="${c1}"/>
        <circle cx="130" cy="88" r="26" fill="${c1}" opacity="0.75"/>
      </svg>`;
  }
  return `
    <svg viewBox="0 0 400 260" class="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="260" fill="${c2}"/>
      <rect x="0" y="0" width="200" height="260" fill="${c1}" opacity="0.88"/>
      <circle cx="200" cy="130" r="68" fill="${c3}"/>
      <circle cx="200" cy="130" r="34" fill="${c2}"/>
      <path d="M40 210 H360" stroke="${c3}" stroke-width="6" stroke-dasharray="14 10"/>
    </svg>`;
}

// Visuels SVG propres pour les 15 produits e-commerce selon catégorie
function renderProductVisual(product) {
  const hex = product.colorHex || '#c2410c';
  if (product.categorie === 'peinture') {
    return `
      <svg viewBox="0 0 240 180" class="w-full h-44" xmlns="http://www.w3.org/2000/svg">
        <rect width="240" height="180" rx="12" fill="#f8fafc"/>
        <circle cx="175" cy="52" r="34" fill="${hex}" opacity="0.22"/>
        <ellipse cx="120" cy="144" rx="52" ry="12" fill="#cbd5e1"/>
        <path d="M74 56 H166 L158 140 C158 146 141 151 120 151 C99 151 82 146 82 140 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
        <rect x="78" y="76" width="84" height="44" rx="4" fill="${hex}"/>
        <ellipse cx="120" cy="56" rx="46" ry="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
        <path d="M74 62 C64 80, 64 102, 76 112" stroke="#64748b" stroke-width="3" fill="none" stroke-linecap="round"/>
        <rect x="92" y="88" width="56" height="8" rx="4" fill="#ffffff" opacity="0.85"/>
        <rect x="98" y="102" width="44" height="6" rx="3" fill="#ffffff" opacity="0.65"/>
      </svg>`;
  }
  if (product.categorie === 'colorants') {
    return `
      <svg viewBox="0 0 240 180" class="w-full h-44" xmlns="http://www.w3.org/2000/svg">
        <rect width="240" height="180" rx="12" fill="#fffbeb"/>
        <circle cx="70" cy="126" r="24" fill="${hex}" opacity="0.25"/>
        <circle cx="170" cy="54" r="20" fill="${hex}" opacity="0.2"/>
        <rect x="95" y="48" width="50" height="92" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>
        <rect x="108" y="30" width="24" height="18" rx="4" fill="#1e293b"/>
        <rect x="101" y="72" width="38" height="52" rx="6" fill="${hex}"/>
        <circle cx="120" cy="98" r="10" fill="#ffffff" opacity="0.4"/>
      </svg>`;
  }
  if (product.categorie === 'fissures') {
    return `
      <svg viewBox="0 0 240 180" class="w-full h-44" xmlns="http://www.w3.org/2000/svg">
        <rect width="240" height="180" rx="12" fill="#f1f5f9"/>
        <path d="M55 30 L75 68 L62 96 L82 138" stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round"/>
        <rect x="96" y="48" width="76" height="92" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
        <rect x="106" y="72" width="56" height="36" rx="4" fill="${hex}"/>
        <path d="M108 118 H160" stroke="#0f766e" stroke-width="5" stroke-linecap="round"/>
      </svg>`;
  }
  // outils
  return `
    <svg viewBox="0 0 240 180" class="w-full h-44" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="180" rx="12" fill="#fff7ed"/>
      <rect x="64" y="44" width="84" height="30" rx="10" fill="${hex}"/>
      <path d="M148 59 H168 V88 L120 105 V142" stroke="#475569" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="112" y="122" width="16" height="32" rx="6" fill="#0f172a"/>
    </svg>`;
}

// Génération et téléchargement d'un véritable fichier document/PDF simple côté client
function downloadArtisanDocument(docItem, artisanName) {
  const text = `${docItem.titre}\nArtisan : ${artisanName}\nDate : ${docItem.date}\nPlateforme : PEINTRE ACTU SERVICE (Côte d'Ivoire)\n\n${docItem.docContent || docItem.description}`;
  // Création d'un PDF minimal valide (1 page A4) pour un vrai téléchargement .pdf
  const safeLines = text
    .replace(/[^\x20-\x7E\n]/g, (ch) => {
      const map = { 'é': 'e', 'è': 'e', 'ê': 'e', 'à': 'a', 'â': 'a', 'î': 'i', 'ô': 'o', 'û': 'u', 'ç': 'c', 'É': 'E', 'À': 'A', '’': "'", '—': '-', '²': '2' };
      return map[ch] || ' ';
    })
    .split('\n');

  let contentStream = 'BT /F1 12 Tf 50 770 Td 18 TL\n';
  safeLines.forEach((line, idx) => {
    const escaped = line.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    contentStream += idx === 0 ? `(${escaped}) Tj\n` : `T* (${escaped}) Tj\n`;
  });
  contentStream += 'ET';

  const pdf = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length ${contentStream.length} >> stream
${contentStream}
endstream endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000${String(290 + contentStream.length).padStart(3, '0')} 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
${360 + contentStream.length}
%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${docItem.titre.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const colors = {
    success: 'bg-emerald-700 text-white',
    warning: 'bg-amber-600 text-white',
    error: 'bg-rose-700 text-white',
    info: 'bg-slate-900 text-white'
  };
  const el = document.createElement('div');
  el.className = `px-4 py-3 rounded-xl shadow-xl text-sm font-medium flex items-center gap-2.5 animate-fade-up ${colors[type] || colors.info}`;
  el.innerHTML = `<span>${escapeHtml(message)}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 3400);
}

function openModal(title, bodyHtml, maxWidth = 'max-w-lg') {
  const overlay = document.getElementById('app-modal');
  const box = document.getElementById('app-modal-box');
  const titleEl = document.getElementById('app-modal-title');
  const bodyEl = document.getElementById('app-modal-body');
  if (!overlay || !box || !titleEl || !bodyEl) return;

  box.className = `bg-white rounded-2xl shadow-2xl w-full ${maxWidth} max-h-[90vh] flex flex-col overflow-hidden animate-fade-up`;
  titleEl.textContent = title;
  bodyEl.innerHTML = bodyHtml;
  overlay.classList.remove('hidden');
  overlay.classList.add('flex');
  if (window.lucide) window.lucide.createIcons();
}

function closeModal() {
  const overlay = document.getElementById('app-modal');
  if (!overlay) return;
  overlay.classList.add('hidden');
  overlay.classList.remove('flex');
}
