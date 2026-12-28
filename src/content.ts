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
    ["Availability", "Immediately, Full-time"],
    ["Location", "Open to Remote, Chennai, Bangalore. Works across IST, UK and US timezones."],
  ] as [string, string][],
};

export const roles: Record<Role, {
  label: string; title: string; summary: string; resume: string; order: string[]; skills: [string, string[]][];
}> = {
  ml: {
    label: "ML engineer",
    title: "Machine learning engineer",
    summary:
      "I like building ML systems that people can trust. Most of my work is in computer vision and federated learning, using Python, PyTorch, scikit-learn and FastAPI. I handle the whole job: preparing the data, training the model and putting it on a dashboard people can use.",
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
      "I build full-stack web apps and put them live. I work with React, Nuxt/Vue, TypeScript, Node.js and FastAPI, with PostgreSQL or MongoDB behind them. I plan the data and services first, then build the screens, and add machine learning where it helps.",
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
  ["191", "automated tests passing in MathQuest"],
  ["4", "integrity checks in ANCHOR: data, model, provenance and distribution shift"],
  ["15%", "model accuracy improvement through hyperparameter optimization"],
  ["20%", "better decision-making from dashboards I designed"],
];

export const projects: Record<string, {
  title: string; dates: string; outcome: string; points: string[]; stack: string; live?: string; code: string;
}> = {
  anchor: {
    title: "ANCHOR: dataset and model integrity pipeline",
    dates: "Aug – Sep 2026",
    outcome: "Finds tampered data, backdoored models and data drift in computer-vision projects. Works without internet.",
    points: [
      "Built an offline pipeline in four parts (data checks, model checks, provenance and distribution shift) to catch poisoned data and backdoored models.",
      "Added an audit log signed with SHA-256 and Ed25519, so any edit to it shows up.",
    ],
    stack: "Python, PyTorch, TorchVision, ONNX Runtime, OpenCLIP, FAISS, scikit-learn, NumPy, SciPy, pandas, OpenCV, SQLite, Streamlit, FastAPI, Uvicorn, Docker",
    code: "https://github.com/Muheshkanna/ANCHOR",
  },
  argos: {
    title: "ARGOS: federated clinical intelligence",
    dates: "Jan – Feb 2026",
    outcome: "Hospitals can train a model together while patient records stay where they are.",
    points: [
      "Built a federated learning setup so several institutions can analyse medical data securely.",
      "Designed the whole app, including the live results screen.",
    ],
    stack: "Python, PyTorch, TorchVision, Flower, Opacus, Hugging Face Transformers, SHAP, Grad-CAM, NumPy, pandas, FastAPI, Uvicorn, WebSockets, PySyncObj, React 18, Vite, Recharts, Leaflet, C#, ASP.NET Core, SQLite, Docker",
    code: "https://github.com/Muheshkanna/Argos--Federated-Clinical-Intelligence",
  },
  stock: {
    title: "Insight-AI",
    dates: "Apr – May 2026",
    outcome: "A live stock dashboard with portfolio, sign-in, market lists, paper trading and prediction charts.",
    points: [
      "Built sign-in, portfolio, stocks' forecast, trade history and charts with React, Express and PostgreSQL.", 
      "The forecasts shows simulated values, not trained ones."
    ],
    stack: "React 18, TypeScript, Vite, Node.js, Express.js, REST APIs, PostgreSQL, Prisma, Tailwind CSS, Recharts, TradingView Lightweight Charts, Docker",
    live: "https://insight-ai-stocks.vercel.app/",
    code: "https://github.com/Muheshkanna/AI-Powered-Stock-Price-Predictor",
  },
  mathquest: {
    title: "MathQuest",
    dates: "Oct – Dec 2026",
    outcome: "A maths game that gets easier or harder as you play, and checks every answer with real rules.",
    points: [
      "Answers are checked by parsing the maths (AST), Bayesian Knowledge Tracing tracks what each player knows, and Gemini powers the AI features.",
    ],
    stack: "Nuxt 3, Vue 3, TypeScript, Python, FastAPI, Pydantic, Pinia, GSAP, Gemini API, Vitest, pytest, Vercel",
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
      "Trained and tested regression and classification models, and tuned them to improve accuracy.",
      "Cleaned and prepared data, created features, evaluated models and helped deploy them.",
    ],
  },
  {
    role: "Business Intelligence Intern",
    org: "IBM Cognos Analytics",
    dates: "Mar – Apr 2026",
    points: [
      "Built dashboards and reports in IBM Cognos Analytics that helped stakeholders make decisions from raw data.",
    ],
  },
];

export const education = [
  { name: "B.E. Computer Science", where: "Nadar Saraswathi College of Engineering and Technology", dates: "Graduating 2027", note: "CGPA 8.0/10" },
  { name: "Higher Secondary", where: "Santiniketan MHSS", dates: "2021 – 2023", note: "86%" },
];
