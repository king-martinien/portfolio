# Portfolio de Martinien Fokoue — conception

Date : 2026-12-05
Dépôt : `king-martinien/portfolio` (vide aujourd'hui : `README.md` + `CNAME` → `martinienfokoue.me`)

## Intention

Martinien est développeur web & mobile basé au Cameroun (Angular, Vue, Flutter, Node, Java ; amateur de GSAP). Il veut un portfolio personnel qui serve **trois usages à la fois** :

1. trouver des clients en freelance (contact facile, projets clients visibles) ;
2. décrocher un poste (parcours lisible, CV téléchargeable) ;
3. se montrer à la communauté (open source, blog, setup).

Il s'inspire de trois portfolios — valerymelou.com, lndev.me/fr, arthurmonney.me — et veut une combinaison des trois **sans qu'on sente la copie** : on reprend des idées de structure, jamais leur visuel, leurs textes ni leurs intitulés.

## Objectifs

- Site rapide : HTML pré-généré, très bon score Lighthouse (viser ≥ 95 en performance sur mobile).
- Bon référencement : chaque page a son HTML complet, ses balises meta et Open Graph.
- Contenu facile à mettre à jour en modifiant des fichiers du dépôt (pas d'interface d'admin).
- Bilingue FR / EN, français par défaut.

## Non-objectifs

- Pas de CMS, pas de backend, pas de base de données.
- Pas de page « Voyages » (propre à LN) ni « Talks » (Arthur) pour l'instant.
- Pas de formulaire de contact avec envoi serveur : un lien `mailto:` suffit.
- Pas de défilement fluide type Lenis.

## Anti-objectifs (échec même si ça « marche »)

- Le site ressemble visiblement à l'un des trois modèles (mêmes couleurs, polices, intitulés comme « Projets à la une » ou « En ce moment »).
- Les animations ralentissent la page ou gênent la lecture : pas d'animation en boucle, pas d'effet sur chaque élément, rien qui bloque l'affichage.

## Contraintes

- **Angular dernière version stable** (créé avec `@angular/cli@latest`), composants standalone, SSR avec **pré-rendu complet** (toutes les routes générées au build).
- **Tailwind CSS v4**.
- Hébergement : **VPS de Martinien** (`ssh martinien`, Ubuntu 22.04, 83.147.39.63), domaine `martinienfokoue.me` (+ `www`). **Pas de GitHub Pages** (décision de Martinien).
- Accessibilité : contraste suffisant, navigation clavier, `prefers-reduced-motion` respecté.

## Approches envisagées

1. **Site pré-généré (retenue).** Angular SSR en mode statique ; contenu dans des fichiers de données TypeScript et des articles Markdown ; pages générées une fois au build et servies en fichiers statiques par le nginx du VPS. Le plus rapide, gratuit, rien à maintenir côté serveur. Contrepartie : modifier le contenu = modifier un fichier et pousser.
2. Serveur Node + CMS (Strapi/Contentful) : édition sans code, mais un serveur et un CMS à héberger et maintenir pour un site mis à jour quelques fois par mois. Écartée.
3. Analog.js : pratique pour le blog Markdown, mais ajoute une surcouche à Angular alors qu'il veut Angular pur. Écartée.

Martinien a choisi l'option 1.

## Direction visuelle (décidée avec Martinien)

Direction **« Dev / terminal »** :

- Fond sombre violet nuit (≈ `#0e0b14`), texte clair, gris violacés pour le secondaire.
- Couleur d'accent **`#9D50BB`** (celle de son README GitHub), avec un dégradé vers un violet plus clair pour le mot-clé du titre.
- Touches **monospace** : prompt `> whoami`, kickers de section, dates, techno, `$ ls ~/projets`.
- Sections numérotées : `01 / réalisations`, `02 / parcours`, `03 / stack`, `04 / articles`.
- Mode sombre uniquement (choix du builder s'il veut ajouter un mode clair plus tard ; non demandé).
- Police : à choisir par le builder, différente de Mona Sans (Valery) et Euclid Triangle (Arthur) ; une sans-serif + une monospace, auto-hébergées, `font-display: swap`.

Maquettes de référence : `.superpowers/brainstorm/16334-1796484609/content/full-page-c.html` (page complète) et `projects-v2.html` (liste de projets retenue, variante « liste compacte avec logo »).

## Pages et sections

### Accueil `/`

Dans l'ordre :

1. **En-tête** : `~/martinien` à gauche ; liens Projets · Parcours · Blog · Setup ; sélecteur FR/EN. Menu repliable sur mobile.
2. **Hero** : bannière (dégradé violet, éventuellement illustration/setup) + avatar rond qui la chevauche ; `> whoami` ; titre « Salut, moi c'est Martinien. *Je construis des produits web & mobile* depuis Douala. » ; une phrase sur sa stack ; boutons **Me contacter** (mailto) et **Télécharger le CV** (PDF) ; liens GitHub · LinkedIn · X.
3. **Bande de chiffres** : 4 chiffres clés (ex. projets livrés, années d'expérience, clients, plateformes). Comptent de 0 à la valeur à l'entrée dans l'écran, une seule fois.
4. **01 / réalisations — « Ce que j'ai construit »** : sous-titre monospace `$ ls ~/projets --tri=récent` ; filtres en pastilles avec compteur (tout · client · produit · open source) ; **liste verticale compacte**, une ligne par projet : numéro, logo, nom, pastille de statut colorée, une phrase, techno en monospace sur une ligne, lien ↗ (site ou GitHub). Au survol (desktop), la ligne s'éclaire et une petite capture apparaît près du curseur **si le projet en a une**. Les ~5 projets marqués « mis en avant » ; lien « tout voir (N) → ».
   *Choix de Claude :* **pas de filtres sur l'accueil** (seulement les projets mis en avant + lien) ; les filtres n'existent que sur `/projets`. La pastille colorée = **catégorie** (client / produit / open source). Un champ séparé `archive: true` affiche le projet en grisé et le place en fin de liste sur `/projets` ; un projet archivé n'est jamais mis en avant.
5. **02 / parcours — « Là où j'ai codé »** : bloc du poste actuel avec **point vert qui pulse + `running`** (pas de libellé « En ce moment »), puis lignes : dates (monospace) · entreprise · poste · type (Entreprise / Mission / Freelance). Lien vers le CV.
6. **03 / stack** : compétences groupées en Front / Mobile / Back / Ops, en texte simple (pas de barres de niveau).
7. **04 / articles** : 3 derniers articles, « date · N min » au-dessus du titre. **Section masquée tant qu'il n'y a aucun article.**
8. **Pied de page** : « Un projet en tête ? Parlons-en. » + email ; liens séparés par `✦` ; © ; FR/EN.

### `/projets`

Liste complète des projets, même composant ligne que l'accueil, avec les filtres.

### `/parcours`

Parcours complet (même format de lignes, avec une phrase de description et les technos par poste) + bouton CV.

### `/blog` et `/blog/:slug`

Liste des articles (date · temps de lecture · titre · extrait) ; page article rendue depuis le Markdown, avec coloration du code. Temps de lecture calculé automatiquement.

*Choix de Claude :* chaque article est écrit dans **une seule langue** et n'apparaît que sur le site de cette langue. Si une traduction existe, elle porte le **même slug** : les deux pages sont liées (`hreflang`, sélecteur FR/EN). Sans traduction, le sélecteur FR/EN sur un article renvoie à la liste du blog de l'autre langue. La section blog (accueil et lien de menu) est masquée pour une langue qui n'a aucun article.

### `/setup`

Matériel et outils (poste de travail, éditeur, terminal, apps), groupés par catégorie, chacun avec une icône/photo, un nom, une ligne d'usage et un lien.

## Contenu et données

- Tout le contenu structuré (profil, chiffres, projets, parcours, stack, setup, liens sociaux) vit dans des **fichiers de données TypeScript typés** dans le dépôt, en FR et EN.
- Les articles sont des fichiers **Markdown avec front-matter** (titre, date, résumé, langue, tags), lus au build.
- Images (logos, captures, avatar, bannière) dans le dépôt, servies en WebP/AVIF avec dimensions explicites (`NgOptimizedImage`).
- Le CV est un PDF dans le dépôt.
- Source du contenu initial : README de profil GitHub (`king-martinien/king-martinien`) et ses dépôts. Les vrais chiffres, postes, projets à montrer et visuels doivent être fournis par Martinien ; en attendant, des valeurs de remplacement clairement marquées.
- *Choix de Claude :* **aucune valeur de remplacement ne doit partir en ligne.** Chaque valeur provisoire porte un commentaire `// TODO_CONTENU` dans les fichiers de contenu, et le déploiement échoue s'il en reste un. Le site se développe et se prévisualise en local avec ces valeurs.
- **Décision de Martinien (2026-12-05) :** construire d'abord avec des valeurs de remplacement pour voir le rendu ; il fournira le vrai contenu ensuite. Les projets de remplacement s'appuient sur ses vrais dépôts publics/connus (Cameroon Pharmacies, The Literary Review, Vision Assurance, etc.) quand c'est possible.

## Animations (règles)

- **Apparitions au défilement** : CSS (opacité + légère translation) déclenchées par `IntersectionObserver`, une seule fois par élément, uniquement sur les titres de section et blocs principaux — pas sur chaque ligne.
- **GSAP** : chargé dynamiquement côté navigateur après l'affichage, uniquement pour les compteurs et l'aperçu au survol des projets. Jamais exécuté côté serveur.
- **Point « running »** : pulsation CSS légère.
- `prefers-reduced-motion: reduce` → aucune animation, contenu affiché directement.
- Aucune animation ne doit cacher du contenu si le JavaScript ne s'exécute pas (le HTML pré-rendu reste lisible).

## Bilingue

FR par défaut, EN en second. URLs distinctes par langue pour le référencement (`hreflang`). Le mécanisme (i18n intégré d'Angular avec un build par langue, ou routes `/en/...` alimentées par les fichiers de données) est **laissé au builder**, à condition que tout reste pré-rendu et servable en fichiers statiques par nginx.

## Déploiement

**Cible : le VPS `martinien`** (décision de Martinien, pas de GitHub Pages). État vérifié le 2026-12-05 :

- nginx installé sur l'hôte (pas en conteneur), un fichier par site dans `/etc/nginx/sites-enabled/`, HTTPS via Certbot (même modèle que `tlr.martinienfokoue.me`).
- **Disque à 97 % (1,9 Go libres)** — d'où le choix ci-dessous. Le ménage Docker (≈ 14 Go d'images et 5,6 Go de cache récupérables) est hors périmètre et se fait seulement avec l'accord de Martinien.
- DNS : `martinienfokoue.me` pointe encore vers GitHub Pages (185.199.108-111.153) ; `www` n'a pas d'enregistrement. **Martinien doit faire pointer les deux vers 83.147.39.63** avant la mise en ligne et le certificat.

*Choix de Claude :* **pas de conteneur Docker.** Le site pré-rendu (dossier de fichiers statiques) est copié dans `/var/www/martinienfokoue.me` et servi directement par le nginx de l'hôte : vhost `martinienfokoue.me` + `www` (redirection www → racine), HTTPS Certbot, cache long sur les fichiers hachés (JS/CSS/polices), compression, page 404 pré-rendue.

**Mise en ligne :** workflow GitHub Actions à chaque push sur `main` : build + pré-rendu, vérification qu'aucun `TODO_CONTENU` ne reste dans les fichiers de contenu, puis envoi par `rsync` sur SSH avec une **clé de déploiement dédiée** (secret du dépôt), dans un dossier de version puis bascule d'un lien symbolique, pour que le site ne soit jamais à moitié copié. Le fichier `CNAME` (GitHub Pages) est supprimé. Création du vhost et du certificat : une seule fois, à la main, au premier déploiement, avec l'accord de Martinien.

## Laissé au builder

- Choix précis des polices (dans les contraintes ci-dessus), de la librairie Markdown et de la coloration syntaxique.
- Organisation des dossiers et des composants.
- Mécanisme i18n (voir plus haut).
- Balises meta / Open Graph / sitemap.
