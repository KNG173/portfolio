export interface Project {
  id: string;
  title: string;
  status: "En cours de réalisation" | "Conçu / Vitrine";
  summary: string;
  stack: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "inventra",
    title: "Inventra",
    status: "En cours de réalisation",
    summary:
      "Projet en cours de concrétisation et de réalisation dans le cadre de ma démarche et de SYNEXIS / KNG Group.",
    stack: ["React", "TypeScript", "Backend / API"],
  },
  {
    id: "lectio",
    title: "Lectio",
    status: "En cours de réalisation",
    summary:
      "Plateforme permettant de transformer des fichiers PDF, Word et PowerPoint en fichiers audio, avec mode local et mode serveur.",
    stack: ["PDF / Word / PPT", "Audio", "Mode local", "Mode serveur"],
  },
  {
    id: "scolartrack",
    title: "ScolarTrack",
    status: "En cours de réalisation",
    summary:
      "Plateforme de recherche de bourses aidant un étudiant ou toute personne souhaitant obtenir une bourse.",
    stack: ["Web", "Recherche de bourses"],
  },
  {
    id: "biz-luxury",
    title: "Biz Luxury",
    status: "Conçu / Vitrine",
    summary:
      "Site web vitrine conçu pour présenter une activité et une vitrine en ligne.",
    stack: ["HTML / CSS", "React", "Tailwind CSS", "DaisyUI"],
  },
];