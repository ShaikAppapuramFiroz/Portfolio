/* =====================================================================
   YOUR CONTENT LIVES HERE. This is the only source file you need to edit.
   Everything below is SAMPLE data about a made-up person. Replace it all.
   Files to replace are listed in SETUP-GUIDE.md (public/ folder).
   ===================================================================== */

export const profile = {
  name: "Shaik Appapuram Firoz",
  first: "Firoz",
  role: "Java Full Stack Developer · Software Engineer",
  stack: ["Java", "Spring Boot", "React", "Python", "MySQL"],
  location: "Chilakaluripeta, India",
  /** IANA time zone, e.g. "Asia/Kolkata", "Europe/London", "America/New_York" */
  timezone: "Asia/Kolkata",
  /** Short label shown after the clock, e.g. "IST", "GMT", "EST" */
  timezoneLabel: "IST",
  intro:
    "I build and deploy end-to-end web apps with Java, Spring Boot and React, and I also ship AI tools with Python, FastAPI and TensorFlow.",
  links: {
    github: "https://github.com/ShaikAppapuramFiroz",
    linkedin: "https://www.linkedin.com/in/shaik-appapuram-firoz-816621298/",
    email: "appapuramfirozforr@gmail.com",
    phone: "+91 7416546101",
    /** A PDF inside public/. Also replace public/images/resume-page.png */
    resume: "/resume.pdf",
  },
};

/** Meta tags (browser tab, search results, link previews). */
export const site = {
  url: "",
  title: "Shaik Appapuram Firoz · Java Full Stack & AIML Developer",
  description:
    "Java Full Stack Developer and AIML developer in Chilakaluripeta, India. Spring Boot, React, MySQL, and AI apps including PetalNetV2 and MoneyMosaic.",
};

/** Signature shown in the header, loading screen and book covers.
    It is drawn automatically from `text`. */
export const signature = {
  text: "Firoz",
};

/** Headings and short sentences across the page. */
export const copy = {
  status: "Open to work",
  headline: "I build Java full-stack apps and AI tools you can run.",
  work: {
    heading: "Three problems I owned end to end.",
    intro: "Flower classification, expense tracking, and local AI-content checks — each from problem to working app.",
  },
  projects: {
    heading: "Things I build after hours.",
    moreTitle: "More on GitHub.",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I reach for.",
  contactIntro:
    "Everything about me is on this desk. Drag things around, open the résumé, take my card or stamp your way to LinkedIn.",
  deskNote: "Open to Java Full Stack, Software Engineer, AIML & AI/ML roles",
  deskNoteSmall: "Remote · Chilakaluripeta",
  photoCaption: "Chilakaluripeta, 2026",
  year: "2026",
};

/** Text inside the book pages. Keep it short so it fits on a page. */
export const about = {
  paragraphs: [
    "Java Full Stack Developer skilled in Java, Spring Boot, React.js, MySQL and REST APIs, with hands-on work building and deploying end-to-end web apps. I also build AI-powered applications with Python, TensorFlow, FastAPI and Docker.",
    "I am a B.Tech Information Technology student at Narasaraopeta Engineering College (2022–2026). I interned at DataValley on Java full stack with AI and trained at Intel Unnati Labs, and I am treasurer of my college ACM Student Chapter.",
  ],
  values: [
    "Ship a working path: UI, API, database and deploy.",
    "Prefer readable Java and clear REST contracts.",
    "Measure models with a real test set, not a demo screenshot.",
    "Keep learning: Spring Boot, React, and AI integration.",
  ],
  /** Set to "" to hide */
  award: "Alice Soft Excellence — Best Performance, Java Full Stack Development Workshop",
};

/** The code that types itself on the 3D monitor. Keep values short. */
export const screenCode = {
  shipped: [
    { key: "model", value: "94% flower accuracy" },
    { key: "stack", value: "Java + React" },
    { key: "cloud", value: "Docker + Render" },
  ],
};

/** The 4 big numbers under the hero. */
export const metrics = [
  { value: "94%", label: "PetalNetV2 classification accuracy" },
  { value: "5", label: "flower species identified" },
  { value: "8.71", label: "B.Tech CGPA" },
  { value: "6 mo", label: "Java Full Stack internship" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "petalnet",
    tag: "AI · Computer vision",
    title: "Classify flowers from a photo.",
    summary: "A MobileNetV2 model and a React + FastAPI app that names five flower species.",
    problem: "I needed a small, deployable classifier for daisy, dandelion, rose, sunflower and tulip images — not a notebook that only runs locally.",
    approach: [
      "Fine-tuned MobileNetV2 on 224×224 RGB images with preprocessing and augmentation",
      "Served predictions from a FastAPI REST API, containerised with Docker",
      "Built a React frontend and hosted the stack on Render",
    ],
    result: [
      { value: "94%", label: "classification accuracy" },
      { value: "5", label: "flower species" },
    ],
    stack: ["Python", "TensorFlow", "MobileNetV2", "React", "FastAPI", "Docker"],
    diagram: [
      { label: "Photo", kind: "in" },
      { label: "Preprocess", kind: "aws" },
      { label: "MobileNetV2", kind: "ai" },
      { label: "FastAPI", kind: "aws" },
      { label: "Label", kind: "out" },
    ],
  },
  {
    id: "moneymosaic",
    tag: "Java · Full stack",
    title: "Track expenses with a real backend.",
    summary: "An expense tracker with sign-in, REST APIs and MySQL persistence.",
    problem: "Personal expense data needs a secure place to live, with create, read, update, delete and filters — not a spreadsheet.",
    approach: [
      "Designed backend business logic and REST APIs in Java and Spring Boot",
      "Stored expenses in MySQL and wired the Thymeleaf and Bootstrap UI to those APIs",
      "Used Spring Security for sign-up and sign-in, and Maven for dependency management",
    ],
    result: [
      { value: "CRUD", label: "expense operations" },
      { value: "Auth", label: "sign-up and sign-in" },
    ],
    stack: ["Java", "Spring Boot", "Spring Security", "MySQL", "Maven"],
    diagram: [
      { label: "User", kind: "in" },
      { label: "Spring Boot", kind: "aws" },
      { label: "MySQL", kind: "db" },
      { label: "REST API", kind: "aws" },
      { label: "Dashboard", kind: "out" },
    ],
  },
  {
    id: "opencheck",
    tag: "NLP · Academic tools",
    title: "Check a document without a paid API.",
    summary: "An open-source AI-content and plagiarism checker that runs locally.",
    problem: "Turnitin-style checks are paid and closed. I wanted a self-hosted path for PDF, DOCX and TXT submissions.",
    approach: [
      "Built a FastAPI service for extraction, AI-content scoring and similarity",
      "Used a RoBERTa model plus TF-IDF and sentence embeddings",
      "Added a Next.js + TypeScript UI and downloadable PDF reports",
    ],
    result: [
      { value: "Local", label: "models, no paid API" },
      { value: "3", label: "file types: PDF, DOCX, TXT" },
    ],
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "Transformers"],
    diagram: [
      { label: "Document", kind: "in" },
      { label: "Extract text", kind: "aws" },
      { label: "RoBERTa", kind: "ai" },
      { label: "Similarity", kind: "db" },
      { label: "Report", kind: "out" },
    ],
  },
];

/** First entry = your current/main job. The rest = education and courses. */
export const experience = [
  {
    role: "Full Stack Java Using AI Intern",
    company: "DataValley",
    period: "April 2025 – September 2025",
    place: "Narasaraopet, Andhra Pradesh",
    points: [
      "Worked on Java full-stack development: backend architecture, application logic and AI features",
      "Practised frontend–backend integration and modular design",
      "Studied REST APIs, databases, CI/CD basics and DSA as part of the programme",
    ],
  },
  {
    role: "AI Developer Trainee",
    company: "Intel Unnati Labs",
    period: "March 2025 – May 2025",
    place: "Training",
    points: ["Built ComicCrafterAI: story prompts to comic panels with an LLM API, plus PDF export"],
  },
  {
    role: "B.Tech, Information Technology",
    company: "Narasaraopeta Engineering College",
    period: "2022 – 2026",
    place: "Narasaraopet",
    points: ["CGPA 8.71"],
  },
  {
    role: "Certifications",
    company: "NPTEL · Infosys Springboard · HackerRank",
    period: "2025",
    place: "Online",
    points: ["NPTEL Elite (Java, Python) · Infosys Springboard (Python) · HackerRank (SQL)"],
  },
  {
    role: "Intermediate",
    company: "Sri Chaitanya Junior College",
    period: "2020 – 2022",
    place: "Chilakaluripet",
    points: ["GPA 8.81"],
  },
];

/** The first project gets the large card. image: "" shows a built-in chat mock-up. */
export const projects = [
  {
    title: "PetalNetV2",
    tag: "Featured · Computer vision",
    description:
      "Flower classifier for five species using MobileNetV2 transfer learning, a FastAPI backend and a React frontend, deployed with Docker on Render.",
    stack: ["Python", "TensorFlow", "React", "FastAPI", "Docker"],
    repo: "https://github.com/ShaikAppapuramFiroz/PETALNETV2",
    live: "",
    image: "",
  },
  {
    title: "MoneyMosaic",
    tag: "Java · Finance",
    description:
      "Full-stack expense tracker with Spring Boot and Spring Security, Thymeleaf and Bootstrap UI, MySQL storage, filtering and Maven builds.",
    stack: ["Java", "Spring Boot", "MySQL", "Maven"],
    repo: "https://github.com/ShaikAppapuramFiroz/MoneyMosaic",
    live: "",
    image: "/images/project-sample.png",
  },
  {
    title: "OpenCheckAI",
    tag: "Open source · AI tooling",
    description:
      "Self-hosted AI-content and plagiarism checker: RoBERTa detection plus TF-IDF, Sentence-BERT and shingling similarity, with PDF reports.",
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "Transformers"],
    repo: "https://github.com/ShaikAppapuramFiroz/OpenCheckAI",
    live: "",
    image: "",
  },
];

/** One look per book: the 3D book on the desk and the reader's cover share it.
    Keep the keys; change titles, subtitles and colours. */
export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Shaik Appapuram Firoz", sub: "Java Full Stack Developer", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am and how I work", color: "#22396e" },
  work: { title: "Selected work", sub: "Problems I owned", color: "#8a6420" },
  projects: { title: "Projects", sub: "Built after hours", color: "#7a2a22" },
  journey: { title: "My journey", sub: "How I got here", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "The toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Let's build something", color: "#8f5a1e" },
};

/** The roadmap. 8 entries looks best. The first 4 and the rest fill two book pages. */
export const journey = [
  { year: "2020", title: "SSC", place: "St. Xavier's High School", text: "Finished school in Chilakaluripet with a GPA of 10.", tag: "Education" },
  { year: "2022", title: "Intermediate", place: "Sri Chaitanya Junior College", text: "Completed intermediate studies (GPA 8.81), then joined engineering.", tag: "Education" },
  { year: "2022", title: "B.Tech, Information Technology", place: "Narasaraopeta Engineering College", text: "Started a four-year IT degree. Current CGPA 8.71.", tag: "College" },
  { year: "2025", title: "AI Developer Trainee", place: "Intel Unnati Labs", text: "Built ComicCrafterAI, turning story prompts into comic panels with an LLM API and PDF export.", tag: "Training" },
  { year: "2025", title: "Java Full Stack intern", place: "DataValley", text: "Six months on Java, Spring, APIs, databases and AI features.", tag: "Internship" },
  { year: "2025", title: "NPTEL Elite", place: "NPTEL", text: "Elite certificates in Java and Python.", tag: "Certification" },
  { year: "2026", title: "PetalNetV2", place: "Personal", text: "Shipped a five-class flower model at 94% accuracy with FastAPI, React and Docker.", tag: "Building" },
  { year: "Next", title: "Your team?", place: "Java Full Stack · Software Engineer · AIML · AI/ML", text: "Open to Java Full Stack, Software Engineer, AIML and AI/ML roles.", tag: "Open to work" },
];

export const moreRepos = [
  { name: "OncoAssist", note: "Bladder-cancer type prediction with XGBoost and Streamlit" },
  { name: "ComicCrafterAI", note: "Story prompts to comic panels with LLMs and image models" },
  { name: "EventEase", note: "Java event-management system" },
  { name: "SpamEmail_Detection", note: "Flask app that classifies email as spam or ham" },
];

export const skills = [
  { group: "Frontend", items: ["React", "HTML", "CSS", "JavaScript"] },
  { group: "Backend", items: ["Java", "Spring Boot", "Maven", "REST APIs", "FastAPI"] },
  { group: "Data", items: ["MySQL", "SQL"] },
  { group: "Cloud & DevOps", items: ["Docker", "Render"] },
  { group: "AI & Automation", items: ["Python", "TensorFlow", "MobileNetV2", "Deep Learning"] },
];
