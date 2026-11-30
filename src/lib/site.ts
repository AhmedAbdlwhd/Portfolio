// One place for personal details. Pages and metadata read from here.
export const site = {
  name: "Ahmed Abdelwahed",
  role: "AI & ML Engineer",
  tagline: "I build AI products, from the model to the app people use.",
  intro:
    "Computer Engineering (AI) student at UCSI University, former AI Engineer intern at ArpuPlus and co-founder of two startups in progress. I build end to end: the data, the ML model and the mobile or web app around it.",
  email: "ahmed@ajxlabs.com",
  links: {
    github: "https://github.com/AhmedAbdlwhd",
    linkedin: "https://www.linkedin.com/in/ahmedabdlwhd/",
    credly: "https://www.credly.com/users/ahmedabdlwhd",
  },
  credlyUsername: "ahmedabdlwhd",
  // Shown in the hero terminal's profile.json.
  focus: ["machine learning", "NLP", "AI-powered apps"],
  stack: ["Python", "PyTorch", "TypeScript", "React Native", "Supabase"],

  about: [
    "I'm a Computer Engineering student specialising in Artificial Intelligence at UCSI University. What drives me is AI/ML engineering as a whole: training models, building the systems around them, and using AI to automate work people shouldn't have to do by hand.",
    "I care about the part that usually gets skipped — making the result usable. My projects reflect that: a chatbot that knows when to say “I don't know”, a translator that survives an API outage, and analyses that check every claim with a number.",
    "Right now I'm building four products that aren't public yet: two mobile apps, an AI learning workspace and an AI quality-inspection station. I'm working toward an AI/ML engineering role, learning by building one project at a time. I'm open to remote or on-site work, and happy to relocate.",
  ],

  // Newest first.
  experience: [
    {
      role: "Co-founder",
      company: "Sidequest",
      companyDetail: "Startup · iOS & Android app",
      location: "Remote",
      type: "Team of 3",
      start: "2026",
      end: "Present",
      points: [
        "Co-founding a mobile app for saving places you discover online and going there with close friends.",
        "Building it full-stack with React Native, Expo, TypeScript and Supabase. In private development.",
      ],
    },
    {
      role: "Co-founder",
      company: "Coiffora",
      companyDetail: "Startup",
      location: "Remote",
      type: "Founding team",
      start: "2026",
      end: "Present",
      points: [
        "Co-founding the business and working across business, product and engineering.",
        "Building the product with React Native, Expo and Supabase. In private development.",
      ],
    },
    {
      role: "AI Engineer (Internship)",
      company: "ArpuPlus",
      companyDetail: "ARPU Telecommunications Services",
      location: "Cairo, Egypt",
      type: "On-site",
      start: "Feb 2026",
      end: "Apr 2026",
      points: [
        "Built and shipped 5 AI/ML projects: data analysis, classification models (Iris, diabetes prediction), an NLP FAQ chatbot and a translation app — applying EDA, supervised learning, agentic AI and NLP with NLTK.",
        "Contributed to the AI Dubbing Portal for Shofha, an Arabic streaming platform: built the landing page, designed the transcript-verifier UI, resolved audio-clustering issues, evaluated model outputs and documented workflow improvements.",
      ],
      // Awards for this job come from content/awards.json (matched by company).
    },
  ],
  // Private, unreleased work. Keep it to what's safe to share: no repo links, screenshots or internal details.
  building: [
    {
      name: "Sidequest",
      kind: "iOS & Android app",
      pitch: "Save places you discover online, then actually go there and share the moment with close friends.",
      role: "Co-founder · Full-stack (team of 3)",
      stack: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "Mapbox"],
    },
    {
      name: "Coiffora",
      kind: "Startup",
      pitch: "Book a salon appointment in seconds: pick a service, see open times, book.",
      role: "Co-founder · Business, product & engineering",
      stack: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL"],
    },
    {
      name: "Baseirra",
      kind: "Web app",
      pitch: "An AI-powered workspace for learning.",
      role: "Founder · Full-stack",
      stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    },
    {
      name: "ILDQCS",
      kind: "University design project · UCSI",
      pitch: "A bench-scale inspection station that scans a part with several sensors, compares it to its CAD model and classifies it PASS, REWORK or SCRAP with an explainable AI model.",
      role: "Project manager · Software & AI lead (team of 4)",
      stack: ["Python", "XGBoost", "SHAP", "Computer Vision", "ESP32"],
    },
  ],

  // Shown as one small line under Experience.
  earlierExperience: [{ role: "Data Entry Clerk", company: "AMA Trading & Import", location: "Cairo, Egypt", dates: "2018 – 2020" }],

  education: [
    { degree: "BSc (Hons) Computer Engineering (Artificial Intelligence)", school: "UCSI University", dates: "2024 – 2028 (expected)" },
    { degree: "Foundation in Science", school: "UCSI University", dates: "2022 – 2023" },
  ],

  skills: [
    { group: "AI & ML", items: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "Generative AI", "Agentic AI", "Prompt Engineering", "Fine-tuning", "Transformer Models", "Explainable AI"] },
    { group: "Python & ML", items: ["Python", "PyTorch", "scikit-learn", "XGBoost", "SHAP", "NLTK", "pandas", "NumPy"] },
    { group: "AI tools", items: ["Claude", "Claude Code", "LLM APIs"] },
    { group: "Data", items: ["SQL", "PostgreSQL", "EDA", "Data Visualization", "Matplotlib", "seaborn", "Jupyter"] },
    { group: "Web & mobile", items: ["TypeScript", "JavaScript", "React", "Next.js", "React Native", "Expo", "Tailwind CSS", "HTML/CSS", "Streamlit", "PyQt6"] },
    { group: "Backend & cloud", items: ["Supabase", "PostgreSQL", "AWS", "Vercel"] },
    { group: "Tools & practice", items: ["Git", "GitHub", "UI/UX Design", "Project management", "ESP32", "Cybersecurity fundamentals"] },
    { group: "Languages", items: ["Arabic (native)", "English"] },
  ],

  // Education, experience and project milestones only. Newest first.
  timeline: [
    { date: "2026", title: "Co-founded Sidequest and Coiffora", detail: "Two startups in private development." },
    { date: "Jun 2026", title: "Won 1st place, AI Dubbing System Evaluation Challenge", detail: "ArpuPlus — company-wide challenge for the Shofha AI dubbing system." },
    { date: "Apr 2026", title: "Completed AI Engineer internship", detail: "ArpuPlus — shipped 5 AI/ML projects and contributed to the Shofha AI Dubbing Portal." },
    { date: "Mar 2026", title: "Built an NLP FAQ chatbot and a desktop translator", detail: "TF-IDF retrieval with confidence scoring; PyQt6 app with API fallback." },
    { date: "Feb 2026", title: "First end-to-end ML and data projects", detail: "Iris classification (93.3% accuracy) and a COVID-19 unemployment analysis." },
    { date: "Feb 2026", title: "Started AI Engineer internship", detail: "ArpuPlus, ARPU Telecommunications Services — Cairo, Egypt." },
    { date: "2024", title: "Started BSc (Hons) Computer Engineering (AI)", detail: "UCSI University — expected 2028." },
    { date: "2022 – 2023", title: "Foundation in Science", detail: "UCSI University" },
  ],
} as const;
