# AGENTS.md

Règles de travail pour toute intervention Codex sur ce portfolio.

## 1. Positionnement du portfolio

Ce site présente Nicolas Raphaël comme un profil hybride capable de concevoir, structurer et produire des systèmes digitaux concrets : offres, contenus, pages web, tunnels, formations, supports pédagogiques, workflows, outils IA appliqués et parcours client.

Le parcours hybride doit rester lisible. Les expériences en hôtellerie, massage bien-être, accompagnement humain et entrepreneuriat ne sont pas des axes concurrents : elles servent à prouver une capacité à comprendre le terrain, clarifier un besoin, structurer une réponse et produire des livrables utilisables.

Le site ne doit pas présenter Nicolas comme développeur full-stack, psychologue, thérapeute, consultant hôtelier spécialisé ou expert IA technique. Le positionnement attendu est opérationnel, éditorial, pédagogique, marketing et digital.

## 2. Visiteurs cibles

Les décisions UX et éditoriales doivent être prises pour quatre visiteurs principaux :

- Recruteur : doit comprendre rapidement les postes compatibles, les compétences transférables, les preuves et le niveau de professionnalisme.
- Client freelance : doit identifier ce que Nicolas peut produire, pour quel type de problème, avec quels livrables et quelles preuves.
- Partenaire : doit percevoir la cohérence du profil, les sujets de collaboration possibles et la fiabilité de l'approche.
- Prospect curieux : doit pouvoir explorer sans se perdre, comprendre le fil rouge et accéder aux projets concrets.

## 3. Objectifs du site

Le site doit :

- Rendre le positionnement compréhensible en moins de deux minutes.
- Relier chaque compétence à des livrables et des preuves.
- Montrer un parcours hybride sans donner une impression de dispersion.
- Soutenir des candidatures ou missions : chargé marketing digital, content manager, concepteur pédagogique, formateur IA, chef de projet digital, responsable outils digitaux ou consultant freelance.
- Donner envie d'ouvrir les projets, le CV ou le contact sans forcer la conversion.
- Rester crédible, sobre, clair et maintenable.

## 4. Règles de ton

Le ton doit être professionnel, net, précis et orienté preuves.

À privilégier :

- Formulations concrètes : méthode, page, tunnel, workbook, diagnostic, prototype, parcours, outil, support, livrable.
- Phrases courtes ou moyennes, faciles à scanner.
- Preuves, rôles, résultats, limites et contexte.
- Vocabulaire accessible à un recruteur non spécialiste comme à un client freelance.

À éviter :

- Survente, promesses excessives, langage motivationnel vague.
- Jargon IA, marketing ou UX non expliqué.
- Formulations trop générales comme "expert digital polyvalent", "révolutionner", "booster", "disruptif".
- Vocabulaire médical ou clinique.
- Texte qui centre le site sur l'hypnose, le massage ou l'hôtellerie au lieu de les rattacher aux livrables actuels.

## 5. Règles visuelles

Le design doit rester sobre, moderne, crédible et lisible.

Conserver les conventions existantes sauf raison claire :

- Astro, Tailwind et composants `.astro`.
- Palette actuelle : midnight, ivory, gold, graphite, blueSoft et variantes.
- Typographies actuelles : Playfair Display pour les grands titres, Inter pour le texte, IBM Plex Mono pour les labels techniques.
- Structure en sections nettes, grilles simples, cartes sobres et bordures fines.

Améliorer la hiérarchie avant d'ajouter des effets. Les preuves, projets, CTA et messages clés doivent être plus visibles que les éléments décoratifs.

Le site ne doit pas glisser vers un style startup IA générique : pas de palette néon/violet dominante, pas de glassmorphism gratuit, pas de gradients décoratifs excessifs, pas de hero abstrait qui masque le contenu.

## 6. Règles UX

Chaque page doit répondre rapidement à ces questions :

- Qui est Nicolas ?
- Pour qui le contenu est-il utile ?
- Qu'est-ce qu'il peut produire ?
- Quelles preuves existent ?
- Quelle action logique faire ensuite ?

Pour la page d'accueil :

- Prioriser la clarté du positionnement, puis les preuves, puis les expertises, puis les projets, puis le contact.
- Éviter l'empilement de sections redondantes.
- Ne pas ajouter de nouvelle section si une section existante peut être clarifiée ou raccourcie.
- Prévoir une lecture mobile efficace : les contenus importants doivent apparaître avant un scroll excessif.

Pour les projets :

- Rendre le cas compréhensible rapidement : problème, rôle, livrables, preuves, résultat ou apprentissage.
- Exploiter les preuves existantes au lieu d'ajouter du texte déclaratif.
- Ne pas laisser les captures seules faire le travail d'explication.

Pour les compétences :

- Relier chaque compétence à des livrables et projets concrets.
- Éviter les listes d'outils trop longues si elles ne servent pas la compréhension.

## 7. Règles d'animation

Les animations et interactions sont autorisées uniquement si elles améliorent la compréhension, la hiérarchie, le feedback ou la navigation.

Autorisé :

- Hover léger sur cartes et liens.
- Transition courte pour un filtre, un état actif, un focus ou un CTA.
- Animation discrète d'apparition si elle ne retarde pas la lecture.

Interdit :

- Scroll hijacking.
- Parallax lourd.
- Curseur custom intrusif.
- Animations décoratives gratuites.
- Carrousel automatique.
- Effets qui masquent, retardent ou déplacent une preuve importante.
- Lecteur vidéo factice ou bouton qui promet une action non disponible.

Toute animation doit respecter `prefers-reduced-motion` si elle dépasse une micro-transition simple.

## 8. Règles de performance

La performance perçue compte autant que la performance technique.

- Ne pas ajouter de dépendance sans justification claire et bénéfice supérieur au coût.
- Préférer CSS/Tailwind et composants existants aux bibliothèques lourdes.
- Garder les images de preuve utiles, mais éviter d'afficher trop de captures longues sans hiérarchie.
- Utiliser `loading="lazy"` pour les images hors premier écran.
- Garder le portrait principal prioritaire uniquement s'il reste dans le hero.
- Éviter les scripts client inutiles.
- Après modification significative, lancer les vérifications disponibles, au minimum `pnpm build` si l'environnement le permet.

## 9. Règles d'accessibilité

L'accessibilité est obligatoire, pas optionnelle.

- Structure de titres logique : un seul `h1` par page, sections compréhensibles.
- Liens et boutons avec libellés explicites.
- Focus clavier visible.
- Contrastes suffisants sur texte, CTA, bordures utiles et états actifs.
- Cibles tactiles suffisamment grandes sur mobile.
- Pas d'information transmise uniquement par la couleur.
- Images avec `alt` utile quand elles portent une preuve, `alt` vide uniquement si elles sont réellement décoratives.
- Navigation mobile utilisable et non réduite à un seul CTA si la page dépend de plusieurs entrées.

## 10. Règles de modification du code

Avant modification :

- Lire les fichiers concernés et comprendre les conventions existantes.
- Respecter Astro, Tailwind, les collections de contenu et les composants actuels.
- Chercher d'abord à simplifier ou réordonner avant de créer un nouveau composant.

Pendant modification :

- Garder les changements ciblés.
- Ne pas ajouter de dépendance sans justification explicite.
- Ne pas réécrire toute une page si une amélioration locale suffit.
- Préserver les données de contenu existantes sauf si elles sont clairement obsolètes.
- Documenter les changements significatifs dans la réponse finale.

Après modification :

- Lancer les vérifications disponibles : `pnpm build` en priorité.
- Si une vérification échoue pour une raison d'environnement, le signaler clairement.
- Mentionner les fichiers modifiés et l'impact UX ou éditorial.

## 11. Interdictions explicites

Ne pas ajouter :

- Effets gadgets.
- Scroll hijacking.
- Parallax lourd.
- Curseur custom intrusif.
- Animations gratuites.
- Design néon/violet type startup IA générique.
- Promesses non prouvées.
- Chiffres inventés.
- Vocabulaire médical, clinique ou thérapeutique.
- Positionnement de développeur full-stack.
- Nouvelles dépendances sans justification.
- Sections redondantes qui rallongent la page sans améliorer la décision.
- Contenu qui rend le parcours hybride confus ou dispersé.

## 12. Définition de réussite d'une modification

Une modification est réussie si :

- Le positionnement devient plus clair sans élargir artificiellement le profil.
- Le visiteur comprend plus vite les compétences, preuves et livrables.
- La page devient plus facile à scanner sur mobile et desktop.
- Les preuves concrètes sont plus visibles que les déclarations générales.
- Le ton reste professionnel, sobre et crédible.
- Le design gagne en hiérarchie sans devenir plus démonstratif.
- Les interactions restent utiles et discrètes.
- L'accessibilité et la performance ne régressent pas.
- Les conventions du projet sont respectées.
- Les vérifications disponibles ont été lancées ou l'impossibilité est documentée.
