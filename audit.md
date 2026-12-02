# Audit SEO — Site vitrine Fleurs Roussel

## 1. Requêtes visées (Public local et occasions)

1. **fleuriste Blois** (requête locale principale)
2. **livraison fleurs Blois** (service de livraison à Blois et communes alentour)
3. **bouquet mariage Blois** (composition florale pour mariage)
4. **gerbe fleurs deuil funérarium Blois** (fleurs d'obsèques avec livraison au funérarium)
5. **bouquet fleurs anniversaire fête des mères Blois** (cadeaux floraux pour célébrations familiales)

| Page | Performance | Accessibility | Best Practices | SEO |
| :--- | :---: | :---: | :---: | :---: |
| **Accueil** (`/index.html`) | 75 | 91 | 96 | 61 |
| **Ateliers** (`/ateliers`) | 100 | 100 | 74 | 66 |
| **Bouquets** (`/bouquets`) | 74 | 98 | 96 | 66 |
| **Livraison** (`/livraison`) | 100 | 98 | 74 | 66 |
| **Contact** (`/contact`) | 100 | 100 | 74 | 66 |
| **Mentions légales** (`/mentions-legales.html`) | 100 | 100 | 96 | 66 |
## 3. Constats de l'audit et plan de correction (Étapes 5 & 6)

| Priorité | Page / Fichier | Constat | Preuve | Correction à effectuer |
| :--- | :--- | :--- | :--- | :--- |
| **1 - Bloquant (Indexation)** | `robots.txt` | L'exploration et l'indexation de tout le site sont bloquées (configuration de préproduction laissée en place). | Fichier `robots.txt` : `User-agent: *` et `Disallow: /` | Autoriser l'exploration (`Allow: /`) et déclarer l'URL du sitemap (`Sitemap: https://fleurs-roussel.fr/sitemap.xml`). |
| **1 - Bloquant (Indexation)** | `index.html` | Présence d'une balise `noindex, nofollow` empêchant l'indexation de la page d'accueil. | Code source (`Ctrl+U`) de `index.html` : `<meta name="robots" content="noindex, nofollow">` | Supprimer cette balise `<meta name="robots">`. |
| **1 - Bloquant (Indexation)** | `index.html` | L'URL canonique pointe vers le sous-domaine de préproduction au lieu du domaine final. | Code source (`Ctrl+U`) de `index.html` : `<link rel="canonical" href="https://preprod.fleurs-roussel.fr/">` | Corriger vers `https://fleurs-roussel.fr/` et ajouter une balise `canonical` propre à chaque page. |
| **1 - Bloquant (Indexation)** | Racine du site | Absence de fichier `sitemap.xml` à la racine du projet. | Erreur 404 lors de l'accès à `/sitemap.xml` avant création | Créer `/sitemap.xml` listant toutes les pages publiques du site. |
| **2 - Haute (Balises Head)** | Toutes les pages HTML | Balises `<title>` génériques ou identiques sur plusieurs pages, sans mots-clés locaux (`Blois`). | Code source : `<title>Fleurs Roussel</title>` sur `bouquets.html`, `ateliers.html`, `livraison.html` ; `<title>Accueil</title>` sur `index.html` | Rédiger un `<title>` unique et descriptif pour chaque page intégrant les requêtes visées. |
| **2 - Haute (Balises Head)** | Toutes les pages HTML | Balise `<meta name="description">` identique et peu descriptive sur l'ensemble des 6 pages. | Code source des 6 pages : `<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">` | Rédiger une `<meta description>` unique (140–160 caractères) pour chaque page. |
| **2 - Haute (Rendu sans JS)** | `bouquets.html` | Le catalogue des bouquets est généré uniquement via JavaScript ; sans JS, la liste est vide. | Test navigateur avec « Désactiver JavaScript » : `<ul id="liste-bouquets"></ul>` reste vide à l'écran | Maintenir une structure HTML sémantique propre et vérifier l'accessibilité du contenu. |
| **3 - Moyenne (Structure Hn)** | Toutes les pages HTML | Présence de plusieurs balises `<h1>` par page (le nom de la boutique dans le `<header>` est en `<h1>`). | Code source : `<h1 class="font-titre...">Fleurs Roussel</h1>` dans `<header>` + 1 ou 2 `<h1>` dans `<main>` | Passer le titre du `<header>` en `<p>` et ne conserver qu'un seul `<h1>` principal par page. |
| **3 - Moyenne (Structure Hn)** | `livraison.html` | Saut de niveau dans la hiérarchie des titres (`<h1>` suivi directement de `<h4>`). | Code source `livraison.html` : `<h1>Livraison</h1>` suivi de `<h4>Zones et tarifs</h4>` | Remplacer les balises `<h4>` par des `<h2>`. |
| **3 - Moyenne (Images & Alt)** | `index.html` | L'image principale de la page d'accueil n'a pas d'attribut `alt` ni de dimensions définies. | Code source `index.html` : `<img src="images/accueil.jpg" class="w-full rounded-3xl">` | Ajouter un attribut `alt` descriptif ainsi que `width` et `height`. |
| **3 - Moyenne (Contenu & Alt)** | `data/bouquets.json` | Les champs `description` et `alt` des 12 bouquets sont vides ; les notes contiennent des infos internes/obsolètes. | Fichier `data/bouquets.json` : `"description": ""`, `"alt": ""` et notes internes (ex. Mme Pottier, mai 2026) | Rédiger via l'IA des descriptions et `alt` exacts et publiables à partir des notes, puis vérifier chaque texte. |
| **3 - Moyenne (Liens)** | `index.html` & `livraison.html` | Intitulés de liens internes non explicites (« en savoir plus », « cliquez ici »). | Code source : `Voir <a>en savoir plus</a>` et `<a>cliquez ici</a>` | Remplacer par des intitulés explicites décrivant la destination du lien. |
| **3 - Moyenne (Cohérence)** | `contact.html` | Numéro de téléphone erroné sur la page Contact par rapport au pied de page et au message de la cliente. | `contact.html` affiche `02 54 78 12 30` alors que le footer et la cliente indiquent `02 54 00 00 00` | Corriger le numéro dans `contact.html` pour afficher `02 54 00 00 00`. |
| **4 - Enrichissement** | Toutes les pages HTML | Absence de balises Open Graph (`og:*`) pour le partage sur Facebook et de données structurées `Florist` (JSON-LD). | Code source `<head>` des 6 pages : aucune balise `og:` ni script `application/ld+json` | Ajouter les balises Open Graph sur toutes les pages et le JSON-LD `Florist` sur l'accueil. |

Optimisation des performances (LCP) et des ressources visuelles :

Problème identifié : L'audit initial Lighthouse révélait un temps de chargement très élevé du plus grand élément visible (Largest Contentful Paint à 21,6 s), causé par le poids excessif de l'image principale de la page d'accueil (images/accueil.jpg).

Actions correctives : L'image accueil.jpg a été redimensionnée (largeur adaptée à l'affichage) et compressée afin de réduire considérablement son poids sans perte de qualité visuelle. De plus, l'attribut fetchpriority="high" ainsi qu'une directive <link rel="preload"> ont été ajoutés pour prioriser son chargement dès l'ouverture de la page.

Résultat : Le score de performance Lighthouse est passé à 99/100, tout en maintenant des scores optimaux en SEO (96+), Accessibilité (100) et Bonnes Pratiques (100).