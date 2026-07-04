import { projectFilterIdsBySlug } from "./projectFilters";

export const projectCardDetails = {
  "massage-lazarus": {
    context: "Écosystème entrepreneurial pour praticiens en massage bien-être.",
    problem: "Rendre lisible une activité complète : formation, offres, contenus, pages, tunnel et accompagnement.",
    solution: "Un système digital articulant site, formations, pages de vente, séquences email, contenus longs, livre et assistant IA.",
    deliverables: ["Formations", "Pages de vente", "Tunnel email", "YouTube", "Livre", "Assistant IA"],
    proofTypes: ["capture", "page", "email", "document"],
    proofLabel: "Captures de pages, tunnel Getresponse, chaîne YouTube, livre Amazon et assistant Lazarus.",
    tags: ["Marketing", "Formation", "Contenus", "WordPress", "IA"],
  },
  "humanlab-project": {
    context: "Service d'accompagnement non clinique autour de la clarification et du passage à l'action.",
    problem: "Transformer un sujet sensible en méthode structurée, crédible et compréhensible.",
    solution: "Un parcours client avec questionnaires, workbooks, pages, grilles d'analyse et prototypes IA.",
    deliverables: ["Méthode", "Workbooks", "Questionnaires", "Pages", "Prototypes IA"],
    proofTypes: ["capture", "document", "prototype"],
    proofLabel: "Captures du site, workbook HumanLab, quiz HTML et prototypes d'analyse.",
    tags: ["UX", "Accompagnement", "Écriture", "IA"],
  },
  "applications-ia": {
    context: "Applications IA personnelles et prototypes métier conçus autour d'usages précis.",
    problem: "Éviter l'IA gadget en partant de besoins concrets : décider, chercher, comparer, apprendre ou structurer.",
    solution: "Assistants et workflows cadrés : mastermind en ligne, recherche d'emploi automatisée, conseil d'achat, diagnostics et prompts avancés.",
    deliverables: ["Mastermind IA", "Recherche d'emploi", "Conseil d'achat", "Diagnostics", "Prompts"],
    proofTypes: ["capture", "prototype", "workflow"],
    proofLabel: "Captures de dashboards, radars, outils d'analyse et workflows documentés.",
    tags: ["IA appliquée", "Workflow", "No-code", "UX"],
  },
  "pages-vente-tunnels": {
    context: "Pages commerciales et parcours destinés à présenter des offres complexes.",
    problem: "Rendre une offre compréhensible et crédible avant de chercher la conversion.",
    solution: "Pages longues, pages de capture, séquences email, ressources d'entrée, objections et CTA structurés.",
    deliverables: ["Page de vente", "Landing page", "Emails", "Diagnostic", "FAQ"],
    proofTypes: ["capture", "page", "email"],
    proofLabel: "Captures de pages, séquences email et parcours de diagnostic.",
    tags: ["Offre", "Conversion", "Email", "Contenu"],
  },
};

export const additionalProjectCards = [
  {
    slug: "publications-livres",
    title: "Publications & livres",
    type: "Écriture & autorité",
    category: "Publications",
    summary: "Livres, guides, workbooks et contenus longs conçus pour formaliser une expertise et soutenir une offre.",
    context: "Travail éditorial long format lié à la pédagogie, à la reconversion et à la structuration d'activité.",
    problem: "Passer d'une expertise diffuse à un support lisible, publié et réutilisable.",
    solution: "Livre publié, workbooks, guides, scripts et documents d'accompagnement reliés aux projets principaux.",
    role: "Structuration, rédaction, pédagogie, angle éditorial, mise en forme des supports et cohérence avec les offres.",
    deliverables: ["Livre 284 pages", "Workbooks", "Guides", "Scripts", "Supports PDF"],
    tools: ["Google Workspace", "Canva", "Amazon KDP", "ChatGPT", "Odysseus"],
    skills: ["Écriture", "Pédagogie", "Contenus", "Offres"],
    proofTypes: ["document", "page", "publication"],
    proofLabel: "Livre publié, workbooks HumanLab et supports Massage Lazarus.",
    tags: ["Publication", "Écriture", "Pédagogie"],
    filterIds: projectFilterIdsBySlug["publications-livres"],
    href: "/projects/massage-lazarus/",
    ctaLabel: "Voir les preuves éditoriales",
    cover: {
      src: "/proofs/massage-lazarus/authority/amazon-book.webp",
      alt: "Page Amazon du livre Réussir sa reconversion dans le massage bien-être",
    },
    year: 2026,
    status: "published",
  },
  {
    slug: "parcours-hotellerie-management",
    title: "Hôtellerie, management & relation client",
    type: "Parcours professionnel",
    category: "Opérations & management",
    summary: "Dix ans d'expérience terrain en France et à l'étranger, avec progression de réceptionniste à directeur d'hôtel.",
    context: "Socle opérationnel qui explique la relation client, la qualité, la gestion des priorités et la coordination.",
    problem: "Montrer que le parcours hybride repose aussi sur une maturité terrain, pas seulement sur des outils digitaux.",
    solution: "Un parcours professionnel documenté comme base de méthode : service, opérations, management, résolution de problèmes et transmission.",
    role: "Réception, coordination, management, pilotage opérationnel, qualité, relation client et gestion d'équipe.",
    deliverables: ["Parcours", "Management", "Standards qualité", "Relation client", "Coordination"],
    tools: ["Google Workspace", "Notion", "Tally", "ChatGPT"],
    skills: ["Management", "Relation client", "Opérations", "UX service"],
    proofTypes: ["parcours", "expérience", "cv"],
    proofLabel: "Parcours CV, évolution de poste et expérience France/étranger.",
    tags: ["Management", "Service client", "Opérations"],
    filterIds: projectFilterIdsBySlug["parcours-hotellerie-management"],
    href: "/parcours/",
    ctaLabel: "Voir le parcours",
    cover: null,
    year: 2026,
    status: "documented",
  },
];

export function toProfessionalProjectCard(project) {
  const details = projectCardDetails[project.slug] ?? {};

  return {
    slug: project.slug,
    title: project.data.title,
    type: project.data.category,
    category: project.data.category,
    summary: project.data.summary,
    context: details.context ?? project.data.summary,
    problem: details.problem ?? "Clarifier le besoin, le parcours et les livrables attendus.",
    solution: details.solution ?? "Structuration du projet, production des supports et documentation du cas.",
    role: project.data.role,
    deliverables: details.deliverables ?? project.data.proofs.slice(0, 5),
    tools: project.data.tools.slice(0, 6),
    skills: project.data.skills.slice(0, 5),
    proofTypes: details.proofTypes ?? ["capture", "page"],
    proofLabel: details.proofLabel ?? project.data.proofs.slice(0, 3).join(" / "),
    tags: details.tags ?? project.data.skills.slice(0, 4),
    filterIds: projectFilterIdsBySlug[project.slug] ?? [],
    href: `/projects/${project.slug}/`,
    ctaLabel: "Voir le cas pratique",
    cover: project.data.cover,
    logo: project.data.logo,
    year: project.data.year,
    status: project.data.status,
  };
}




