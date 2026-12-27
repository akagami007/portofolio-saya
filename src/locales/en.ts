export type BankingProjectCategory = 'mobile' | 'ibb' | 'web';

export const en = {
  hero: {
    greeting: "Hi, I'm",
    name: "Stefan Cornelius",
    location: "Jakarta, Indonesia",
    role: "Quality Assurance Engineer | QA Analyst",
    description: "Quality Assurance Engineer with over 4 years of experience in the banking and insurance sectors, specializing in end-to-end testing for web, mobile (Android/iOS, Flutter), and internet banking applications. Strong in Test Plans, Test Scripts, Test Cases, SIT, UAT, Regression Testing, API testing, SQL validation, and automation using Katalon, Playwright, and Cypress—backed by software development experience in Pega, PHP, Java, Next.js, and Laravel for sharper technical analysis and root cause investigation.",
    viewWork: "View My Work",
    hireMe: "Hire Me",
    downloadCv: "Download CV"
  },
  about: {
    title: "About Me",
    p1: "With over 4 years of Quality Assurance experience across banking and insurance, I ensure critical web portals, internet banking systems, and Flutter-based mobile apps meet strict business and technical standards from end to end.",
    p2: "My background in Pega, PHP, Java, and modern web stacks (Next.js, Laravel) strengthens my ability to analyze integrations, trace root cause defects efficiently, and collaborate seamlessly with developers and business stakeholders.",
    coreCompetencies: "Technical Skills",
    skillsDescription: "Testing methodologies, automation tools, delivery processes, and engineering stacks.",
    skillCategories: [
      {
        id: "qa-methodology",
        title: "QA Methodology & Testing",
        skills: [
          "Manual Testing",
          "Test Plan & Test Case Design",
          "SIT",
          "UAT",
          "Regression Testing",
          "Smoke/Sanity Testing",
          "Web & Mobile Testing (Android/iOS, Flutter)"
        ]
      },
      {
        id: "automation-api-perf",
        title: "Automation, API & Performance",
        skills: [
          "Katalon",
          "Playwright",
          "Cypress",
          "Selenium",
          "Appium",
          "Postman",
          "Swagger",
          "JMeter",
          "Pega Testing Automation"
        ]
      },
      {
        id: "tracking-process",
        title: "Bug Tracking & Process",
        skills: [
          "Jira",
          "Trello",
          "Redmine",
          "Git",
          "SDLC",
          "STLC"
        ]
      },
      {
        id: "programming-db",
        title: "Programming & Database",
        skills: [
          "SQL (MySQL, PostgreSQL)",
          "Java (Java 8)",
          "PHP",
          "TypeScript",
          "Next.js",
          "ReactJS",
          "Laravel",
          "Node.js / Express.js"
        ]
      }
    ]
  },
  dashboard: {
    title: "Live System Metrics",
    github: "GitHub",
    commits: "Total Commits",
    repos: "Repositories",
    topLanguage: "Top Language",
    wakatime: "WakaTime",
    hoursThisWeek: "Hours (This Week)",
    systemStatus: "System Status",
    database: "Database",
    connected: "CONNECTED",
    totalViews: "Total Views",
    error: "Failed to load metrics"
  },
  experience: {
    title: "Work Experience",
    description: "A chronological journey of my professional career.",
    items: [
      {
        id: 1,
        role: "Quality Assurance Engineer",
        company: "PT. Infosys Solusi Terpadu",
        period: "Jun 2022 – Present",
        description: "Authored Test Plans, Test Scenarios, Test Scripts/Cases, and Test Result Documents aligned with business and technical specs. Executed SIT, UAT, Smoke, and Regression Testing across web portals, internet banking, and mobile apps (Android/iOS, Flutter). Performed API testing (Postman, Swagger) and SQL validation (MySQL/PostgreSQL), tracked defects through fix verification with Jira, Trello, Redmine, and Git, and implemented automation (Katalon, Playwright, Cypress) plus performance testing (JMeter)."
      },
      {
        id: 2,
        role: "Pega Developer",
        company: "PT Asuransi Sinarmas",
        period: "Feb 2019 – Mar 2020",
        description: "Developed and maintained subrogation claim form modules and auto insurance service forms on the Pega platform. Built Pega-based test automation to verify workflows and business rules against specifications, and collaborated closely with business stakeholders and QA engineers during debugging and defect fixes prior to production release."
      }
    ]
  },
  bankingProjects: {
    title: "Banking & Financial Project Experience",
    description: "Enterprise QA engagements delivered under PT. Infosys Solusi Terpadu across mobile banking, corporate internet banking, and web portals.",
    filters: {
      all: "All (8)",
      mobile: "Mobile Banking",
      ibb: "Internet Banking",
      web: "Web Portal"
    },
    headers: {
      project: "Project Name",
      period: "Period",
      category: "Category",
      scope: "Scope & Testing Focus"
    },
    categoryLabels: {
      mobile: "Mobile Banking",
      ibb: "Internet Banking",
      web: "Web Portal"
    },
    items: [
      {
        id: 1,
        name: "Mobile BPD Bank NTBS & Jateng",
        period: "Apr 2025 – Present",
        category: "mobile" as BankingProjectCategory,
        scope: "SIT/UAT execution and defect verification for mobile banking feature releases (Flutter upgrade)."
      },
      {
        id: 2,
        name: "BTN-IBB (Internet Banking Business)",
        period: "Feb 2023 – Present",
        category: "ibb" as BankingProjectCategory,
        scope: "Business transaction feature testing, corporate customer portal, API validation, and periodic regression."
      },
      {
        id: 3,
        name: "Mobile BPD Bank Aceh",
        period: "Mar 2024 – Mar 2025",
        category: "mobile" as BankingProjectCategory,
        scope: "SIT/UAT execution and defect verification for mobile banking feature releases (Flutter upgrade)."
      },
      {
        id: 4,
        name: "IBB HiBank",
        period: "Dec 2023 – Feb 2024",
        category: "ibb" as BankingProjectCategory,
        scope: "Business transaction feature testing, corporate customer portal, and periodic regression."
      },
      {
        id: 5,
        name: "IBB Victoria",
        period: "Nov 2022 – Nov 2023",
        category: "ibb" as BankingProjectCategory,
        scope: "Business transaction feature testing, corporate customer portal, API validation, and periodic regression."
      },
      {
        id: 6,
        name: "BTN Mobile Syariah",
        period: "Jun 2022 – Feb 2023",
        category: "mobile" as BankingProjectCategory,
        scope: "Functional and compatibility testing of the Sharia mobile banking application on Android and iOS."
      },
      {
        id: 7,
        name: "BTN Mobile & Victoria",
        period: "Nov 2022 – Dec 2022",
        category: "mobile" as BankingProjectCategory,
        scope: "SIT/UAT execution and defect verification for mobile banking feature releases."
      },
      {
        id: 8,
        name: "BTN Property",
        period: "Sep 2022 – Oct 2022",
        category: "web" as BankingProjectCategory,
        scope: "Testing property web portal user flows and backend service integrations."
      }
    ]
  },
  projects: {
    title: "Project Gallery",
    description: "A showcase of my QA automation and web development portfolio projects. Swipe or drag to explore them in 3D space.",
    dragHint: "← Drag to rotate gallery, Click to view details →",
    viewRepo: "View Repository",
    technologies: "Technologies",
    items: [
      {
        id: 1,
        title: "E-Commerce",
        desc: "Next.js & Stripe",
        image: "/projects/1.jpg",
        github: "https://github.com/akagami007",
        longDesc: "A high-performance full-stack e-commerce platform designed for modern retail. Features a responsive storefront, secure checkout flow via Stripe, and a custom dashboard for inventory management.",
        tags: ["Next.js", "Stripe", "Tailwind CSS", "TypeScript"]
      },
      {
        id: 2,
        title: "QA Manual & Automation",
        desc: "Playwright, Cypress & Katalon",
        image: "/projects/2.jpg",
        github: "https://github.com/akagami007",
        longDesc: "A comprehensive quality assurance suite encompassing both manual testing methodologies and automated E2E testing pipelines. Designed to ensure zero-defect releases across complex web applications.",
        tags: ["Playwright", "Cypress", "Katalon", "E2E Testing"]
      },
      {
        id: 3,
        title: "CMS OpenTrip",
        desc: "Next.js & Postgresql",
        image: "/projects/CMS OpenTrip.png",
        github: "https://github.com/akagami007",
        longDesc: "A custom Content Management System tailored specifically for the OpenTrip platform. It empowers administrators to seamlessly manage tour packages, bookings, user roles, and financial reports.",
        tags: ["Next.js", "PostgreSQL", "Prisma", "Admin Panel"]
      },
      {
        id: 4,
        title: "OpenTrip",
        desc: "Next.js & Express",
        image: "/projects/OpenTrip.png",
        github: "https://github.com/akagami007",
        longDesc: "The main customer-facing portal for booking travel experiences. Powered by a robust Next.js frontend and an Express backend API, offering real-time tour availability and secure user authentication.",
        tags: ["Next.js", "Express.js", "REST API", "Node.js"]
      },
      {
        id: 5,
        title: "Kilau Kebaya",
        desc: "Next.js, Laravel, & Postgresql",
        image: "/projects/KilauKebaya.png",
        github: "https://github.com/akagami007",
        longDesc: "An elegant and modern web application for a premium kebaya boutique. Integrates a beautiful Next.js storefront with a solid Laravel backend API to handle complex product variations and orders.",
        tags: ["Next.js", "Laravel", "PostgreSQL", "E-Commerce"]
      },
      {
        id: 6,
        title: "Coffeshop",
        desc: "Next.js & TailwindCSS",
        image: "/projects/6.jpg",
        github: "https://github.com/akagami007/kopi-kita.git",
        longDesc: "A visually striking landing page and digital menu for a local coffeeshop. Features a pixel-perfect design, smooth micro-animations, and is built purely with Next.js and Tailwind CSS for maximum performance.",
        tags: ["Next.js", "Tailwind CSS", "Framer Motion", "UI/UX"]
      }
    ]
  },
  credentials: {
    title: "Education, Certifications & Languages",
    description: "Academic foundation, professional credentials, and working languages.",
    educationTitle: "Education",
    education: {
      degree: "Bachelor of Informatics (S1 Informatika)",
      institution: "Universitas Teknologi Digital Indonesia (UTDI) Yogyakarta",
      alias: "a.k.a. STMIK Akakom",
      period: "2014 – 2019"
    },
    certificationsTitle: "Certifications",
    certifications: [
      {
        id: "katalon",
        name: "Katalon Certification",
        holder: "Stefan Cornelius",
        year: "2025"
      },
      {
        id: "oracle",
        name: "Oracle Certification",
        holder: "Stefan Cornelius",
        year: "2019"
      }
    ],
    languagesTitle: "Languages",
    languages: [
      {
        id: "id",
        name: "Indonesian",
        detail: "Spoken & Written Communication",
        level: "Active / Native"
      },
      {
        id: "en",
        name: "English",
        detail: "Technical Documentation & Work Communication",
        level: "Active"
      }
    ]
  },
  socials: {
    title: "Connect With Me",
    description: "Find me on my social media or reach out directly."
  },
  contact: {
    title: "Let's Work Together",
    description: "Looking for a Quality Assurance Engineer / QA Analyst or have a freelance QA & web project in mind? Let's start a chat below."
  },
  chat: {
    botName: "Stefan (Virtual)",
    step1: "Hi there! Thanks for visiting my portfolio. What's your name?",
    step2: "Nice to meet you, {name}! Could I get your email address so I can get back to you later?",
    invalidEmail: "Hmm, that email format looks a bit off. Could you try typing it again?",
    step3: "Awesome! Finally, what would you like to chat about? Please select an option below or type your own message.",
    step4: "Preparing your message for WhatsApp...",
    success: "Done! WhatsApp should open automatically in a moment. If it doesn't, you can send it manually.",
    error: "An error occurred. Please try again or contact me via LinkedIn!",
    inputPlaceholderName: "Type your name...",
    inputPlaceholderEmail: "Type your email...",
    inputPlaceholderMessage: "Type your message here...",
    sendButton: "Send",
    optionJob: "Job Offer",
    optionFreelance: "Freelance Project"
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Built with Next.js, Three.js, and Playwright."
  },
  nav: {
    about: "About",
    skills: "Skills",
    experience: "Experience",
    caseStudies: "Case Studies",
    contact: "Contact Me"
  }
};

export type Dictionary = typeof en;
