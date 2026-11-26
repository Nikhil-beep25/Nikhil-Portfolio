export interface Project {
  id: string;
  title: string;
  tagline: string;
  desc: string;
  longDesc?: string;
  icon: string; // Minecraft item style icon name / pixel badge
  tech: string[];
  categories: string[];
  github: string;
  demo?: string;
  features: string[];
  status: string;
  isFlagship?: boolean;
  rarity?: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'LANGUAGES' | 'WEB DEVELOPMENT' | 'AI & TOOLS' | 'DEVELOPER TOOLS';
  level: number;
  iconType: string;
  minecraftItem: string; // e.g. "Diamond Sword", "Redstone", "Golden Apple"
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: 'Hackathon' | 'Certification' | 'Milestone' | 'Education';
  issuer: string;
  date: string;
  badge: string;
  icon: string; // Minecraft advancement icon
  description: string;
  skillsGained: string[];
  verificationLink?: string;
  advancementType: 'regular' | 'goal' | 'challenge';
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  location: string;
  badge: string;
  description: string;
  bullets: string[];
  tech: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  degree: string;
  location: string;
  description: string;
  courses: string[];
  tech: string[];
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
  handle: string;
  color: string;
  minecraftBlock: string;
}

export interface CreatorContent {
  id: string;
  title: string;
  platform: 'YouTube' | 'Instagram' | 'LinkedIn' | 'GitHub';
  url: string;
  thumbnail?: string;
  tag: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Nikhil Bhadauriya",
    firstName: "Nikhil",
    lastName: "Bhadauriya",
    tagline: "TECH BUILDER × AI ENTHUSIAST × CONTENT CREATOR",
    bubbleQuote: "Exploring Ideas. Building Impact. One Block at a Time.",
    bioShort: "Full Stack Developer with hands-on experience building web applications using Python, JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js, and REST APIs.",
    bioLong: "Experienced in full-stack development, AI API integration, database-driven applications, and responsive UI across e-commerce, automotive rental, civic-tech, and School ERP domains — from CarVerse, NagrikSetu, and VidyaSanchar ERP to training at Ducat India and SO Infotech (P) Ltd. Proficient in Agile workflows, Git, and deploying production apps on Vercel and Render. Open to relocation.",
    email: "nikhilbhadauriya2500@gmail.com",
    whatsapp: "+91 80773 13959",
    whatsappUrl: "https://wa.me/918077313959",
    location: "Agra, Uttar Pradesh, India",
    resumeUrl: "/resume/Nikhil_Bhadauriya_Resume.pdf",
    avatarImage: "/images/profile.jpg",
    avatarFallback: "/images/Nikhil Bhadauriya.png",
    currentFocus: "NagrikSetu AI & VidyaSanchar ERP",
    learningFocus: "AI Agents, Gemini AI & Vector Search",
    recentActivity: "React, TypeScript & Agentic Workflows",
    statusBadge: "Active Tech Builder"
  },

  interests: [
    { title: "Artificial Intelligence", desc: "LLMs, Gemini AI, agentic workflows & prompt engineering", icon: "🧠" },
    { title: "Automation", desc: "Background pipelines, workflow tooling & scripts", icon: "⚙️" },
    { title: "Civic Technology", desc: "Digital public goods & citizen-first platforms", icon: "🏛️" },
    { title: "Hackathons", desc: "Rapid prototyping & competitive problem solving", icon: "🏆" },
    { title: "Startups", desc: "0-to-1 product architecture & scalable SaaS models", icon: "🚀" },
    { title: "Content Creation", desc: "Developer education on YouTube & Instagram", icon: "🎬" }
  ],

  projects: [
    {
      id: "nagrik-setu",
      title: "NagrikSetu",
      tagline: "AI Citizen Grievance Triage & Service Navigator",
      desc: "An AI-powered civic-tech platform built with React 18, Vite, Node.js, Express.js, and Google Gemini AI (with deterministic local NLP fallback) to translate English, Hindi, and Hinglish complaints into formal grievance letters.",
      longDesc: "Developed location-aware authority routing (e.g., Nagar Nigam, Jal Nigam, PWD, MCD), emergency 112/1912 interception, state-specific government service checklists, and automated test verification (12/12 passing).",
      icon: "beacon",
      tech: ["React 18", "Vite", "Node.js", "Express.js", "Google Gemini AI", "Tailwind CSS"],
      categories: ["Full Stack", "Civic Tech", "AI"],
      github: "https://github.com/Nikhil-beep25/NagrikSetu",
      demo: "https://nagriksetuai.vercel.app/",
      features: [
        "English, Hindi & Hinglish Grievance Translation",
        "Google Gemini AI + Local NLP Fallback",
        "Location-Aware Authority Routing & 112/1912 Interception",
        "Automated Test Verification (12/12 Passing)"
      ],
      status: "Featured Civic Innovation",
      isFlagship: true,
      rarity: "legendary"
    },
    {
      id: "vidyasanchar",
      title: "VidyaSanchar ERP",
      tagline: "Student Management System ERP",
      desc: "A full-stack School ERP architected with React, TypeScript, Tailwind CSS, Node.js, Express.js, Prisma ORM, and PostgreSQL featuring JWT-based role access for Admin, Teacher, Student, and Parent portals.",
      longDesc: "Implemented student and teacher management, attendance tracking, fee collection, exams and mark sheets, and analytics dashboards — containerized with Docker and deployed across Vercel and Render.",
      icon: "enchanted_book",
      tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "Prisma ORM", "PostgreSQL", "Docker"],
      categories: ["Full Stack", "SaaS"],
      github: "https://github.com/Nikhil-beep25/VidyaSanchar",
      demo: "https://vidya-sanchar.vercel.app/",
      features: [
        "Admin, Teacher, Student & Parent Portals",
        "Attendance Tracking & Fee Collection",
        "Exams, Mark Sheets & Analytics Dashboards",
        "Dockerized Across Vercel & Render"
      ],
      status: "Production Live",
      isFlagship: false,
      rarity: "epic"
    },
    {
      id: "carverse",
      title: "CarVerse",
      tagline: "Car Rental Management System",
      desc: "A full-stack car rental platform built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring JWT authentication, vehicle search/filtering, wishlist management, rental booking history, and reviews.",
      longDesc: "Engineered an admin dashboard for fleet, brand, category, booking, and payment management — deployed with a React + Vite frontend on Vercel and a Node.js/Express REST API backend on Render with MongoDB Atlas.",
      icon: "minecart",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Vite", "JWT", "MongoDB Atlas"],
      categories: ["Full Stack", "Production"],
      github: "https://github.com/Nikhil-beep25/CarVerse",
      demo: "https://carverse-india.vercel.app/",
      features: [
        "Vehicle Search, Wishlist & Reviews",
        "Rental Booking History & JWT Auth",
        "Admin Fleet, Brand & Payment Dashboard",
        "Vercel Frontend + Render API + MongoDB Atlas"
      ],
      status: "Production Ready",
      isFlagship: false,
      rarity: "rare"
    },
    {
      id: "portfolio-world",
      title: "Minecraft Developer World",
      tagline: "Interactive Portfolio & Game Engine UI",
      desc: "An explorable Minecraft-themed developer portfolio featuring procedural Web Audio synthesizer sounds, voxel environmental animations, 3x3 tech crafting table, interactive inventory, advancement achievements, and day/night cycles.",
      longDesc: "Engineered with React 19, TypeScript, Tailwind CSS, Framer Motion, and Web Audio API synthesizer. Zero copyright audio, accessible ARIA roles, responsive touch hotbar, and full keyboard navigation support.",
      icon: "crafting_table",
      tech: ["React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Web Audio API", "Vite"],
      categories: ["Frontend", "Interactive"],
      github: "https://github.com/Nikhil-beep25/Nikhil-Portfolio",
      demo: "https://nikhilbhadauriya-portfolio.vercel.app",
      features: [
        "Interactive 3x3 Recipe Crafting Table",
        "Procedural Web Audio Sound Engine",
        "Day / Night Celestial System",
        "Clickable Block Break & XP Counter"
      ],
      status: "Production Live",
      isFlagship: false,
      rarity: "epic"
    }
  ] as Project[],

  skills: [
    // Languages
    { id: "python", name: "Python", category: "LANGUAGES", level: 90, iconType: "python", minecraftItem: "Golden Apple", description: "Full-stack backends, Flask services, and Generative AI integrations" },
    { id: "javascript", name: "JavaScript", category: "LANGUAGES", level: 92, iconType: "javascript", minecraftItem: "Redstone Dust", description: "ES6+, event loops, asynchronous programming & DOM APIs" },
    { id: "typescript", name: "TypeScript", category: "LANGUAGES", level: 88, iconType: "typescript", minecraftItem: "Diamond Sword", description: "Strong typing, strict interfaces, generics, and schema validation" },
    { id: "sql", name: "SQL", category: "LANGUAGES", level: 86, iconType: "sql", minecraftItem: "Iron Pickaxe", description: "Relational queries, index optimizations, joins & aggregations" },
    { id: "html-css", name: "HTML / CSS", category: "LANGUAGES", level: 92, iconType: "html", minecraftItem: "Painting", description: "Semantic markup, responsive layouts, animations & accessibility" },
    { id: "cpp", name: "C / C++", category: "LANGUAGES", level: 80, iconType: "cpp", minecraftItem: "Bow", description: "Core CS, memory management & algorithmic foundations" },

    // Web Development
    { id: "react", name: "React", category: "WEB DEVELOPMENT", level: 92, iconType: "react", minecraftItem: "Totem of Undying", description: "React 18/19 component architecture, Hooks, Context API & state flows" },
    { id: "nextjs", name: "Next.js", category: "WEB DEVELOPMENT", level: 84, iconType: "nextjs", minecraftItem: "Ender Pearl", description: "SSR, SSG, file-based routing & full-stack React workflows" },
    { id: "vite", name: "Vite", category: "WEB DEVELOPMENT", level: 90, iconType: "vite", minecraftItem: "Redstone Dust", description: "Fast HMR bundling, environment proxying & optimized builds" },
    { id: "tailwindcss", name: "Tailwind CSS", category: "WEB DEVELOPMENT", level: 95, iconType: "tailwind", minecraftItem: "Armor Stand", description: "Responsive UI/UX utility tokens & custom design systems" },
    { id: "bootstrap", name: "Bootstrap", category: "WEB DEVELOPMENT", level: 85, iconType: "bootstrap", minecraftItem: "Shield", description: "Rapid responsive grid layouts and accessible UI components" },
    { id: "nodejs", name: "Node.js", category: "WEB DEVELOPMENT", level: 88, iconType: "nodejs", minecraftItem: "Brewing Stand", description: "REST API backends, Express middleware & server runtime IO" },
    { id: "express", name: "Express", category: "WEB DEVELOPMENT", level: 90, iconType: "express", minecraftItem: "Furnace", description: "REST API routing, JWT authentication, validation & error handling" },
    { id: "flask", name: "Flask", category: "WEB DEVELOPMENT", level: 82, iconType: "flask", minecraftItem: "Brewing Stand", description: "Lightweight Python web services, REST endpoints & backend logic" },
    { id: "jwt-auth", name: "JWT Auth", category: "WEB DEVELOPMENT", level: 88, iconType: "jwt", minecraftItem: "Enchanted Book", description: "Stateless token authentication & role-based portal access guards" },
    { id: "postgresql", name: "PostgreSQL", category: "WEB DEVELOPMENT", level: 88, iconType: "postgresql", minecraftItem: "Obsidian", description: "3NF relational modeling, transactions & ACID compliance" },
    { id: "prisma", name: "Prisma ORM", category: "WEB DEVELOPMENT", level: 90, iconType: "prisma", minecraftItem: "Enchanted Book", description: "Type-safe database migrations & declarative schema modeling" },
    { id: "mongodb", name: "MongoDB", category: "WEB DEVELOPMENT", level: 86, iconType: "mongodb", minecraftItem: "Emerald", description: "Document schemas, MongoDB Atlas clusters & aggregation pipelines" },

    // AI & Tools
    { id: "gemini-ai", name: "Google Gemini AI", category: "AI & TOOLS", level: 88, iconType: "ai", minecraftItem: "Nether Star", description: "Multilingual NLP triage, structured outputs & API integration" },
    { id: "antigravity", name: "Google Antigravity", category: "AI & TOOLS", level: 90, iconType: "ai", minecraftItem: "Beacon", description: "Agentic software engineering, multi-step tooling & workflows" },
    { id: "claude-code", name: "Claude Code", category: "AI & TOOLS", level: 88, iconType: "ai", minecraftItem: "Enchanted Book", description: "Agentic codebase refactoring, debugging & terminal workflows" },
    { id: "openai-codex", name: "OpenAI Codex", category: "AI & TOOLS", level: 86, iconType: "ai", minecraftItem: "Command Block", description: "Automated code synthesis, test generation & review workflows" },
    { id: "github-copilot", name: "GitHub Copilot", category: "AI & TOOLS", level: 88, iconType: "ai", minecraftItem: "Compass", description: "In-editor pair programming and rapid implementation acceleration" },
    { id: "prompt-flow", name: "Prompt Engineering", category: "AI & TOOLS", level: 86, iconType: "ai", minecraftItem: "Compass", description: "Structured prompting, deterministic fallbacks & context guards" },

    // Developer Tools
    { id: "git", name: "Git", category: "DEVELOPER TOOLS", level: 92, iconType: "git", minecraftItem: "Anvil", description: "Branching strategies, version control & conflict resolution" },
    { id: "github", name: "GitHub", category: "DEVELOPER TOOLS", level: 92, iconType: "github", minecraftItem: "Beacon", description: "Open source collaboration, PR reviews & repository management" },
    { id: "docker", name: "Docker", category: "DEVELOPER TOOLS", level: 84, iconType: "docker", minecraftItem: "Chest", description: "Containerized full-stack environments & reproducible builds" },
    { id: "vscode", name: "VS Code", category: "DEVELOPER TOOLS", level: 94, iconType: "vscode", minecraftItem: "Crafting Table", description: "Primary development workspace, debugging & extensions" },
    { id: "postman", name: "Postman", category: "DEVELOPER TOOLS", level: 88, iconType: "postman", minecraftItem: "Minecart", description: "REST API endpoint testing, auth verification & collections" },
    { id: "vercel", name: "Vercel", category: "DEVELOPER TOOLS", level: 90, iconType: "vercel", minecraftItem: "Beacon", description: "Production frontend & serverless deployments with edge CDN" },
    { id: "render", name: "Render", category: "DEVELOPER TOOLS", level: 86, iconType: "render", minecraftItem: "Furnace", description: "Managed Node.js/Express backend API hosting & cloud services" }
  ] as SkillItem[],

  // Crafting Recipes: Combinations of technologies that craft real projects or capabilities!
  craftingRecipes: [
    {
      inputs: ["React", "Vite", "Google Gemini AI"],
      result: {
        title: "NagrikSetu",
        type: "AI Grievance Triage & Service Navigator",
        desc: "Crafted an AI-powered civic-tech portal with multilingual complaint translation and authority routing!",
        icon: "beacon"
      }
    },
    {
      inputs: ["React", "TypeScript", "PostgreSQL"],
      result: {
        title: "VidyaSanchar ERP",
        type: "Student Management System ERP",
        desc: "Crafted a multi-portal School ERP with JWT role access, Prisma ORM, and Dockerized deployment!",
        icon: "enchanted_book"
      }
    },
    {
      inputs: ["React", "Node.js", "MongoDB"],
      result: {
        title: "CarVerse",
        type: "Car Rental Management System",
        desc: "Crafted a MERN car rental platform with JWT auth, admin fleet dashboard, and MongoDB Atlas!",
        icon: "minecart"
      }
    },
    {
      inputs: ["Python", "Google Gemini AI", "Prompt Engineering"],
      result: {
        title: "GenAI Intelligence Engine",
        type: "AI & Agentic Workflow Capability",
        desc: "Crafted intelligent full-stack capabilities with Gemini AI, deterministic NLP fallbacks, and agentic tools!",
        icon: "golden_apple"
      }
    },
    {
      inputs: ["React", "Tailwind CSS", "TypeScript"],
      result: {
        title: "Minecraft Portfolio",
        type: "Interactive Game Experience",
        desc: "Crafted this immersive voxel web portfolio with custom Web Audio and interactive mechanics!",
        icon: "crafting_table"
      }
    }
  ],

  achievements: [
    {
      id: "adv-ducat",
      title: "Software Trainee – MERN Full Stack",
      category: "Milestone",
      issuer: "Ducat India",
      date: "Mar 2026 – Sep 2026",
      badge: "⚡ INTERNSHIP PROJECT TRAINING",
      icon: "diamond_sword",
      description: "Developed full-stack web applications using MongoDB, Express.js, React.js, and Node.js with authentication flows, React Hooks/Context API, and Git workflows.",
      skillsGained: ["MongoDB", "Express.js", "React.js", "Node.js", "Context API", "REST APIs"],
      verificationLink: "https://www.linkedin.com/in/nikhilbhadauriya",
      advancementType: "challenge"
    },
    {
      id: "adv-so-infotech",
      title: "Python Full Stack Trainee",
      category: "Milestone",
      issuer: "SO Infotech (P) Ltd.",
      date: "Dec 2025 – Jul 2026",
      badge: "🏢 INDUSTRY TRAINING",
      icon: "golden_apple",
      description: "Completed project work on an E-commerce Website using Python Full Stack with Generative AI under the guidance of Technical Head Mr. Aditya.",
      skillsGained: ["Python", "Full Stack", "Generative AI", "E-Commerce", "Team Collaboration"],
      verificationLink: "https://www.linkedin.com/in/nikhilbhadauriya",
      advancementType: "challenge"
    },
    {
      id: "adv-dbrau",
      title: "Bachelor of Computer Applications (BCA)",
      category: "Education",
      issuer: "Dr. Bhimrao Ambedkar University (DBRAU), Agra",
      date: "2024 – 2027",
      badge: "🎓 COMPUTER SCIENCE",
      icon: "beacon",
      description: "Pursuing BCA in Computer Science with a strong foundation in Data Structures, Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks.",
      skillsGained: ["Data Structures", "Algorithms", "Relational DBMS", "Computer Networks", "Software Engineering"],
      verificationLink: "https://www.linkedin.com/in/nikhilbhadauriya",
      advancementType: "goal"
    }
  ] as Achievement[],

  experience: [
    {
      id: "ducat",
      period: "March 2026 – September 2026",
      company: "Ducat India",
      role: "Software Trainee – MERN Full Stack (Internship Project Training)",
      location: "Remote",
      badge: "⚡ INTERNSHIP TRAINING",
      description: "Developed full-stack web applications using MongoDB, Express.js, React.js, and Node.js while building reusable components, REST APIs, and responsive interfaces.",
      bullets: [
        "Developed full-stack web applications using MongoDB, Express.js, React.js, and Node.js, building reusable components, REST APIs, and responsive interfaces while implementing debugging workflows and Git-based version control.",
        "Implemented authentication flows, form validation, and state management using React Hooks and Context API, ensuring secure and maintainable application architecture across multiple project modules."
      ],
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "React Hooks", "Context API", "REST APIs", "Git"]
    },
    {
      id: "so-infotech",
      period: "29 December 2025 – 5 July 2026",
      company: "SO Infotech (P) Ltd.",
      role: "Python Full Stack Trainee",
      location: "Noida, India",
      badge: "🏢 INDUSTRY TRAINING",
      description: "Completed project work on an E-commerce Website using Python Full Stack with Generative AI during the training period.",
      bullets: [
        "Completed project work on an E-commerce Website using Python Full Stack with Generative AI during the training period.",
        "Participated as an active team member under the guidance of Technical Head Mr. Aditya."
      ],
      tech: ["Python", "Full Stack", "Generative AI", "E-Commerce", "REST APIs", "Git"]
    }
  ] as ExperienceItem[],

  education: [
    {
      id: "dbrau",
      period: "2024 – 2027",
      institution: "Dr. Bhimrao Ambedkar University (DBRAU)",
      degree: "Bachelor of Computer Applications (BCA), Computer Science",
      location: "Agra, Uttar Pradesh, India",
      description: "Building strong foundations in algorithms, data structures, relational schemas, operating systems, and computer network protocols.",
      courses: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (C++/Python)",
        "Database Management Systems (DBMS)",
        "Operating Systems & Computer Networks"
      ],
      tech: ["C / C++", "Python", "Data Structures", "Algorithms", "DBMS & SQL", "OOP"]
    }
  ] as EducationItem[],

  socials: [
    { platform: "GitHub", label: "GitHub", url: "https://github.com/Nikhil-beep25", handle: "@Nikhil-beep25", color: "#FFFFFF", minecraftBlock: "iron_block" },
    { platform: "LinkedIn", label: "LinkedIn", url: "https://www.linkedin.com/in/nikhilbhadauriya", handle: "nikhilbhadauriya", color: "#0A66C2", minecraftBlock: "lapis_block" },
    { platform: "Instagram", label: "Instagram", url: "https://www.instagram.com/itsnikhil_tech", handle: "@itsnikhil_tech", color: "#E1306C", minecraftBlock: "redstone_block" },
    { platform: "YouTube", label: "YouTube", url: "https://www.youtube.com/@ItsNikhilTech", handle: "@ItsNikhilTech", color: "#FF0000", minecraftBlock: "tnt" },
    { platform: "Email", label: "Email", url: "mailto:nikhilbhadauriya2500@gmail.com", handle: "nikhilbhadauriya2500@gmail.com", color: "#06B6D4", minecraftBlock: "diamond_block" }
  ] as SocialLink[],

  creatorContent: [
    {
      id: "youtube-channel",
      title: "ItsNikhilTech — Developer Tech & Code Tutorials",
      platform: "YouTube",
      url: "https://www.youtube.com/@ItsNikhilTech",
      tag: "Video Tutorials",
      description: "Sharing tech knowledge, programming fundamentals, web development blueprints, and software engineering insights for aspiring builders."
    },
    {
      id: "instagram-tech",
      title: "@itsnikhil_tech — Tech Snippets & Coding Life",
      platform: "Instagram",
      url: "https://www.instagram.com/itsnikhil_tech",
      tag: "Reels & Guides",
      description: "Visual coding tips, daily engineering workflow, developer roadmaps, and bite-sized tech updates."
    },
    {
      id: "linkedin-articles",
      title: "Engineering Articles & Architecture Breakdowns",
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/nikhilbhadauriya",
      tag: "Professional Posts",
      description: "Deep-dives into relational schema design, MERN performance optimization, and full-stack software practices."
    },
    {
      id: "github-open-source",
      title: "Open Source Repositories & Building in Public",
      platform: "GitHub",
      url: "https://github.com/Nikhil-beep25",
      tag: "Code Repositories",
      description: "Public codebases, commit histories, software architectures, and active project explorations."
    }
  ] as CreatorContent[]
};
