# martinienfokoue.me

Portfolio de Martinien Fokoue — Angular 22 (pages pré-générées), Tailwind CSS 4.

## Commandes

- `npm start` — serveur de développement (http://localhost:4200)
- `npm run build` — build + pré-rendu de toutes les pages dans `dist/portfolio/browser/`
- `npm test -- --watch=false` — tests unitaires (Vitest)

## Où modifier le contenu

Voir les sections ajoutées au fil du projet ci-dessous.

- **Profil, chiffres, projets, parcours, stack, setup :** `src/app/content/fr.ts` (textes) et `src/app/content/shared.ts` (données communes).
- **Articles :** un fichier Markdown par article dans `content/posts/` (`AAAA-MM-JJ-slug.md`, front-matter `title`, `date`, `summary`, `lang: fr`, `tags`, `draft`).
- **Photo, CV, logos :** dans `public/` (ex. `public/cv-martinien-fokoue.pdf`), puis renseigner le chemin dans le contenu.
- `npm run check:content` liste les contenus provisoires (`// TODO_CONTENU`) qu'il reste à remplacer.

## Mise en ligne (VPS `martinien`)

1. Une seule fois : `ssh -t martinien 'sudo bash ~/portfolio-setup/server-setup.sh'` (vhost nginx, dossier, HTTPS Certbot). Les fichiers sont dans `deploy/`.
2. À chaque mise à jour : `./deploy/deploy.sh` (tests + build + envoi, bascule atomique, garde les 5 dernières versions).
