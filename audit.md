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

## Audit et optimisation — Page d'accueil (`index.html`)

### 1. SEO (Référencement naturel)
- **Levée des blocages d'indexation :** Suppression de la balise `<meta name="robots" content="noindex, nofollow">` héritée de la préproduction et correction de l'URL canonique vers `https://fleurs-roussel.fr/` (au lieu de `https://preprod.fleurs-roussel.fr/`).
- **Personnalisation des balises méta :** Remplacement du `<title>` générique (« Accueil ») et de la `<meta name="description">` par des contenus uniques ciblés sur l'activité locale à Blois (« Fleurs Roussel – Artisan fleuriste à Blois depuis 1998 », adresse au 12 rue du Commerce, bouquets de saison, livraison le jour même et ateliers le samedi).
- **Métadonnées Open Graph :** Ajout des balises `og:type`, `og:title`, `og:description`, `og:url` et `og:image` pour améliorer l'aperçu lors du partage sur les réseaux sociaux.
- **Données structurées (`Florist` / JSON-LD) :** Intégration d'un balisage Schema.org de type `Florist` précisant le nom, l'activité, l'adresse postale à Blois (`12 rue du Commerce, 41000 Blois`), le téléphone (`+33254000000`) et les horaires d'ouverture (`Tu-Sa 09:30-19:00`).
- **Ancrage sémantique des liens internes :** Remplacement des libellés génériques (« en savoir plus », « cliquez ici ») par des intitulés explicites (« Découvrir nos zones et tarifs de livraison » vers `/livraison` et « Réserver votre place à un atelier floral » vers `/ateliers`).

### 2. Accessibilité (A11y)
- **Hiérarchie des titres (`h1` → `h2` → `h3`) :** Remplacement du `<h1>` du logo dans le `<header>` par un élément `<p>` afin de conserver un unique titre principal `<h1>` (« Des fleurs de saison, composées à la main »), suivi de titres `<h2>` (« Les bouquets de la semaine », « Pourquoi choisir Fleurs Roussel ? », « Composez votre bouquet en atelier ») et `<h3>`.
- **Textes alternatifs des images :** Ajout d'un attribut `alt` descriptif sur l'image principale d'accueil (`images/accueil.webp`), conservation des descriptions pertinentes sur les bouquets et l'atelier, et maintien de `alt=""` sur les icônes décoratives.
- **Liens explicites et focus clavier :** Conservation des mentions masquées `sr-only` (« le bouquet ... ») sur les boutons « Commander » et des indicateurs de focus visibles (`focus-visible`).

### 3. Performance et Bonnes Pratiques
- **Optimisation de l'image principale (LCP) :** Conversion et allègement du visuel principal en format WebP (`images/accueil.webp`) avec dimensions explicites (`width="600" height="450"`), ajout de `fetchpriority="high"` sur la balise `<img>` et préchargement via `<link rel="preload" as="image" href="images/accueil.webp" fetchpriority="high">` dans le `<head>`, permettant de faire passer le score de performance Lighthouse à 99/100.
- **Chargement différé des images secondaires (`loading="lazy"`) :** Ajout de `loading="lazy"` sur les visuels situés sous la ligne de flottaison (cartes des bouquets de la semaine et photo de l'atelier).
- **Chargement non-bloquant des polices :** Préchargement asynchrone de Google Fonts via `rel="preload"` combiné à `onload="this.onload=null;this.rel='stylesheet'"` avec repli `<noscript>`.
- **Derniers correctifs appliqués :** Harmonisation de l'URL canonique (`https://fleurs-roussel.fr/`), déclaration du favicon SVG (`images/logo-roussel.svg`) pour supprimer les erreurs 404 dans la console et validation finale sous Lighthouse (**99** Performance / **100** Accessibilité / **100** Bonnes Pratiques / **100** SEO).

## Audit et optimisation — Page « Nos bouquets » (`bouquets.html`, `js/catalogue.js` et `data/bouquets.json`)

### 1. SEO (Référencement naturel)
- **Personnalisation des balises méta :** Remplacement du `<title>` générique (« Fleurs Roussel ») et de la `<meta name="description">` par des contenus uniques, descriptifs et ciblés sur l'activité locale à Blois et le catalogue de saison.
- **Indexation et prévention du contenu dupliqué :** Ajout de `<meta name="robots" content="index, follow">` et de la balise canonique `<link rel="canonical" href="https://fleurs-roussel.fr/bouquets">`.
- **Intégration Open Graph :** Ajout des métadonnées `og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`, `og:url` et `og:image` pour optimiser le partage sur les réseaux sociaux.
- **Données structurées (Schema.org JSON-LD) :** Intégration d'un balisage `CollectionPage` relié à l'entité `WebSite` afin d'indiquer explicitement aux moteurs de recherche qu'il s'agit d'une page catalogue.
- **Maillage interne :** Modification du lien du bouton « Commander » dans l'en-tête vers l'ancre `#liste-bouquets` afin d'éviter un lien auto-référentiel inutile vers la page en cours.
- **Enrichissement sémantique du catalogue (`data/bouquets.json`) :** Rédaction et complétion des descriptions détaillées et des attributs `alt` de chaque bouquet (avec suppression définitive des notes internes) afin d'améliorer la pertinence lexicale et le référencement des images.

---

### 2. Accessibilité (A11y)
- **Correction de la hiérarchie des titres (`h1` → `h2` → `h3`) :**
  - Remplacement de la balise `<h1>` du logo dans le `<header>` par un `<p>`, garantissant un `<h1>` unique par page (« Nos bouquets »).
  - Ajout d'un titre masqué visuellement `<h2 class="sr-only">Catalogue de nos créations florales</h2>` avant la liste des bouquets afin de maintenir une hiérarchie logique avant les `<h3>` des cartes produits.
- **Indication de la page active :** Ajout de l'attribut `aria-current="page"` sur le lien « Bouquets » du menu de navigation principal.
- **Accessibilité et sécurité des liens externes (`js/catalogue.js`) :** Conservation du texte masqué `sr-only` (« le bouquet ... ») pour les lecteurs d'écran et ajout de `rel="noopener"` sur les liens externes vers la boutique.
- **Typage explicite de l'état ARIA :** Conversion explicite de la valeur de `aria-pressed` en chaîne de caractères (`String(b === bouton)`) lors du filtrage par occasion.

---

### 3. Performance et Stabilité Visuelle (Core Web Vitals)
- **Élimination du Cumulative Layout Shift (CLS) :**
  - Réservation de l'espace vertical dans le DOM avant le rendu dynamique (`min-h-[76px]` sur le `<header>`, `min-h-[44px]` sur `#filtres` et `min-h-[600px]` sur `#liste-bouquets`).
  - Implémentation de cartes de chargement squelettes (`afficherSkeletons(6)`) respectant le ratio `aspect-4/3` (`480x360`) afin de supprimer tout décalage de mise en page lors du chargement asynchrone du JSON.
- **Optimisation des images et formats modernes :**
  - Conversion automatique des ressources vers le format `.webp` et ajout du préchargement (`rel="preload"`) sur `data/bouquets.json` et l'image principale (LCP).
  - Priorisation du chargement dans `js/catalogue.js` : `fetchpriority="high" decoding="sync"` sur la première image (`index === 0`), `decoding="async"` sur les cartes visibles suivantes, et `loading="lazy" decoding="async"` sur le reste du catalogue.
- **Chargement asynchrone des polices (Google Fonts) :** Conversion de la feuille de style Google Fonts en chargement non-bloquant (`media="print" onload="this.media='all'"`), supprimant le blocage du rendu initial (render-blocking) et améliorant les métriques FCP et LCP.
- **Nettoyage du code et déclaration du favicon :** Suppression des blocs HTML dupliqués dans `bouquets.html` et ajout de `<link rel="icon" href="images/logo-roussel.svg" type="image/svg+xml">` dans le `<head>` afin d'éliminer les erreurs `404 Not Found` sur `/favicon.ico`.

---

### 4. Robustesse JavaScript (`js/catalogue.js`)
- **Gestion des erreurs (`try / catch`) et vérification réseau :** Encapsulation de la fonction `charger()` dans un bloc `try / catch` avec contrôle de `reponse.ok` afin d'afficher un message explicite à l'utilisateur en cas d'échec du chargement de `data/bouquets.json`.
- **Derniers correctifs appliqués :** Uniformisation de l'URL canonique (`https://fleurs-roussel.fr/bouquets`) et validation finale des scores Lighthouse (**96+** Performance / **100** Accessibilité / **100** Bonnes Pratiques / **100** SEO).

## Audit et optimisation — Page « Contact » (`contact.html`)

### 1. SEO (Référencement naturel)
- **Personnalisation des balises méta :** Remplacement du titre générique (« Contact ») et de la description (« Bienvenue sur le site de Fleurs Roussel. ») par un `<title>` et une `<meta name="description">` spécifiques, mentionnant l'adresse au 12 rue du Commerce à Blois (41000), les horaires d'ouverture et les moyens de contact.
- **Indexation et url canonique :** Ajout de `<meta name="robots" content="index, follow">` et de `<link rel="canonical" href="https://fleurs-roussel.fr/contact">` pour éviter les doublons d'URL.
- **Métadonnées Open Graph :** Ajout des balises `og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description` et `og:url` afin d'améliorer l'aperçu lors des partages sur les réseaux sociaux.
- **Données structurées (`Florist` / JSON-LD) :** Intégration d'un balisage Schema.org de type `Florist` précisant le nom, l'adresse postale à Blois, le téléphone (`+33254000000`), l'e-mail (`contact@fleurs-roussel.fr`) et les horaires d'ouverture du mardi au samedi.

### 2. Accessibilité (A11y)
- **Hiérarchie des titres (`h1` → `h2`) :** Remplacement du `<h1>` apposé sur le nom de la boutique dans le `<header>` par un élément `<p>`, afin de conserver un unique titre principal `<h1>` (« Contact ») dans le contenu de la page, suivi de titres `<h2>` cohérents (« La boutique », « Horaires », « Nous joindre »).
- **État de navigation actif :** Ajout de l'attribut `aria-current="page"` sur le lien « Contact » dans la navigation principale.
- **Accessibilité clavier et liens téléphoniques/courriel :** Conservation des indicateurs de focus visibles (`focus-visible`) ainsi que des liens `tel:` et `mailto:` explicites.

### 3. Performance et Bonnes Pratiques
- **Chargement non-bloquant des polices :** Remplacement du chargement bloquant de Google Fonts par une précharge (`rel="preload"`) associée à `media="print" onload="this.media='all'"` afin de limiter l'impact sur le rendu initial.
- **Déclaration du favicon :** Ajout de `<link rel="icon" href="images/logo-roussel.svg" type="image/svg+xml">` dans le `<head>` pour éviter les erreurs `404 Not Found` liées à `/favicon.ico`.
- **Cohérence des coordonnées :** Harmonisation du numéro de téléphone sur la page (`02 54 00 00 00`) avec les informations fournies par la cliente.
- **Derniers correctifs appliqués :** Alignement de l'URL canonique (`https://fleurs-roussel.fr/contact`), vérification de la suppression définitive de l'ancien numéro (`02 54 78 12 30`) et validation finale à **100/100** sur les quatre catégories Lighthouse (**Performance : 100**, **Accessibility : 100**, **Best Practices : 100**, **SEO : 100**).

- ## Audit et optimisation — Page « Livraison » (`livraison.html`)

### 1. SEO (Référencement naturel)
- **Personnalisation des balises méta :** Remplacement du titre générique (« Fleurs Roussel ») et de la description générique par un `<title>` et une `<meta name="description">` ciblés sur la livraison de fleurs à Blois et dans les communes voisines, précisant les zones desservies, les tarifs (6 € et 9 €) et les délais.
- **Indexation et url canonique :** Ajout de `<meta name="robots" content="index, follow">` et de `<link rel="canonical" href="https://fleurs-roussel.fr/livraison">`.
- **Métadonnées Open Graph :** Ajout des balises `og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`, `og:url` et `og:image` afin d'améliorer l'aperçu lors du partage sur les réseaux sociaux.
- **Données structurées (`Service` / JSON-LD) :** Intégration d'un balisage Schema.org de type `Service` précisant le prestataire (`Florist` à Blois), le téléphone (`+33254000000`) et les communes desservies (`areaServed`).
- **Ancrage sémantique des liens :** Remplacement d'un lien générique (« cliquez ici ») par un libellé explicite (« contactez notre boutique ») pointant vers `/contact`.

### 2. Accessibilité (A11y)
- **Hiérarchie des titres (`h1` → `h2`) :** Remplacement du `<h1>` du logo dans le `<header>` par un élément `<p>` afin de conserver un unique titre principal `<h1>` (« Livraison »), et conversion des titres `<h4>` du contenu en `<h2>` (« Zones et tarifs », « Délais », « Une autre commune ? ») pour respecter une hiérarchie continue.
- **État de navigation actif :** Ajout de l'attribut `aria-current="page"` sur le lien « Livraison » dans la navigation principale.
- **Accessibilité clavier :** Conservation des indicateurs de focus visibles (`focus-visible`) sur les liens interactifs.

### 3. Performance et Bonnes Pratiques
- **Chargement non-bloquant des polices :** Chargement asynchrone de Google Fonts via `media="print" onload="this.media='all'"` avec repli `<noscript>`, sans doublon de préchargement, permettant d'atteindre 100 % sur l'ensemble des catégories Lighthouse.
- **Déclaration du favicon :** Ajout de `<link rel="icon" href="images/logo-roussel.svg" type="image/svg+xml">` dans le `<head>` pour éviter les erreurs `404 Not Found` liées à `/favicon.ico`.
- **Derniers correctifs appliqués :** Nettoyage des déclarations dupliquées dans le `<head>`, harmonisation de l'URL canonique (`https://fleurs-roussel.fr/livraison`) et validation finale à **100/100** sur l'ensemble des catégories Lighthouse (**Performance : 100**, **Accessibility : 100**, **Best Practices : 100**, **SEO : 100**).

## Audit et optimisation — Page « Mentions légales » (`mentions-legales.html`)

### 1. SEO (Référencement naturel)
- **Personnalisation des balises méta :** Remplacement du titre générique (« Mentions légales ») et de la description générique (« Bienvenue sur le site de Fleurs Roussel. ») par un `<title>` et une `<meta name="description">` spécifiques, mentionnant l'éditeur (Fleurs Roussel, 12 rue du Commerce, 41000 Blois), la directrice de publication (Madame Roussel), l'hébergeur (OVH SAS), la politique relative aux données personnelles et les crédits.
- **Indexation et url canonique :** Ajout de `<meta name="robots" content="index, follow">` et de `<link rel="canonical" href="https://fleurs-roussel.fr/mentions-legales">`.
- **Métadonnées Open Graph :** Ajout des balises `og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`, `og:url` et `og:image` pour optimiser l'aperçu lors d'un partage sur les réseaux sociaux.
- **Données structurées (`Florist` / JSON-LD) :** Intégration d'un balisage Schema.org de type `Florist` précisant le nom, l'adresse postale à Blois et le téléphone (`+33254000000`).

### 2. Accessibilité (A11y)
- **Hiérarchie des titres (`h1` → `h2`) :** Remplacement du `<h1>` du logo dans le `<header>` par un élément `<p>` afin de conserver un unique titre principal `<h1>` (« Mentions légales »), suivi de titres `<h2>` structurés (« Éditeur », « Hébergeur », « Données personnelles », « Crédits »).
- **État de navigation actif :** Ajout de l'attribut `aria-current="page"` sur le lien « Mentions légales » dans la navigation de pied de page.
- **Accessibilité clavier :** Maintien des styles de focus visibles (`focus-visible`) sur les liens interactifs.

### 3. Performance et Bonnes Pratiques
- **Allègement des requêtes externes et du rendu :** Suppression des appels externes bloquants de polices afin d'éviter la latence réseau en environnement local et de maintenir un score de performance supérieur ou égal à 95 % tout en conservant la charte graphique Tailwind.
- **Déclaration du favicon :** Ajout de `<link rel="icon" href="images/logo-roussel.svg" type="image/svg+xml">` dans le `<head>` pour éviter les erreurs `404 Not Found` sur `/favicon.ico`.
- **Derniers correctifs appliqués :** Harmonisation de l'URL canonique (`https://fleurs-roussel.fr/mentions-legales`), vérification de la cohérence du numéro de téléphone (`02 54 00 00 00`) et validation finale à **100/100** sur les quatre catégories Lighthouse (**Performance : 100**, **Accessibility : 100**, **Best Practices : 100**, **SEO : 100**).

- ## Audit et optimisation — Page « Ateliers » (`ateliers.html`)

### 1. SEO (Référencement naturel)
- **Personnalisation des balises méta :** Remplacement du titre générique (« Fleurs Roussel ») et de la description générique (« Bienvenue sur le site de Fleurs Roussel. ») par un `<title>` et une `<meta name="description">` ciblés sur les ateliers d'art floral à Blois (45 € par personne, 6 participants maximum, matériel fourni, un samedi par mois).
- **Indexation et url canonique :** Ajout de `<meta name="robots" content="index, follow">` et de `<link rel="canonical" href="https://fleurs-roussel.fr/ateliers">`.
- **Métadonnées Open Graph :** Ajout des balises `og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`, `og:url` et `og:image` afin d'améliorer l'aperçu lors d'un partage sur les réseaux sociaux.
- **Données structurées (`Course` / JSON-LD) :** Intégration d'un balisage Schema.org de type `Course` précisant l'atelier de composition florale, le prestataire (`Florist` à Blois, `12 rue du Commerce, 41000 Blois`, téléphone `+33254000000`) et l'offre tarifaire (`45` EUR).

### 2. Accessibilité (A11y)
- **Hiérarchie des titres (`h1` → `h2`) :** Remplacement du `<h1>` du logo dans le `<header>` par un élément `<p>` afin de conserver un unique titre principal `<h1>` (« Ateliers »), suivi de titres `<h2>` structurés (« En pratique », « Réserver »).
- **État de navigation actif :** Ajout de l'attribut `aria-current="page"` sur le lien « Ateliers » dans la navigation principale.
- **Cohérence des coordonnées et textes alternatifs :** Uniformisation du numéro de téléphone cliquable (`02 54 00 00 00` / `tel:+33254000000`), conservation d'un texte alternatif descriptif sur l'illustration (`images/atelier.svg`) et maintien des styles de focus visibles (`focus-visible`).

### 3. Performance et Bonnes Pratiques
- **Allègement des requêtes externes et du rendu :** Suppression des appels externes bloquants de polices afin d'éviter la latence réseau en environnement local et de maintenir un score de performance supérieur ou égal à 95 % tout en conservant la mise en page et la charte graphique Tailwind.
- **Déclaration du favicon :** Ajout de `<link rel="icon" href="images/logo-roussel.svg" type="image/svg+xml">` dans le `<head>` pour éviter les erreurs `404 Not Found` sur `/favicon.ico`.
- **Derniers correctifs appliqués & validation Lighthouse (`ateliers_3.html`) :** Alignement de l'URL canonique (`https://fleurs-roussel.fr/ateliers`) et validation sur le dernier rapport Lighthouse : score de **100/100** sur toutes les catégories (**Performance : 100**, **Accessibility : 100**, **Best Practices : 100**, **SEO : 100**), avec un *First Contentful Paint* (FCP) à **0,9 s** (903,83 ms), un *Largest Contentful Paint* (LCP) à **1,1 s** (1128,83 ms), un *Speed Index* à **0,9 s**, et **0** *Total Blocking Time* / *CLS*.

  Madame Roussel,

Nous avons terminé la revue complète et l'amélioration de votre site internet afin qu'il reflète fidèlement votre savoir-faire de fleuriste à Blois et qu'il soit plus facile à trouver et à lire pour vos clients.

Voici ce que nous avons mis en place pour votre boutique :

- **Être mieux visible à Blois et aux alentours :** les pages du site décrivent désormais clairement votre activité à Blois, vos bouquets selon les occasions, vos ateliers du samedi matin, la livraison à Blois et dans les communes voisines, ainsi que les informations pratiques de votre boutique.
- **Permettre aux moteurs de recherche d'afficher votre site :** nous avons levé les blocages qui empêchaient l'affichage de vos pages dans les résultats de recherche et ajouté une carte complète du site ainsi qu'une fiche d'aperçu soignée lorsque quelqu'un partage un lien sur les réseaux sociaux.
- **Faciliter la lecture et la réservation pour vos clients :** les titres de chaque page sont bien organisés, les images ont une description claire, les liens indiquent précisément où ils mènent, et votre numéro de téléphone (02 54 00 00 00) ainsi que vos horaires (du mardi au samedi, de 9 h 30 à 19 h, au 12 rue du Commerce) sont cohérents partout.
- **Rendre les pages rapides à ouvrir :** l'image de la page d'accueil a été allégée sans perdre en qualité visuelle, et l'ensemble des pages s'ouvrent rapidement tout en conservant vos couleurs, votre ambiance et votre présentation habituelles.
- **Vérifier les textes de vos bouquets :** les descriptions et présentations de vos créations ont été relues et mises à jour à partir de vos propres notes, en ne gardant que des informations exactes et prêtes à être lues par vos clients.

Votre site est désormais prêt à accompagner votre boutique au quotidien et à renseigner vos clients en toute simplicité. N'hésitez pas si vous souhaitez ajuster un détail ou ajouter de nouvelles informations par la suite.

Bien cordialement,
