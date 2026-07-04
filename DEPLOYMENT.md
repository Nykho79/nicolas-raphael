# Guide de Déploiement - Portfolio Nicolas Raphaël

Ce portfolio étant un site statique généré via **Astro (SSG)**, il peut être hébergé **100% gratuitement** sur des plateformes modernes comme **Netlify** ou **Cloudflare Pages**. 

Voici les configurations et étapes pour chaque plateforme.

---

## 📋 Prérequis Communs

1. **Dépôt Git** : Votre projet doit être hébergé sur un dépôt Git public ou privé (GitHub, GitLab, ou Bitbucket).
2. **Branche principale** : Identifiez votre branche principale (généralement `main` ou `master`).
3. **Structure** : Le site génère ses fichiers compilés dans le dossier `/dist` lors de l'exécution de la commande de build.

---

## ⚡ Option 1 : Déploiement sur Netlify (Recommandé)

Netlify est idéal pour déployer des sites Astro en quelques clics avec détection automatique de la configuration.

### Étapes de déploiement :
1. Créez un compte gratuit sur [Netlify](https://www.netlify.com/).
2. Dans votre tableau de bord, cliquez sur **Add new site** > **Import an existing project**.
3. Connectez votre fournisseur Git (ex: GitHub) et sélectionnez votre dépôt `nicolasraphael-fr`.
4. Netlify devrait détecter automatiquement qu'il s'agit d'un projet Astro et pré-remplir les champs. Si ce n'est pas le cas, configurez les paramètres suivants :
   - **Branch to deploy** : `main` (ou votre branche par défaut)
   - **Build command** : `npm run build` *(ou `pnpm build` si vous utilisez pnpm)*
   - **Publish directory** : `dist`
5. *(Optionnel)* Cliquez sur **Show advanced** pour ajouter des variables d'environnement si nécessaire (ex: `NODE_VERSION` à `20`).
6. Cliquez sur **Deploy site**.
7. Une fois le build terminé, Netlify vous attribue une URL publique temporaire (ex: `https://nom-aleatoire.netlify.app`).

### Domaine personnalisé & SSL :
- Allez dans **Site settings** > **Domain management** pour lier votre nom de domaine personnalisé.
- Netlify génère et renouvelle automatiquement un certificat SSL gratuit (Let's Encrypt).

---

## ☁️ Option 2 : Déploiement sur Cloudflare Pages

Cloudflare Pages offre une infrastructure ultra-rapide et sécurisée, idéale pour servir du contenu statique mondialement.

### Étapes de déploiement :
1. Créez un compte gratuit sur [Cloudflare](https://dash.cloudflare.com/).
2. Dans le menu de gauche, allez dans **Workers & Pages** > **Create application** > onglet **Pages** > **Connect to Git**.
3. Autorisez l'accès à votre fournisseur Git et sélectionnez votre dépôt.
4. Configurez les paramètres de build :
   - **Project name** : `nicolasraphael` (détermine l'URL par défaut : `nicolasraphael.pages.dev`)
   - **Production branch** : `main`
   - **Framework preset** : Choisissez **Astro** dans la liste déroulante (Cloudflare va pré-configurer les commandes).
   - **Build command** : `npx astro build` (ou `npm run build`)
   - **Destination directory** : `dist`
5. Dans la section **Environment variables (advanced)**, il est fortement conseillé d'ajouter la variable suivante pour s'assurer qu'Astro utilise une version de Node récente :
   - Nom : `NODE_VERSION`
   - Valeur : `18` (ou `20`)
6. Cliquez sur **Save and Deploy**.
7. Le premier build se lance. Une fois terminé, le site est accessible sur `https://[nom-du-projet].pages.dev`.

### Domaine personnalisé & SSL :
- Dans l'onglet **Custom domains** de votre projet Pages, cliquez sur **Set up a custom domain** et saisissez votre domaine.
- Si votre domaine est géré par Cloudflare, la configuration DNS et le certificat SSL gratuit s'activent instantanément.

---

## 🛠️ Diagnostics en cas de problème de build

1. **Version de Node.js** : Astro 4+ requiert au minimum Node v18.14.1. Si le build échoue sur le serveur distant, assurez-vous d'avoir défini la variable d'environnement `NODE_VERSION` à `18` ou `20` dans les paramètres de la plateforme.
2. **Gestionnaire de paquets (pnpm)** : Si vous utilisez `pnpm` en local, Netlify et Cloudflare détectent généralement le fichier `pnpm-lock.yaml` et l'utilisent automatiquement. Si ce n'est pas le cas, vous pouvez changer la commande de build en `pnpm build` ou installer pnpm globalement avant le build.
3. **Chemins d'accès (case sensitivity)** : Les serveurs Netlify/Cloudflare tournent sous Linux (sensible à la casse). Assurez-vous que tous vos imports de fichiers dans les fichiers `.astro` ou `.ts` respectent exactement la casse des noms de fichiers réels (ex: `BaseLayout.astro` et non `baselayout.astro`).
