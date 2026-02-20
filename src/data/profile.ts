// ============================================================
// Central profile data — edit this file to update the site
// ============================================================

export const profile = {
  name: "Jonas Chaou",
  title: "Étudiant en Informatique & Passionné Big Data / Cloud",
  tagline:
    "Je construis des projets concrets avec Python, C++, SQL et les outils Cloud – toujours avec rigueur et curiosité.",
  email: "jochaou@gmail.com",
  phone: "+229 0169742604",
  whatsapp: "+2290169742604", // format international sans espaces pour le lien
  location: "Bénin",
  bio: `Passionné par la technologie, en particulier le Big Data et le Cloud Computing, j'ai pour objectif de devenir un ingénieur Big Data accompli. Curieux et rigoureux, j'aime travailler sur des projets concrets, notamment le traitement, la qualité et l'analyse de données à grande échelle en utilisant des outils comme Python, Spark, SQL et les plateformes Cloud telles que Google Cloud.`,
  careerGoal:
    "Intégrer un poste d'ingénieur Big Data / Cloud où je pourrai concevoir des pipelines de données robustes, contribuer à des architectures distribuées et continuer à apprendre dans un environnement stimulant.",
  values: [
    { label: "Curieux",    description: "J'explore constamment de nouvelles technologies et concepts." },
    { label: "Rigoureux",  description: "Je porte une attention particulière à la qualité du code et des données." },
    { label: "Concret",    description: "Je privilégie les projets pratiques qui produisent des résultats tangibles." },
    { label: "Évolutif",   description: "Je construis des solutions pensées pour grandir et s'adapter." },
  ],
  skills: [
    { category: "Langages",  items: ["Python", "C", "C++", "SQL"] },
    { category: "Frontend",  items: ["React", "HTML/CSS", "TypeScript"] },
    { category: "Data",      items: ["Spark", "Pandas", "Analyse de données", "ETL"] },
    { category: "Cloud",     items: ["Google Cloud Platform", "Docker", "Linux"] },
    { category: "IA / ML",   items: ["Exploration IA", "Outils ML Python"] },
    { category: "Méthodes",  items: ["Architecture modulaire", "API REST", "Git", "CMake"] },
  ],
  seo: {
    siteUrl:     "https://portofolio-sand-phi-32.vercel.app",
    description:
      "Portfolio de Jonas Chaou – Étudiant en informatique spécialisé Big Data & Cloud. Projets C++, Python, React, Docker.",
    keywords:
      "Jonas Chaou, portfolio, développeur, Big Data, Cloud, Python, C++, React, Docker",
    ogImage: "/og-image.png",
  },
} as const;

export type Project = {
  slug: string;
  title: string;
  shortDesc: string;
  context: string;
  role: string;
  stack: string[];
  features: string[];
  learnings: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "r-type",
    title: "R-Type — Network Multiplayer Game Engine",
    shortDesc:
      "Moteur de jeu multijoueur en réseau développé en C++, basé sur une architecture client-serveur avec protocole UDP.",
    context:
      "Projet académique visant à recréer le jeu arcade classique R-Type sous forme multijoueur en réseau, en mettant l'accent sur l'architecture logicielle et les performances réseau.",
    role: "Développeur principal — conception de l'architecture, implémentation du moteur réseau et de la couche métier.",
    stack: ["C++", "UDP/Sockets", "CMake", "Architecture modulaire", "Multithreading"],
    features: [
      "Architecture client-serveur modulaire séparant rendu, réseau et logique métier",
      "Serveur multithread gérant l'état du jeu et la synchronisation des clients en temps réel",
      "Communication réseau ultra-rapide via protocole UDP",
      "Moteur de jeu extensible avec composants réutilisables",
      "Build system robuste avec CMake",
    ],
    learnings:
      "Ce projet m'a permis de renforcer significativement mes compétences en programmation système et réseau (sockets, threads, synchronisation), en architecture logicielle modulaire, ainsi qu'en gestion de projets C++ complexes avec CMake.",
  },
  {
    slug: "area",
    title: "AREA — Automation Platform (Zapier / IFTTT Clone)",
    shortDesc:
      "Plateforme d'automatisation permettant de connecter différents services via des workflows actions/réactions, avec client web, mobile et backend Docker.",
    context:
      "Projet académique de grande envergure visant à reproduire les fonctionnalités d'une plateforme d'automatisation de type Zapier ou IFTTT, en couvrant l'ensemble du cycle fullstack : backend, API, client web et mobile.",
    role: "Développeur fullstack — conception du backend REST, développement des workflows et participation au client web.",
    stack: ["Docker", "API REST", "Backend (Node/Python)", "React (Web)", "Mobile", "Architecture distribuée"],
    features: [
      "Serveur backend exposant une API REST pour gérer les actions et réactions",
      "Système de déclenchement automatique de workflows entre services",
      "Client web interactif pour créer et gérer les automatisations",
      "Application mobile complémentaire pour l'accès nomade",
      "Conteneurisation complète avec Docker pour un déploiement reproductible",
    ],
    learnings:
      "Ce projet m'a permis d'acquérir de solides compétences en développement backend, conception d'API REST, architecture distribuée et conteneurisation Docker. Il m'a également donné une vision complète du développement fullstack en environnement d'équipe.",
  },
];
