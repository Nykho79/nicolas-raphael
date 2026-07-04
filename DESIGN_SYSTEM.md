# Design system du portfolio

Ce fichier formalise les règles visuelles et UX du portfolio de Nicolas Raphaël. Le système doit rester léger : Tailwind reste l'outil principal, avec quelques primitives sémantiques dans `src/styles/global.css` pour éviter les variantes incohérentes.

## Positionnement visuel

- Identité sobre, professionnelle et premium, sans esthétique générique de startup IA.
- Priorité à la lisibilité, à la preuve et à la clarté du parcours hybride.
- Les effets visuels doivent soutenir la hiérarchie, jamais attirer l'attention pour eux-mêmes.

## Tokens principaux

Les tokens source sont dans `tailwind.config.mjs`, complétés par des variables CSS dans `src/styles/global.css`.

- Couleurs : `midnight`, `midnightSoft`, `ivory`, `gold`, `graphite`, `graphiteSoft`, `blueSoft`, `line`, `lineDark`.
- Typographies : `font-display` pour les titres structurants, `font-sans` pour la lecture, `font-mono` pour les métadonnées et libellés techniques.
- Ombres : `shadow-premium` pour les éléments de premier niveau, `shadow-soft` pour les surfaces claires.
- Motion : `--ds-duration-fast`, `--ds-duration-base`, `--ds-duration-reveal`.
- Bordures : privilégier `border-line` sur fond sombre et `border-lineDark` sur fond clair.

## Primitives disponibles

- `section-shell` : conteneur standard de section, largeur `max-w-7xl`, padding responsive, `py-16`.
- `section-shell-lg` : conteneur de page ou header, même largeur, `py-20`.
- `surface-card` : surface de carte sombre avec bordure fine.
- `surface-card-strong` : surface plus dense pour blocs de synthèse.
- `surface-card-link` : carte cliquable avec focus visible et hover léger. Ajouter `group` dans le markup si un enfant utilise `group-hover`.
- `button-primary` : CTA principal, fond gold, texte graphite.
- `button-secondary` : CTA secondaire, bordure fine, texte clair/gold.
- `button-link` : lien d'action discret avec translation courte.
- `badge` : badge standard lisible.
- `badge-soft` : badge de métadonnée secondaire.
- `badge-gold` : badge de statut ou ordre fort.
- `meta-label` et `meta-label-gold` : libellés courts en mono, pour preuves, rôles, problèmes, solutions.

## Règles composants

- Boutons : utiliser `button-primary`, `button-secondary` ou `button-link` avant de recréer une variante.
- Cartes : partir de `surface-card` ou `surface-card-link`; conserver les cartes sans rayon arrondi sauf besoin fonctionnel documenté.
- Badges : utiliser `badge`, `badge-soft` ou `badge-gold`; éviter les styles de tags isolés dans les composants.
- Sections : utiliser `section-shell` ou `section-shell-lg` quand la section suit le rythme standard.
- Grilles : garder des grilles simples, lisibles sur mobile, avec `gap-4` à `gap-6` pour les cartes et `gap-8` à `gap-12` pour les grands blocs.

## Responsive

- Mobile prioritaire : chaque carte doit rester lisible en une colonne avant de passer en grilles `md`, `lg` ou `xl`.
- Les CTA doivent pouvoir passer en colonne sur mobile.
- Aucun texte ne doit dépendre d'une largeur desktop pour rester compréhensible.

## États interactifs

- Tous les liens et boutons doivent avoir un focus clavier visible.
- Les hovers sont courts, sobres et limités à couleur, bordure, fond, opacité ou translation de 2px.
- Les filtres doivent indiquer clairement l'état actif avec texte, couleur et `aria-pressed` quand pertinent.

## Animation

- Autorisé : apparition progressive discrète de sections, hover léger de carte, feedback de filtre, transition courte de bouton.
- Interdit : scroll hijacking, parallax lourd, particules, curseur custom, animation continue, 3D décorative, texte mobile sans raison.
- Toute animation doit respecter `prefers-reduced-motion`.

## Accessibilité et performance

- Contraste suffisant entre texte et fond, surtout sur `ivory/60` et fonds sombres.
- Images avec `alt` utile et `loading="lazy"` sauf image prioritaire du hero.
- Pas de dépendance ou framework UI ajouté sans justification claire.
- Après modification visuelle : lancer `pnpm build` et vérifier au moins la page d'accueil en desktop et mobile.

## Définition de réussite

Une modification est réussie si elle rend le site plus clair, plus cohérent et plus crédible sans augmenter la complexité inutilement. Elle doit réutiliser les tokens existants, préserver l'identité sobre, rester accessible au clavier et ne pas ralentir la lecture.
