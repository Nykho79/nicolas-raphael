export type InteractiveSceneKind = "clarify" | "structure" | "produce" | "automate" | "improve";

export type InteractiveScene = {
  step: string;
  title: string;
  label: string;
  text: string;
  outcome: string;
  bullets: string[];
  kind: InteractiveSceneKind;
};

export const interactiveScenes: InteractiveScene[] = [
  {
    step: "01",
    title: "Clarifier",
    label: "Scène 1",
    text: "Transformer un problème flou en objectif compréhensible : public, contexte, décision à faciliter et livrable attendu.",
    outcome: "Une intention lisible, avant toute production.",
    bullets: ["Problème reformulé", "Public prioritaire", "Objectif utile", "Critère de décision"],
    kind: "clarify",
  },
  {
    step: "02",
    title: "Structurer",
    label: "Scène 2",
    text: "Créer une architecture : parcours, tunnel, séquence, support pédagogique ou système de contenus.",
    outcome: "Un chemin clair entre le besoin et l'action.",
    bullets: ["Architecture", "Parcours utilisateur", "Messages clés", "Points de friction"],
    kind: "structure",
  },
  {
    step: "03",
    title: "Produire",
    label: "Scène 3",
    text: "Transformer la stratégie en supports concrets : page, email, workbook, prototype, assistant IA ou vidéo.",
    outcome: "Des livrables utilisables, pas seulement une intention.",
    bullets: ["Page", "Email", "Workbook", "Prototype", "Assistant IA", "Vidéo"],
    kind: "produce",
  },
  {
    step: "04",
    title: "Automatiser",
    label: "Scène 4",
    text: "Utiliser l'IA et les workflows pour accélérer les tâches répétitives sans retirer le cadrage humain.",
    outcome: "Un système plus rapide, avec des limites explicites.",
    bullets: ["Prompts cadres", "Workflow", "Validation", "Priorisation"],
    kind: "automate",
  },
  {
    step: "05",
    title: "Améliorer",
    label: "Scène 5",
    text: "Tester, mesurer et ajuster : clarté du message, lisibilité, comportement utilisateur et qualité du livrable.",
    outcome: "Une boucle d'amélioration simple et maintenable.",
    bullets: ["Test", "Mesure", "Ajustement", "Simplification"],
    kind: "improve",
  },
];

export const interactiveProofs = [
  "Narration interactive",
  "UX",
  "Animation web",
  "Prototypage avec agents IA",
  "Structuration d'un message complexe",
  "Intégration front-end",
  "Performance",
  "Responsive",
  "Accessibilité",
];


