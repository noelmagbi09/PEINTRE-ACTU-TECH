// Gestion d'état centralisée & persistance localStorage — PEINTRE ACTU SERVICE

const STORAGE_KEY = 'peintre_actu_service_v1';
const ADMIN_SESSION_KEY = 'pas_admin_unlocked';
const DEFAULT_ADMIN_CODE = 'PEINTRE2026';

function hashAdminCode(code) {
  const str = `PAS_CI_SALT::${String(code || '')}`;
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function buildInitialState() {
  return {
    artisans: INITIAL_ARTISANS,
    reviews: INITIAL_REVIEWS,
    jobs: INITIAL_JOBS,
    products: INITIAL_PRODUCTS,
    cart: [],
    orders: [
      {
        id: 'PAS-CMD-2026-001',
        clientNom: 'Konan Yao Serge',
        clientTel: '+225 07 42 19 88 00',
        ville: 'Abidjan - Cocody',
        items: [
          { productId: 'prod-1', nom: 'Peinture Acrylique Satinée TropiCoat 15L — Blanc Pur', qty: 1, prix: 42500 },
          { productId: 'prod-12', nom: 'Kit Rouleau Microfibre Pro 220mm + Perche Télescopique 2m', qty: 1, prix: 13500 }
        ],
        total: 56000,
        operateur: 'Wave',
        statut: 'En livraison',
        date: '2026-12-15 14:20'
      }
    ],
    applications: [
      {
        id: 'cand-1',
        jobId: 'job-2',
        artisanId: 'art-1',
        artisanNom: 'Marie Koné',
        offreTitre: 'Décorateur / Fresquiste pour Restaurant Bord de Lagune',
        entreprise: 'La Terrasse Éburnéenne',
        montant: 2000,
        operateur: 'Wave',
        telephonePaiement: '+225 07 48 12 33 90',
        reference: 'WV-20261214-8821',
        statutPaiement: 'paye',
        statutCandidature: 'en cours',
        date: '2026-12-14 10:15',
        message: 'Bonjour, j’ai réalisé plusieurs fresques tropicales à Cocody et Zone 4. Disponible dès lundi.'
      }
    ],
    payments: [
      {
        id: 'pay-1',
        type: 'Candidature Offre',
        artisanNom: 'Marie Koné',
        offreTitre: 'Décorateur / Fresquiste pour Restaurant Bord de Lagune',
        montant: 2000,
        operateur: 'Wave',
        telephone: '+225 07 48 12 33 90',
        reference: 'WV-20261214-8821',
        date: '2026-12-14 10:15',
        statut: 'Confirmé'
      }
    ],
    adminPassHash: hashAdminCode(DEFAULT_ADMIN_CODE),
    currentUser: null // { role: 'artisan' | 'admin', artisanId?: string, nom: string }
  };
}

class AppStore {
  constructor() {
    this.state = this.load();
    this.listeners = new Set();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return buildInitialState();
      const parsed = JSON.parse(raw);
      const merged = { ...buildInitialState(), ...parsed };
      // Ne jamais restaurer automatiquement une session admin depuis localStorage
      if (merged.currentUser?.role === 'admin') {
        merged.currentUser = null;
      }
      if (!merged.adminPassHash) {
        merged.adminPassHash = hashAdminCode(DEFAULT_ADMIN_CODE);
      }
      return merged;
    } catch {
      return buildInitialState();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore quota errors on large base64 uploads
    }
    this.listeners.forEach((fn) => fn(this.state));
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  resetDemo() {
    const savedAdminHash = this.state.adminPassHash;
    this.state = buildInitialState();
    if (savedAdminHash) this.state.adminPassHash = savedAdminHash;
    this.save();
  }

  // --- Helpers lecture ---
  getApprovedArtisans() {
    return this.state.artisans.filter((a) => a.status === 'approved');
  }

  getArtisanById(id) {
    return this.state.artisans.find((a) => a.id === id);
  }

  getApprovedReviewsForArtisan(artisanId) {
    return this.state.reviews.filter((r) => r.artisanId === artisanId && r.status === 'approved');
  }

  getApprovedJobs() {
    return this.state.jobs.filter((j) => j.status === 'approved');
  }

  hasUnlockedJob(jobId) {
    if (!this.state.currentUser || this.state.currentUser.role !== 'artisan') {
      // Si pas connecté, on vérifie aussi les candidatures payées dans la session démo ou par l'artisan actif
      return this.state.applications.some((c) => c.jobId === jobId && c.statutPaiement === 'paye' && c.artisanId === 'guest-session');
    }
    return this.state.applications.some(
      (c) => c.jobId === jobId && c.artisanId === this.state.currentUser.artisanId && c.statutPaiement === 'paye'
    );
  }

  // --- Actions Auth / Compte ---
  loginAsDemoArtisan(artisanId = 'art-1') {
    const art = this.getArtisanById(artisanId);
    if (!art) return;
    this.state.currentUser = {
      role: 'artisan',
      artisanId: art.id,
      nom: art.nom_prenoms
    };
    this.save();
  }

  isAdminAuthenticated() {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch {
      return this._adminMemoryUnlocked === true;
    }
  }

  verifyAndLoginAdmin(code) {
    const expected = this.state.adminPassHash || hashAdminCode(DEFAULT_ADMIN_CODE);
    if (hashAdminCode(String(code || '').trim()) === expected) {
      this._adminMemoryUnlocked = true;
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      return true;
    }
    return false;
  }

  lockAdmin() {
    this._adminMemoryUnlocked = false;
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  changeAdminCode(currentCode, newCode) {
    const expected = this.state.adminPassHash || hashAdminCode(DEFAULT_ADMIN_CODE);
    if (hashAdminCode(String(currentCode || '').trim()) !== expected) {
      return { ok: false, error: 'Code ou mot de passe actuel incorrect.' };
    }
    const cleanNew = String(newCode || '').trim();
    if (cleanNew.length < 4) {
      return { ok: false, error: 'Le nouveau code doit contenir au moins 4 caractères.' };
    }
    this.state.adminPassHash = hashAdminCode(cleanNew);
    this.save();
    return { ok: true };
  }

  logout() {
    this.state.currentUser = null;
    this.lockAdmin();
    this.save();
  }

  registerArtisan(payload) {
    const id = `art-${Date.now()}`;
    const initials = payload.nom_prenoms
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0].toUpperCase())
      .join('');
    const cityCoords = {
      Abidjan: [5.3364, -4.0267],
      Bouaké: [7.6906, -5.0303],
      Yamoussoukro: [6.8276, -5.2893],
      'San-Pédro': [4.7485, -6.6363],
      'Grand-Bassam': [5.2116, -3.7388],
      Korhogo: [9.4580, -5.6296],
      Daloa: [6.8774, -6.4502]
    };
    const [baseLat, baseLng] = cityCoords[payload.ville] || [5.34, -4.02];
    const newArtisan = {
      id,
      nom_prenoms: payload.nom_prenoms,
      email: payload.email,
      tel: payload.tel,
      whatsappAutorise: payload.whatsappAutorise,
      ville: payload.ville,
      commune: payload.commune || 'Centre',
      lat: baseLat + (Math.random() - 0.5) * 0.03,
      lng: baseLng + (Math.random() - 0.5) * 0.03,
      specialites: payload.specialites,
      bio: payload.bio,
      experienceAns: Number(payload.experienceAns) || 2,
      tarif_jour: Number(payload.tarif_jour) || 15000,
      disponibilite: 'Disponible',
      note_moyenne: 5.0,
      vues_profil: 1,
      status: 'pending', // Modération stricte avant publication (TRD)
      rgpdConsent: true,
      avatarBg: '#c2410c',
      initials: initials || 'PA',
      featured: false,
      portfolio: []
    };
    this.state.artisans.unshift(newArtisan);
    this.state.currentUser = {
      role: 'artisan',
      artisanId: id,
      nom: newArtisan.nom_prenoms
    };
    this.save();
    return newArtisan;
  }

  updateArtisanProfile(artisanId, updates) {
    const art = this.getArtisanById(artisanId);
    if (!art) return;
    Object.assign(art, updates);
    if (this.state.currentUser?.artisanId === artisanId && updates.nom_prenoms) {
      this.state.currentUser.nom = updates.nom_prenoms;
    }
    this.save();
  }

  addPortfolioItem(artisanId, item) {
    const art = this.getArtisanById(artisanId);
    if (!art) return;
    art.portfolio.unshift({
      ...item,
      id: `pf-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10)
    });
    this.save();
  }

  removePortfolioItem(artisanId, itemId) {
    const art = this.getArtisanById(artisanId);
    if (!art) return;
    art.portfolio = art.portfolio.filter((p) => p.id !== itemId);
    this.save();
  }

  // --- Actions Avis ---
  submitReview(artisanId, auteur, note, commentaire) {
    this.state.reviews.unshift({
      id: `rev-${Date.now()}`,
      artisanId,
      auteur,
      note: Number(note),
      commentaire,
      date: new Date().toISOString().slice(0, 10),
      status: 'pending' // Modéré par l'admin
    });
    this.save();
  }

  // --- Actions Emplois & Paiement 2000 FCFA ---
  payAndUnlockJob(jobId, operateur, telephone) {
    const job = this.state.jobs.find((j) => j.id === jobId);
    if (!job) return null;
    const isArtisan = this.state.currentUser?.role === 'artisan';
    const artisanId = isArtisan ? this.state.currentUser.artisanId : 'guest-session';
    const artisanNom = isArtisan ? this.state.currentUser.nom : 'Artisan Visiteur';
    const ref = `${operateur.slice(0, 2).toUpperCase()}-${Date.now().toString().slice(-8)}`;
    const now = new Date().toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });

    const application = {
      id: `cand-${Date.now()}`,
      jobId,
      artisanId,
      artisanNom,
      offreTitre: job.titre,
      entreprise: job.entreprise,
      montant: SITE_CONFIG.applicationFeeFcfa,
      operateur,
      telephonePaiement: telephone,
      reference: ref,
      statutPaiement: 'paye',
      statutCandidature: 'en cours',
      date: now,
      message: ''
    };
    this.state.applications.unshift(application);
    this.state.payments.unshift({
      id: `pay-${Date.now()}`,
      type: 'Candidature Offre',
      artisanNom,
      offreTitre: job.titre,
      montant: SITE_CONFIG.applicationFeeFcfa,
      operateur,
      telephone,
      reference: ref,
      date: now,
      statut: 'Confirmé'
    });
    this.save();
    return application;
  }

  submitApplicationMessage(jobId, message) {
    const artisanId =
      this.state.currentUser?.role === 'artisan' ? this.state.currentUser.artisanId : 'guest-session';
    const app = this.state.applications.find((a) => a.jobId === jobId && a.artisanId === artisanId);
    if (app) {
      app.message = message;
      this.save();
    }
  }

  // --- Actions Boutique & Panier ---
  addToCart(productId, qty = 1) {
    const prod = this.state.products.find((p) => p.id === productId);
    if (!prod || prod.stock <= 0) return;
    const existing = this.state.cart.find((c) => c.productId === productId);
    if (existing) {
      existing.qty = Math.min(prod.stock, existing.qty + qty);
    } else {
      this.state.cart.push({ productId, qty: Math.min(prod.stock, qty) });
    }
    this.save();
  }

  updateCartQty(productId, delta) {
    const item = this.state.cart.find((c) => c.productId === productId);
    const prod = this.state.products.find((p) => p.id === productId);
    if (!item || !prod) return;
    item.qty += delta;
    if (item.qty <= 0) {
      this.state.cart = this.state.cart.filter((c) => c.productId !== productId);
    } else if (item.qty > prod.stock) {
      item.qty = prod.stock;
    }
    this.save();
  }

  removeFromCart(productId) {
    this.state.cart = this.state.cart.filter((c) => c.productId !== productId);
    this.save();
  }

  getCartDetails() {
    return this.state.cart
      .map((item) => {
        const prod = this.state.products.find((p) => p.id === item.productId);
        return prod ? { ...prod, qty: item.qty, subtotal: prod.prix * item.qty } : null;
      })
      .filter(Boolean);
  }

  getCartCount() {
    return this.state.cart.reduce((acc, item) => acc + item.qty, 0);
  }

  checkoutCart({ clientNom, clientTel, ville, operateur }) {
    const details = this.getCartDetails();
    if (!details.length) return null;
    const total = details.reduce((sum, i) => sum + i.subtotal, 0);
    const orderId = `PAS-CMD-${new Date().getFullYear()}-${String(this.state.orders.length + 1).padStart(3, '0')}`;
    const now = new Date().toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });

    // Décrémenter le stock
    details.forEach((item) => {
      const p = this.state.products.find((prod) => prod.id === item.id);
      if (p) p.stock = Math.max(0, p.stock - item.qty);
    });

    const order = {
      id: orderId,
      clientNom,
      clientTel,
      ville,
      items: details.map((d) => ({ productId: d.id, nom: d.nom, qty: d.qty, prix: d.prix })),
      total,
      operateur,
      statut: 'Confirmée',
      date: now
    };
    this.state.orders.unshift(order);
    this.state.cart = [];
    this.save();
    return order;
  }

  // --- Actions Admin ---
  moderateArtisan(artisanId, status) {
    const art = this.getArtisanById(artisanId);
    if (!art) return;
    art.status = status;
    this.save();
  }

  createJob(jobPayload) {
    this.state.jobs.unshift({
      id: `job-${Date.now()}`,
      ...jobPayload,
      salaireMin: Number(jobPayload.salaireMin) || 150000,
      status: 'approved'
    });
    this.save();
  }

  deleteJob(jobId) {
    this.state.jobs = this.state.jobs.filter((j) => j.id !== jobId);
    this.save();
  }

  updateOrderStatus(orderId, statut) {
    const order = this.state.orders.find((o) => o.id === orderId);
    if (order) {
      order.statut = statut;
      this.save();
    }
  }

  moderateReview(reviewId, status) {
    if (status === 'deleted') {
      this.state.reviews = this.state.reviews.filter((r) => r.id !== reviewId);
    } else {
      const rev = this.state.reviews.find((r) => r.id === reviewId);
      if (rev) rev.status = status;
    }
    this.save();
  }

  updateApplicationStatus(appId, statutCandidature) {
    const app = this.state.applications.find((a) => a.id === appId);
    if (app) {
      app.statutCandidature = statutCandidature;
      this.save();
    }
  }
}

const store = new AppStore();
