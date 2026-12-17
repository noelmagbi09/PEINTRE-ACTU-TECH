// Vues Espace Artisan (Mon Compte) & Espace Admin (Modération, Offres, Commandes, Paiements 2000 F, Avis)

// --- ESPACE ARTISAN — MON COMPTE ---
function renderArtisanAccountView(root) {
  const user = store.state.currentUser;
  if (!user || user.role !== 'artisan') {
    renderArtisanAuthScreen(root);
    return;
  }

  const artisan = store.getArtisanById(user.artisanId);
  if (!artisan) {
    store.logout();
    renderArtisanAuthScreen(root);
    return;
  }

  const myApps = store.state.applications.filter((a) => a.artisanId === artisan.id);

  root.innerHTML = `
    <section class="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <!-- En-tête Compte -->
      <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-extrabold text-lg" style="background:${artisan.avatarBg}">
            ${escapeHtml(artisan.initials)}
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h1 class="font-display text-2xl font-bold text-slate-900">${escapeHtml(artisan.nom_prenoms)}</h1>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${artisan.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                ${artisan.status === 'approved' ? 'Profil publié' : 'En attente de validation Admin'}
              </span>
            </div>
            <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(artisan.ville)} — ${escapeHtml(artisan.commune)} • ${escapeHtml(artisan.email)}</p>
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <a href="#artisan/${artisan.id}" class="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-800">Voir mon profil public</a>
          <button id="artisan-logout-btn" type="button" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">Déconnexion</button>
        </div>
      </div>

      ${
        artisan.status === 'pending'
          ? `
          <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 flex items-center justify-between gap-3">
            <span><strong>Modération en cours :</strong> Votre profil est en statut <em>pending</em>. Un administrateur va le valider avant publication dans l’annuaire public. (Astuce démo : ouvrez l’onglet <a href="#admin" class="underline font-bold">Admin</a> pour l’approuver immédiatement.)</span>
          </div>`
          : ''
      }

      <!-- KPIs Artisan -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-4">
          <p class="text-xs text-slate-500 font-semibold">Vues du profil</p>
          <p class="text-2xl font-extrabold text-slate-900 mt-1">${artisan.vues_profil || 0}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-4">
          <p class="text-xs text-slate-500 font-semibold">Candidatures envoyées</p>
          <p class="text-2xl font-extrabold text-brand-700 mt-1">${myApps.length}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-4">
          <p class="text-xs text-slate-500 font-semibold">Œuvres portfolio</p>
          <p class="text-2xl font-extrabold text-emerald-700 mt-1">${artisan.portfolio.length}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-4">
          <p class="text-xs text-slate-500 font-semibold">Note moyenne</p>
          <p class="text-2xl font-extrabold text-amber-600 mt-1">${artisan.note_moyenne.toFixed(1)} ★</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Modifier le profil -->
        <div class="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
          <h2 class="font-bold text-lg text-slate-900 mb-4">Modifier mon profil</h2>
          <form id="artisan-profile-form" class="space-y-3.5 text-sm">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Nom & Prénoms</label>
                <input name="nom_prenoms" required value="${escapeHtml(artisan.nom_prenoms)}" class="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Téléphone WhatsApp</label>
                <input name="tel" required value="${escapeHtml(artisan.tel)}" class="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Ville</label>
                <select name="ville" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                  ${CITIES.map((c) => `<option value="${escapeHtml(c)}" ${artisan.ville === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Commune / Quartier</label>
                <input name="commune" required value="${escapeHtml(artisan.commune)}" class="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Tarif journalier (FCFA)</label>
                <input name="tarif_jour" type="number" min="5000" step="500" value="${artisan.tarif_jour}" class="w-full px-3 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Disponibilité</label>
                <select name="disponibilite" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                  <option value="Disponible" ${artisan.disponibilite === 'Disponible' ? 'selected' : ''}>Disponible</option>
                  <option value="Sur RDV" ${artisan.disponibilite === 'Sur RDV' ? 'selected' : ''}>Sur RDV</option>
                  <option value="En mission" ${artisan.disponibilite === 'En mission' ? 'selected' : ''}>En mission</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1.5">Spécialités (choix multiple)</label>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                ${SPECIALTIES.map(
                  (s) => `
                  <label class="flex items-center gap-1.5 text-xs bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
                    <input type="checkbox" name="specialites" value="${escapeHtml(s)}" ${artisan.specialites.includes(s) ? 'checked' : ''} class="rounded text-brand-700" />
                    <span class="truncate">${escapeHtml(s)}</span>
                  </label>`
                ).join('')}
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">Biographie & Savoir-faire</label>
              <textarea name="bio" rows="3" class="w-full px-3 py-2 rounded-xl border border-slate-200">${escapeHtml(artisan.bio)}</textarea>
            </div>
            <label class="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
              <input type="checkbox" name="whatsappAutorise" ${artisan.whatsappAutorise ? 'checked' : ''} class="rounded text-emerald-600" />
              <span>Autoriser les clients à me contacter directement sur WhatsApp</span>
            </label>
            <button type="submit" class="w-full py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold">
              Enregistrer les modifications
            </button>
          </form>
        </div>

        <!-- Gérer Portfolio (Images <= 5 Mo, Vidéos, Documents PDF) -->
        <div class="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div>
            <h2 class="font-bold text-lg text-slate-900">Gérer mon portfolio</h2>
            <p class="text-xs text-slate-500">Limite technique mobile : <strong>${SITE_CONFIG.maxImageSizeMb} Mo maximum par image</strong>.</p>
          </div>
          <form id="portfolio-add-form" class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-sm">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Type d’œuvre</label>
                <select id="pf-type-select" name="type" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                  <option value="image">Image / Photo (max 5 Mo)</option>
                  <option value="video">Vidéo (YouTube / Vimeo / MP4)</option>
                  <option value="document">Document PDF (Devis / Certificat)</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Titre de l’œuvre</label>
                <input name="titre" required placeholder="Ex: Façade Villa Cocody" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white" />
              </div>
            </div>
            <div id="pf-file-row">
              <label class="block text-xs font-bold text-slate-600 mb-1">Fichier image (optionnel, sinon visuel généré) — Max 5 Mo</label>
              <input id="pf-file-input" type="file" accept="image/*" class="w-full text-xs text-slate-600" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">Description</label>
              <input name="description" required placeholder="Technique utilisée, surface, ville..." class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white" />
            </div>
            <button type="submit" class="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-brand-700 text-white font-bold text-xs">
              + Ajouter au portfolio
            </button>
          </form>

          <div class="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            ${artisan.portfolio
              .map(
                (item) => `
              <div class="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-12 h-10 rounded-lg overflow-hidden bg-slate-100 shrink-0 flex items-center justify-center text-[10px] font-bold text-slate-600">
                    ${item.type === 'image' ? renderPortfolioArtwork(item) : item.type.toUpperCase()}
                  </div>
                  <div class="min-w-0">
                    <p class="font-bold text-xs text-slate-900 truncate">${escapeHtml(item.titre)}</p>
                    <p class="text-[11px] text-slate-500">${escapeHtml(item.type)} • ${escapeHtml(item.date)}</p>
                  </div>
                </div>
                <button type="button" data-del-pf="${item.id}" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold shrink-0">Supprimer</button>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>

      <!-- Mes Candidatures -->
      <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
        <h2 class="font-bold text-lg text-slate-900 mb-4">Mes candidatures (2 000 FCFA)</h2>
        ${
          myApps.length
            ? `
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs sm:text-sm">
                <thead class="text-xs uppercase text-slate-400 border-b border-slate-200">
                  <tr>
                    <th class="py-2 pr-4">Offre</th>
                    <th class="py-2 pr-4">Entreprise</th>
                    <th class="py-2 pr-4">Paiement</th>
                    <th class="py-2 pr-4">Date</th>
                    <th class="py-2">Statut</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${myApps
                    .map(
                      (a) => `
                    <tr>
                      <td class="py-3 pr-4 font-bold text-slate-900">${escapeHtml(a.offreTitre)}</td>
                      <td class="py-3 pr-4 text-slate-600">${escapeHtml(a.entreprise)}</td>
                      <td class="py-3 pr-4 text-emerald-700 font-semibold">${formatFcfa(a.montant)} (${escapeHtml(a.operateur)})</td>
                      <td class="py-3 pr-4 text-slate-500">${escapeHtml(a.date)}</td>
                      <td class="py-3">
                        <span class="px-2.5 py-1 rounded-full text-xs font-bold ${
                          a.statutCandidature === 'accepté'
                            ? 'bg-emerald-100 text-emerald-800'
                            : a.statutCandidature === 'refusé'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                        }">${escapeHtml(a.statutCandidature)}</span>
                      </td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>`
            : '<p class="text-sm text-slate-500">Vous n’avez pas encore postulé à une offre. Rendez-vous dans <a href="#emplois" class="text-brand-700 font-bold underline">Offres d’emploi</a>.</p>'
        }
      </div>
    </section>
  `;

  document.getElementById('artisan-logout-btn')?.addEventListener('click', () => {
    store.logout();
    renderArtisanAccountView(root);
  });

  document.getElementById('artisan-profile-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const specs = fd.getAll('specialites');
    if (!specs.length) {
      showToast('Sélectionnez au moins une spécialité.', 'warning');
      return;
    }
    store.updateArtisanProfile(artisan.id, {
      nom_prenoms: fd.get('nom_prenoms'),
      tel: fd.get('tel'),
      ville: fd.get('ville'),
      commune: fd.get('commune'),
      tarif_jour: Number(fd.get('tarif_jour')),
      disponibilite: fd.get('disponibilite'),
      specialites: specs,
      bio: fd.get('bio'),
      whatsappAutorise: fd.get('whatsappAutorise') === 'on'
    });
    showToast('Profil artisan mis à jour !');
    renderArtisanAccountView(root);
  });

  document.getElementById('pf-type-select')?.addEventListener('change', (e) => {
    document.getElementById('pf-file-row')?.classList.toggle('hidden', e.target.value !== 'image');
  });

  document.getElementById('portfolio-add-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const type = fd.get('type');
    const fileInput = document.getElementById('pf-file-input');
    const file = fileInput?.files?.[0];

    if (type === 'image' && file) {
      if (file.size > SITE_CONFIG.maxImageSizeMb * 1024 * 1024) {
        showToast(`Image trop lourde ! Limite maximale : ${SITE_CONFIG.maxImageSizeMb} Mo.`, 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        store.addPortfolioItem(artisan.id, {
          type: 'image',
          titre: fd.get('titre'),
          description: fd.get('description'),
          dataUrl: reader.result
        });
        showToast('Image ajoutée au portfolio !');
        renderArtisanAccountView(root);
      };
      reader.readAsDataURL(file);
      return;
    }

    store.addPortfolioItem(artisan.id, {
      type,
      titre: fd.get('titre'),
      description: fd.get('description'),
      palette: ['#c2410c', '#fef3c7', '#0f766e'],
      variant: Math.floor(Math.random() * 4),
      docContent: `Document ajouté par ${artisan.nom_prenoms} (${artisan.ville})\n${fd.get('description')}`
    });
    showToast('Élément ajouté au portfolio !');
    renderArtisanAccountView(root);
  });

  root.querySelectorAll('[data-del-pf]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.removePortfolioItem(artisan.id, btn.dataset.delPf);
      showToast('Élément retiré du portfolio.', 'info');
      renderArtisanAccountView(root);
    });
  });
}

function renderArtisanAuthScreen(root) {
  root.innerHTML = `
    <section class="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
      <!-- Accès rapide démo -->
      <div class="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
        <div class="space-y-3">
          <span class="px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold">Espace Artisan</span>
          <h1 class="font-display text-2xl sm:text-3xl font-bold">Développez votre activité en Côte d’Ivoire</h1>
          <p class="text-sm text-slate-300 leading-relaxed">
            Exposez vos réalisations (photos, vidéos, PDF), recevez des demandes directes sur WhatsApp et postulez aux chantiers vérifiés.
          </p>
        </div>

        <div class="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-3">
          <p class="text-xs font-bold uppercase tracking-wider text-amber-300">Tester immédiatement</p>
          <button id="demo-login-marie" type="button" class="w-full py-2.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold transition">
            Connexion Démo Artisan : Marie Koné (Cocody)
          </button>
          <button id="demo-login-admin" type="button" class="w-full py-2.5 px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition">
            Basculer vers l’Espace Administrateur
          </button>
        </div>
      </div>

      <!-- Formulaire Inscription Artisan avec Consentement RGPD CI obligatoire -->
      <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <h2 class="font-display text-2xl font-bold text-slate-900 mb-1">Devenir Artisan — Créer mon compte</h2>
        <p class="text-xs text-slate-500 mb-5">Votre fiche sera soumise à validation manuelle par notre équipe avant publication.</p>

        <form id="artisan-register-form" class="space-y-4 text-sm">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Nom & Prénoms *</label>
              <input name="nom_prenoms" required placeholder="Ex: Kouassi Jean-Luc" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Téléphone WhatsApp *</label>
              <input name="tel" required placeholder="+225 07 00 00 00 00" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" />
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Email *</label>
              <input name="email" type="email" required placeholder="artisan@gmail.com" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Tarif journalier (FCFA) *</label>
              <input name="tarif_jour" type="number" min="5000" step="500" value="18000" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" />
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Ville *</label>
              <select name="ville" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white">
                ${CITIES.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Commune / Quartier *</label>
              <input name="commune" required placeholder="Ex: Cocody Angré" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">Spécialités métiers (cochez vos expertises) *</label>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
              ${SPECIALTIES.map(
                (s) => `
                <label class="flex items-center gap-1.5 text-xs bg-slate-50 px-2.5 py-2 rounded-lg border border-slate-200 cursor-pointer">
                  <input type="checkbox" name="specialites" value="${escapeHtml(s)}" class="rounded text-brand-700" />
                  <span class="truncate">${escapeHtml(s)}</span>
                </label>`
              ).join('')}
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Présentation & Expérience *</label>
            <textarea name="bio" required rows="2" placeholder="Décrivez votre expérience et vos types de réalisations..." class="w-full px-3.5 py-2 rounded-xl border border-slate-200"></textarea>
          </div>

          <label class="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-slate-700 cursor-pointer">
            <input type="checkbox" name="rgpdConsent" required class="mt-0.5 rounded text-brand-700" />
            <span><strong>Consentement RGPD Côte d’Ivoire (obligatoire) :</strong> J’autorise PEINTRE ACTU SERVICE à publier mon nom, ma ville, mes spécialités et mes œuvres dans l’annuaire public après modération.</span>
          </label>

          <button type="submit" class="w-full py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold shadow-sm transition">
            Créer mon profil artisan
          </button>
        </form>
      </div>
    </section>
  `;

  document.getElementById('demo-login-marie')?.addEventListener('click', () => {
    store.loginAsDemoArtisan('art-1');
    showToast('Connecté en tant que Marie Koné !');
    renderArtisanAccountView(root);
  });

  document.getElementById('demo-login-admin')?.addEventListener('click', () => {
    window.location.hash = '#admin';
  });

  document.getElementById('artisan-register-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const specialites = fd.getAll('specialites');
    if (!specialites.length) {
      showToast('Veuillez cocher au moins une spécialité.', 'warning');
      return;
    }
    store.registerArtisan({
      nom_prenoms: fd.get('nom_prenoms'),
      tel: fd.get('tel'),
      email: fd.get('email'),
      tarif_jour: fd.get('tarif_jour'),
      ville: fd.get('ville'),
      commune: fd.get('commune'),
      specialites,
      bio: fd.get('bio'),
      whatsappAutorise: true
    });
    showToast('Compte créé ! Statut : en attente de validation par l’administrateur.', 'info');
    renderArtisanAccountView(root);
  });
}

// --- ESPACE ADMIN ---
function renderAdminLoginGate(root, adminState, navigate) {
  root.innerHTML = `
    <section class="max-w-md mx-auto px-4 py-14">
      <div class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div class="text-center space-y-2">
          <div class="w-14 h-14 mx-auto rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center shadow-sm">
            <i data-lucide="lock" class="w-7 h-7"></i>
          </div>
          <span class="inline-block px-3 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold">Accès Restreint</span>
          <h1 class="font-display text-2xl font-bold text-slate-900">Espace Administrateur</h1>
          <p class="text-xs text-slate-500">Entrez le code ou mot de passe administrateur pour accéder à la modération et aux encaissements.</p>
        </div>

        <form id="admin-lock-form" class="space-y-4">
          <div>
            <label for="admin-code-input" class="block text-xs font-bold text-slate-700 mb-1.5">Code / Mot de passe Admin</label>
            <div class="relative">
              <input id="admin-code-input" name="code" type="password" required autocomplete="current-password" placeholder="Entrez votre code secret..." class="w-full pl-3.5 pr-11 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none" />
              <button id="toggle-admin-pwd" type="button" class="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700" aria-label="Afficher ou masquer">
                <i data-lucide="eye" class="w-4 h-4"></i>
              </button>
            </div>
            <p id="admin-lock-error" class="hidden text-xs font-semibold text-rose-600 mt-1.5">Code administrateur incorrect. Veuillez réessayer.</p>
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-slate-900 hover:bg-brand-700 text-white font-bold text-sm shadow-sm transition">
            Déverrouiller l’espace Admin
          </button>
        </form>

        <div class="pt-2 border-t border-slate-100 text-center">
          <a href="#accueil" class="text-xs font-semibold text-slate-500 hover:text-brand-700">← Retour à l’accueil</a>
        </div>
      </div>
    </section>
  `;

  const input = document.getElementById('admin-code-input');
  const toggleBtn = document.getElementById('toggle-admin-pwd');
  const errorEl = document.getElementById('admin-lock-error');

  toggleBtn?.addEventListener('click', () => {
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
  });

  document.getElementById('admin-lock-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = store.verifyAndLoginAdmin(input?.value || '');
    if (ok) {
      showToast('Accès administrateur déverrouillé !');
      renderAdminView(root, adminState, navigate);
    } else {
      errorEl?.classList.remove('hidden');
      input?.focus();
      input?.select();
      showToast('Code administrateur incorrect.', 'error');
    }
  });

  if (window.lucide) window.lucide.createIcons();
}

function renderAdminView(root, adminState, navigate) {
  if (!store.isAdminAuthenticated()) {
    renderAdminLoginGate(root, adminState, navigate);
    return;
  }

  const pendingArtisans = store.state.artisans.filter((a) => a.status === 'pending');
  const pendingReviews = store.state.reviews.filter((r) => r.status === 'pending');
  const totalPayments = store.state.payments.reduce((sum, p) => sum + p.montant, 0);
  const tab = adminState.tab || 'artisans';

  root.innerHTML = `
    <section class="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div class="bg-slate-900 text-white rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span class="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold">Administration Centrale</span>
          <h1 class="font-display text-2xl sm:text-3xl font-bold mt-2">Tableau de Bord Admin</h1>
          <p class="text-xs text-slate-300 mt-1">Modération des profils artisans, gestion des offres, commandes boutique, avis et encaissements Mobile Money.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button id="admin-change-code-btn" type="button" class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition flex items-center gap-1.5">
            <i data-lucide="key-round" class="w-3.5 h-3.5"></i>
            <span>Changer le code</span>
          </button>
          <button id="admin-reset-demo" type="button" class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition">
            Réinitialiser données démo
          </button>
          <button id="admin-lock-btn" type="button" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition flex items-center gap-1.5">
            <i data-lucide="lock" class="w-3.5 h-3.5"></i>
            <span>Verrouiller</span>
          </button>
        </div>
      </div>

      <!-- KPIs Admin -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-4">
          <p class="text-xs text-slate-500 font-semibold">Artisans en attente</p>
          <p class="text-2xl font-extrabold text-amber-600 mt-1">${pendingArtisans.length}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-4">
          <p class="text-xs text-slate-500 font-semibold">Encaissements 2 000 F</p>
          <p class="text-2xl font-extrabold text-emerald-700 mt-1">${formatFcfa(totalPayments)}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-4">
          <p class="text-xs text-slate-500 font-semibold">Commandes Boutique</p>
          <p class="text-2xl font-extrabold text-brand-700 mt-1">${store.state.orders.length}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-4">
          <p class="text-xs text-slate-500 font-semibold">Avis à modérer</p>
          <p class="text-2xl font-extrabold text-slate-900 mt-1">${pendingReviews.length}</p>
        </div>
      </div>

      <!-- Onglets Admin -->
      <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        ${[
          { id: 'artisans', label: `Artisans (${pendingArtisans.length} en attente)` },
          { id: 'emplois', label: `Offres d’emploi (${store.state.jobs.length})` },
          { id: 'commandes', label: `Commandes (${store.state.orders.length})` },
          { id: 'paiements', label: `Paiements 2 000 F (${store.state.payments.length})` },
          { id: 'avis', label: `Modération Avis (${pendingReviews.length})` }
        ]
          .map(
            (t) => `
          <button data-admin-tab="${t.id}" type="button" class="shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition ${tab === t.id ? 'bg-brand-700 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}">
            ${t.label}
          </button>`
          )
          .join('')}
      </div>

      <div id="admin-tab-body" class="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs"></div>
    </section>
  `;

  const body = document.getElementById('admin-tab-body');
  const rerender = () => renderAdminView(root, adminState, navigate);

  root.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      adminState.tab = btn.dataset.adminTab;
      rerender();
    });
  });

  document.getElementById('admin-reset-demo')?.addEventListener('click', () => {
    store.resetDemo();
    showToast('Données de démonstration réinitialisées.', 'info');
    rerender();
  });

  document.getElementById('admin-lock-btn')?.addEventListener('click', () => {
    store.lockAdmin();
    showToast('Espace Admin verrouillé.', 'info');
    rerender();
  });

  document.getElementById('admin-change-code-btn')?.addEventListener('click', () => {
    openModal(
      'Modifier le code Administrateur',
      `
        <form id="admin-change-code-form" class="space-y-4 text-sm">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Code actuel</label>
            <input name="currentCode" type="password" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" placeholder="Code actuel" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Nouveau code / mot de passe (min. 4 caractères)</label>
            <input name="newCode" type="password" required minlength="4" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" placeholder="Nouveau code secret" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Confirmer le nouveau code</label>
            <input name="confirmCode" type="password" required minlength="4" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" placeholder="Confirmer le nouveau code" />
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold">
            Enregistrer le nouveau code
          </button>
        </form>
      `
    );

    document.getElementById('admin-change-code-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const currentCode = fd.get('currentCode');
      const newCode = fd.get('newCode');
      const confirmCode = fd.get('confirmCode');
      if (newCode !== confirmCode) {
        showToast('Les deux nouveaux codes ne correspondent pas.', 'error');
        return;
      }
      const res = store.changeAdminCode(currentCode, newCode);
      if (!res.ok) {
        showToast(res.error, 'error');
        return;
      }
      closeModal();
      showToast('Code administrateur mis à jour avec succès !');
    });
  });

  if (tab === 'artisans') {
    body.innerHTML = `
      <h2 class="font-bold text-lg text-slate-900 mb-4">Validation manuelle des comptes artisans</h2>
      <div class="space-y-3">
        ${store.state.artisans
          .map(
            (a) => `
          <div class="p-4 rounded-2xl border ${a.status === 'pending' ? 'border-amber-300 bg-amber-50/40' : 'border-slate-200'} flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="flex items-center gap-2">
                <p class="font-bold text-sm text-slate-900">${escapeHtml(a.nom_prenoms)}</p>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  a.status === 'approved'
                    ? 'bg-emerald-100 text-emerald-800'
                    : a.status === 'rejected'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-amber-100 text-amber-800'
                }">${escapeHtml(a.status)}</span>
              </div>
              <p class="text-xs text-slate-600 mt-0.5">${escapeHtml(a.ville)} (${escapeHtml(a.commune)}) • ${escapeHtml(a.specialites.join(', '))} • ${escapeHtml(a.tel)}</p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              ${
                a.status !== 'approved'
                  ? `<button type="button" data-mod-art="approved:${a.id}" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">Valider</button>`
                  : ''
              }
              ${
                a.status !== 'rejected'
                  ? `<button type="button" data-mod-art="rejected:${a.id}" class="px-3 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-bold">Rejeter</button>`
                  : ''
              }
            </div>
          </div>`
          )
          .join('')}
      </div>`;
    body.querySelectorAll('[data-mod-art]').forEach((b) => {
      b.addEventListener('click', () => {
        const [st, id] = b.dataset.modArt.split(':');
        store.moderateArtisan(id, st);
        showToast(st === 'approved' ? 'Artisan validé et publié dans l’annuaire !' : 'Profil rejeté.');
        rerender();
      });
    });
  } else if (tab === 'emplois') {
    body.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form id="admin-new-job-form" class="lg:col-span-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
          <h3 class="font-bold text-base text-slate-900">Publier une offre d’emploi</h3>
          <input name="titre" required placeholder="Titre du poste / chantier" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white" />
          <input name="entreprise" required placeholder="Nom de l'entreprise" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white" />
          <div class="grid grid-cols-2 gap-2">
            <select name="ville" class="px-3 py-2 rounded-xl border border-slate-200 bg-white">
              ${CITIES.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
            </select>
            <input name="commune" required placeholder="Commune" class="px-3 py-2 rounded-xl border border-slate-200 bg-white" />
          </div>
          <div class="grid grid-cols-2 gap-2">
            <select name="contrat" class="px-3 py-2 rounded-xl border border-slate-200 bg-white">
              <option value="Mission / Chantier">Mission / Chantier</option>
              <option value="Sous-traitance">Sous-traitance</option>
              <option value="CDD">CDD</option>
              <option value="CDI">CDI</option>
            </select>
            <select name="specialite" class="px-3 py-2 rounded-xl border border-slate-200 bg-white">
              ${SPECIALTIES.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('')}
            </select>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <input name="salaire" required placeholder="Ex: 300 000 FCFA" class="px-3 py-2 rounded-xl border border-slate-200 bg-white" />
            <input name="date_limite" type="date" required value="2027-02-15" class="px-3 py-2 rounded-xl border border-slate-200 bg-white" />
          </div>
          <input name="contactTel" required placeholder="Téléphone entreprise (masqué avant paiement)" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white" />
          <input name="contactEmail" type="email" required placeholder="Email entreprise" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white" />
          <textarea name="description" required rows="2" placeholder="Description de la mission..." class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"></textarea>
          <button type="submit" class="w-full py-2.5 rounded-xl bg-brand-700 text-white font-bold">Publier l’offre</button>
        </form>
        <div class="lg:col-span-7 space-y-3">
          <h3 class="font-bold text-base text-slate-900">Offres publiées (${store.state.jobs.length})</h3>
          ${store.state.jobs
            .map(
              (j) => `
            <div class="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
              <div>
                <p class="font-bold text-sm text-slate-900">${escapeHtml(j.titre)}</p>
                <p class="text-xs text-slate-500">${escapeHtml(j.entreprise)} • ${escapeHtml(j.ville)} • ${escapeHtml(j.salaire)}</p>
              </div>
              <button type="button" data-del-job="${j.id}" class="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold shrink-0">Supprimer</button>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
    document.getElementById('admin-new-job-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      store.createJob({
        titre: fd.get('titre'),
        entreprise: fd.get('entreprise'),
        ville: fd.get('ville'),
        commune: fd.get('commune'),
        contrat: fd.get('contrat'),
        specialite: fd.get('specialite'),
        salaire: fd.get('salaire'),
        salaireMin: parseInt(String(fd.get('salaire')).replace(/\D/g, ''), 10) || 200000,
        date_limite: fd.get('date_limite'),
        contactNom: `Direction ${fd.get('entreprise')}`,
        contactTel: fd.get('contactTel'),
        contactEmail: fd.get('contactEmail'),
        adresseChantier: `${fd.get('ville')} - ${fd.get('commune')}`,
        description: fd.get('description')
      });
      showToast('Nouvelle offre publiée !');
      rerender();
    });
    body.querySelectorAll('[data-del-job]').forEach((b) => {
      b.addEventListener('click', () => {
        store.deleteJob(b.dataset.delJob);
        showToast('Offre supprimée.', 'info');
        rerender();
      });
    });
  } else if (tab === 'commandes') {
    body.innerHTML = `
      <h2 class="font-bold text-lg text-slate-900 mb-4">Gestion des commandes boutique</h2>
      <div class="space-y-3">
        ${store.state.orders
          .map(
            (o) => `
          <div class="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
            <div>
              <p class="font-extrabold text-slate-900">${escapeHtml(o.id)} — ${formatFcfa(o.total)}</p>
              <p class="text-xs text-slate-600">${escapeHtml(o.clientNom)} (${escapeHtml(o.clientTel)}) • ${escapeHtml(o.ville)} • ${escapeHtml(o.operateur)}</p>
            </div>
            <select data-order-status="${o.id}" class="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white">
              ${['Confirmée', 'En préparation', 'En livraison', 'Livrée']
                .map((st) => `<option value="${st}" ${o.statut === st ? 'selected' : ''}>${st}</option>`)
                .join('')}
            </select>
          </div>`
          )
          .join('')}
      </div>`;
    body.querySelectorAll('[data-order-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        store.updateOrderStatus(sel.dataset.orderStatus, sel.value);
        showToast(`Commande ${sel.dataset.orderStatus} mise à jour : ${sel.value}`);
      });
    });
  } else if (tab === 'paiements') {
    body.innerHTML = `
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-bold text-lg text-slate-900">Historique des paiements de 2 000 FCFA</h2>
        <span class="font-extrabold text-emerald-700">Total : ${formatFcfa(totalPayments)}</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs sm:text-sm">
          <thead class="text-xs uppercase text-slate-400 border-b border-slate-200">
            <tr>
              <th class="py-2 pr-4">Référence</th>
              <th class="py-2 pr-4">Artisan</th>
              <th class="py-2 pr-4">Offre</th>
              <th class="py-2 pr-4">Opérateur</th>
              <th class="py-2 pr-4">Montant</th>
              <th class="py-2">Date</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${store.state.payments
              .map(
                (p) => `
              <tr>
                <td class="py-2.5 pr-4 font-mono text-xs font-bold">${escapeHtml(p.reference)}</td>
                <td class="py-2.5 pr-4 font-semibold">${escapeHtml(p.artisanNom)}</td>
                <td class="py-2.5 pr-4 text-slate-600">${escapeHtml(p.offreTitre)}</td>
                <td class="py-2.5 pr-4">${escapeHtml(p.operateur)} (${escapeHtml(p.telephone)})</td>
                <td class="py-2.5 pr-4 font-bold text-emerald-700">${formatFcfa(p.montant)}</td>
                <td class="py-2.5 text-slate-500">${escapeHtml(p.date)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>`;
  } else if (tab === 'avis') {
    body.innerHTML = `
      <h2 class="font-bold text-lg text-slate-900 mb-4">Modération des avis clients</h2>
      <div class="space-y-3">
        ${store.state.reviews
          .map((r) => {
            const art = store.getArtisanById(r.artisanId);
            return `
            <div class="p-4 rounded-2xl border ${r.status === 'pending' ? 'border-amber-300 bg-amber-50/40' : 'border-slate-200'} flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p class="font-bold text-sm text-slate-900">${escapeHtml(r.auteur)} → <span class="text-brand-700">${escapeHtml(art?.nom_prenoms || 'Artisan')}</span> (${r.note} ★)</p>
                <p class="text-xs text-slate-600 mt-1">${escapeHtml(r.commentaire)}</p>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                ${
                  r.status === 'pending'
                    ? `<button type="button" data-mod-rev="approved:${r.id}" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold">Publier</button>`
                    : `<span class="text-xs font-bold text-emerald-700 px-2">Publié</span>`
                }
                <button type="button" data-mod-rev="deleted:${r.id}" class="px-3 py-1.5 rounded-lg bg-rose-100 text-rose-800 text-xs font-bold">Supprimer</button>
              </div>
            </div>`;
          })
          .join('')}
      </div>`;
    body.querySelectorAll('[data-mod-rev]').forEach((b) => {
      b.addEventListener('click', () => {
        const [st, id] = b.dataset.modRev.split(':');
        store.moderateReview(id, st);
        showToast(st === 'approved' ? 'Avis publié !' : 'Avis supprimé.', 'info');
        rerender();
      });
    });
  }
}
