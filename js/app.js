// Point d'entrée & routeur SPA — PEINTRE ACTU SERVICE

const uiState = {
  directoryFilters: {
    query: '',
    specialite: '',
    ville: '',
    minNote: '',
    disponibilite: '',
    viewMode: 'list'
  },
  jobFilters: {
    ville: '',
    contrat: '',
    minSalaire: ''
  },
  shopState: {
    categorie: '',
    query: ''
  },
  adminState: {
    tab: 'artisans'
  }
};

function navigate(route) {
  window.location.hash = `#${route}`;
}

function updateActiveNav(baseRoute) {
  document.querySelectorAll('.nav-link').forEach((link) => {
    const active = link.dataset.route === baseRoute;
    link.classList.toggle('bg-brand-50', active);
    link.classList.toggle('text-brand-700', active);
  });
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    const active = link.dataset.route === baseRoute;
    link.classList.toggle('text-brand-700', active);
  });
}

function renderCurrentRoute() {
  const root = document.getElementById('app-root');
  if (!root) return;

  const hash = (window.location.hash || '#accueil').replace(/^#/, '');
  const [route, param] = hash.split('/');

  let activeNavKey = route;
  if (route === 'artisan') activeNavKey = 'peintres';
  updateActiveNav(activeNavKey);

  if (route === 'peintres') {
    renderDirectoryView(root, uiState.directoryFilters);
  } else if (route === 'artisan' && param) {
    renderArtisanProfileView(root, param);
  } else if (route === 'emplois') {
    renderJobsView(root, uiState.jobFilters);
  } else if (route === 'boutique') {
    renderShopView(root, uiState.shopState);
  } else if (route === 'compte') {
    renderArtisanAccountView(root);
  } else if (route === 'admin') {
    renderAdminView(root, uiState.adminState, navigate);
  } else if (route === 'a-propos' || route === 'cgu' || route === 'contact') {
    renderStaticPage(root, route);
  } else {
    renderHomeView(root, navigate, uiState.directoryFilters);
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
  if (window.lucide) window.lucide.createIcons();
}

function setupGlobalEvents() {
  const cartDrawer = document.getElementById('cart-drawer');
  document.getElementById('open-cart-btn')?.addEventListener('click', () => {
    renderCartDrawer();
    cartDrawer?.classList.remove('hidden');
  });
  document.getElementById('close-cart-btn')?.addEventListener('click', () => {
    cartDrawer?.classList.add('hidden');
  });
  document.getElementById('cart-backdrop')?.addEventListener('click', () => {
    cartDrawer?.classList.add('hidden');
  });

  document.getElementById('app-modal-close')?.addEventListener('click', closeModal);
  document.getElementById('app-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'app-modal') closeModal();
  });

  store.subscribe(() => {
    renderCartDrawer();
  });
}

window.addEventListener('hashchange', renderCurrentRoute);
window.addEventListener('DOMContentLoaded', () => {
  setupGlobalEvents();
  renderCartDrawer();
  renderCurrentRoute();
});
