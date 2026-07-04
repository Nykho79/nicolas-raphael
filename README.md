# Nicolas Raphaël - Portfolio Professionnel (Astro)

Ce projet est le portfolio professionnel de Nicolas Raphaël, présentant son profil hybride orienté stratégie digitale, création de contenus, pédagogie (conception de formations) et intégration d'IA appliquées.

Le site est conçu avec **Astro** et **Tailwind CSS**, offrant des performances optimales (génération statique pure, zéro JS lourd par défaut) et un design moderne, sobre et responsive.

---

## 🛠️ Stack Technique

- **Framework** : [Astro v4](https://astro.build/) (SSG - Static Site Generation)
- **Styling** : [Tailwind CSS v3](https://tailwindcss.com/)
- **Polices** : Google Fonts (Playfair Display pour les titres, Inter pour le texte, IBM Plex Mono pour les éléments techniques)
- **Structure** : Composants Astro et Collections de Contenu (Markdown)

---

## 📁 Structure du Projet

```text
├── public/                  # Assets statiques publics
│   ├── documents/           # CV (cv-nicolas-raphael.pdf)
│   ├── images/              # Images de profil et d'illustration
│   └── proofs/              # Captures d'écran et preuves de projets
├── src/
│   ├── components/          # Composants réutilisables (Navbar, Cards, Timeline...)
│   │   └── interactive/     # Composants spécifiques à l'expérience interactive
│   ├── content/             # Collections de données (Markdown)
│   │   ├── lab/             # Entrées du Lab IA
│   │   ├── projects/        # Fiches de réalisations / preuves
│   │   └── skills/          # Fiches d'expertises détaillées
│   ├── data/                # Fichiers de données TS (menus, timelines, metrics...)
│   ├── layouts/             # Layouts globaux (BaseLayout)
│   ├── pages/               # Pages et routes de l'application
│   │   ├── lab/             # Route /lab (index et pages d'entrées [slug])
│   │   ├── projects/        # Route /projects (index et pages de projets [slug])
│   │   ├── skills/          # Route /skills (index et pages d'expertises [slug])
│   │   ├── cv.astro         # Page CV en ligne
│   │   ├── index.astro      # Page d'accueil principale
│   │   └── parcours.astro   # Page historique de parcours
│   └── styles/              # Styles globaux et variables de thème (global.css)
├── astro.config.mjs         # Configuration d'Astro
├── tailwind.config.mjs      # Configuration de Tailwind CSS
└── package.json             # Dépendances et scripts de build
```

---

## 🚀 Démarrage Local

Le projet utilise `pnpm` comme gestionnaire de paquets de référence (mais fonctionne également avec `npm` ou `yarn`).

### 1. Installation des dépendances
```bash
pnpm install
# ou
npm install
```

### 2. Lancer le serveur de développement
```bash
pnpm dev
# ou
npm run dev
```
Le serveur sera disponible sur [http://localhost:4321](http://localhost:4321).

### 3. Compiler pour la production
```bash
pnpm build
# ou
npm run build
```
Les fichiers compilés prêts à être déployés seront générés dans le dossier `/dist`.

### 4. Prévisualiser le build localement
```bash
pnpm preview
# ou
npm run preview
```

---

## 📈 Guide de Déploiement

Pour déployer gratuitement et facilement ce site sur **Netlify** ou **Cloudflare Pages**, veuillez vous référer aux instructions détaillées dans le fichier :
👉 **[DEPLOYMENT.md](./DEPLOYMENT.md)**
