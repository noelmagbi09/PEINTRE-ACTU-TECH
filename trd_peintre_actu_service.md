# TRD — Technical Requirements Document

**Nom du projet :** PEINTRE ACTU SERVICE  
**Version :** 1.1  
**Architecture cible :** WordPress (Mobile-First)  
**Contacts officiels :** WhatsApp `+225 05 46 42 88 48` | Email `noelmagbi09@gmail.com`

---

## 1. Stack technologique & Outils

| Fonction | Détail technique | Solution / Technologie |
| :--- | :--- | :--- |
| **Hébergement & Domaine** | Domaine `.ci` ou `.com` + serveur avec certificat SSL (HTTPS) | Hostinger ou OVH |
| **CMS & Thème** | Base responsive Mobile-First | WordPress + **Astra Pro** ou **Kadence** |
| **Inscription Artisan** | Email + téléphone + mot de passe + spécialités multiples | **WordPress UserPro** ou Custom Post Type (`artisan`) |
| **Spécialités** | Peinture bâtiment, Décoration murale, Illustrateur, Dessinateur, Calligraphie, Sérigraphie, Peinture automobile, Sculpteur, Artiste plasticien | **ACF** (Case à cocher multiple) |
| **Portfolio** | Upload 10 images max/projet + vidéos + documents PDF | **ACF Repeater** + Media Library |
| **Paiement candidature** | 2 000 FCFA par offre via Orange Money / MTN MoMo / Wave | API **CinetPay** ou **FedaPay** |
| **Offres d’emploi** | Publication, filtrage et déblocage après paiement | **WP Job Manager** + **Paid Listings** |
| **Boutique E-commerce** | Catalogue, stock, panier, suivi de commande | **WooCommerce** + CinetPay / FedaPay |
| **Recherche avancée** | Filtrage par métier, ville, note moyenne | **Search & Filter Pro** ou **Algolia** |
| **Géolocalisation** | Pins sur carte pour chaque peintre | **Google Maps API** |
| **Notifications** | Email automatique quand une offre correspond au profil artisan | **WP Mail SMTP** (`noelmagbi09@gmail.com`) |

---

## 2. Schéma de base de données simplifié

### Table `users`
- `id` (INT, PK)
- `nom_prenoms` (VARCHAR)
- `email` (VARCHAR, UNIQUE)
- `tel` (VARCHAR, UNIQUE)
- `role` (ENUM : `artisan`, `client`, `admin`)
- `ville` (VARCHAR)
- `commune` (VARCHAR)
- `photo_profil` (VARCHAR / URL)

### Table `artisans`
- `user_id` (INT, PK/FK → `users.id`)
- `bio` (TEXT)
- `specialites` (JSON)
- `tarif_jour` (INT / DECIMAL en FCFA)
- `disponibilite` (ENUM : `Disponible`, `En mission`, `Sur RDV`)
- `note_moyenne` (FLOAT)

### Table `portfolio`
- `id` (INT, PK)
- `artisan_id` (INT, FK → `artisans.user_id`)
- `type` (ENUM : `image`, `video`, `document`)
- `fichier_url` (VARCHAR)
- `titre_oeuvre` (VARCHAR)
- `description` (TEXT)
- `date_realisation` (DATE)

### Table `offres_emploi`
- `id` (INT, PK)
- `titre` (VARCHAR)
- `description` (TEXT)
- `ville` (VARCHAR)
- `salaire` (VARCHAR / INT)
- `date_limite` (DATE)
- `entreprise_id` (INT, FK → `users.id`)

### Table `candidatures`
- `id` (INT, PK)
- `offre_id` (INT, FK → `offres_emploi.id`)
- `artisan_id` (INT, FK → `artisans.user_id`)
- `date_candidature` (DATETIME)
- `statut` (ENUM : `paiement_en_attente`, `paye`, `envoye`)

### Table `produits` (WooCommerce)
- `id` (INT, PK)
- `nom` (VARCHAR)
- `categorie` (ENUM : `peinture`, `colorant`, `traitement_fissure`, `outils`)
- `prix` (INT en FCFA)
- `stock` (INT)

### Table `commandes` (WooCommerce)
- `id` (INT, PK)
- `user_id` (INT, FK → `users.id`)
- `produits` (JSON)
- `montant_total` (INT en FCFA)
- `statut` (VARCHAR)

---

## 3. Sécurité, Performance & Règles techniques
- **Limite d’upload :** **5 Mo maximum par image** pour préserver la vitesse de chargement sur mobile (réseau 3G/4G).
- **Modération stricte :** Tout nouveau profil artisan et toute nouvelle offre d’emploi sont créés avec le statut `pending` (en attente) jusqu’à validation manuelle par l’admin.
- **Consentement RGPD CI :** Validation côté formulaire d’une case obligatoire avant soumission du compte artisan.
- **Tunnel de paiement (2 000 FCFA) :** Vérification côté serveur via Webhook/IPN CinetPay ou FedaPay avant de passer une candidature à `paye` et de révéler les coordonnées de l’entreprise.

---

## 4. Plan de déploiement en 6 semaines

### Semaines 1–2 : Préparation
1. Acheter le nom de domaine `.ci` / `.com` + hébergement Hostinger / OVH avec SSL.
2. Installer WordPress + thème Astra Pro ou Kadence responsive.
3. Rédiger les CGU/CGV avec la clause de paiement de **2 000 FCFA** par candidature.

### Semaines 3–4 : Développement core
1. Configurer **WooCommerce** pour la boutique + **CinetPay** pour Mobile Money CI.
2. Installer **WP Job Manager** + extension **Paid Listings** pour le paiement de 2 000 FCFA par offre.
3. Créer le CPT **`Artisan`** avec champs ACF : `nom_prenoms`, `ville`, `commune`, `specialites[]`, `portfolio[]`.

### Semaine 5 : Design & Contenu
1. Optimiser l’interface en **Mobile-First** (80 % des artisans sont sur téléphone).
2. Ajouter **10 profils artisans fictifs** pour remplir l’annuaire.
3. Mettre en ligne **15 produits** dans la boutique.

### Semaine 6 : Test & Lancement
1. Tester le paiement réel de **2 000 FCFA** sur une vraie offre depuis Android et iPhone.
2. Vérifier l’affichage sur petits écrans mobiles.
3. Lancer les publicités Facebook / WhatsApp Status ciblant **Abidjan, Bouaké et Yamoussoukro**.

---

## 5. Budget estimé de démarrage

| Poste | Coût estimé |
| :--- | :--- |
| Nom de domaine `.ci` | 15 000 FCFA / an |
| Hébergement WordPress | 60 000 FCFA / an |
| Thème Astra Pro | 40 000 FCFA / an |
| Plugins CinetPay + WP Job Manager Paid Listings | 80 000 FCFA / an |
| Développement freelance CI (si sous-traité) | 300 000 à 500 000 FCFA (une fois) |
| **Total estimé de démarrage** | **~500 000 FCFA** |