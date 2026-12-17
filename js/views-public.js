// Vues publiques : Accueil, Annuaire (Liste + Carte), Profil Public Peintre, À propos, CGU/CGV, Contact

let leafletMapInstance = null;

function renderArtisanCard(artisan) {
  const specs = artisan.specialites
    .slice(0, 3)
    .map(
      (s) =>
        `<span class="px-2 py-0.5 rounded-md bg-brand-50 text-brand-800 border border-brand-100 text-[11px] font-semibold">${escapeHtml(s)}</span>`
    )
    .join('');
  return `
    <article class="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition overflow-hidden flex flex-col">
      <div class="p-5 flex-1">
        <div class="flex items-start gap-3.5">
          <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-extrabold text-lg shrink-0 shadow-sm" style="background:${artisan.avatarBg}">
            ${escapeHtml(artisan.initials)}
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-bold text-slate-900 truncate text-base">${escapeHtml(artisan.nom_prenoms)}</h3>
              <span class="inline-flex items-center gap-1 text-xs font-bold text-amber-600 shrink-0">
                ★ ${artisan.note_moyenne.toFixed(1)}
              </span>
            </div>
            <p class="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
              <i data-lucide="map-pin" class="w-3.5 h-3.5 text-brand-600 shrink-0"></i>
              <span class="truncate">${escapeHtml(artisan.ville)} — ${escapeHtml(artisan.commune)}</span>
            </p>
            <div class="mt-2">${getDisponibiliteBadge(artisan.disponibilite)}</div>
          </div>
        </div>
        <div class="mt-3.5 flex flex-wrap gap-1.5">${specs}</div>
        <p class="mt-3 text-xs text-slate-600 line-clamp-2 leading-relaxed">${escapeHtml(artisan.bio)}</p>
      </div>
      <div class="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
        <div>
          <span class="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Tarif indicatif</span>
          <span class="text-xs font-bold text-slate-800">${formatFcfa(artisan.tarif_jour)} / jour</span>
        </div>
        <a href="#artisan/${artisan.id}" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-brand-700 text-white text-xs font-bold transition">
          <span>Voir profil</span>
          <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
        </a>
      </div>
    </article>
  `;
}

// 1. ACCUEIL
function renderHomeView(root, navigate, directoryFilters) {
  const artisans = store.getApprovedArtisans();
  const featured = artisans.filter((a) => a.featured).slice(0, 4);
  const jobs = store.getApprovedJobs().slice(0, 3);
  const products = store.state.products.slice(0, 4);

  root.innerHTML = `
    <!-- HERO -->
    <section class="bg-atelier-pattern text-white relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-5">
          <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-bold tracking-wide">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            Plateforme N°1 des Peintres & Artisans en Côte d’Ivoire
          </span>
          <h1 class="font-display text-3xl sm:text-5xl font-bold leading-tight text-white">
            Trouvez le meilleur peintre en Côte d’Ivoire
          </h1>
          <p class="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Peintres bâtiment, décorateurs muraux, sérigraphes, carrossiers et artistes plasticiens vérifiés à Abidjan, Bouaké, Yamoussoukro et partout en Côte d’Ivoire.
          </p>
          <div class="flex flex-wrap gap-3 pt-1">
            <a href="#compte" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm shadow-lg transition">
              <i data-lucide="user-plus" class="w-4 h-4"></i>
              <span>Devenir artisan</span>
            </a>
            <a href="#peintres" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition">
              <i data-lucide="search" class="w-4 h-4"></i>
              <span>Explorer l’annuaire (${artisans.length})</span>
            </a>
          </div>

          <!-- RECHERCHE RAPIDE -->
          <form id="home-quick-search" class="mt-4 bg-white rounded-2xl p-3 shadow-xl grid grid-cols-1 sm:grid-cols-12 gap-2.5 text-slate-800">
            <div class="sm:col-span-5">
              <label class="block text-[11px] font-bold uppercase text-slate-400 px-2">Spécialité / Métier</label>
              <select name="specialite" class="w-full px-2 py-1.5 text-sm font-semibold bg-transparent focus:outline-none">
                <option value="">Toutes les spécialités</option>
                ${SPECIALTIES.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('')}
              </select>
            </div>
            <div class="sm:col-span-4 border-t sm:border-t-0 sm:border-l border-slate-200 pt-2 sm:pt-0 sm:pl-2">
              <label class="block text-[11px] font-bold uppercase text-slate-400 px-2">Ville</label>
              <select name="ville" class="w-full px-2 py-1.5 text-sm font-semibold bg-transparent focus:outline-none">
                <option value="">Toute la Côte d’Ivoire</option>
                ${CITIES.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
              </select>
            </div>
            <div class="sm:col-span-3 flex items-center">
              <button type="submit" class="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-brand-700 text-white font-bold text-sm transition flex items-center justify-center gap-1.5">
                <i data-lucide="search" class="w-4 h-4"></i>
                <span>Rechercher</span>
              </button>
            </div>
          </form>
        </div>

        <div class="lg:col-span-5">
          <div class="relative rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-slate-800">
            <img src="assets/hero-peintre.jpg" alt="Peintres et décorateurs en Côte d'Ivoire" class="w-full h-64 sm:h-80 object-cover" onerror="this.style.display='none'" />
            <div class="p-4 bg-gradient-to-t from-slate-950/90 via-slate-900/70 to-transparent sm:absolute sm:inset-x-0 sm:bottom-0 flex items-center justify-between gap-3">
              <div>
                <p class="text-xs font-bold text-amber-300 uppercase tracking-wider">Profils Modérés & Vérifiés</p>
                <p class="text-sm font-semibold text-white">Contact direct WhatsApp & devis rapides</p>
              </div>
              <span class="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold shrink-0">100% Mobile</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- STATS RAPIDES -->
    <section class="max-w-7xl mx-auto px-4 -mt-5 relative z-10">
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div>
          <p class="text-2xl font-extrabold text-brand-700">${artisans.length}</p>
          <p class="text-xs text-slate-500 font-medium">Artisans qualifiés</p>
        </div>
        <div>
          <p class="text-2xl font-extrabold text-slate-900">9</p>
          <p class="text-xs text-slate-500 font-medium">Spécialités métiers</p>
        </div>
        <div>
          <p class="text-2xl font-extrabold text-emerald-700">${store.getApprovedJobs().length}</p>
          <p class="text-xs text-slate-500 font-medium">Chantiers & Emplois</p>
        </div>
        <div>
          <p class="text-2xl font-extrabold text-amber-600">${store.state.products.length}</p>
          <p class="text-xs text-slate-500 font-medium">Produits Boutique</p>
        </div>
      </div>
    </section>

    <!-- ARTISANS EN VEDETTE -->
    <section class="max-w-7xl mx-auto px-4 mt-12">
      <div class="flex flex-wrap items-end justify-between gap-3 mb-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-brand-700">Talents vérifiés</span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Artisans en vedette</h2>
        </div>
        <a href="#peintres" class="text-sm font-bold text-brand-700 hover:text-brand-800 inline-flex items-center gap-1">
          <span>Tout l’annuaire</span>
          <i data-lucide="chevron-right" class="w-4 h-4"></i>
        </a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${featured.map(renderArtisanCard).join('')}
      </div>
    </section>

    <!-- DERNIÈRES OFFRES D'EMPLOI -->
    <section class="max-w-7xl mx-auto px-4 mt-14">
      <div class="flex flex-wrap items-end justify-between gap-3 mb-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-700">Opportunités chantiers & ateliers</span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Dernières offres d’emploi</h2>
        </div>
        <a href="#emplois" class="text-sm font-bold text-brand-700 hover:text-brand-800 inline-flex items-center gap-1">
          <span>Voir toutes les offres</span>
          <i data-lucide="chevron-right" class="w-4 h-4"></i>
        </a>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        ${jobs
          .map(
            (job) => `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">${escapeHtml(job.contrat)}</span>
                <span class="text-xs text-slate-500 font-medium">${escapeHtml(job.ville)}</span>
              </div>
              <h3 class="font-bold text-slate-900 text-base leading-snug">${escapeHtml(job.titre)}</h3>
              <p class="text-xs font-semibold text-brand-700 mt-1">${escapeHtml(job.entreprise)}</p>
              <p class="text-xs text-slate-600 mt-2.5 line-clamp-2">${escapeHtml(job.description)}</p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <span class="text-xs font-extrabold text-emerald-700">${escapeHtml(job.salaire)}</span>
              <a href="#emplois" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-brand-700 text-white text-xs font-bold transition">Postuler (2 000 F)</a>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </section>

    <!-- PRODUITS PHARES DE LA BOUTIQUE -->
    <section class="max-w-7xl mx-auto px-4 mt-14">
      <div class="flex flex-wrap items-end justify-between gap-3 mb-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-brand-700">Qualité chantier & décoration</span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Produits phares de la boutique</h2>
        </div>
        <a href="#boutique" class="text-sm font-bold text-brand-700 hover:text-brand-800 inline-flex items-center gap-1">
          <span>Visiter la boutique (15)</span>
          <i data-lucide="chevron-right" class="w-4 h-4"></i>
        </a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${products
          .map(
            (prod) => `
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-md transition flex flex-col">
            <div class="rounded-xl overflow-hidden bg-slate-50 mb-3">${renderProductVisual(prod)}</div>
            <h3 class="font-bold text-slate-900 text-sm line-clamp-2 flex-1">${escapeHtml(prod.nom)}</h3>
            <p class="text-xs text-slate-500 mt-1">${escapeHtml(prod.format)} • Stock: ${prod.stock}</p>
            <div class="mt-3 flex items-center justify-between gap-2">
              <span class="font-extrabold text-brand-700 text-sm">${formatFcfa(prod.prix)}</span>
              <button data-quick-add="${prod.id}" type="button" class="px-3 py-1.5 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold transition">
                + Panier
              </button>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </section>
  `;

  document.getElementById('home-quick-search')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    directoryFilters.specialite = fd.get('specialite') || '';
    directoryFilters.ville = fd.get('ville') || '';
    navigate('peintres');
  });

  root.querySelectorAll('[data-quick-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.addToCart(btn.dataset.quickAdd, 1);
      showToast('Produit ajouté au panier !');
    });
  });
}

// 2. ANNUAIRE DES PEINTRES (FILTRES + LISTE + CARTE)
function renderDirectoryView(root, directoryFilters) {
  const allApproved = store.getApprovedArtisans();

  const applyFilters = () => {
    return allApproved.filter((a) => {
      if (directoryFilters.specialite && !a.specialites.includes(directoryFilters.specialite)) return false;
      if (directoryFilters.ville && a.ville !== directoryFilters.ville) return false;
      if (directoryFilters.disponibilite && a.disponibilite !== directoryFilters.disponibilite) return false;
      if (directoryFilters.minNote && a.note_moyenne < Number(directoryFilters.minNote)) return false;
      if (directoryFilters.query) {
        const q = directoryFilters.query.toLowerCase();
        const hay = `${a.nom_prenoms} ${a.ville} ${a.commune} ${a.specialites.join(' ')} ${a.bio}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  const filtered = applyFilters();

  root.innerHTML = `
    <section class="max-w-7xl mx-auto px-4 py-8">
      <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-bold text-slate-900">Annuaire des Peintres & Artisans</h1>
          <p class="text-sm text-slate-600 mt-1">Découvrez ${filtered.length} artisan(s) vérifié(s) partout en Côte d’Ivoire.</p>
        </div>
        <!-- Switch Liste / Carte -->
        <div class="inline-flex rounded-xl bg-slate-200/70 p-1">
          <button id="view-list-btn" type="button" class="px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${directoryFilters.viewMode !== 'map' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}">
            <i data-lucide="layout-grid" class="w-4 h-4"></i>
            <span>Vue Liste</span>
          </button>
          <button id="view-map-btn" type="button" class="px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${directoryFilters.viewMode === 'map' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}">
            <i data-lucide="map" class="w-4 h-4"></i>
            <span>Vue Carte</span>
          </button>
        </div>
      </div>

      <!-- Barre de Filtres -->
      <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <div class="lg:col-span-2">
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Recherche nom ou commune</label>
          <input id="dir-query" type="text" value="${escapeHtml(directoryFilters.query || '')}" placeholder="Ex: Marie Koné, Cocody..." class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Spécialité</label>
          <select id="dir-spec" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
            <option value="">Toutes</option>
            ${SPECIALTIES.map((s) => `<option value="${escapeHtml(s)}" ${directoryFilters.specialite === s ? 'selected' : ''}>${escapeHtml(s)}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Ville</label>
          <select id="dir-city" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
            <option value="">Toutes</option>
            ${CITIES.map((c) => `<option value="${escapeHtml(c)}" ${directoryFilters.ville === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Note minimum</label>
          <select id="dir-note" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
            <option value="">Toutes notes</option>
            <option value="4.5" ${directoryFilters.minNote === '4.5' ? 'selected' : ''}>4.5 ★ et plus</option>
            <option value="4.8" ${directoryFilters.minNote === '4.8' ? 'selected' : ''}>4.8 ★ et plus</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Disponibilité</label>
          <select id="dir-dispo" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
            <option value="">Toutes</option>
            <option value="Disponible" ${directoryFilters.disponibilite === 'Disponible' ? 'selected' : ''}>Disponible</option>
            <option value="Sur RDV" ${directoryFilters.disponibilite === 'Sur RDV' ? 'selected' : ''}>Sur RDV</option>
            <option value="En mission" ${directoryFilters.disponibilite === 'En mission' ? 'selected' : ''}>En mission</option>
          </select>
        </div>
      </div>

      ${
        directoryFilters.viewMode === 'map'
          ? `
            <div class="bg-white rounded-2xl border border-slate-200 p-3 shadow-xs">
              <div id="artisans-map" class="w-full rounded-xl bg-slate-100 overflow-hidden"></div>
              <p class="text-xs text-slate-500 mt-2.5 px-1">Cliquez sur un marqueur pour voir les spécialités, la note et accéder au profil complet de l’artisan.</p>
            </div>
          `
          : filtered.length === 0
            ? `
              <div class="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                <p class="font-bold text-slate-800 text-lg">Aucun artisan ne correspond à ces filtres</p>
                <p class="text-sm text-slate-500 mt-1">Essayez d’élargir la ville ou la spécialité.</p>
                <button id="dir-reset-btn" type="button" class="mt-4 px-4 py-2 rounded-xl bg-brand-700 text-white text-sm font-bold">Réinitialiser les filtres</button>
              </div>
            `
            : `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">${filtered.map(renderArtisanCard).join('')}</div>`
      }
    </section>
  `;

  // Bind filtres
  const rerender = () => renderDirectoryView(root, directoryFilters);
  document.getElementById('dir-query')?.addEventListener('input', (e) => {
    directoryFilters.query = e.target.value;
    rerender();
    const input = document.getElementById('dir-query');
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  });
  document.getElementById('dir-spec')?.addEventListener('change', (e) => {
    directoryFilters.specialite = e.target.value;
    rerender();
  });
  document.getElementById('dir-city')?.addEventListener('change', (e) => {
    directoryFilters.ville = e.target.value;
    rerender();
  });
  document.getElementById('dir-note')?.addEventListener('change', (e) => {
    directoryFilters.minNote = e.target.value;
    rerender();
  });
  document.getElementById('dir-dispo')?.addEventListener('change', (e) => {
    directoryFilters.disponibilite = e.target.value;
    rerender();
  });
  document.getElementById('dir-reset-btn')?.addEventListener('click', () => {
    directoryFilters.specialite = '';
    directoryFilters.ville = '';
    directoryFilters.minNote = '';
    directoryFilters.disponibilite = '';
    directoryFilters.query = '';
    rerender();
  });

  document.getElementById('view-list-btn')?.addEventListener('click', () => {
    directoryFilters.viewMode = 'list';
    rerender();
  });
  document.getElementById('view-map-btn')?.addEventListener('click', () => {
    directoryFilters.viewMode = 'map';
    rerender();
  });

  if (directoryFilters.viewMode === 'map') {
    initDirectoryMap(filtered);
  }
  if (window.lucide) window.lucide.createIcons();
}

function initDirectoryMap(artisans) {
  const mapEl = document.getElementById('artisans-map');
  if (!mapEl) return;

  if (leafletMapInstance) {
    leafletMapInstance.remove();
    leafletMapInstance = null;
  }

  if (typeof window.L === 'undefined') {
    // Fallback propre si Leaflet ne charge pas
    mapEl.innerHTML = `
      <div class="p-6 bg-slate-50 text-center">
        <p class="font-bold text-slate-800 mb-3">Carte interactive des artisans (Côte d’Ivoire)</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          ${artisans
            .map(
              (a) => `
            <a href="#artisan/${a.id}" class="p-3 rounded-xl bg-white border border-slate-200 hover:border-brand-500 flex items-center justify-between">
              <div>
                <p class="font-bold text-sm text-slate-900">${escapeHtml(a.nom_prenoms)}</p>
                <p class="text-xs text-slate-500">${escapeHtml(a.ville)} — ${escapeHtml(a.commune)}</p>
              </div>
              <span class="text-xs font-bold text-amber-600">★ ${a.note_moyenne}</span>
            </a>`
            )
            .join('')}
        </div>
      </div>`;
    return;
  }

  const map = window.L.map('artisans-map').setView([6.2, -4.6], 7);
  leafletMapInstance = map;

  window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
  }).addTo(map);

  const bounds = [];
  artisans.forEach((a) => {
    const marker = window.L.marker([a.lat, a.lng]).addTo(map);
    bounds.push([a.lat, a.lng]);
    marker.bindPopup(`
      <div style="min-width:190px;font-family:sans-serif">
        <strong style="font-size:14px;color:#0f172a">${escapeHtml(a.nom_prenoms)}</strong><br/>
        <span style="font-size:12px;color:#64748b">${escapeHtml(a.ville)} — ${escapeHtml(a.commune)}</span><br/>
        <span style="font-size:12px;color:#d97706;font-weight:bold">★ ${a.note_moyenne.toFixed(1)}</span> •
        <span style="font-size:12px;color:#059669;font-weight:bold">${escapeHtml(a.disponibilite)}</span><br/>
        <div style="margin-top:6px;font-size:11px;color:#334155">${escapeHtml(a.specialites.join(', '))}</div>
        <a href="#artisan/${a.id}" style="display:inline-block;margin-top:8px;padding:6px 10px;background:#c2410c;color:#fff;border-radius:8px;font-size:12px;font-weight:bold;text-decoration:none">Voir profil</a>
      </div>
    `);
  });

  if (bounds.length > 0) {
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
  }
}

// 3. PROFIL PUBLIC PEINTRE
function renderArtisanProfileView(root, artisanId) {
  const artisan = store.getArtisanById(artisanId);
  if (!artisan) {
    root.innerHTML = `
      <div class="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 class="font-bold text-2xl text-slate-900">Profil introuvable</h1>
        <a href="#peintres" class="mt-4 inline-block px-5 py-2.5 rounded-xl bg-brand-700 text-white font-bold text-sm">Retour à l’annuaire</a>
      </div>`;
    return;
  }

  // Incrément vues une fois par affichage
  artisan.vues_profil = (artisan.vues_profil || 0) + 1;

  const images = artisan.portfolio.filter((p) => p.type === 'image');
  const videos = artisan.portfolio.filter((p) => p.type === 'video');
  const docs = artisan.portfolio.filter((p) => p.type === 'document');
  const reviews = store.getApprovedReviewsForArtisan(artisan.id);

  const waMessage = `Bonjour ${artisan.nom_prenoms}, j'ai vu votre profil sur PEINTRE ACTU SERVICE (${artisan.ville}) et je souhaite discuter d'un projet.`;
  const waHref = buildWhatsappUrl(waMessage, artisan.whatsappAutorise ? artisan.tel : SITE_CONFIG.whatsappNumber);

  root.innerHTML = `
    <section class="max-w-6xl mx-auto px-4 py-8">
      <a href="#peintres" class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-brand-700 mb-5">
        <i data-lucide="arrow-left" class="w-4 h-4"></i>
        <span>Retour à l’annuaire</span>
      </a>

      <!-- EN-TÊTE PROFIL -->
      <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="flex items-start gap-4">
            <div class="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-extrabold text-2xl shrink-0 shadow-md" style="background:${artisan.avatarBg}">
              ${escapeHtml(artisan.initials)}
            </div>
            <div>
              <div class="flex flex-wrap items-center gap-2.5">
                <h1 class="font-display text-2xl sm:text-3xl font-bold text-slate-900">${escapeHtml(artisan.nom_prenoms)}</h1>
                ${getDisponibiliteBadge(artisan.disponibilite)}
              </div>
              <p class="text-sm text-slate-600 flex items-center gap-1.5 mt-1">
                <i data-lucide="map-pin" class="w-4 h-4 text-brand-700"></i>
                <span>${escapeHtml(artisan.ville)} — ${escapeHtml(artisan.commune)}</span>
              </p>
              <div class="flex flex-wrap items-center gap-3 mt-2.5">
                <div class="inline-flex items-center gap-1.5">
                  ${renderStars(artisan.note_moyenne)}
                  <span class="text-sm font-bold text-slate-800">${artisan.note_moyenne.toFixed(1)}</span>
                  <span class="text-xs text-slate-500">(${reviews.length} avis)</span>
                </div>
                <span class="text-slate-300">•</span>
                <span class="text-xs font-semibold text-slate-600">${artisan.experienceAns} ans d’expérience</span>
                <span class="text-slate-300">•</span>
                <span class="text-xs font-bold text-brand-700">${formatFcfa(artisan.tarif_jour)} / jour</span>
              </div>
              <div class="flex flex-wrap gap-1.5 mt-3">
                ${artisan.specialites
                  .map(
                    (s) =>
                      `<span class="px-2.5 py-1 rounded-lg bg-brand-50 text-brand-800 border border-brand-100 text-xs font-semibold">${escapeHtml(s)}</span>`
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <!-- COORDONNÉES & CTA -->
          <div class="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
            ${
              artisan.whatsappAutorise
                ? `<a href="${waHref}" target="_blank" rel="noopener" class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition">
                    <i data-lucide="message-circle" class="w-4 h-4"></i>
                    <span>Contacter sur WhatsApp</span>
                  </a>`
                : `<span class="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold text-center">WhatsApp masqué par l’artisan</span>`
            }
            <a href="mailto:${escapeHtml(artisan.email)}?subject=${encodeURIComponent('Demande de devis via PEINTRE ACTU SERVICE')}" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-sm transition">
              <i data-lucide="mail" class="w-4 h-4 text-brand-700"></i>
              <span>Envoyer un email</span>
            </a>
          </div>
        </div>

        <!-- À PROPOS -->
        <div class="mt-6 pt-5 border-t border-slate-100">
          <h2 class="font-bold text-sm uppercase tracking-wider text-slate-400 mb-2">À propos</h2>
          <p class="text-sm sm:text-base text-slate-700 leading-relaxed">${escapeHtml(artisan.bio)}</p>
        </div>
      </div>

      <!-- MES ŒUVRES (3 ONGLETS) -->
      <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs mt-6">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 class="font-display text-xl sm:text-2xl font-bold text-slate-900">Mes Œuvres & Réalisations</h2>
          <div class="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-bold">
            <button data-pf-tab="images" type="button" class="pf-tab px-3.5 py-2 rounded-lg bg-white text-slate-900 shadow-xs">Images (${images.length})</button>
            <button data-pf-tab="videos" type="button" class="pf-tab px-3.5 py-2 rounded-lg text-slate-600">Vidéos (${videos.length})</button>
            <button data-pf-tab="docs" type="button" class="pf-tab px-3.5 py-2 rounded-lg text-slate-600">Documents (${docs.length})</button>
          </div>
        </div>

        <!-- Tab Images -->
        <div id="pf-panel-images" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${
            images.length
              ? images
                  .map(
                    (img) => `
              <div class="group rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 cursor-pointer" data-zoom-img="${img.id}">
                <div class="h-44 overflow-hidden">${renderPortfolioArtwork(img)}</div>
                <div class="p-3.5 bg-white">
                  <p class="font-bold text-sm text-slate-900 truncate">${escapeHtml(img.titre)}</p>
                  <p class="text-xs text-slate-500 mt-1 line-clamp-2">${escapeHtml(img.description)}</p>
                  <p class="text-[11px] text-slate-400 mt-1.5">${escapeHtml(img.date)}</p>
                </div>
              </div>`
                  )
                  .join('')
              : '<p class="text-sm text-slate-500 col-span-full py-6 text-center">Aucune photo ajoutée pour le moment.</p>'
          }
        </div>

        <!-- Tab Vidéos -->
        <div id="pf-panel-videos" class="hidden grid grid-cols-1 md:grid-cols-2 gap-5">
          ${
            videos.length
              ? videos
                  .map(
                    (vid) => `
              <div class="rounded-2xl border border-slate-200 overflow-hidden bg-slate-900 text-white">
                <div class="h-48 flex flex-col items-center justify-center p-6 text-center relative" style="background: linear-gradient(135deg, ${vid.previewColor || '#c2410c'}, #0f172a)">
                  <button type="button" data-play-video="${vid.id}" class="w-14 h-14 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-lg hover:scale-105 transition">
                    <i data-lucide="play" class="w-6 h-6 ml-0.5"></i>
                  </button>
                  <span class="mt-3 text-xs font-bold px-2.5 py-1 rounded-full bg-black/40">Timelapse / Démo • ${escapeHtml(vid.duration || '02:00')}</span>
                </div>
                <div class="p-4 bg-white text-slate-900">
                  <p class="font-bold text-sm">${escapeHtml(vid.titre)}</p>
                  <p class="text-xs text-slate-500 mt-1">${escapeHtml(vid.description)}</p>
                  <p class="text-[11px] text-slate-400 mt-1.5">${escapeHtml(vid.date)}</p>
                </div>
              </div>`
                  )
                  .join('')
              : '<p class="text-sm text-slate-500 col-span-full py-6 text-center">Aucune vidéo disponible.</p>'
          }
        </div>

        <!-- Tab Documents PDF -->
        <div id="pf-panel-docs" class="hidden space-y-3">
          ${
            docs.length
              ? docs
                  .map(
                    (doc) => `
              <div class="rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50">
                <div class="flex items-start gap-3">
                  <div class="w-11 h-11 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0 font-extrabold text-xs">PDF</div>
                  <div>
                    <p class="font-bold text-sm text-slate-900">${escapeHtml(doc.titre)}</p>
                    <p class="text-xs text-slate-500">${escapeHtml(doc.description)} • ${escapeHtml(doc.fileSize || '350 Ko')}</p>
                  </div>
                </div>
                <button type="button" data-download-doc="${doc.id}" class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-brand-700 text-white text-xs font-bold transition shrink-0">
                  <i data-lucide="download" class="w-4 h-4"></i>
                  <span>Télécharger PDF</span>
                </button>
              </div>`
                  )
                  .join('')
              : '<p class="text-sm text-slate-500 py-6 text-center">Aucun document PDF disponible.</p>'
          }
        </div>
      </div>

      <!-- AVIS CLIENTS -->
      <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7">
          <h2 class="font-display text-xl font-bold text-slate-900 mb-4">Avis clients vérifiés (${reviews.length})</h2>
          <div class="space-y-3.5">
            ${
              reviews.length
                ? reviews
                    .map(
                      (r) => `
                  <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-bold text-sm text-slate-900">${escapeHtml(r.auteur)}</span>
                      <span class="text-xs text-slate-400">${escapeHtml(r.date)}</span>
                    </div>
                    <div class="mt-1">${renderStars(r.note)}</div>
                    <p class="text-sm text-slate-700 mt-2">${escapeHtml(r.commentaire)}</p>
                  </div>`
                    )
                    .join('')
                : '<p class="text-sm text-slate-500">Aucun avis publié pour l’instant.</p>'
            }
          </div>
        </div>
        <div class="lg:col-span-5">
          <form id="review-form" class="p-5 rounded-2xl bg-brand-50/50 border border-brand-100 space-y-3">
            <h3 class="font-bold text-base text-slate-900">Laisser un avis</h3>
            <p class="text-xs text-slate-500">Chaque commentaire est vérifié par notre modération avant publication.</p>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Votre nom / entreprise</label>
              <input name="auteur" required placeholder="Ex: Kouamé Ange" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Note</label>
              <select name="note" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm">
                <option value="5">5 ★ — Excellent</option>
                <option value="4">4 ★ — Très bien</option>
                <option value="3">3 ★ — Satisfaisant</option>
                <option value="2">2 ★ — Moyen</option>
                <option value="1">1 ★ — Insuffisant</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Votre commentaire</label>
              <textarea name="commentaire" required rows="3" placeholder="Qualité du travail, ponctualité..." class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"></textarea>
            </div>
            <button type="submit" class="w-full py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm transition">
              Envoyer l’avis
            </button>
          </form>
        </div>
      </div>
    </section>
  `;

  // Onglets portfolio
  const tabs = root.querySelectorAll('.pf-tab');
  const panels = {
    images: document.getElementById('pf-panel-images'),
    videos: document.getElementById('pf-panel-videos'),
    docs: document.getElementById('pf-panel-docs')
  };
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.pfTab;
      tabs.forEach((t) => {
        t.className = 'pf-tab px-3.5 py-2 rounded-lg text-slate-600';
      });
      btn.className = 'pf-tab px-3.5 py-2 rounded-lg bg-white text-slate-900 shadow-xs';
      Object.entries(panels).forEach(([k, el]) => el?.classList.toggle('hidden', k !== target));
    });
  });

  // Zoom image
  root.querySelectorAll('[data-zoom-img]').forEach((card) => {
    card.addEventListener('click', () => {
      const item = images.find((i) => i.id === card.dataset.zoomImg);
      if (!item) return;
      openModal(
        item.titre,
        `
          <div class="rounded-2xl overflow-hidden mb-3">${renderPortfolioArtwork(item)}</div>
          <p class="text-sm text-slate-700">${escapeHtml(item.description)}</p>
          <p class="text-xs text-slate-400 mt-2">Réalisé le ${escapeHtml(item.date)}</p>
        `,
        'max-w-2xl'
      );
    });
  });

  // Aperçu vidéo
  root.querySelectorAll('[data-play-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const vid = videos.find((v) => v.id === btn.dataset.playVideo);
      if (!vid) return;
      openModal(
        vid.titre,
        `
          <div class="rounded-2xl p-6 text-white text-center space-y-3" style="background: linear-gradient(135deg, ${vid.previewColor || '#c2410c'}, #0f172a)">
            <i data-lucide="film" class="w-12 h-12 mx-auto text-amber-300"></i>
            <p class="font-bold text-base">${escapeHtml(vid.titre)}</p>
            <p class="text-xs text-slate-200">Aperçu lecteur vidéo chantier (${escapeHtml(vid.duration || '02:00')}) — Optimisé bas débit Mobile Côte d’Ivoire.</p>
          </div>
          <p class="text-sm text-slate-600 mt-4">${escapeHtml(vid.description)}</p>
        `
      );
    });
  });

  // Téléchargement PDF
  root.querySelectorAll('[data-download-doc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = docs.find((d) => d.id === btn.dataset.downloadDoc);
      if (!doc) return;
      downloadArtisanDocument(doc, artisan.nom_prenoms);
      showToast('Téléchargement du PDF lancé !');
    });
  });

  // Soumission avis
  document.getElementById('review-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    store.submitReview(artisan.id, fd.get('auteur'), fd.get('note'), fd.get('commentaire'));
    e.target.reset();
    showToast('Merci ! Votre avis a été envoyé pour modération par l’administrateur.', 'info');
  });

  if (window.lucide) window.lucide.createIcons();
}

// 4. PAGES LÉGALES & CONTACT
function renderStaticPage(root, route) {
  if (route === 'a-propos') {
    root.innerHTML = `
      <section class="max-w-4xl mx-auto px-4 py-10">
        <div class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-5">
          <span class="px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold">À propos</span>
          <h1 class="font-display text-3xl font-bold text-slate-900">PEINTRE ACTU SERVICE</h1>
          <p class="text-slate-700 leading-relaxed">
            <strong>PEINTRE ACTU SERVICE</strong> est la plateforme numérique de référence dédiée aux métiers de la peinture, de la décoration murale et des arts appliqués en Côte d’Ivoire.
          </p>
          <p class="text-slate-700 leading-relaxed">
            Conçue d’abord pour le smartphone (Mobile-First) afin de servir efficacement les artisans sur leurs chantiers à Abidjan, Bouaké, Yamoussoukro, San-Pédro et dans toutes les régions, la plateforme réunit un annuaire vérifié, un portail d’offres d’emploi sécurisé et une boutique d’outillage et peintures payables par Mobile Money en FCFA.
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <p class="font-bold text-slate-900">Modération humaine</p>
              <p class="text-xs text-slate-600 mt-1">Chaque profil artisan et chaque offre sont validés manuellement avant publication.</p>
            </div>
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <p class="font-bold text-slate-900">Paiements locaux</p>
              <p class="text-xs text-slate-600 mt-1">Intégration Wave, Orange Money et MTN MoMo en Francs CFA (XOF).</p>
            </div>
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <p class="font-bold text-slate-900">Contact direct</p>
              <p class="text-xs text-slate-600 mt-1">Mise en relation immédiate via WhatsApp au ${SITE_CONFIG.whatsappDisplay}.</p>
            </div>
          </div>
        </div>
      </section>
    `;
    return;
  }

  if (route === 'cgu') {
    root.innerHTML = `
      <section class="max-w-4xl mx-auto px-4 py-10">
        <div class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-5">
          <span class="px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold">Conditions Générales</span>
          <h1 class="font-display text-3xl font-bold text-slate-900">CGU / CGV — PEINTRE ACTU SERVICE</h1>
          <div class="space-y-4 text-sm text-slate-700 leading-relaxed">
            <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200">
              <h2 class="font-bold text-amber-950 text-base mb-1">Article 1 — Droit de candidature aux offres d’emploi (2 000 FCFA)</h2>
              <p>
                L’accès aux coordonnées directes de l’entreprise recruteuse et l’envoi de candidature sur une offre publiée sont soumis au règlement préalable de frais de mise en relation de <strong>2 000 FCFA (deux mille francs CFA)</strong> par offre via Mobile Money (Wave, Orange Money ou MTN MoMo). Ce paiement garantit le sérieux des candidatures et débloque immédiatement les contacts du recruteur. Les frais de mise en relation restent acquis à la plateforme une fois les coordonnées débloquées.
              </p>
            </div>
            <div>
              <h2 class="font-bold text-slate-900 text-base mb-1">Article 2 — Validation & Modération des comptes</h2>
              <p>Tout nouveau compte artisan reste en statut <em>en attente de validation</em> jusqu’à vérification par l’équipe d’administration. La taille maximale des images importées est limitée à 5 Mo.</p>
            </div>
            <div>
              <h2 class="font-bold text-slate-900 text-base mb-1">Article 3 — Protection des données (RGPD Côte d’Ivoire)</h2>
              <p>Lors de son inscription, l’artisan consent explicitement à l’affichage public de son nom, sa ville/commune, ses spécialités et ses œuvres sur l’annuaire PEINTRE ACTU SERVICE. Il peut à tout moment masquer son numéro WhatsApp ou demander la suppression de son profil via ${SITE_CONFIG.email}.</p>
            </div>
            <div>
              <h2 class="font-bold text-slate-900 text-base mb-1">Article 4 — Commandes Boutique E-commerce</h2>
              <p>Les prix sont exprimés en FCFA TTC. Les commandes réglées par Mobile Money font l’objet d’un suivi par numéro de référence unique.</p>
            </div>
          </div>
        </div>
      </section>
    `;
    return;
  }

  // Contact
  root.innerHTML = `
    <section class="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
        <div class="space-y-4">
          <span class="px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold">Support Côte d’Ivoire</span>
          <h1 class="font-display text-3xl font-bold">Contactez-nous</h1>
          <p class="text-sm text-slate-300 leading-relaxed">
            Besoin d’un devis peinture, d’assistance pour une candidature à 2 000 FCFA ou pour valider votre profil artisan ? Notre équipe répond 7j/7.
          </p>
          <div class="space-y-3 pt-2 text-sm">
            <a href="https://wa.me/${SITE_CONFIG.whatsappNumber}" target="_blank" rel="noopener" class="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition">
              <i data-lucide="message-circle" class="w-5 h-5 text-emerald-400"></i>
              <div>
                <p class="text-xs text-slate-400">WhatsApp Direct</p>
                <p class="font-bold">${SITE_CONFIG.whatsappDisplay}</p>
              </div>
            </a>
            <a href="mailto:${SITE_CONFIG.email}" class="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/15 transition">
              <i data-lucide="mail" class="w-5 h-5 text-amber-400"></i>
              <div>
                <p class="text-xs text-slate-400">Email Officiel</p>
                <p class="font-bold">${SITE_CONFIG.email}</p>
              </div>
            </a>
          </div>
        </div>
        <p class="text-xs text-slate-400 pt-6">Abidjan, Côte d’Ivoire • Service national</p>
      </div>
      <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <h2 class="font-bold text-xl text-slate-900 mb-4">Envoyer un message</h2>
        <form id="contact-page-form" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Nom & Prénoms</label>
              <input name="nom" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" placeholder="Votre nom" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Téléphone / WhatsApp</label>
              <input name="tel" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" placeholder="+225 07..." />
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Objet</label>
            <input name="objet" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" placeholder="Demande de devis, partenariat, support..." />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Message</label>
            <textarea name="message" required rows="4" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" placeholder="Décrivez votre besoin..."></textarea>
          </div>
          <div class="flex flex-wrap gap-3">
            <button type="submit" class="px-6 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm transition">
              Envoyer à ${SITE_CONFIG.email}
            </button>
            <a href="https://wa.me/${SITE_CONFIG.whatsappNumber}" target="_blank" rel="noopener" class="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition inline-flex items-center gap-2">
              <i data-lucide="message-circle" class="w-4 h-4"></i>
              <span>Discuter sur WhatsApp</span>
            </a>
          </div>
        </form>
      </div>
    </section>
  `;

  document.getElementById('contact-page-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast(`Message transmis avec succès à ${SITE_CONFIG.email} !`);
  });
}
