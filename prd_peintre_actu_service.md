# PRD — Product Requirements Document

**Nom du projet :** PEINTRE ACTU SERVICE  
**Version :** 1.1  
**Zone cible :** Côte d’Ivoire  
**Devise :** FCFA (XOF)  
**Contacts officiels :** WhatsApp `+225 05 46 42 88 48` | Email `noelmagbi09@gmail.com`

---

## 1. Vision & Objectifs du produit
**PEINTRE ACTU SERVICE** est une plateforme web **100 % responsive (Mobile-First)** destinée à mettre en relation les peintres en bâtiment, décorateurs et artistes avec des clients particuliers et entreprises en Côte d’Ivoire.

**Fonctions principales :**
- Annuaire public et géolocalisé des peintres et artisans.
- Publication de travaux / portfolios (images, vidéos, documents PDF).
- Offres d’emploi avec droit de candidature payant (**2 000 FCFA** via Mobile Money).
- Boutique e-commerce de peinture et d’outillage bâtiment.
- Contact direct via WhatsApp (`+2250546428848`) et email (`noelmagbi09@gmail.com`).

---

## 2. Personas & Utilisateurs cibles
1. **Le Client (Particulier / Entreprise) :** Recherche un artisan fiable et vérifié dans sa ville ou commune, consulte ses réalisations et avis, puis le contacte rapidement sur WhatsApp.
2. **L’Artisan (Peintre / Décorateur / Artiste) :** Majoritairement sur smartphone (~80 % des utilisateurs). Crée son profil, expose ses œuvres et postule aux offres d’emploi en réglant 2 000 FCFA par candidature.
3. **L’Administrateur :** Modère les nouveaux comptes artisans, les offres d’emploi et les avis avant publication, gère les commandes de la boutique et suit les encaissements Mobile Money.

---

## 3. Structure des pages & Exigences fonctionnelles

### 3.1 Accueil
- **Hero :** Titre *"Trouvez le meilleur peintre en Côte d’Ivoire"* + bouton **"Devenir artisan"**.
- **Recherche rapide :** Par métier/spécialité et par ville.
- **Sections mises en avant :**
  - Artisans en vedette (photo, nom, spécialités, ville).
  - Dernières offres d’emploi.
  - Produits phares de la boutique.
- **CTA WhatsApp fixe :** Bouton flottant *"Recruter maintenant"* → `+2250546428848`.

### 3.2 Annuaire des Peintres
- **Filtres :** Spécialité, Ville, Note moyenne, Disponibilité.
- **Double affichage :** Vue liste + vue carte interactive (**Google Maps**).
- **Carte artisan :** Photo, Nom & Prénoms, Spécialités, Ville/Commune, Note ★, Disponibilité, bouton **"Voir profil"**.

### 3.3 Profil Public Peintre
- **En-tête :** Photo + Nom & Prénoms + Ville + Badges spécialités + Note.
- **À propos :** Bio, années d’expérience, tarifs.
- **Mes Œuvres (3 onglets) :**
  1. *Images* : galerie photos avec titre, description et date.
  2. *Vidéos* : liens YouTube/Vimeo ou upload MP4.
  3. *Documents* : PDF téléchargeables (devis, certificats, avant/après).
- **Avis clients :** Notes de 1 à 5 étoiles + commentaires.
- **Coordonnées :** Bouton WhatsApp (si autorisé par l’artisan) + email professionnel.

### 3.4 Offres d’emploi
- Liste avec filtres : ville, type de contrat, salaire.
- Détail de l’offre : description complète, entreprise.
- Bouton **"Postuler"** → popup de paiement **2 000 FCFA** via Mobile Money (Orange Money, MTN MoMo, Wave).
- Après confirmation du paiement : accès aux coordonnées de l’entreprise ou au formulaire de candidature.

### 3.5 Boutique E-commerce
- **Catégories :** Peinture intérieure/extérieure, Colorants, Traitement fissures, Outils bâtiment.
- **Fiche produit :** Prix, stock disponible, description technique.
- **Tunnel d’achat :** Panier + paiement Mobile Money (CinetPay / FedaPay) + suivi de commande.

### 3.6 Espace Artisan — Mon Compte
- Tableau de bord : vues du profil, candidatures envoyées.
- Modifier le profil : infos personnelles, spécialités multiples, tarifs, disponibilité.
- Gérer le portfolio : ajouter / supprimer des images, vidéos et documents PDF.
- Mes candidatures : suivi des statuts (`en cours`, `refusé`, `accepté`).

### 3.7 Espace Admin
- Validation manuelle des nouveaux comptes artisans avant publication.
- Publier / modifier / supprimer les offres d’emploi.
- Gérer les commandes de la boutique.
- Consulter l’historique des paiements de **2 000 FCFA** reçus.
- Modérer les avis et commentaires clients.

### 3.8 Pages légales & Contact
- Page À propos de **PEINTRE ACTU SERVICE**.
- CGU / CGV incluant explicitement la clause de paiement de **2 000 FCFA par candidature**.
- Page Contact : formulaire + email `noelmagbi09@gmail.com` + bouton WhatsApp `+2250546428848`.

---

## 4. Parcours utilisateur principal
1. Le client va sur **"Peintres"** et filtre par *"Sérigraphie"* + *"Abidjan"*.
2. Il voit la carte *"Marie Koné"* (photo, spécialités, Cocody, note 4.8★).
3. Il ouvre son profil, parcourt 15 photos de ses œuvres, 2 vidéos timelapse et télécharge son certificat PDF.
4. Il clique sur **"Contacter"** → WhatsApp s’ouvre avec un message pré-rempli.
5. Une entreprise publie une offre → l’admin la valide → l’offre devient visible sur le site.
6. Un artisan clique sur **"Postuler"** → paie **2 000 FCFA** via Wave → accède aux coordonnées de l’entreprise.

---

## 5. Exigences légales & Critères de succès
- **Consentement RGPD CI :** Case à cocher obligatoire à l’inscription pour autoriser l’affichage public du nom, de la ville et des œuvres du peintre.
- **Modération préalable :** Validation admin obligatoire avant publication de tout profil ou offre pour éviter les arnaques.
- **Contenu de lancement :** 10 profils artisans de démonstration et 15 produits en boutique dès l’ouverture.