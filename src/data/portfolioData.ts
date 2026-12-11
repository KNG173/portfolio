export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  description: string;
  details: string;
  tags: string[];
  images?: string[];
  videos?: string[];
}

export const PROFILE = {
  firstName: "Enock",
  fullName: "Enock Ngandu Kalenga",
  brand: "ENOCK.DEV",
  logoUrl: "/logo.png",
  logoIconUrl: "/icon.png",
  role: "Étudiant en L3 Génie Informatique (UPN) & Porteur de KNG Group / SYNEXIS",
  heroBio:
    "Passionné par le développement logiciel et les technologies numériques, je conçois des solutions numériques concrètes comme Inventra, Lectio, ScolarTrack et Biz Luxury, et je suis ouvert à une collaboration et à un partenariat.",
  email: "nganduenock23@gmail.com",
  phones: ["+243 979 950 158", "+243 848 151 078"],
  location: "Kinshasa, RDC",
  githubUrl: "https://github.com/KNG173",
  photoUrl: "/Enock.jpg",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "inventra",
    title: "Inventra",
    subtitle: "Application de gestion commerciale & stock (SaaS)",
    status: "En cours de réalisation",
    description:
      "Solution de gestion commerciale pensée pour aider les commerces et PME à suivre leurs ventes, leurs stocks, leurs entrées/sorties et leur activité quotidienne.",
    details:
      "Projet personnel en cours de concrétisation au sein de ma démarche entrepreneuriale (SYNEXIS / KNG Group), pensé pour remplacer la gestion manuelle par un outil clair et structuré.",
    tags: ["Python", "Django / Next.js", "PostgreSQL", "SaaS"],
    videos: ["/inventra/demo-1.mp4"],
    images: [
      "/inventra/screen.png",
      "/inventra/screen1.png",
      "/inventra/screen2.png",
      "/inventra/screen3.png",
      "/inventra/screen4.png",
      "/inventra/screen5.png",
      "/inventra/screen6.png",
      "/inventra/screen7.png",
      "/inventra/screen8.png",
      "/inventra/screen9.png",
    ],
  },
  {
    id: "lectio",
    title: "Lectio",
    subtitle: "Conversion de documents en audio",
    status: "En cours de réalisation",
    description:
      "Plateforme permettant de transformer des fichiers PDF, Word et PowerPoint en fichiers audio, en conservant un mode local et un mode serveur.",
    details:
      "Application dédiée à la lecture et à l'écoute de documents numériques (PDF, Word, PowerPoint), offrant le choix entre un traitement en mode local et un traitement côté serveur.",
    tags: ["PDF / Word / PPT", "Audio", "Mode local & serveur"],
    images: [
      "/lectio/screen.png",
      "/lectio/screen1.png",
      "/lectio/screen2.png",
      "/lectio/screen3.png",
      "/lectio/screen4.png",
      "/lectio/screen5.png",
      "/lectio/screen6.png",
    ],
  },
  {
    id: "scolartrack",
    title: "ScolarTrack",
    subtitle: "Plateforme de recherche & suivi de bourses",
    status: "En cours de réalisation",
    description:
      "Plateforme permettant à un étudiant ou à toute personne souhaitant obtenir une bourse d'identifier et de suivre des opportunités.",
    details:
      "Outil conçu pour faciliter l'accès aux informations sur les bourses d'études grâce à une recherche structurée et accessible.",
    tags: ["Next.js", "SQL / Prisma", "Recherche"],
    videos: ["/scholartrack/demo-1.mp4"],
  },
  {
    id: "biz-luxury",
    title: "Biz Luxury",
    subtitle: "Site vitrine & catalogue e-commerce (Kinshasa)",
    status: "Conçu / Vitrine",
    description:
      "Vitrine e-commerce et catalogue orientée montres, parfums et articles sélectionnés à Kinshasa, avec parcours client soigné.",
    details:
      "Projet vitrine mettant en avant la présentation de produits, la navigation par catégories, le panier dynamique et la prise de commande via WhatsApp.",
    tags: ["HTML / CSS", "JavaScript", "UI / UX", "Responsive"],
    videos: [
      "/biz-luxury/demo-1.mp4",
      "/biz-luxury/demo-2.mp4",
      "/biz-luxury/demo-3.mp4",
    ],
    images: [
      "/biz-luxury/hero.png",
      "/biz-luxury/hero1.png",
      "/biz-luxury/hero2.png",
      "/biz-luxury/hero3.png",
      "/biz-luxury/hero4.png",
      "/biz-luxury/hero5.png",
      "/biz-luxury/hero6.png",
      "/biz-luxury/hero7.png",
      "/biz-luxury/hero8.png",
      "/biz-luxury/hero9.png",
      "/biz-luxury/hero10.png",
    ],
  },
];

export const ABOUT_CARDS = [
  {
    title: "Développement Frontend",
    description:
      "Création d'interfaces web modernes, réactives et claires avec HTML, CSS, JavaScript, React, Next.js et Tailwind CSS.",
    icon: "layout",
  },
  {
    title: "Développement Backend & BDD",
    description:
      "Conception d'applications et d'APIs structurées avec Python, Django, Prisma, SQL et PostgreSQL.",
    icon: "server",
  },
  {
    title: "Vision Produit & Solutions PME",
    description:
      "Approche pragmatique orientée résolution de problèmes réels à travers KNG Group et SYNEXIS.",
    icon: "sparkles",
  },
];

export const EDUCATION = [
  {
    period: "2026 (En cours)",
    degree: "Licence en Génie informatique — L3",
    school: "Université Pédagogique Nationale (UPN) • Kinshasa",
    points: [
      "Approfondissement en génie logiciel, bases de données et systèmes d'information.",
      "Recherche d'un stage académique et de collaborations pour mettre en pratique mes acquis.",
    ],
  },
  {
    period: "2025",
    degree: "Licence en Génie informatique — L2",
    school: "Université Pédagogique Nationale (UPN) • Kinshasa",
    points: [
      "Algorithmique, logique de programmation, développement web et modélisation SQL.",
    ],
  },
  {
    period: "2024",
    degree: "Licence en Mathématiques-Informatique — L1",
    school: "Université Pédagogique Nationale (UPN) • Kinshasa",
    points: [
      "Fondamentaux mathématiques, logique formelle et initiation à la programmation.",
    ],
  },
];

export const SKILLS = [
  { name: "HTML5", color: "text-orange-400" },
  { name: "CSS3", color: "text-blue-400" },
  { name: "JavaScript", color: "text-yellow-400" },
  { name: "TypeScript", color: "text-sky-300" },
  { name: "React", color: "text-cyan-400" },
  { name: "Next.js", color: "text-white" },
  { name: "Tailwind CSS", color: "text-teal-300" },
  { name: "DaisyUI", color: "text-amber-300" },
  { name: "Vite", color: "text-purple-400" },
  { name: "Lucide React", color: "text-pink-400" },
  { name: "Python", color: "text-sky-400" },
  { name: "Django", color: "text-emerald-400" },
  { name: "Prisma", color: "text-indigo-400" },
  { name: "SQL / PostgreSQL", color: "text-blue-300" },
  { name: "Git & GitHub", color: "text-rose-400" },
];