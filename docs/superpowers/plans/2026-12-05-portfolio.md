# Portfolio martinienfokoue.me Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Martinien's bilingual (FR/EN) "dev / terminal" portfolio as a fully prerendered Angular site, ready to be served as static files by nginx on his VPS.

**Architecture:** Angular SSR with `outputMode: "static"` prerenders every route at build time. All structured content lives in typed TS files per language; blog posts are Markdown files compiled to a generated TS module by a Node script before build. Language comes from route `data` (FR at `/`, EN at `/en`) and reaches components as an input. Motion is progressive: CSS + IntersectionObserver reveals, GSAP imported lazily in the browser only.

**Tech Stack:** Angular 22.3 (standalone, zoneless, signals, `@angular/ssr`), Tailwind CSS 4.3 (`@tailwindcss/postcss`), Vitest (Angular unit-test builder), `node --test` for scripts, gsap 3.15, marked 18 + shiki 4 + front-matter 4, `@fontsource-variable/space-grotesk`, `@fontsource-variable/jetbrains-mono`.

**Spec:** `docs/superpowers/specs/2026-12-05-portfolio-design.md`

## Global Constraints

- Work on branch `feat/portfolio-v1` in `/Users/l.sahati/Projects/Martinien/portfolio`. Commit per task. **Never push, never touch the VPS** — deployment files are written, not executed.
- Angular latest stable (22.3.x), standalone components only, no NgModules, zoneless change detection, `ChangeDetectionStrategy.OnPush`, signals.
- `angular.json`: `"outputMode": "static"`; every route is `RenderMode.Prerender` except `**` (`RenderMode.Client`).
- Tailwind v4 via `.postcssrc.json` `{"plugins":{"@tailwindcss/postcss":{}}}` and `@import "tailwindcss";` in `src/styles.css`. No `tailwind.config.js`.
- Dark mode only. Theme tokens (in `@theme` in `src/styles.css`):
  `--color-night:#0e0b14` `--color-night-2:#15101f` `--color-line:#1d1729` `--color-edge:#2c2440` `--color-ink:#e9e6f0` `--color-muted:#8b84a0` `--color-accent:#9D50BB` `--color-accent-soft:#b77be0` `--color-running:#3ddc84`
  `--font-sans:"Space Grotesk Variable",ui-sans-serif,system-ui,sans-serif` `--font-mono:"JetBrains Mono Variable",ui-monospace,monospace`.
- Contrast: `accent` (#9D50BB) is for fills/borders only (white text on it is fine); accent-coloured **text** uses `accent-soft`.
- Copy rules: never use the strings « Projets à la une » or « En ce moment ». Section kickers are `01 / réalisations`, `02 / parcours`, `03 / stack`, `04 / articles` (EN: `01 / work`, `02 / experience`, `03 / stack`, `04 / writing`). Projects title « Ce que j'ai construit » (EN "What I've built") with mono subtitle `$ ls ~/projets --tri=récent` (EN `$ ls ~/projects --sort=recent`). Experience title « Là où j'ai codé » (EN "Where I've shipped code"). Current-role block: pulsing green dot + mono `running`, no label.
- No Lenis. GSAP only via `await import('gsap')` in browser code paths.
- Every placeholder value in `src/app/content/*.ts` carries a trailing `// TODO_CONTENU` comment on its line (or on the object's opening line). Placeholders use Martinien's real projects where known: Cameroon Pharmacies (produit; angular, flutter), The Literary Review (open-source; angular, tailwind; github.com/king-martinien/The-Literary-Review), Vision Assurance (client), Africa Express (client), Monitoring (produit), Kamer Procédures (.NET MAUI, open-source).
- Real facts available: name Martinien Fokoue; Douala, Cameroon; email martinienfokoue@gmail.com; GitHub github.com/king-martinien; LinkedIn linkedin.com/in/martinien-fokoue; X twitter.com/KingMartinien; stack Front (Angular, Vue, Tailwind, GSAP, TypeScript), Mobile (Flutter, Dart), Back (Node.js, Java, MySQL, Redis), Ops (Docker, GitHub Actions, Firebase).
- Delete `CNAME`. Keep `.superpowers/` ignored.

## Review Focus

1. **No JavaScript / before hydration:** every section's content is visible in the prerendered HTML. Reveal styles only hide elements when `<html>` has class `motion-ok`, which is added in the browser only. Counters render their final value in SSR HTML. → tests in Task 4.
2. **`prefers-reduced-motion: reduce`:** `motion-ok` is never added; counters show the final value without animating; the running dot does not pulse. → tests in Task 4.
3. **Language switch on a page with no counterpart:** on a post without translation it goes to the other language's blog list; on any other page it goes to the same page in the other language. → test in Task 3.
4. **Direct load / reload of a deep URL (`/en/projects`, `/blog/<slug>`) and unknown URLs:** nginx serves the prerendered `index.html` of that path; unknown paths return status 404 with the prerendered `/404` page. → Task 9 nginx config + `dist` file-existence check.
5. **Project without logo or screenshot, and touch devices:** initials badge replaces the logo; no hover preview appears when there is no screenshot or when `(hover: hover)` does not match. → tests in Task 5.

---

### Task 1: Scaffold Angular 22 SSR static site with Tailwind 4 and theme

**Files:**
- Create: Angular workspace at repo root (`angular.json`, `package.json`, `tsconfig*.json`, `src/main.ts`, `src/main.server.ts`, `src/server.ts`, `src/app/app.config.ts`, `src/app/app.config.server.ts`, `src/app/app.routes.ts`, `src/app/app.routes.server.ts`, `src/app/app.ts`, `src/index.html`, `src/styles.css`, `.postcssrc.json`)
- Modify: `.gitignore` (merge Angular's entries, keep `.superpowers/`), `README.md`
- Delete: `CNAME`

**Interfaces:**
- Produces: `npm run build` → `dist/portfolio/browser/` with prerendered HTML; Tailwind utilities `bg-night`, `text-ink`, `text-muted`, `text-accent-soft`, `bg-accent`, `border-edge`, `border-line`, `font-mono`, `font-sans`.

- [ ] **Step 1:** `git checkout -b feat/portfolio-v1`.
- [ ] **Step 2:** Generate in the scratchpad (repo dir is not empty): `npx @angular/cli@22 new portfolio --ssr --style=css --zoneless --skip-git --skip-install`, then copy everything except `README.md` and `.gitignore` into the repo root; merge `.gitignore`; `npm install`.
- [ ] **Step 3:** Set `"outputMode": "static"` in `angular.json` build options; `app.routes.server.ts` = `[{ path: '**', renderMode: RenderMode.Prerender }]` for now.
- [ ] **Step 4:** `npm i -D tailwindcss@4 @tailwindcss/postcss postcss` and `npm i @fontsource-variable/space-grotesk @fontsource-variable/jetbrains-mono gsap`; add `.postcssrc.json`; `src/styles.css` imports tailwind and both fonts, declares the `@theme` tokens from Global Constraints, and sets `html { background: var(--color-night); color: var(--color-ink); font-family: var(--font-sans); color-scheme: dark; }`.
- [ ] **Step 5:** Replace the default `app.html` with `<router-outlet />`; `index.html`: `lang="fr"`, title `Martinien Fokoue — développeur web & mobile`.
- [ ] **Step 6:** Delete `CNAME`; rewrite `README.md` (what it is, `npm start`, `npm run build`, where content lives — filled in as later tasks land).
- [ ] **Step 7:** Verify: `npm run build` exits 0 and `test -f dist/portfolio/browser/index.html` (or `index.csr.html` absent). `npm test -- --watch=false` passes the default app spec (update it to assert the router outlet renders).
- [ ] **Step 8:** Commit `chore: scaffold Angular 22 SSR static site with Tailwind 4`.

### Task 2: Content model, FR/EN placeholder data, language routing

**Files:**
- Create: `src/app/content/types.ts`, `src/app/content/fr.ts`, `src/app/content/en.ts`, `src/app/content/content.ts`, `src/app/content/paths.ts`, `src/app/content/content.spec.ts`, `src/app/content/paths.spec.ts`
- Modify: `src/app/app.routes.ts`, `src/app/app.config.ts`

**Interfaces:**
- Produces (in `types.ts`):
```ts
export type Lang = 'fr' | 'en';
export type PageKey = 'home' | 'projects' | 'experience' | 'blog' | 'setup';
export type ProjectCategory = 'client' | 'produit' | 'open-source';
export interface Project { id: string; name: string; initials: string; logo?: string; screenshot?: string;
  category: ProjectCategory; summary: string; stack: string[]; url: string; isRepo: boolean;
  year: number; featured: boolean; archive?: boolean; }
export interface Experience { start: number; end?: number; company: string; role: string;
  kind: 'entreprise' | 'mission' | 'freelance'; summary: string; stack: string[]; current?: boolean; }
export interface Stat { value: number; suffix?: string; label: string; }
export interface StackGroup { label: string; items: string[]; }
export interface SetupItem { name: string; usage: string; url: string; icon?: string; }
export interface SetupGroup { label: string; items: SetupItem[]; }
export interface Social { label: 'GitHub' | 'LinkedIn' | 'X'; url: string; }
export interface SiteContent {
  lang: Lang;
  profile: { name: string; greeting: string; headlineLead: string; headlineHighlight: string; headlineTail: string;
             intro: string; email: string; cvUrl: string; avatar?: string; location: string; };
  socials: Social[]; stats: Stat[]; projects: Project[]; experiences: Experience[];
  stack: StackGroup[]; setup: SetupGroup[]; ui: UiStrings;
}
export interface UiStrings { nav: Record<Exclude<PageKey, 'home'>, string>; contact: string; downloadCv: string;
  kickers: { projects: string; experience: string; stack: string; blog: string };
  projectsTitle: string; projectsCmd: string; experienceTitle: string; seeAll: string;
  filters: Record<'all' | ProjectCategory, string>; kinds: Record<Experience['kind'], string>;
  footerCta: string; footerCtaHighlight: string; minRead: string; noPosts: string; notFound: string; backHome: string;
  setupTitle: string; blogTitle: string; experiencePageTitle: string; projectsPageTitle: string; since: string; menu: string; }
```
- `content.ts`: `export function contentFor(lang: Lang): SiteContent`.
- `paths.ts`: `export const PATHS: Record<Lang, Record<PageKey, string>>` = fr `{home:'/', projects:'/projets', experience:'/parcours', blog:'/blog', setup:'/setup'}`, en `{home:'/en', projects:'/en/projects', experience:'/en/experience', blog:'/en/blog', setup:'/en/setup'}`; `export function postPath(lang: Lang, slug: string): string` (`/blog/<slug>` or `/en/blog/<slug>`).
- Routes: `{ path: 'en', data: { lang: 'en' }, component: Layout, children }` declared **before** `{ path: '', data: { lang: 'fr' }, component: Layout, children }`; children use the per-lang segments from `PATHS` and carry `data: { page: PageKey }`. `provideRouter(routes, withComponentInputBinding(), withRouterConfig({ paramsInheritanceStrategy: 'always' }), withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }))` so every routed component receives `lang` (and `page`) as inputs. Until Tasks 3–8 land, children point to a temporary `Placeholder` page component that prints `page`; Layout is a stub `<router-outlet/>` replaced in Task 3.

- [ ] **Step 1: Write failing tests** — `content.spec.ts`:
  - `contentFor('fr').lang === 'fr'` and `contentFor('en').lang === 'en'`.
  - same project `id`s in the same order in both languages; same number of experiences, stats, stack groups.
  - every project has `initials.length` between 1 and 3 and a non-empty `stack`.
  - between 4 and 6 projects are `featured`; no project is both `featured` and `archive`.
  - exactly one experience has `current: true`.
  - no string anywhere in either content object (deep walk) contains `Projets à la une` or `En ce moment`.
  `paths.spec.ts`: `PATHS.en.projects === '/en/projects'`, `PATHS.fr.experience === '/parcours'`, `postPath('en','x') === '/en/blog/x'`, `postPath('fr','x') === '/blog/x'`.
- [ ] **Step 2:** `npm test -- --watch=false` → FAIL (modules missing).
- [ ] **Step 3:** Implement `types.ts`, `paths.ts`, `content.ts`, and `fr.ts`/`en.ts` with the real facts and placeholder values listed in Global Constraints (6 projects, 4 experiences, 4 stats, 4 stack groups, 3 setup groups of 3–5 items), each placeholder line marked `// TODO_CONTENU`. Hero copy FR: greeting « Salut, moi c'est Martinien. », lead « Je construis des produits », highlight « web & mobile », tail « depuis Douala. ».
- [ ] **Step 4:** Wire routes as described; add a routing spec asserting `/en/projects` renders the placeholder with `lang='en'`, `page='projects'`, and `/parcours` with `lang='fr'`, `page='experience'` (use `RouterTestingHarness`).
- [ ] **Step 5:** `npm test -- --watch=false` → PASS; `npm run build` → PASS and `dist/portfolio/browser/en/projects/index.html` exists.
- [ ] **Step 6:** Commit `feat: typed FR/EN content and language routing`.

### Task 3: Layout — header, mobile menu, language switch, footer

**Files:**
- Create: `src/app/layout/layout.ts` (+ `.html`), `src/app/layout/header.ts` (+ `.html`), `src/app/layout/footer.ts` (+ `.html`), `src/app/layout/lang-switch.ts`, `src/app/layout/lang-switch.spec.ts`, `src/app/layout/header.spec.ts`, `src/app/layout/footer.spec.ts`

**Interfaces:**
- Consumes: `contentFor`, `PATHS`, `postPath`, `Lang`, `PageKey`; `hasPosts(lang: Lang): boolean` and `findPost(lang: Lang, slug: string)` from Task 7 — until then, implement `hasPosts` in `src/app/blog/posts.ts` returning `false` and `findPost` returning `undefined` (Task 7 replaces the bodies, not the signatures).
- Produces: `Layout` component (input `lang: Lang`), used as the parent route component. `export function switchTarget(lang: Lang, page: PageKey | undefined, slug?: string): string` in `lang-switch.ts`.

- [ ] **Step 1: Write failing tests**
  - `switchTarget('fr','projects') === '/en/projects'`; `switchTarget('en','home') === '/'`; with `slug` of a post that has a same-slug translation → that post's path in the other language; with a slug that has none → `PATHS[other].blog`; `page` undefined (404) → other language's home.
  - Header: renders `~/martinien` linking to `PATHS[lang].home`; nav links for projects/experience/setup with `ui.nav` labels; blog link present only when `hasPosts(lang)`; the menu button has `aria-expanded` toggling `false`→`true` on click and `aria-controls` pointing at the nav list id.
  - Footer: renders `ui.footerCta`, a `mailto:` link to `profile.email`, page links joined by ` ✦ ` separators (separator elements `aria-hidden="true"`), `© <current year> Martinien Fokoue`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement. Header layout from mockup `full-page-c.html`: mono `~/martinien` left; links right in mono lowercase; FR/EN switch (current language `aria-current="true"`, other is a link to `switchTarget(...)` with `hreflang` and `lang` attributes). Below `md` the links collapse behind a "Menu" button. Layout sets `document.documentElement.lang` via `DOCUMENT` on lang change (SSR-safe) and renders `<a href="#main" class="sr-only focus:not-sr-only">` skip link, header, `<main id="main">`, footer. Current page and slug come from the active route (`page` input on child data and `slug` param via `ActivatedRoute` on the first child).
- [ ] **Step 4:** Run tests → PASS; `npm run build` → PASS.
- [ ] **Step 5:** Commit `feat: layout with header, language switch and footer`.

### Task 4: Motion primitives — reveal and counter

**Files:**
- Create: `src/app/motion/motion.ts`, `src/app/motion/reveal.directive.ts`, `src/app/motion/count-up.directive.ts`, `src/app/motion/motion.spec.ts`, `src/app/motion/count-up.directive.spec.ts`
- Modify: `src/styles.css`, `src/app/app.ts`

**Interfaces:**
- Produces:
  - `export function motionAllowed(win: Window | null): boolean` — `false` when `win` is null (server) or `matchMedia('(prefers-reduced-motion: reduce)').matches`.
  - `App` adds class `motion-ok` to `<html>` in `afterNextRender` when `motionAllowed(window)`.
  - `[appReveal]` directive: in the browser, observes its host with one shared `IntersectionObserver` (`threshold: 0.15`), adds class `is-visible` once, then unobserves. On the server it does nothing.
  - `[appCountUp]="value"` directive (with optional `appCountUpSuffix`): host text is `value + suffix` in SSR and initially in the browser; when visible and `motionAllowed`, lazily `import('gsap')` and tween the text from 0 to `value` over 1.2 s, `ease: 'power2.out'`, once.
  - CSS: `.motion-ok [appReveal]:not(.is-visible) { opacity: 0; transform: translateY(12px); }` and `[appReveal] { transition: opacity .6s ease, transform .6s ease; }`; `.running-dot` pulse keyframes only inside `@media (prefers-reduced-motion: no-preference)`.

- [ ] **Step 1: Write failing tests**
  - `motionAllowed(null) === false`; with a fake window whose `matchMedia` returns `matches: true` → `false`; `matches: false` → `true`.
  - count-up: host component with `appCountUp` 40 and suffix `+` renders text `40+` before any intersection (stub `IntersectionObserver` that never fires).
  - count-up with reduced motion (fake `matchMedia` matches): after triggering the stub observer, text is still `40+` and `gsap` was never imported (spy on a `loadGsap` function exported from `count-up.directive.ts` and used by it).
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement as specified. Guard every browser API behind `isPlatformBrowser`/`afterNextRender`.
- [ ] **Step 4:** Run → PASS; build → PASS; `grep -c 'opacity:0' dist/portfolio/browser/index.html` shows no inline hiding (reveal hiding lives only under `.motion-ok`).
- [ ] **Step 5:** Commit `feat: progressive reveal and count-up motion`.

### Task 5: Projects — row, list with filters, home section, /projets page

**Files:**
- Create: `src/app/projects/project-row.ts` (+ `.html`), `src/app/projects/project-filter.ts`, `src/app/projects/project-filter.spec.ts`, `src/app/projects/project-row.spec.ts`, `src/app/projects/projects-page.ts` (+ `.html`), `src/app/projects/projects-page.spec.ts`, `src/app/projects/hover-preview.directive.ts`

**Interfaces:**
- Consumes: `Project`, `ProjectCategory`, `contentFor`, `PATHS`, `[appReveal]`, `loadGsap` (Task 4).
- Produces:
  - `export type ProjectFilter = 'all' | ProjectCategory;`
  - `export function filterProjects(list: Project[], f: ProjectFilter): Project[]` — keeps order, archived projects moved to the end.
  - `export function countByFilter(list: Project[]): Record<ProjectFilter, number>`.
  - `ProjectRow` component: inputs `project: Project`, `index: number`, `lang: Lang`. Renders the row from mockup `projects-v2.html` variant 1: two-digit mono number, logo `<img>` if `logo` else initials badge, name, category pill (client blue `#8ab4ff` on `#1f6feb26`, produit teal `#5fe0cf` on `#0e9f8e26`, open-source violet `#d3a4f5` on `#9D50BB33`), summary, stack joined by ` · ` in mono, link `↗` (label `github ↗` when `isRepo`), whole row is the link (`target="_blank" rel="noopener"`). Archived rows get `opacity-60`.
  - `ProjectsSection` (home, in the same file as the page or `projects-section.ts`): input `lang`; kicker, title, mono command, featured projects only, **no filters**, link `ui.seeAll` + ` (N) →` to `PATHS[lang].projects`.
  - `ProjectsPage`: input `lang`; filter pills with counts (`tout · 6` style, mono), filter state in a signal; list via `filterProjects`. Filter pills are `<button aria-pressed>`.
  - `[appHoverPreview]="screenshot"`: only when `screenshot` is set and `matchMedia('(hover: hover)')` matches, shows a fixed 240px-wide preview following the cursor (GSAP `quickTo`), hidden on leave; `alt=""` and `aria-hidden="true"`.

- [ ] **Step 1: Write failing tests**
  - `filterProjects(list,'client')` returns only client projects in original order; `'all'` puts `archive: true` items last.
  - `countByFilter` on the FR content returns `all` = total count and per-category counts summing to `all`.
  - Row: project without `logo` shows its `initials`; with `isRepo` the link text contains `github`; number renders `01` for index 0.
  - Home section: renders exactly the featured projects and no element with `aria-pressed`.
  - Page: clicking the `client` pill sets `aria-pressed="true"` on it and shows only client rows.
  - Hover preview: with no `screenshot`, or `(hover: hover)` not matching, no preview element is created on `mouseenter`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement; route `projects` page in both languages.
- [ ] **Step 4:** Run → PASS; build → PASS.
- [ ] **Step 5:** Commit `feat: projects list, filters and hover preview`.

### Task 6: Home page — hero, stats, experience, stack

**Files:**
- Create: `src/app/home/home-page.ts` (+ `.html`), `src/app/home/home-page.spec.ts`, `src/app/experience/experience-list.ts` (+ `.html`), `src/app/experience/experience-page.ts` (+ `.html`), `src/app/experience/experience.spec.ts`

**Interfaces:**
- Consumes: `contentFor`, `ProjectsSection`, `BlogSection` (Task 7 — until then render nothing in its slot; Task 7 adds it), `[appReveal]`, `[appCountUp]`, `PATHS`.
- Produces: `ExperienceList` component: inputs `items: Experience[]`, `lang: Lang`, `detailed: boolean` (detailed adds summary + stack). `HomePage` and `ExperiencePage` route components (input `lang`).

- [ ] **Step 1: Write failing tests**
  - Hero: contains `> whoami` in a mono element, an `<h1>` containing `profile.greeting` and `headlineHighlight`, a contact link `mailto:` + email, a CV link with `download` attribute to `profile.cvUrl`, and social links with accessible names.
  - Stats: 4 items, each showing `value + suffix` text in SSR render.
  - Experience: the `current` item renders first inside a block containing the text `running` and an element `.running-dot`; others render as rows with mono date range `start — end` (or `since start` text from `ui.since` when no end) and `ui.kinds[kind]`; `detailed=false` shows no summaries.
  - Stack: 4 groups with uppercase mono labels.
  - No rendered text on the home page contains `En ce moment` or `Projets à la une`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement following `full-page-c.html`: banner `h-40 rounded-2xl` radial violet gradient, avatar 80px circle overlapping banner (`-mt-10`, initials `MF` fallback when no `avatar`), max content width `max-w-3xl mx-auto px-6`, sections separated by `border-t border-line py-16`, kickers mono `text-accent-soft text-xs tracking-wider`. Experience page: title `ui.experiencePageTitle`, detailed list, CV button.
- [ ] **Step 4:** Run → PASS; build → PASS.
- [ ] **Step 5:** Commit `feat: home hero, stats, experience and stack`.

### Task 7: Blog — Markdown pipeline, list, post page, home section

**Files:**
- Create: `content/posts/` (one sample FR post `2026-12-01-bienvenue.md` marked with front-matter `draft: true`), `scripts/build-posts.mjs`, `scripts/build-posts.test.mjs`, `src/app/blog/posts.ts` (replace stub bodies), `src/app/blog/blog-page.ts`, `src/app/blog/post-page.ts`, `src/app/blog/blog-section.ts`, `src/app/blog/blog.spec.ts`
- Modify: `package.json` scripts, `.gitignore` (`src/app/blog/posts.generated.ts`), `src/app/app.routes.server.ts`, `src/app/home/home-page.html`

**Interfaces:**
- Produces:
  - `scripts/build-posts.mjs` exports `async function buildPosts(dir: string, { includeDrafts }: { includeDrafts: boolean }): Promise<Post[]>` and, when run directly, writes `src/app/blog/posts.generated.ts` (`export const POSTS: Post[] = [...]`). Front-matter: `title`, `date` (YYYY-MM-DD), `summary`, `lang` (`fr`|`en`), `tags` (optional), `draft` (optional). `slug` = filename without `YYYY-MM-DD-` prefix and `.md`. `readingMinutes = max(1, ceil(words / 200))`. HTML from marked; fenced code highlighted with shiki theme `vesper` at build time. Sorted by date, newest first. Throws with the filename when `lang` or `date` is missing/invalid. Drafts excluded unless `includeDrafts` (env `POSTS_DRAFTS=1`, set by `npm start` only).
  - `interface Post { slug: string; lang: Lang; title: string; date: string; summary: string; tags: string[]; readingMinutes: number; html: string }` in `types.ts`.
  - `posts.ts`: `postsFor(lang): Post[]`, `hasPosts(lang): boolean`, `findPost(lang, slug): Post | undefined`.
  - npm scripts: `"posts": "node scripts/build-posts.mjs"`, `"prestart": "POSTS_DRAFTS=1 npm run posts"`, `"prebuild": "npm run posts"`, `"pretest": "npm run posts"`, `"test:scripts": "node --test scripts/"`.
  - Server routes: `blog/:slug` and `en/blog/:slug` use `getPrerenderParams` returning slugs of `postsFor(lang)`.
  - `BlogSection` (home): 3 latest posts, `date · N min` mono above title; renders nothing when `!hasPosts(lang)`.

- [ ] **Step 1: Write failing tests** — `scripts/build-posts.test.mjs` with a temp dir: slug strips date prefix; 401 words → `readingMinutes` 3; posts sorted newest first; a draft is excluded by default and included with `includeDrafts`; missing `lang` throws an error containing the filename; a ```ts fence produces `<pre class="shiki`. `blog.spec.ts`: `BlogSection` renders nothing when there are no posts; `PostPage` with an unknown slug shows `ui.notFound` and a link home.
- [ ] **Step 2:** `npm run test:scripts` and `npm test -- --watch=false` → FAIL.
- [ ] **Step 3:** `npm i -D marked shiki front-matter`; implement. Post page: `<article>` with title, date (`<time datetime>`), reading time, `[innerHTML]` of build-time HTML (trusted: authored in repo), prose styles written with Tailwind in `src/styles.css` under `.prose-post` (no typography plugin).
- [ ] **Step 4:** Run both test suites → PASS. `npm run build` → PASS with no posts (draft excluded) and the home has no blog section; `POSTS_DRAFTS=1 npm run posts && npx ng build` → `dist/portfolio/browser/blog/bienvenue/index.html` exists. Re-run `npm run posts` after.
- [ ] **Step 5:** Commit `feat: markdown blog with build-time rendering`.

### Task 8: /setup page, 404 page, SEO

**Files:**
- Create: `src/app/setup/setup-page.ts` (+ `.html`), `src/app/not-found/not-found-page.ts`, `src/app/seo/seo.ts`, `src/app/seo/seo.spec.ts`, `scripts/sitemap.mjs`
- Modify: routes (add `setup` both langs, `404` path prerendered, `**` → NotFound with `RenderMode.Client`), page components (call `setSeo`), `package.json` (`"postbuild": "node scripts/sitemap.mjs"`), `public/robots.txt`

**Interfaces:**
- Produces: `export function setSeo(opts: { lang: Lang; page: PageKey | '404'; title: string; description: string; slug?: string }): void` (injection-context function using `Title`, `Meta`, `DOCUMENT`): sets `<title>` as `<title> — Martinien Fokoue`, description, `og:title`, `og:description`, `og:type`, `og:url` (`https://martinienfokoue.me` + path), `og:locale` (`fr_FR`/`en_US`), canonical link, and `<link rel="alternate" hreflang="fr|en|x-default">` for pages that exist in both languages (posts: only when the same slug exists in the other language). 404 page: `<meta name="robots" content="noindex">`.
- `scripts/sitemap.mjs` walks `dist/portfolio/browser/**/index.html` (excluding `404`) and writes `sitemap.xml` with absolute URLs.

- [ ] **Step 1: Write failing tests** — `seo.spec.ts`: after `setSeo({lang:'en', page:'projects', ...})` the document has canonical `https://martinienfokoue.me/en/projects`, an `hreflang="fr"` alternate to `https://martinienfokoue.me/projets`, an `x-default` to the FR URL, and `og:locale` `en_US`; calling it twice leaves exactly one canonical and one link per hreflang; for `'404'` a robots `noindex` meta exists.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement; Setup page groups items by category with icon (or mono initial), name, usage line, link (`ui.setupTitle` heading, mono kicker `~/setup`).
- [ ] **Step 4:** Run → PASS; `npm run build` → `dist/portfolio/browser/404/index.html`, `setup/index.html`, `en/setup/index.html`, and `sitemap.xml` exist; `sitemap.xml` has no `/404`.
- [ ] **Step 5:** Commit `feat: setup page, 404 and SEO metadata`.

### Task 9: Placeholder guard, nginx config, deploy workflow (written, not run)

**Files:**
- Create: `scripts/check-placeholders.mjs`, `scripts/check-placeholders.test.mjs`, `deploy/nginx/martinienfokoue.me.conf`, `deploy/README.md`, `.github/workflows/deploy.yml`
- Modify: `package.json` (`"check:content": "node scripts/check-placeholders.mjs"`), `README.md`

**Interfaces:**
- Produces: `export function findPlaceholders(dirs: string[]): { file: string; line: number }[]` — scans `.ts`/`.md` files for `TODO_CONTENU`; CLI scans `src/app/content` and `content/posts`, prints each hit as `file:line`, exits 1 if any.

- [ ] **Step 1: Write failing test** — temp dir with one file containing `TODO_CONTENU` on line 3 → `[{ file, line: 3 }]`; clean dir → `[]`.
- [ ] **Step 2:** `npm run test:scripts` → FAIL. Implement. → PASS. `npm run check:content` on the repo exits 1 and lists the placeholders (expected today).
- [ ] **Step 3:** `deploy/nginx/martinienfokoue.me.conf`: `server_name martinienfokoue.me www.martinienfokoue.me;` with `www` → apex 301; `root /var/www/martinienfokoue.me/current;` `try_files $uri $uri/index.html =404;` `error_page 404 /404/index.html;` `location ~* \.(js|css|woff2|avif|webp|png|svg)$ { expires 1y; add_header Cache-Control "public, immutable"; }` for hashed assets, `index.html` with `Cache-Control: no-cache`; `gzip on` for text types. TLS lines left to Certbot (`certbot --nginx -d martinienfokoue.me -d www.martinienfokoue.me`), as on the server's other vhosts.
- [ ] **Step 4:** `.github/workflows/deploy.yml`: on push to `main` and `workflow_dispatch`; Node 24; `npm ci`; `npm run check:content`; `npm test -- --watch=false`; `npm run test:scripts`; `npm run build`; rsync `dist/portfolio/browser/` over SSH (secrets `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, `VPS_KNOWN_HOSTS`) to `/var/www/martinienfokoue.me/releases/${{ github.sha }}/`, then `ln -sfn` it to `current` (atomic switch via `ln -sfn` to a temp link + `mv -T`), and keep the 5 newest releases.
- [ ] **Step 5:** `deploy/README.md`: one-time steps for Martinien — DNS A records for apex and `www` to 83.147.39.63; create a deploy user/key; `mkdir -p /var/www/martinienfokoue.me/releases`; install the vhost into `/etc/nginx/sites-available` + symlink, `nginx -t`, reload, then Certbot; add the 4 secrets. Note: VPS disk is at 97%.
- [ ] **Step 6:** Verify: `npx --yes @action-validator/cli .github/workflows/deploy.yml` (or `actionlint` if installed) passes. Commit `chore: placeholder guard, nginx vhost and deploy workflow`.

### Task 10: Local preview check

- [ ] **Step 1:** `npm run build && npx --yes http-server dist/portfolio/browser -p 4300 -s` (static, no SSR server — as nginx will serve it).
- [ ] **Step 2:** Check in a browser at 375px and 1280px: `/`, `/projets`, `/parcours`, `/setup`, `/en`, `/en/projects`, an unknown URL; FR/EN switch on each; keyboard Tab through header (skip link first, menu button on mobile); with JS disabled `/` shows all sections; with reduced motion no animation.
- [ ] **Step 3:** Lighthouse mobile on `/` (Chrome DevTools or `npx --yes lighthouse http://localhost:4300 --only-categories=performance,accessibility --form-factor=mobile --quiet --chrome-flags="--headless"`): performance ≥ 95, accessibility ≥ 95. Fix and commit any regression as `fix: …`.
