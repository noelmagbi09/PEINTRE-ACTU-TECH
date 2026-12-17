// Données initiales de lancement — PEINTRE ACTU SERVICE (Côte d'Ivoire)
// Contacts officiels : WhatsApp +225 05 46 42 88 48 | Email noelmagbi09@gmail.com

const SITE_CONFIG = {
  brandName: 'PEINTRE ACTU SERVICE',
  shortName: 'Peintre Actu',
  country: 'Côte d’Ivoire',
  currency: 'FCFA',
  whatsappNumber: '2250546428848',
  whatsappDisplay: '+225 05 46 42 88 48',
  email: 'noelmagbi09@gmail.com',
  applicationFeeFcfa: 2000,
  maxImageSizeMb: 5
};

const SPECIALTIES = [
  'Peinture bâtiment',
  'Décoration murale',
  'Illustrateur',
  'Dessinateur',
  'Calligraphie',
  'Sérigraphie',
  'Peinture automobile',
  'Sculpteur',
  'Artiste plasticien'
];

const CITIES = [
  'Abidjan',
  'Bouaké',
  'Yamoussoukro',
  'San-Pédro',
  'Grand-Bassam',
  'Korhogo',
  'Daloa'
];

const PRODUCT_CATEGORIES = [
  { id: 'peinture', label: 'Peinture intérieure/extérieure' },
  { id: 'colorants', label: 'Colorants' },
  { id: 'fissures', label: 'Traitement fissures' },
  { id: 'outils', label: 'Outils bâtiment' }
];

// Helper pour générer 15 œuvres pour Marie Koné (scénario PRD) et portfolios variés
function buildMariePortfolio() {
  const titles = [
    'Fresque Botanique — Villa Riviera Palmeraie',
    'Sérigraphie Textile Collection Lagune',
    'Décoration Murale Salon — Cocody Danga',
    'Effet Béton Ciré — Bureau Plateau',
    'Sérigraphie Enseigne — Café des Arts',
    'Mur Accent Terracotta — Angré 8e Tranche',
    'Triptyque Géométrique — Résidence Golf',
    'Sérigraphie Affiches Festival Abidjan',
    'Faux Marbre Stucco — Hall Hôtel Ivoire',
    'Peinture Satinée Chambre Enfant — II Plateaux',
    'Sérigraphie Totebags Artisanaux',
    'Fresque Typographique — Espace Coworking',
    'Patine Dorée & Ocres — Villa Ambassade',
    'Motifs Baoulé Modernisés — Mur d’entrée',
    'Façade Pastel Résidentielle — Blockhauss'
  ];
  const palette = [
    ['#c2410c', '#fef3c7', '#0f766e'],
    ['#0f172a', '#f59e0b', '#e2e8f0'],
    ['#0f766e', '#d1fae5', '#1e293b'],
    ['#475569', '#cbd5e1', '#f8fafc'],
    ['#9a3412', '#fed7aa', '#431407']
  ];
  const images = titles.map((titre, idx) => ({
    id: `mk-img-${idx + 1}`,
    type: 'image',
    titre,
    description: `Réalisation sur mesure à Abidjan — finition haute durabilité adaptée au climat tropical.`,
    date: `2026-${String(11 - Math.floor(idx / 2)).padStart(2, '0')}-${String(10 + idx).padStart(2, '0')}`,
    palette: palette[idx % palette.length],
    variant: idx % 5
  }));

  const videos = [
    {
      id: 'mk-vid-1',
      type: 'video',
      titre: 'Timelapse — Fresque murale de 18 m² à Cocody',
      description: 'De l’esquisse au vernis de protection UV en 48 heures.',
      date: '2026-10-14',
      duration: '02:34',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      previewColor: '#c2410c'
    },
    {
      id: 'mk-vid-2',
      type: 'video',
      titre: 'Atelier Sérigraphie — Tirage 4 couleurs sur panneau',
      description: 'Démonstration d’impression sérigraphique artisanale à l’encre à l’eau.',
      date: '2026-09-22',
      duration: '03:18',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      previewColor: '#0f766e'
    }
  ];

  const documents = [
    {
      id: 'mk-doc-1',
      type: 'document',
      titre: 'Certificat de Qualification — Maître Sérigraphe & Décoratrice',
      description: 'Attestation professionnelle délivrée par la Chambre des Métiers CI (PDF).',
      date: '2025-06-15',
      fileSize: '420 Ko',
      docContent: 'CERTIFICAT DE QUALIFICATION ARTISANALE\nTitulaire : Marie Koné\nSpécialités : Sérigraphie, Décoration murale\nLocalisation : Abidjan - Cocody\nNote vérifiée : 4.8 / 5\nOrganisme : Réseau PEINTRE ACTU SERVICE Côte d’Ivoire'
    },
    {
      id: 'mk-doc-2',
      type: 'document',
      titre: 'Grille Tarifaire & Dossier Avant / Après 2026',
      description: 'Exemples de devis types pour décoration murale et sérigraphie.',
      date: '2026-02-01',
      fileSize: '680 Ko',
      docContent: 'GRILLE TARIFAIRE INDICATIVE 2026 — MARIE KONÉ\n- Peinture décorative murale : à partir de 4 500 FCFA / m²\n- Fresque artistique personnalisée : sur devis dès 150 000 FCFA\n- Sérigraphie série (supports ou textile) : dès 2 500 FCFA / unité\nContact : +225 05 46 42 88 48'
    }
  ];

  return [...images, ...videos, ...documents];
}

function buildGenericPortfolio(prefix, city, spec1, spec2, palettes) {
  return [
    {
      id: `${prefix}-img-1`,
      type: 'image',
      titre: `${spec1} — Chantier Récent à ${city}`,
      description: `Application soignée avec préparation complète du support et double couche de finition.`,
      date: '2026-11-04',
      palette: palettes[0],
      variant: 0
    },
    {
      id: `${prefix}-img-2`,
      type: 'image',
      titre: `${spec2} — Projet Résidentiel`,
      description: `Finition résistante à l’humidité et rendu esthétique sur mesure.`,
      date: '2026-10-18',
      palette: palettes[1],
      variant: 2
    },
    {
      id: `${prefix}-img-3`,
      type: 'image',
      titre: `Rénovation Complète & Harmonisation Couleurs`,
      description: `Conseil teintes et exécution dans les délais convenus.`,
      date: '2026-09-09',
      palette: palettes[2] || palettes[0],
      variant: 3
    },
    {
      id: `${prefix}-vid-1`,
      type: 'video',
      titre: `Aperçu chantier — ${spec1} (${city})`,
      description: `Présentation vidéo des étapes d’enduit, ponçage et application.`,
      date: '2026-10-20',
      duration: '01:55',
      videoUrl: '',
      previewColor: palettes[0][0]
    },
    {
      id: `${prefix}-doc-1`,
      type: 'document',
      titre: `Fiche Références & Devis Type — ${city}`,
      description: `Document récapitulatif des prestations et garanties chantier.`,
      date: '2026-08-12',
      fileSize: '310 Ko',
      docContent: `FICHE ARTISAN VÉRIFIÉ — PEINTRE ACTU SERVICE\nSpécialités : ${spec1}, ${spec2}\nZone d’intervention : ${city}\nGarantie finition soignée & devis gratuit.`
    }
  ];
}

const INITIAL_ARTISANS = [
  {
    id: 'art-1',
    nom_prenoms: 'Marie Koné',
    email: 'marie.kone.atelier@gmail.com',
    tel: '+225 07 48 12 33 90',
    whatsappAutorise: true,
    ville: 'Abidjan',
    commune: 'Cocody (Riviera 2)',
    lat: 5.3496,
    lng: -3.9675,
    specialites: ['Sérigraphie', 'Décoration murale', 'Illustrateur'],
    bio: 'Maître décoratrice et sérigraphe depuis 9 ans à Cocody. Je transforme les intérieurs de villas, bureaux et commerces grâce à des fresques sur mesure, enduits décoratifs et sérigraphies artisanales.',
    experienceAns: 9,
    tarif_jour: 25000,
    disponibilite: 'Disponible',
    note_moyenne: 4.8,
    vues_profil: 1240,
    status: 'approved',
    rgpdConsent: true,
    avatarBg: '#c2410c',
    initials: 'MK',
    featured: true,
    portfolio: buildMariePortfolio()
  },
  {
    id: 'art-2',
    nom_prenoms: 'Kouadio Yao Éric',
    email: 'eric.kouadio.peinture@gmail.com',
    tel: '+225 05 44 21 80 12',
    whatsappAutorise: true,
    ville: 'Abidjan',
    commune: 'Yopougon (Niangon)',
    lat: 5.3364,
    lng: -4.0886,
    specialites: ['Peinture bâtiment', 'Décoration murale'],
    bio: 'Chef d’équipe en peinture bâtiment depuis 12 ans. Spécialiste du ravalement de façades, traitement anti-humidité et finitions satinées pour immeubles et résidences.',
    experienceAns: 12,
    tarif_jour: 18000,
    disponibilite: 'Disponible',
    note_moyenne: 4.9,
    vues_profil: 980,
    status: 'approved',
    rgpdConsent: true,
    avatarBg: '#0f766e',
    initials: 'KY',
    featured: true,
    portfolio: buildGenericPortfolio('art2', 'Abidjan', 'Peinture bâtiment', 'Décoration murale', [
      ['#0f766e', '#f0fdfa', '#134e4a'],
      ['#1e293b', '#e2e8f0', '#f59e0b'],
      ['#b45309', '#fef3c7', '#78350f']
    ])
  },
  {
    id: 'art-3',
    nom_prenoms: 'Bamba Lassina',
    email: 'lassina.bamba.auto@gmail.com',
    tel: '+225 01 40 77 65 21',
    whatsappAutorise: true,
    ville: 'Abidjan',
    commune: 'Koumassi (Zone Industrielle)',
    lat: 5.2918,
    lng: -3.9542,
    specialites: ['Peinture automobile', 'Sérigraphie'],
    bio: 'Peintre carrossier formé en cabine professionnelle. Peinture intégrale métallisée, raccords invisibles, vernis céramique et lettrage véhicules utilitaires.',
    experienceAns: 10,
    tarif_jour: 30000,
    disponibilite: 'Disponible',
    note_moyenne: 4.7,
    vues_profil: 760,
    status: 'approved',
    rgpdConsent: true,
    avatarBg: '#1d4ed8',
    initials: 'BL',
    featured: true,
    portfolio: buildGenericPortfolio('art3', 'Abidjan', 'Peinture automobile', 'Sérigraphie', [
      ['#1d4ed8', '#dbeafe', '#0f172a'],
      ['#dc2626', '#fee2e2', '#18181b'],
      ['#334155', '#f1f5f9', '#0284c7']
    ])
  },
  {
    id: 'art-4',
    nom_prenoms: 'Ahoua Nadia Traoré',
    email: 'nadia.traore.art@gmail.com',
    tel: '+225 07 58 90 14 33',
    whatsappAutorise: true,
    ville: 'Abidjan',
    commune: 'Marcory (Zone 4)',
    lat: 5.3016,
    lng: -3.9794,
    specialites: ['Artiste plasticien', 'Illustrateur', 'Décoration murale'],
    bio: 'Artiste plasticienne diplômée des Beaux-Arts d’Abidjan. Création de toiles contemporaines, fresques d’hôtels et illustrations murales identitaires.',
    experienceAns: 7,
    tarif_jour: 35000,
    disponibilite: 'Sur RDV',
    note_moyenne: 4.9,
    vues_profil: 1105,
    status: 'approved',
    rgpdConsent: true,
    avatarBg: '#9333ea',
    initials: 'AT',
    featured: true,
    portfolio: buildGenericPortfolio('art4', 'Abidjan', 'Artiste plasticien', 'Illustrateur', [
      ['#9333ea', '#fae8ff', '#f59e0b'],
      ['#be123c', '#ffe4e6', '#1e293b'],
      ['#0f766e', '#fef3c7', '#7c2d12']
    ])
  },
  {
    id: 'art-5',
    nom_prenoms: 'Soro Adama',
    email: 'adama.soro.calli@gmail.com',
    tel: '+225 05 65 32 10 49',
    whatsappAutorise: true,
    ville: 'Bouaké',
    commune: 'Commerce',
    lat: 7.6906,
    lng: -5.0303,
    specialites: ['Calligraphie', 'Dessinateur', 'Sérigraphie'],
    bio: 'Calligraphe et dessinateur d’enseignes à Bouaké. Réalisation de panneaux peints à la main, lettrage architectural et portraits au fusain et acrylique.',
    experienceAns: 8,
    tarif_jour: 15000,
    disponibilite: 'Disponible',
    note_moyenne: 4.6,
    vues_profil: 520,
    status: 'approved',
    rgpdConsent: true,
    avatarBg: '#b45309',
    initials: 'SA',
    featured: false,
    portfolio: buildGenericPortfolio('art5', 'Bouaké', 'Calligraphie', 'Dessinateur', [
      ['#b45309', '#fffbeb', '#1c1917'],
      ['#1e293b', '#f8fafc', '#d97706']
    ])
  },
  {
    id: 'art-6',
    nom_prenoms: 'N’Guessan Patrick',
    email: 'patrick.nguessan.btp@gmail.com',
    tel: '+225 07 09 18 45 67',
    whatsappAutorise: true,
    ville: 'Yamoussoukro',
    commune: 'Quartier Millionnaire',
    lat: 6.8276,
    lng: -5.2893,
    specialites: ['Peinture bâtiment', 'Décoration murale'],
    bio: 'Artisan peintre certifié à Yamoussoukro. Enduit lissé, stuc vénitien, peinture extérieure haute résistance UV et étanchéité de toitures terrasses.',
    experienceAns: 11,
    tarif_jour: 20000,
    disponibilite: 'Disponible',
    note_moyenne: 4.7,
    vues_profil: 645,
    status: 'approved',
    rgpdConsent: true,
    avatarBg: '#0369a1',
    initials: 'NP',
    featured: false,
    portfolio: buildGenericPortfolio('art6', 'Yamoussoukro', 'Peinture bâtiment', 'Décoration murale', [
      ['#0369a1', '#e0f2fe', '#0f172a'],
      ['#ca8a04', '#fef9c3', '#422006']
    ])
  },
  {
    id: 'art-7',
    nom_prenoms: 'Gnahoré Sylvain',
    email: 'sylvain.gnahore.sculpt@gmail.com',
    tel: '+225 01 51 22 98 04',
    whatsappAutorise: true,
    ville: 'Grand-Bassam',
    commune: 'Quartier France',
    lat: 5.2116,
    lng: -3.7388,
    specialites: ['Sculpteur', 'Artiste plasticien'],
    bio: 'Sculpteur sur bois, béton cellulaire et résine patinée à Grand-Bassam. Bas-reliefs muraux pour jardins, hôtels balnéaires et espaces culturels.',
    experienceAns: 14,
    tarif_jour: 32000,
    disponibilite: 'En mission',
    note_moyenne: 4.8,
    vues_profil: 710,
    status: 'approved',
    rgpdConsent: true,
    avatarBg: '#7c2d12',
    initials: 'GS',
    featured: false,
    portfolio: buildGenericPortfolio('art7', 'Grand-Bassam', 'Sculpteur', 'Artiste plasticien', [
      ['#7c2d12', '#ffedd5', '#292524'],
      ['#0f766e', '#ccfbf1', '#134e4a']
    ])
  },
  {
    id: 'art-8',
    nom_prenoms: 'Diallo Fatoumata',
    email: 'fatoumata.diallo.deco@gmail.com',
    tel: '+225 05 76 41 20 88',
    whatsappAutorise: true,
    ville: 'Abidjan',
    commune: 'Plateau',
    lat: 5.3235,
    lng: -4.0205,
    specialites: ['Décoration murale', 'Calligraphie', 'Peinture bâtiment'],
    bio: 'Spécialiste des espaces corporate et boutiques au Plateau. Pose de papier peint panoramique, peinture acoustique, lettrage mural doré et finitions mates.',
    experienceAns: 6,
    tarif_jour: 22000,
    disponibilite: 'Disponible',
    note_moyenne: 4.5,
    vues_profil: 490,
    status: 'approved',
    rgpdConsent: true,
    avatarBg: '#be185d',
    initials: 'DF',
    featured: false,
    portfolio: buildGenericPortfolio('art8', 'Abidjan', 'Décoration murale', 'Calligraphie', [
      ['#be185d', '#fce7f3', '#1e293b'],
      ['#0f172a', '#fde68a', '#334155']
    ])
  },
  {
    id: 'art-9',
    nom_prenoms: 'Ouattara Moussa',
    email: 'moussa.ouattara.sp@gmail.com',
    tel: '+225 07 79 33 55 12',
    whatsappAutorise: true,
    ville: 'San-Pédro',
    commune: 'Balmer',
    lat: 4.7485,
    lng: -6.6363,
    specialites: ['Peinture bâtiment', 'Peinture automobile'],
    bio: 'Peintre polyvalent à San-Pédro : protection anti-corrosion marine pour bâtiments côtiers, façades résidentielles et peinture époxy sols industriels.',
    experienceAns: 9,
    tarif_jour: 19000,
    disponibilite: 'Disponible',
    note_moyenne: 4.6,
    vues_profil: 430,
    status: 'approved',
    rgpdConsent: true,
    avatarBg: '#047857',
    initials: 'OM',
    featured: false,
    portfolio: buildGenericPortfolio('art9', 'San-Pédro', 'Peinture bâtiment', 'Peinture automobile', [
      ['#047857', '#d1fae5', '#064e3b'],
      ['#0284c7', '#e0f2fe', '#0c4a6e']
    ])
  },
  {
    id: 'art-10',
    nom_prenoms: 'Coulibaly Ibrahim',
    email: 'ibrahim.coulibaly.art@gmail.com',
    tel: '+225 05 04 88 71 29',
    whatsappAutorise: false,
    ville: 'Korhogo',
    commune: 'Soba',
    lat: 9.4580,
    lng: -5.6296,
    specialites: ['Dessinateur', 'Illustrateur', 'Peinture bâtiment'],
    bio: 'Dessinateur et peintre mural à Korhogo. Création d’enseignes illustrées pour écoles, centres de santé, et peinture de bâtiments administratifs.',
    experienceAns: 7,
    tarif_jour: 14000,
    disponibilite: 'Sur RDV',
    note_moyenne: 4.4,
    vues_profil: 315,
    status: 'approved',
    rgpdConsent: true,
    avatarBg: '#4338ca',
    initials: 'CI',
    featured: false,
    portfolio: buildGenericPortfolio('art10', 'Korhogo', 'Dessinateur', 'Illustrateur', [
      ['#4338ca', '#e0e7ff', '#1e1b4b'],
      ['#d97706', '#fef3c7', '#78350f']
    ])
  },
  // Profil en attente pour illustrer immédiatement la file de modération Admin (TRD section 3)
  {
    id: 'art-pending-1',
    nom_prenoms: 'Zadi Franck Olivier',
    email: 'franck.zadi@gmail.com',
    tel: '+225 07 12 67 89 01',
    whatsappAutorise: true,
    ville: 'Daloa',
    commune: 'Lobia',
    lat: 6.8774,
    lng: -6.4502,
    specialites: ['Peinture bâtiment', 'Décoration murale'],
    bio: 'Jeune artisan peintre sérieux basé à Daloa, 4 ans d’expérience sur chantiers villas et commerces.',
    experienceAns: 4,
    tarif_jour: 15000,
    disponibilite: 'Disponible',
    note_moyenne: 5.0,
    vues_profil: 0,
    status: 'pending',
    rgpdConsent: true,
    avatarBg: '#64748b',
    initials: 'ZF',
    featured: false,
    portfolio: buildGenericPortfolio('artp1', 'Daloa', 'Peinture bâtiment', 'Décoration murale', [
      ['#475569', '#f1f5f9', '#0f172a']
    ])
  }
];

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    artisanId: 'art-1',
    auteur: 'Jean-Marc Aka',
    note: 5,
    commentaire: 'Marie a réalisé une fresque magnifique dans notre salon à Cocody et 40 tote-bags en sérigraphie. Travail ultra propre et ponctuel !',
    date: '2026-11-18',
    status: 'approved'
  },
  {
    id: 'rev-2',
    artisanId: 'art-1',
    auteur: 'Résidence Les Orchidées',
    note: 5,
    commentaire: 'Très créative et à l’écoute. Le rendu effet béton ciré est exactement ce que nous voulions.',
    date: '2026-10-29',
    status: 'approved'
  },
  {
    id: 'rev-3',
    artisanId: 'art-2',
    auteur: 'Entreprise Ivoire Bâtiment',
    note: 5,
    commentaire: 'Équipe sérieuse, chantier R+3 livré avec 2 jours d’avance à Yopougon.',
    date: '2026-11-05',
    status: 'approved'
  },
  {
    id: 'rev-4',
    artisanId: 'art-3',
    auteur: 'Garage Kouassi',
    note: 5,
    commentaire: 'Raccord peinture métallisée impeccable, aucune différence de teinte.',
    date: '2026-10-12',
    status: 'approved'
  },
  {
    id: 'rev-5',
    artisanId: 'art-4',
    auteur: 'Hôtel La Lagune',
    note: 5,
    commentaire: 'Œuvres murales très appréciées par nos clients internationaux.',
    date: '2026-11-10',
    status: 'approved'
  },
  {
    id: 'rev-pending-1',
    artisanId: 'art-2',
    auteur: 'Mme Touré Awa',
    note: 4,
    commentaire: 'Bon travail de façade, peinture très propre.',
    date: '2026-12-10',
    status: 'pending'
  }
];

const INITIAL_JOBS = [
  {
    id: 'job-1',
    titre: 'Chef d’équipe Peinture Bâtiment (Immeuble R+4)',
    entreprise: 'SICOGI Rénovation Partenaire',
    ville: 'Abidjan',
    commune: 'Cocody Angré',
    contrat: 'Mission / Chantier',
    salaire: '450 000 FCFA / chantier',
    salaireMin: 450000,
    date_limite: '2027-01-15',
    specialite: 'Peinture bâtiment',
    description: 'Recherche une équipe de 3 peintres bâtiment qualifiés pour préparation enduit, ponçage et peinture acrylique intérieure/extérieure sur un immeuble R+4 neuf.',
    contactNom: 'M. Kouassi Bernard (Conducteur travaux)',
    contactTel: '+225 07 08 45 12 90',
    contactEmail: 'travaux.angre@sicogi-partenaire.ci',
    adresseChantier: 'Cocody Angré 8e Tranche, derrière la station Shell',
    status: 'approved'
  },
  {
    id: 'job-2',
    titre: 'Décorateur / Fresquiste pour Restaurant Bord de Lagune',
    entreprise: 'La Terrasse Éburnéenne',
    ville: 'Abidjan',
    commune: 'Marcory Zone 4',
    contrat: 'Sous-traitance',
    salaire: '350 000 FCFA forfait',
    salaireMin: 350000,
    date_limite: '2027-01-10',
    specialite: 'Décoration murale',
    description: 'Réalisation de 2 fresques murales tropicales contemporaines (24 m² au total) + patine décorative sur piliers. Matériel et échafaudage fournis.',
    contactNom: 'Mme Clarisse B.',
    contactTel: '+225 05 55 90 12 34',
    contactEmail: 'direction@terrasse-eburneenne.ci',
    adresseChantier: 'Rue Paul Langevin, Marcory Zone 4',
    status: 'approved'
  },
  {
    id: 'job-3',
    titre: 'Peintre Carrossier Automobile Confirmé',
    entreprise: 'Ivoire Motors Pro',
    ville: 'Abidjan',
    commune: 'Koumassi',
    contrat: 'CDI',
    salaire: '220 000 FCFA / mois + primes',
    salaireMin: 220000,
    date_limite: '2027-01-25',
    specialite: 'Peinture automobile',
    description: 'Poste stable en atelier équipé de cabine de peinture moderne. Maîtrise du masticage, apprêt et pistolet HVLP exigée.',
    contactNom: 'RH Ivoire Motors',
    contactTel: '+225 01 42 78 65 00',
    contactEmail: 'recrutement@ivoiremotors.ci',
    adresseChantier: 'Boulevard du Cameroun, Koumassi',
    status: 'approved'
  },
  {
    id: 'job-4',
    titre: 'Opérateur Sérigraphie Textile & Enseignes',
    entreprise: 'Atelier Kente Print',
    ville: 'Bouaké',
    commune: 'Quartier Commerce',
    contrat: 'CDD',
    salaire: '160 000 FCFA / mois',
    salaireMin: 160000,
    date_limite: '2027-01-18',
    specialite: 'Sérigraphie',
    description: 'Contrat de 6 mois renouvelable pour tirages sérigraphiques sur tee-shirts, panneaux publicitaires et bâches. Expérience de 2 ans souhaitée.',
    contactNom: 'M. Konaté Seydou',
    contactTel: '+225 05 44 19 82 71',
    contactEmail: 'atelier@kenteprint.ci',
    adresseChantier: 'Avenue de la République, Bouaké',
    status: 'approved'
  },
  {
    id: 'job-5',
    titre: 'Peintre Ravalement & Traitement Fissures Villas',
    entreprise: 'Résidences du Lac',
    ville: 'Yamoussoukro',
    commune: 'Habitat',
    contrat: 'Mission / Chantier',
    salaire: '300 000 FCFA / mois',
    salaireMin: 300000,
    date_limite: '2027-01-30',
    specialite: 'Peinture bâtiment',
    description: 'Rénovation de 5 villas administratives : rebouchage fissures actives, impression fixatrice et deux couches façade anti-algues.',
    contactNom: 'M. Yao Désiré',
    contactTel: '+225 07 77 31 09 44',
    contactEmail: 'maintenance@residenceslac.ci',
    adresseChantier: 'Quartier Habitat, Yamoussoukro',
    status: 'approved'
  },
  {
    id: 'job-6',
    titre: 'Artiste Plasticien / Sculpteur pour Hôtel Balnéaire',
    entreprise: 'Assinie Beach Lodge',
    ville: 'Grand-Bassam',
    commune: 'Route d’Assinie',
    contrat: 'Sous-traitance',
    salaire: '550 000 FCFA projet',
    salaireMin: 550000,
    date_limite: '2027-02-05',
    specialite: 'Sculpteur',
    description: 'Création de 4 panneaux sculptés en bas-relief et tableaux muraux inspirés de l’artisanat ivoirien pour le lobby de l’hôtel.',
    contactNom: 'M. Delacroix Marc',
    contactTel: '+225 07 01 33 44 55',
    contactEmail: 'projets@assinielodge.ci',
    adresseChantier: 'Km 12 Route d’Assinie',
    status: 'approved'
  }
];

// 15 Produits de lancement répartis dans les 4 catégories du PRD
const INITIAL_PRODUCTS = [
  // Catégorie 1 : Peinture intérieure/extérieure (5 produits)
  {
    id: 'prod-1',
    nom: 'Peinture Acrylique Satinée TropiCoat 15L — Blanc Pur',
    categorie: 'peinture',
    prix: 42500,
    stock: 28,
    colorHex: '#f8fafc',
    format: 'Seau 15 Litres',
    rendement: '10 à 12 m² / L',
    description: 'Peinture acrylique lessivable haute opacité formulée pour le climat tropical ivoirien. Résiste à l’humidité et aux frottements.'
  },
  {
    id: 'prod-2',
    nom: 'Peinture Façade Anti-Pluie & UV 20L — Ocre Sahel',
    categorie: 'peinture',
    prix: 56000,
    stock: 16,
    colorHex: '#d97706',
    format: 'Seau 20 Litres',
    rendement: '8 à 10 m² / L',
    description: 'Revêtement extérieur hydrofuge microporeux protégeant durablement les façades contre les fortes pluies et le soleil.'
  },
  {
    id: 'prod-3',
    nom: 'Peinture Glycéro Brillante Bois & Métal 4L',
    categorie: 'peinture',
    prix: 18500,
    stock: 34,
    colorHex: '#0f172a',
    format: 'Pot 4 Litres',
    rendement: '12 m² / L',
    description: 'Laque alkyde antirouille idéale pour portails, grilles, boiseries et huisseries métalliques.'
  },
  {
    id: 'prod-4',
    nom: 'Sous-Couche Impression Universelle Fixatrice 15L',
    categorie: 'peinture',
    prix: 29000,
    stock: 22,
    colorHex: '#e2e8f0',
    format: 'Seau 15 Litres',
    rendement: '11 m² / L',
    description: 'Primaire d’accrochage indispensable sur ciment neuf, plâtre ou anciennes peintures farinantes.'
  },
  {
    id: 'prod-5',
    nom: 'Peinture Décorative Effet Béton Ciré 5Kg — Gris Lagune',
    categorie: 'peinture',
    prix: 24500,
    stock: 12,
    colorHex: '#64748b',
    format: 'Pot 5 Kg',
    rendement: '1,2 kg / m²',
    description: 'Enduit décoratif minéral prêt à l’emploi pour salons, bureaux modernes et têtes de lit.'
  },
  // Catégorie 2 : Colorants (3 produits)
  {
    id: 'prod-6',
    nom: 'Colorant Universel Concentré 250ml — Terracotta Abidjan',
    categorie: 'colorants',
    prix: 3500,
    stock: 60,
    colorHex: '#c2410c',
    format: 'Flacon 250 ml',
    rendement: 'Teinte jusqu’à 15L',
    description: 'Pigment liquide haute concentration compatible peintures à l’eau et glycéro. Teinte chaleureuse terre cuite.'
  },
  {
    id: 'prod-7',
    nom: 'Coffret 6 Pigments Décoration & Fresque (6 x 100ml)',
    categorie: 'colorants',
    prix: 12000,
    stock: 19,
    colorHex: '#0f766e',
    format: 'Coffret 6 flacons',
    rendement: 'Mélange illimité',
    description: 'Assortiment de pigments purs (Ocre jaune, Bleu Majorelle, Vert émeraude, Rouge carmin, Noir charbon, Or).'
  },
  {
    id: 'prod-8',
    nom: 'Colorant Haute Tenue Extérieure 500ml — Vert Palmier',
    categorie: 'colorants',
    prix: 5800,
    stock: 41,
    colorHex: '#059669',
    format: 'Flacon 500 ml',
    rendement: 'Teinte jusqu’à 25L',
    description: 'Pigment résistant aux rayons UV, conçu pour les façades extérieures et murs de clôture.'
  },
  // Catégorie 3 : Traitement fissures (3 produits)
  {
    id: 'prod-9',
    nom: 'Mastic Élastomère Anti-Fissures Extérieures 5Kg',
    categorie: 'fissures',
    prix: 16500,
    stock: 25,
    colorHex: '#cbd5e1',
    format: 'Seau 5 Kg',
    rendement: 'Fissures 1 à 10 mm',
    description: 'Enduit souple fibré qui absorbe les micro-mouvements du bâtiment sans se craqueler.'
  },
  {
    id: 'prod-10',
    nom: 'Enduit de Lissage Fin Intérieur Prêt à l’Emploi 15Kg',
    categorie: 'fissures',
    prix: 14000,
    stock: 30,
    colorHex: '#f1f5f9',
    format: 'Seau 15 Kg',
    rendement: '1 kg / m²',
    description: 'Pâte blanche ultra fine pour obtenir des murs parfaitement lisses avant peinture satinée.'
  },
  {
    id: 'prod-11',
    nom: 'Bande Armée Fibre de Verre + Résine Étanchéité (Kit)',
    categorie: 'fissures',
    prix: 9500,
    stock: 37,
    colorHex: '#94a3b8',
    format: 'Rouleau 50m + 1L',
    rendement: '50 mètres linéaires',
    description: 'Renfort anti-fissures pour jonctions de murs, angles et reprise de fissures actives.'
  },
  // Catégorie 4 : Outils bâtiment (4 produits)
  {
    id: 'prod-12',
    nom: 'Kit Rouleau Microfibre Pro 220mm + Perche Télescopique 2m',
    categorie: 'outils',
    prix: 13500,
    stock: 44,
    colorHex: '#ea580c',
    format: 'Manchon + Monture + Perche',
    rendement: 'Usage intensif',
    description: 'Rouleau anti-goutte haute densité avec perche aluminium réglable pour plafonds et façades.'
  },
  {
    id: 'prod-13',
    nom: 'Lot de 5 Pinceaux & Brosses Rechampir Pro (Soies Mixtes)',
    categorie: 'outils',
    prix: 8500,
    stock: 52,
    colorHex: '#b45309',
    format: 'Pack 5 tailles',
    rendement: 'Précision angles',
    description: 'Manches ergonomiques en bois verni, virole inoxydable. Parfait pour angles, boiseries et moulures.'
  },
  {
    id: 'prod-14',
    nom: 'Couteau à Enduire Inox 25cm + Platoir de Finition',
    categorie: 'outils',
    prix: 11000,
    stock: 33,
    colorHex: '#475569',
    format: 'Duo Inox Pro',
    rendement: 'Lissage rapide',
    description: 'Lames souples en acier inoxydable ne laissant aucune trace noire sur les enduits blancs.'
  },
  {
    id: 'prod-15',
    nom: 'Bâche de Protection Chantier Renforcée 4m x 5m + Ruban',
    categorie: 'outils',
    prix: 6500,
    stock: 65,
    colorHex: '#0284c7',
    format: '20 m² + 2 rubans',
    rendement: 'Réutilisable',
    description: 'Bâche épaisse imperméable avec 2 rouleaux de ruban de masquage pro sans résidu de colle.'
  }
];
