export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  features: string[];
  github: string;
  demo?: string;
  /** Put a screenshot in /public/projects and set its path here */
  image?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "prepnova",
    title: "PrepNova",
    category: "AI-Powered Interview Preparation Platform",
    description:
      "An AI-powered platform that helps freshers prepare for technical interviews with resume analysis, mock interviews and coding practice.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Gemini API", "JWT", "REST APIs"],
    features: [
      "AI-powered resume analysis",
      "Resume scoring and feedback",
      "Technical mock interviews with per-answer feedback",
      "Coding practice",
      "Personalized preparation plans",
      "Progress tracking",
      "User authentication",
    ],
    github: "https://github.com/prv784/PrepNova",
    demo: "https://prep-nova-vert.vercel.app/",
    image: "/projects/prepnova.webp",
    featured: true,
  },
  {
    slug: "finance-tracker",
    title: "Finance Tracker",
    category: "Full Stack Financial Management Application",
    description:
      "Manage income, expenses, budgets and savings through an interactive dashboard with AI-assisted insights.",
    tech: ["Java", "Spring Boot", "React.js", "PostgreSQL", "Tailwind CSS", "JWT", "Recharts", "Gemini API", "REST APIs"],
    features: [
      "Income and expense tracking",
      "Budget and savings management",
      "Financial dashboard with interactive charts",
      "AI-powered expense categorization and insights",
      "Spring Boot REST API",
      "Secure authentication",
    ],
    github: "https://github.com/prv784/Finance-Tracker",
    image: "/projects/finance-tracker.webp",
  },
  {
    slug: "pl-dedupe",
    title: "PL-DeDupe",
    category: "Automated Price List Duplicate Detection",
    description:
      "Processes CSV, Excel and JSON files to find duplicate price list entries and simplify data management.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "Tailwind CSS", "JWT", "REST APIs"],
    features: [
      "CSV, Excel and JSON file processing",
      "Automatic duplicate detection",
      "Data comparison",
      "Analytics dashboard",
      "Activity logs",
      "JWT authentication",
    ],
    github: "https://github.com/prv784/PL-De-Dupe",
    demo: "https://pl-de-dupe.vercel.app/",
    image: "/projects/pl-dedupe.webp",
  },
  {
    slug: "farmempower",
    title: "FarmEmpower",
    category: "Agricultural Support Platform",
    description:
      "Gives farmers crop guidance, government schemes, financial resources and agricultural information in one place.",
    tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    features: [
      "Crop guidance",
      "Government scheme information",
      "Financial resources",
      "Training programs",
      "Responsive, mobile-first layout",
    ],
    github: "https://github.com/prv784/FarmEmpower",
    demo: "https://farmer-empowerment.infinityfree.me/index.html?i=1",
  },
];
