import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  FoodLab,
  Pointage,
  Vitrine,
  LGDistr,
  ERPNext,
  EcommerceSite,
  threejs,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "resume",
    title: "CV",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "ERP",
    icon: web,
  },
  {
    title: "Mobile",
    icon: mobile,
  },
  {
    title: "Logiciel",
    icon: backend,
  },
  {
    title: "Web",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

// Same jobs and dates as the LinkedIn profile, most recent first.
export const experiencesEn: TExperience[] = [
  {
    title: "Full-Stack & ERP Developer",
    companyName: "KB Développement · Oran",
    icon: web,
    iconBg: "#77021D",
    date: "June 2025 - Present",
    points: [
      "Windows attendance application (Python, PyQt5, SQLAlchemy) connected to biometric time clocks (ZKTeco, Suprema BioStar 2), synchronized with ERPNext and payroll software (HFSQL via ODBC)",
      "Camera-based attendance system: recognizes employees on existing IP cameras (Python, OpenCV, OpenVINO, Flask), fully on-premise",
      "Complete HR module and ERPNext/Frappe customization: purchasing, inventory, logistics, HR, finance and sales",
      "Distribution solution with a mobile app for field sales teams, synced with the ERP",
      "Weighbridge integration",
    ],
  },
  {
    title: "Full-Stack Engineer",
    companyName: "ALFEC · Oran",
    icon: backend,
    iconBg: "#26474E",
    date: "June 2023 - June 2025",
    points: [
      "Laboratory management application for food products (React, Electron, Node.js, Express, PostgreSQL)",
      "Weighing modules reading weight directly from scales over the serial port",
      "Receipt generation, document scanning and storage, integration with cash register and sales systems",
      "Web ERP (Python, Django, Tailwind CSS) for the Technical, Estimation and Finance departments",
    ],
  },
  {
    title: "Computer Science Teacher",
    companyName: "Middle school",
    icon: creator,
    iconBg: "#77021D",
    date: "Jan 2023 - June 2023",
    points: [
      "Taught computer fundamentals, prepared lessons and evaluated students",
    ],
  },
];

export const experiencesFr: TExperience[] = [
  {
    title: "Développeuse Full-Stack & ERP",
    companyName: "KB Développement · Oran",
    icon: web,
    iconBg: "#77021D",
    date: "Juin 2025 - Aujourd’hui",
    points: [
      "Application Windows de pointage (Python, PyQt5, SQLAlchemy) connectée aux pointeuses biométriques (ZKTeco, Suprema BioStar 2), synchronisée avec ERPNext et le logiciel de paie (HFSQL via ODBC)",
      "Pointage par caméras : reconnaissance des employés sur les caméras IP existantes (Python, OpenCV, OpenVINO, Flask), tout sur place, sans cloud",
      "Module RH complet et personnalisation d’ERPNext/Frappe : achats, stock, logistique, RH, finance et ventes",
      "Solution de distribution avec application mobile pour les équipes terrain, synchronisée avec l’ERP",
      "Intégration d’un pont-bascule",
    ],
  },
  {
    title: "Ingénieure Full-Stack",
    companyName: "ALFEC · Oran",
    icon: backend,
    iconBg: "#26474E",
    date: "Juin 2023 - Juin 2025",
    points: [
      "Application de gestion de laboratoire pour produits alimentaires (React, Electron, Node.js, Express, PostgreSQL)",
      "Modules de pesage : lecture du poids directement depuis les balances par port série",
      "Génération de reçus, scan et stockage de documents, intégration avec la caisse et la gestion des ventes",
      "ERP web (Python, Django, Tailwind CSS) pour les départements Technique, Estimation et Finance",
    ],
  },
  {
    title: "Enseignante d’informatique",
    companyName: "Collège",
    icon: creator,
    iconBg: "#77021D",
    date: "Janv. 2023 - Juin 2023",
    points: [
      "Enseignement des fondamentaux de l’informatique, préparation des cours et évaluation des élèves",
    ],
  },
];

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects: TProject[] = [
  {
    name: "Pointage – Camera attendance",
    description:
      "Recognizes employees directly on the company's existing IP cameras. No badge, no time clock, no cloud: everything runs on-site on one PC (8 cameras). Live view, corrections, reports and Excel exports.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "OpenCV", color: "green-text-gradient" },
      { name: "OpenVINO", color: "pink-text-gradient" },
      { name: "Flask", color: "blue-text-gradient" },
    ],
    image: Pointage,
  },
  {
    name: "Inventory & Distribution",
    description:
      "Software for managing stock, distribution, users, barcode scanning, sales, purchases, orders, GPS tracking, notifications, invoicing, and delivery tracking.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "PostgreSQL",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: LGDistr,
  },
  {
    name: "Food Lab",
    description:
      "Development of a weighing and laboratory management software for chicken and vegetables, including stock management and delivery tracking",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },{
        name: "PostgreSQL",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: FoodLab,
  },
   {
    name: "Showcase Website",
    description:
      "Responsive one-page website with a clean design, smooth scrolling, and distinct sections for a captivating homepage, detailed services, portfolio, and direct contact",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: Vitrine,
  },
  {
    name: "E-Commerce",
    description:
      "Ready-to-wear online store designed to simplify the purchase journey — filterable catalog (category, popularity), smooth checkout (cart, promo codes, payment via Stripe) and a mobile-first responsive UI.",
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "Stripe", color: "green-text-gradient" },
      { name: "Firebase", color: "pink-text-gradient" },
    ],
    image: EcommerceSite,
  },
  {
    name: "ERP",
    description:
      "ERPNext (open-source) module implementation and customization, including Purchasing, Sales, HR,Logistics, and Hospitality,to support business operations.",
    tags: [
      {
        name: "Frappe",
        color: "blue-text-gradient",
      },{
        name: "Bootstrap",
        color: "pink-text-gradient",
      },
      {
        name: "MariaDB",
        color: "green-text-gradient",
      },
      
    ],
    image: ERPNext,
  },
];

const projectsFr: TProject[] = [
  {
    name: "Pointage – Caméras",
    description:
      "Reconnaît les employés directement sur les caméras IP déjà installées. Pas de badge, pas de pointeuse, pas de cloud : tout tourne sur place sur un seul PC (8 caméras). Vue en direct, corrections, rapports et exports Excel.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "OpenCV", color: "green-text-gradient" },
      { name: "OpenVINO", color: "pink-text-gradient" },
      { name: "Flask", color: "blue-text-gradient" },
    ],
    image: Pointage,
  },
  {
    name: "Inventaire & Distribution",
    description:
      "Logiciel de gestion de stock, distribution, utilisateurs, scan de codes-barres, ventes, achats, commandes, suivi GPS, notifications, facturation et suivi des livraisons.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "PostgreSQL", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
    ],
    image: LGDistr,
  },
  {
    name: "Food Lab",
    description:
      "Développement d'un logiciel de pesage et de gestion de laboratoire pour poulets et légumes, incluant la gestion des stocks et le suivi des livraisons.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      
      { name: "restapi", color: "green-text-gradient" },
      {
        name: "PostgreSQL",
        color: "green-text-gradient",
      },
      { name: "scss", color: "pink-text-gradient" },
    ],
    image: FoodLab,
  },
  {
    name: "Site vitrine",
    description:
      "Site vitrine responsive à design épuré, scroll fluide, avec sections distinctes pour accueil accrocheur, services détaillés, réalisations et contact direct.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "restapi", color: "green-text-gradient" },
      { name: "scss", color: "pink-text-gradient" },
    ],
    image: Vitrine,
  },
  {
    name: "E-Commerce",
    description:
      "Boutique en ligne de prêt-à-porter avec catalogue filtrable (catégories, popularité), tunnel de commande fluide — panier, codes promo, paiement Stripe — et interface optimisée mobile/desktop.",
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "Stripe", color: "green-text-gradient" },
      { name: "Firebase", color: "pink-text-gradient" },
    ],
    image: EcommerceSite,
  },
  {
    name: "ERP",
    description:
      "Implémentation et personnalisation de modules ERPNext (open-source) : Achats, Ventes, RH, Logistique et Hôtellerie, pour soutenir les opérations métier.",
    tags: [
      { name: "Frappe", color: "blue-text-gradient" },
      { name: "Bootstrap", color: "pink-text-gradient" },
      { name: "MariaDB", color: "green-text-gradient" },
    ],
    image: ERPNext,
  },
];

const testimonialsFr: TTestimonial[] = [
  {
    testimonial:
      "Je pensais qu'il était impossible de créer un site aussi beau que notre produit, mais Rick m'a prouvé le contraire.",
    name: "Sara Lee",
    designation: "DAF",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "Je n'ai jamais rencontré un développeur web qui se soucie autant du succès de ses clients que Rick.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "Après que Rick a optimisé notre site, notre trafic a augmenté de 50 %. Nous ne pouvons pas assez le remercier !",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

export { services, technologies, testimonials, testimonialsFr, projects, projectsFr };
