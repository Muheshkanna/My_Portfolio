// ALL PORTFOLIO TEXT LIVES HERE. Edit this file, not the page layout.
export type Role = "ml" | "sde";

export const profile = {
  name: "Muhesh Kanna",
  email: "kannamk05@gmail.com",
  phone: "6374440228", // delete this line (and its use in Index.tsx) if you don't want it public
  linkedin: "https://www.linkedin.com/in/muhesh-kanna",
  github: "https://github.com/Muheshkanna",
  facts: [
    ["Education", "B.E. Computer Science, 2027, CGPA 8.0/10"],
    ["Availability", "Immediately, full-time. College-approved."],
    ["Location", "Open to remote, Chennai, Bangalore and Madurai. Works across IST, UK and US timezones."],
  ] as [string, string][],
};

export const roles: Record<Role, {
  label: string; title: string; summary: string; resume: string; order: string[]; skills: [string, string[]][];
}> = {
  ml: {
    label: "ML engineer",
    title: "Machine learning engineer",
    summary:
      "I focus on computer vision, federated learning and secure, reliable ML systems. I build end-to-end solutions with Python, PyTorch, scikit-learn and FastAPI, from data pipelines and model training to dashboards and deployment.",
    resume: "/Muhesh_Kanna_ML_Engineer_Resume.pdf",
    order: ["anchor", "argos", "mathquest", "stock"],
    skills: [
      ["Languages", ["Python", "C++", "C", "SQL"]],
      ["ML and AI", ["Machine learning algorithms", "Deep learning", "CNNs", "Computer vision", "Federated learning", "Ensemble learning", "Feature engineering"]],
      ["ML libraries", ["PyTorch", "scikit-learn", "ONNX Runtime", "OpenCLIP", "FAISS", "Flower"]],
      ["Backend and data", ["FastAPI", "Flask", "Node.js", "Express.js", "REST APIs", "PostgreSQL", "MongoDB"]],
      ["Frontend", ["React.js", "HTML", "CSS", "Tailwind CSS"]],
      ["Tools", ["Git", "Docker", "Power BI", "IBM Cognos"]],
    ],
  },
  sde: {
    label: "Software developer",
    title: "Software developer, full-stack",
    summary:
      "I design, build and ship full-stack applications with React, Nuxt/Vue, TypeScript, Node.js and FastAPI, backed by REST APIs and PostgreSQL or MongoDB. I work architecture first, from data models and services to dashboards and live deployments, and bring applied machine learning to product features.",
    resume: "/Muhesh_Kanna_Software_Developer_Resume.pdf",
    order: ["mathquest", "stock", "argos", "anchor"],
    skills: [
      ["Languages", ["Python", "TypeScript", "C++", "C", "SQL", "HTML", "CSS"]],
      ["Frontend", ["React.js", "Nuxt 3", "Vue 3", "Tailwind CSS"]],
      ["Backend", ["Node.js", "Express.js", "FastAPI", "Flask", "REST APIs", "Authentication"]],
      ["Databases", ["PostgreSQL", "MongoDB"]],
      ["Tools and deployment", ["Git", "Docker", "Vercel", "Power BI", "IBM Cognos"]],
      ["AI and ML", ["Gemini API", "PyTorch", "scikit-learn", "Computer vision", "Federated learning", "Feature engineering"]],
    ],
  },
};

export const results = [
  ["15%", "model accuracy improvement through hyperparameter optimization"],
  ["100+", "predictions served daily by a live finance platform"],
  ["20%", "better decision-making from dashboards I designed"],
];

export const projects: Record<string, {
  title: string; dates: string; outcome: string; points: string[]; stack: string; live?: string; code: string;
}> = {
  anchor: {
    title: "ANCHOR: dataset and model integrity pipeline",
    dates: "Aug – Sep 2026",
    outcome: "Checks computer-vision datasets and models for poisoning, backdoors and drift, fully offline.",
    points: [
      "Architected an offline four-module pipeline (data integrity, model integrity, provenance, distribution shift) that detects data poisoning, backdoored models and distribution shift.",
      "Designed a tamper-evident audit trail using SHA-256 hashing and Ed25519 signatures.",
    ],
    stack: "Python, PyTorch, ONNX Runtime, OpenCLIP, FAISS, scikit-learn",
    code: "https://github.com/Muheshkanna/ANCHOR",
  },
  argos: {
    title: "ARGOS: federated clinical intelligence",
    dates: "Jan – Feb 2026",
    outcome: "Lets institutions analyse medical data together without sharing the raw records.",
    points: [
      "Implemented a federated-learning system for secure, cross-institution medical data analysis.",
      "Designed the full-stack architecture and real-time insight layer end-to-end.",
    ],
    stack: "PyTorch, Flower, FastAPI, Uvicorn, PySyncObj, React, Docker",
    code: "https://github.com/Muheshkanna/Argos--Federated-Clinical-Intelligence",
  },
  stock: {
    title: "AI-powered stock price predictor",
    dates: "Apr – May 2026",
    outcome: "A deployed finance dashboard with sign-in, ML price predictions and AI insights.",
    points: [
      "Launched an AI-based financial analytics platform with authentication, ML price predictions, AI insights and modern dashboards, handling 100+ predictions daily.",
    ],
    stack: "React 18, Node.js, Express.js, PostgreSQL, Tailwind CSS, Recharts, TradingView Lightweight Charts",
    live: "https://insight-ai-stocks.vercel.app/",
    code: "https://github.com/Muheshkanna/AI-Powered-Stock-Price-Predictor",
  },
  mathquest: {
    title: "MathQuest",
    dates: "Oct – Dec 2026",
    outcome: "Gamified math practice that adapts to each learner and verifies answers deterministically.",
    points: [
      "Built a gamified adaptive math platform with deterministic AST answer verification and Bayesian Knowledge Tracing, powered by Gemini AI.",
    ],
    stack: "Nuxt 3, Vue 3, TypeScript, Python, FastAPI, Gemini API, Vercel",
    live: "https://potterhead-math-quest.vercel.app/",
    code: "https://github.com/Muheshkanna/QUEST",
  },
};

export const experience = [
  {
    role: "Machine Learning Intern",
    org: "Gradtwin",
    dates: "Jun – Jul 2026",
    points: [
      "Trained and evaluated regression and classification models, tuning hyperparameters to reach production-grade accuracy.",
      "Engineered data preprocessing pipelines and applied feature engineering, model evaluation and deployment workflows.",
    ],
  },
  {
    role: "Business Intelligence Intern",
    org: "IBM Cognos Analytics",
    dates: "Mar – Apr 2026",
    points: [
      "Developed interactive dashboards and reports in IBM Cognos Analytics, turning raw datasets into actionable insight for stakeholder-level decisions.",
    ],
  },
];

export const education = [
  { name: "B.E. Computer Science", where: "Nadar Saraswathi College of Engineering and Technology", dates: "Graduating 2027", note: "CGPA 8.0/10" },
  { name: "Higher Secondary", where: "Santiniketan MHSS", dates: "2021 – 2023", note: "86%" },
];
