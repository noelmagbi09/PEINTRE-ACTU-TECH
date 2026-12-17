// Vues Offres d'emploi (avec tunnel paiement 2 000 FCFA) & Boutique E-commerce + Panier + Suivi commande

// --- OFFRES D'EMPLOI ---
function renderJobsView(root, jobFilters) {
  const allJobs = store.getApprovedJobs();
  const filtered = allJobs.filter((j) => {
    if (jobFilters.ville && j.ville !== jobFilters.ville) return false;
    if (jobFilters.contrat && j.contrat !== jobFilters.contrat) return false;
    if (jobFilters.minSalaire && j.salaireMin < Number(jobFilters.minSalaire)) return false;
    return true;
  });

  root.innerHTML = `
    <section class="max-w-7xl mx-auto px-4 py-8">
      <div class="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <span class="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">Espace Opportunités & Chantiers</span>
          <h1 class="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">Offres d’emploi & Missions</h1>
          <p class="text-sm text-slate-600 mt-1">
            Frais de mise en relation : <strong class="text-brand-700">2 000 FCFA</strong> par candidature via Mobile Money (Wave, Orange Money, MTN MoMo) pour débloquer les coordonnées directes de l’entreprise.
          </p>
        </div>
      </div>

      <!-- Filtres Offres -->
      <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Ville</label>
          <select id="job-filter-city" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
            <option value="">Toutes les villes</option>
            ${CITIES.map((c) => `<option value="${escapeHtml(c)}" ${jobFilters.ville === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Type de contrat</label>
          <select id="job-filter-contrat" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
            <option value="">Tous types</option>
            <option value="Mission / Chantier" ${jobFilters.contrat === 'Mission / Chantier' ? 'selected' : ''}>Mission / Chantier</option>
            <option value="Sous-traitance" ${jobFilters.contrat === 'Sous-traitance' ? 'selected' : ''}>Sous-traitance</option>
            <option value="CDD" ${jobFilters.contrat === 'CDD' ? 'selected' : ''}>CDD</option>
            <option value="CDI" ${jobFilters.contrat === 'CDI' ? 'selected' : ''}>CDI</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Rémunération minimum</label>
          <select id="job-filter-salary" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
            <option value="">Tous montants</option>
            <option value="200000" ${jobFilters.minSalaire === '200000' ? 'selected' : ''}>200 000 FCFA et +</option>
            <option value="350000" ${jobFilters.minSalaire === '350000' ? 'selected' : ''}>350 000 FCFA et +</option>
          </select>
        </div>
      </div>

      <!-- Liste des Offres -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        ${
          filtered.length
            ? filtered
                .map((job) => {
                  const unlocked = store.hasUnlockedJob(job.id);
                  return `
                <article class="bg-white rounded-2xl border ${unlocked ? 'border-emerald-300 ring-1 ring-emerald-200' : 'border-slate-200'} p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <div class="flex items-center gap-2">
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">${escapeHtml(job.contrat)}</span>
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">${escapeHtml(job.specialite)}</span>
                      </div>
                      ${
                        unlocked
                          ? '<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">Débloquée (2 000 F payés)</span>'
                          : ''
                      }
                    </div>
                    <h2 class="font-bold text-lg text-slate-900 leading-snug">${escapeHtml(job.titre)}</h2>
                    <p class="text-sm font-semibold text-brand-700 mt-1">${escapeHtml(job.entreprise)}</p>
                    <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 mt-2">
                      <span class="inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i>${escapeHtml(job.ville)} (${escapeHtml(job.commune)})</span>
                      <span class="inline-flex items-center gap-1"><i data-lucide="calendar" class="w-3.5 h-3.5"></i>Limite: ${escapeHtml(job.date_limite)}</span>
                    </div>
                    <p class="text-sm text-slate-600 mt-3 leading-relaxed">${escapeHtml(job.description)}</p>
                  </div>

                  ${
                    unlocked
                      ? `
                        <div class="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2 text-xs">
                          <p class="font-bold text-emerald-900 text-sm">Coordonnées Entreprise Débloquées</p>
                          <p><strong>Contact :</strong> ${escapeHtml(job.contactNom)}</p>
                          <p><strong>Téléphone / WhatsApp :</strong> <a href="tel:${escapeHtml(job.contactTel)}" class="text-emerald-700 font-bold underline">${escapeHtml(job.contactTel)}</a></p>
                          <p><strong>Email :</strong> ${escapeHtml(job.contactEmail)}</p>
                          <p><strong>Lieu :</strong> ${escapeHtml(job.adresseChantier)}</p>
                          <button type="button" data-send-msg="${job.id}" class="mt-2 w-full py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold transition">
                            Envoyer mon message de candidature
                          </button>
                        </div>
                      `
                      : `
                        <div class="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                          <div>
                            <span class="block text-[10px] uppercase font-bold text-slate-400">Rémunération</span>
                            <span class="text-sm font-extrabold text-emerald-700">${escapeHtml(job.salaire)}</span>
                          </div>
                          <button type="button" data-apply-job="${job.id}" class="px-4 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs sm:text-sm font-bold shadow-xs transition flex items-center gap-1.5">
                            <i data-lucide="lock-open" class="w-4 h-4"></i>
                            <span>Postuler (2 000 FCFA)</span>
                          </button>
                        </div>
                      `
                  }
                </article>`;
                })
                .join('')
            : '<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-600">Aucune offre ne correspond à vos critères.</div>'
        }
      </div>
    </section>
  `;

  const rerender = () => renderJobsView(root, jobFilters);
  document.getElementById('job-filter-city')?.addEventListener('change', (e) => {
    jobFilters.ville = e.target.value;
    rerender();
  });
  document.getElementById('job-filter-contrat')?.addEventListener('change', (e) => {
    jobFilters.contrat = e.target.value;
    rerender();
  });
  document.getElementById('job-filter-salary')?.addEventListener('change', (e) => {
    jobFilters.minSalaire = e.target.value;
    rerender();
  });

  // Popup Paiement 2 000 FCFA
  root.querySelectorAll('[data-apply-job]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const job = allJobs.find((j) => j.id === btn.dataset.applyJob);
      if (!job) return;
      openJobPaymentModal(job, () => rerender());
    });
  });

  // Formulaire message post-paiement
  root.querySelectorAll('[data-send-msg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const job = allJobs.find((j) => j.id === btn.dataset.sendMsg);
      if (!job) return;
      openModal(
        `Candidature — ${job.entreprise}`,
        `
          <form id="post-pay-cand-form" class="space-y-4">
            <p class="text-xs text-slate-600">Votre message sera transmis directement à <strong>${escapeHtml(job.contactNom)}</strong> (${escapeHtml(job.contactEmail)}).</p>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Votre message / Disponibilité</label>
              <textarea name="message" required rows="4" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" placeholder="Bonjour, je suis peintre expérimenté disponible immédiatement pour ce chantier..."></textarea>
            </div>
            <button type="submit" class="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm">
              Envoyer ma candidature
            </button>
          </form>
        `
      );
      document.getElementById('post-pay-cand-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        store.submitApplicationMessage(job.id, fd.get('message'));
        closeModal();
        showToast('Candidature envoyée à l’entreprise !');
      });
    });
  });

  if (window.lucide) window.lucide.createIcons();
}

function openJobPaymentModal(job, onSuccess) {
  openModal(
    'Paiement Candidature — 2 000 FCFA',
    `
      <div class="space-y-4">
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <p class="text-xs text-slate-500">Offre sélectionnée</p>
          <p class="font-bold text-sm text-slate-900">${escapeHtml(job.titre)}</p>
          <p class="text-xs text-brand-700 font-semibold">${escapeHtml(job.entreprise)} • ${escapeHtml(job.ville)}</p>
        </div>

        <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
          <span class="text-xs font-bold text-amber-900">Droit de candidature unique</span>
          <span class="text-lg font-extrabold text-brand-700">${formatFcfa(SITE_CONFIG.applicationFeeFcfa)}</span>
        </div>

        <form id="momo-job-pay-form" class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-2">Choisissez votre opérateur Mobile Money (CinetPay / FedaPay)</label>
            <div class="grid grid-cols-3 gap-2">
              <label class="cursor-pointer">
                <input type="radio" name="operateur" value="Wave" checked class="peer sr-only" />
                <div class="p-2.5 rounded-xl border-2 border-slate-200 peer-checked:border-sky-500 peer-checked:bg-sky-50 text-center text-xs font-extrabold text-slate-800">
                  Wave CI
                </div>
              </label>
              <label class="cursor-pointer">
                <input type="radio" name="operateur" value="Orange Money" class="peer sr-only" />
                <div class="p-2.5 rounded-xl border-2 border-slate-200 peer-checked:border-orange-500 peer-checked:bg-orange-50 text-center text-xs font-extrabold text-slate-800">
                  Orange Money
                </div>
              </label>
              <label class="cursor-pointer">
                <input type="radio" name="operateur" value="MTN MoMo" class="peer sr-only" />
                <div class="p-2.5 rounded-xl border-2 border-slate-200 peer-checked:border-amber-500 peer-checked:bg-amber-50 text-center text-xs font-extrabold text-slate-800">
                  MTN MoMo
                </div>
              </label>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Numéro Mobile Money (Côte d’Ivoire)</label>
            <input name="telephone" required pattern=".*\\d{8,}.*" placeholder="+225 07 48 12 33 90" value="+225 07 " class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold" />
          </div>

          <label class="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
            <input type="checkbox" required checked class="mt-0.5 rounded text-brand-700" />
            <span>J’accepte les <a href="#cgu" class="underline font-semibold text-brand-700">CGV</a> concernant les frais de 2 000 FCFA pour accéder aux coordonnées de l’entreprise.</span>
          </label>

          <button type="submit" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition">
            Confirmer et payer 2 000 FCFA
          </button>
        </form>
      </div>
    `
  );

  document.getElementById('momo-job-pay-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const app = store.payAndUnlockJob(job.id, fd.get('operateur'), fd.get('telephone'));
    closeModal();
    if (app) {
      showToast(`Paiement ${app.operateur} de 2 000 FCFA confirmé (${app.reference}) ! Coordonnées débloquées.`);
      onSuccess();
    }
  });
}

// --- BOUTIQUE E-COMMERCE ---
function renderShopView(root, shopState) {
  const products = store.state.products;
  const filtered = products.filter((p) => {
    if (shopState.categorie && p.categorie !== shopState.categorie) return false;
    if (shopState.query && !p.nom.toLowerCase().includes(shopState.query.toLowerCase())) return false;
    return true;
  });

  root.innerHTML = `
    <section class="max-w-7xl mx-auto px-4 py-8">
      <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <span class="px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold">E-commerce Côte d’Ivoire • Livraison chantier</span>
          <h1 class="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">Boutique Peinture & Outillage</h1>
        </div>
        <button id="shop-track-btn" type="button" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2">
          <i data-lucide="package-search" class="w-4 h-4"></i>
          <span>Suivre une commande (${store.state.orders.length})</span>
        </button>
      </div>

      <!-- Catégories + Recherche -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button data-cat="" type="button" class="cat-pill shrink-0 px-4 py-2 rounded-full text-xs font-bold transition ${!shopState.categorie ? 'bg-brand-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}">
            Tout (${products.length})
          </button>
          ${PRODUCT_CATEGORIES.map(
            (cat) => `
            <button data-cat="${cat.id}" type="button" class="cat-pill shrink-0 px-4 py-2 rounded-full text-xs font-bold transition ${shopState.categorie === cat.id ? 'bg-brand-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}">
              ${escapeHtml(cat.label)}
            </button>`
          ).join('')}
        </div>
        <input id="shop-search" type="text" value="${escapeHtml(shopState.query || '')}" placeholder="Rechercher un produit..." class="w-full md:w-64 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm" />
      </div>

      <!-- Grille Produits -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${filtered
          .map(
            (p) => `
          <article class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-md transition flex flex-col">
            <div class="relative rounded-xl overflow-hidden bg-slate-50 mb-3 cursor-pointer" data-prod-detail="${p.id}">
              ${renderProductVisual(p)}
              <span class="absolute top-2 right-2 px-2 py-0.5 rounded-md text-[10px] font-bold ${p.stock > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'}">
                ${p.stock > 0 ? `En stock (${p.stock})` : 'Rupture'}
              </span>
            </div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${escapeHtml(PRODUCT_CATEGORIES.find((c) => c.id === p.categorie)?.label || '')}</span>
            <h2 class="font-bold text-sm text-slate-900 mt-0.5 line-clamp-2 flex-1 cursor-pointer hover:text-brand-700" data-prod-detail="${p.id}">${escapeHtml(p.nom)}</h2>
            <p class="text-xs text-slate-500 mt-1">${escapeHtml(p.format)} • ${escapeHtml(p.rendement)}</p>
            <div class="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <span class="font-extrabold text-brand-700 text-base">${formatFcfa(p.prix)}</span>
              <button type="button" data-add-cart="${p.id}" ${p.stock <= 0 ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 disabled:bg-slate-300 text-white text-xs font-bold transition">
                + Ajouter
              </button>
            </div>
          </article>`
          )
          .join('')}
      </div>
    </section>
  `;

  const rerender = () => renderShopView(root, shopState);

  root.querySelectorAll('.cat-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      shopState.categorie = btn.dataset.cat;
      rerender();
    });
  });

  document.getElementById('shop-search')?.addEventListener('input', (e) => {
    shopState.query = e.target.value;
    rerender();
    const inp = document.getElementById('shop-search');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  });

  root.querySelectorAll('[data-add-cart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.addToCart(btn.dataset.addCart, 1);
      showToast('Produit ajouté au panier !');
    });
  });

  root.querySelectorAll('[data-prod-detail]').forEach((el) => {
    el.addEventListener('click', () => {
      const p = products.find((item) => item.id === el.dataset.prodDetail);
      if (!p) return;
      openModal(
        p.nom,
        `
          <div class="space-y-4">
            <div class="rounded-2xl overflow-hidden bg-slate-50">${renderProductVisual(p)}</div>
            <div class="flex items-center justify-between">
              <span class="text-xl font-extrabold text-brand-700">${formatFcfa(p.prix)}</span>
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700">Stock disponible : ${p.stock}</span>
            </div>
            <div class="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div><span class="text-slate-400 block">Conditionnement</span><strong>${escapeHtml(p.format)}</strong></div>
              <div><span class="text-slate-400 block">Rendement / Usage</span><strong>${escapeHtml(p.rendement)}</strong></div>
            </div>
            <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(p.description)}</p>
            <button id="modal-add-cart-btn" type="button" class="w-full py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm">
              Ajouter au panier — ${formatFcfa(p.prix)}
            </button>
          </div>
        `
      );
      document.getElementById('modal-add-cart-btn')?.addEventListener('click', () => {
        store.addToCart(p.id, 1);
        closeModal();
        showToast('Produit ajouté au panier !');
      });
    });
  });

  document.getElementById('shop-track-btn')?.addEventListener('click', () => {
    openOrderTrackingModal();
  });

  if (window.lucide) window.lucide.createIcons();
}

function openOrderTrackingModal(highlightOrderId = '') {
  const orders = store.state.orders;
  openModal(
    'Suivi de commandes Boutique',
    `
      <div class="space-y-4">
        <p class="text-xs text-slate-600">Consultez l’état d’avancement en temps réel de vos commandes payées par Mobile Money.</p>
        ${
          orders.length
            ? orders
                .map(
                  (o) => `
              <div class="p-4 rounded-2xl border ${o.id === highlightOrderId ? 'border-emerald-400 bg-emerald-50/40' : 'border-slate-200 bg-slate-50'} space-y-2 text-xs">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-extrabold text-sm text-slate-900">${escapeHtml(o.id)}</span>
                  <span class="px-2.5 py-0.5 rounded-full font-bold bg-brand-100 text-brand-800">${escapeHtml(o.statut)}</span>
                </div>
                <p class="text-slate-600">${escapeHtml(o.clientNom)} • ${escapeHtml(o.ville)} • ${escapeHtml(o.operateur)}</p>
                <ul class="list-disc pl-4 text-slate-600 space-y-0.5">
                  ${o.items.map((it) => `<li>${it.qty}x ${escapeHtml(it.nom)}</li>`).join('')}
                </ul>
                <div class="flex items-center justify-between pt-1 font-bold text-slate-900">
                  <span>${escapeHtml(o.date)}</span>
                  <span class="text-brand-700">${formatFcfa(o.total)}</span>
                </div>
              </div>`
                )
                .join('')
            : '<p class="text-sm text-slate-500 text-center py-6">Aucune commande enregistrée.</p>'
        }
      </div>
    `,
    'max-w-xl'
  );
}

// --- DRAWER PANIER & TUNNEL D'ACHAT MOBILE MONEY ---
function renderCartDrawer() {
  const body = document.getElementById('cart-drawer-body');
  const badge = document.getElementById('cart-badge');
  const count = store.getCartCount();

  if (badge) {
    badge.textContent = String(count);
    badge.classList.toggle('hidden', count === 0);
  }
  if (!body) return;

  const items = store.getCartDetails();
  if (!items.length) {
    body.innerHTML = `
      <div class="py-16 text-center space-y-3">
        <p class="font-bold text-slate-800">Votre panier est vide</p>
        <p class="text-xs text-slate-500">Ajoutez des peintures, colorants ou outils de la boutique.</p>
        <a href="#boutique" id="go-shop-from-cart" class="inline-block px-5 py-2.5 rounded-xl bg-brand-700 text-white text-xs font-bold">Parcourir la boutique</a>
      </div>`;
    document.getElementById('go-shop-from-cart')?.addEventListener('click', () => {
      document.getElementById('cart-drawer')?.classList.add('hidden');
    });
    return;
  }

  const total = items.reduce((sum, i) => sum + i.subtotal, 0);

  body.innerHTML = `
    <div class="space-y-4">
      <div class="space-y-3">
        ${items
          .map(
            (it) => `
          <div class="p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
            <div class="min-w-0 flex-1">
              <p class="font-bold text-xs text-slate-900 truncate">${escapeHtml(it.nom)}</p>
              <p class="text-xs text-brand-700 font-bold mt-0.5">${formatFcfa(it.prix)} x ${it.qty}</p>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" data-cart-dec="${it.id}" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-sm">-</button>
              <span class="w-6 text-center text-xs font-bold">${it.qty}</span>
              <button type="button" data-cart-inc="${it.id}" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-sm">+</button>
              <button type="button" data-cart-del="${it.id}" class="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-bold">✕</button>
            </div>
          </div>`
          )
          .join('')}
      </div>

      <div class="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between">
        <span class="text-xs text-slate-300 font-semibold">Total à payer</span>
        <span class="text-lg font-extrabold text-amber-300">${formatFcfa(total)}</span>
      </div>

      <!-- Tunnel de paiement CinetPay / FedaPay -->
      <form id="cart-checkout-form" class="space-y-3 pt-2 border-t border-slate-200">
        <h3 class="font-bold text-sm text-slate-900">Finaliser via Mobile Money (CinetPay / FedaPay)</h3>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Nom & Prénoms</label>
          <input name="clientNom" required class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" placeholder="Ex: Konan Yao" />
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="block text-[11px] font-bold text-slate-600 mb-1">Téléphone CI</label>
            <input name="clientTel" required class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" placeholder="+225 07..." />
          </div>
          <div>
            <label class="block text-[11px] font-bold text-slate-600 mb-1">Ville / Commune</label>
            <input name="ville" required class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" placeholder="Abidjan - Cocody" />
          </div>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Opérateur Mobile Money</label>
          <select name="operateur" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
            <option value="Wave">Wave Côte d’Ivoire</option>
            <option value="Orange Money">Orange Money CI</option>
            <option value="MTN MoMo">MTN MoMo CI</option>
          </select>
        </div>
        <button type="submit" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition">
          Payer ${formatFcfa(total)}
        </button>
      </form>
    </div>
  `;

  body.querySelectorAll('[data-cart-inc]').forEach((b) =>
    b.addEventListener('click', () => store.updateCartQty(b.dataset.cartInc, 1))
  );
  body.querySelectorAll('[data-cart-dec]').forEach((b) =>
    b.addEventListener('click', () => store.updateCartQty(b.dataset.cartDec, -1))
  );
  body.querySelectorAll('[data-cart-del]').forEach((b) =>
    b.addEventListener('click', () => store.removeFromCart(b.dataset.cartDel))
  );

  document.getElementById('cart-checkout-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const order = store.checkoutCart({
      clientNom: fd.get('clientNom'),
      clientTel: fd.get('clientTel'),
      ville: fd.get('ville'),
      operateur: fd.get('operateur')
    });
    if (order) {
      document.getElementById('cart-drawer')?.classList.add('hidden');
      showToast(`Commande ${order.id} confirmée via ${order.operateur} !`);
      openOrderTrackingModal(order.id);
    }
  });
}
