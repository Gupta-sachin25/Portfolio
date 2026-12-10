export const portfolio = {
  meta: {
    siteTitle: "Sachin Gupta — CSE Undergrad, Competitive Programmer & Full-Stack Developer",
    siteDescription:
      "Portfolio of Sachin Gupta — B.Tech CSE at IIIT Jabalpur, ICPC AIR 483 (Qualified for Chennai & Kanpur Regionals), LeetCode Knight, Codeforces Specialist, and Full-Stack Developer.",
    executableName: "sachin_gupta",
    resumeUrl: "/sachin_gupta_resume.pdf",
  },

  personal: {
    name: "Sachin Gupta",
    initials: "SG",
    headline: "B.Tech CSE @ IIIT Jabalpur",
    roles: [
      "B.Tech CSE @ IIIT Jabalpur",
      "Full-Stack Developer",
      "Competitive Programmer",
      "Programming Mentor @ BitByte",
    ],
    location: "Madhya Pradesh, India",
    email: "sachgupta2509@gmail.com",
    phone: "+91 9521548454",
    links: {
      linkedin: {
        label: "LinkedIn",
        display: "linkedin.com/in/gupta-sachin25",
        url: "https://linkedin.com/in/gupta-sachin25",
      },
      github: {
        label: "GitHub",
        display: "github.com/Gupta-sachin25",
        url: "https://github.com/Gupta-sachin25",
      },
      leetcode: {
        label: "LeetCode",
        display: "leetcode.com/u/gupta_sachin25",
        url: "https://leetcode.com/u/gupta_sachin25/",
      },
      codeforces: {
        label: "Codeforces",
        display: "codeforces.com/profile/kavi_code25",
        url: "https://codeforces.com/profile/kavi_code25",
      },
      codechef: {
        label: "CodeChef",
        display: "codechef.com/users/gupta_sachin25",
        url: "https://www.codechef.com/users/gupta_sachin25",
      },
      instagram: {
        label: "Instagram",
        display: "instagram.com/gupta_sachin25",
        url: "https://www.instagram.com/gupta_sachin25/",
      },
    },
  },

  about: {
    lines: [
      "Computer Science and Engineering undergraduate at IIIT Jabalpur (Aug 2024 – Apr 2028) with a 7.9 CPI.",
      "Competitive programmer: LeetCode Knight (550+ solved), Codeforces Specialist (450+ solved), CodeChef 3-Star, and ICPC AIR 483 (qualified for Chennai and Kanpur Regionals).",
      "Full-stack developer building web applications with React.js, Node.js, Express.js, PostgreSQL, Prisma, Gemini AI, and MongoDB.",
      "Core Member and Programming Mentor at BitByte (Coding Society), guiding 20+ students in DSA and competitive programming.",
    ],
    codeStats: {
      college: "IIIT Jabalpur",
      degree: "B.Tech in Computer Science & Engineering",
      batch: "Aug 2024 – Apr 2028",
      cpi: 7.9,
      jeeMains: "98.81 Percentile",
      coreConcepts: [
        "Data Structures and Algorithms (DSA)",
        "System Design",
        "Database Management Systems (DBMS)",
        "Operating Systems (OS)",
        "Object-Oriented Programming (OOP)",
        "Computer Networks",
      ],
    },
  },

  // Ordered by strongest sections in the resume; Experience omitted (not present in resume)
  sectionOrder: [
    { id: "hero", fn: "main()", label: "Home" },
    { id: "about", fn: "about()", label: "About" },
    { id: "achievements", fn: "achievements()", label: "CP & Achievements" },
    { id: "projects", fn: "projects()", label: "Projects" },
    { id: "skills", fn: "skills()", label: "Skills" },
    { id: "positions", fn: "leadership()", label: "Leadership" },
    { id: "education", fn: "education()", label: "Education" },
    { id: "certifications", fn: "certifications()", label: "Certifications" },
    { id: "contact", fn: "contact()", label: "Contact" },
  ],

  competitiveProgramming: [
    {
      platform: "LeetCode",
      handle: "gupta_sachin25",
      rank: "Knight",
      metricValue: 550,
      metricSuffix: "+",
      metricLabel: "Problems Solved",
      summary:
        "Solved 550+ problems and reached Knight rank through consistent participation in rated contests.",
      url: "https://leetcode.com/u/gupta_sachin25/",
      accent: "amber",
    },
    {
      platform: "Codeforces",
      handle: "kavi_code25",
      rank: "Specialist",
      metricValue: 450,
      metricSuffix: "+",
      metricLabel: "Problems Solved",
      summary:
        "Solved 450+ problems and reached Specialist rank through consistent rated contest performance.",
      url: "https://codeforces.com/profile/kavi_code25",
      accent: "cyan",
    },
    {
      platform: "CodeChef",
      handle: "gupta_sachin25",
      rank: "3-Star",
      metricValue: 3,
      metricSuffix: "-Star",
      metricLabel: "Rating Tier",
      summary: "Achieved 3-Star rating in competitive programming.",
      url: "https://www.codechef.com/users/gupta_sachin25",
      accent: "violet",
    },
  ],

  achievements: [
    {
      title: "ICPC",
      team: "Tech Team",
      highlight: "AIR 483",
      countValue: 483,
      countPrefix: "AIR ",
      scale: "5,000+ teams",
      summary:
        "Secured an All-India Rank of 483 among 5,000+ teams, ranking among the top 2 teams at IIIT Jabalpur and qualifying for the Chennai and Kanpur Regionals.",
      linkLabel: "Ranking",
      url: "https://drive.google.com/file/d/1-NgtAIQiHGX0FanledsnnGBIW50QQ1jk/view?usp=sharing",
    },
    {
      title: "Odoo Hackathon",
      highlight: "Top 10%",
      countValue: 10,
      countPrefix: "Top ",
      countSuffix: "%",
      scale: "20,000+ participants",
      summary:
        "Team selected for the Final Round, ranking among the Top 10% of 20,000+ participants.",
      linkLabel: "Result",
      url: "https://drive.google.com/file/d/1fXG60ofroEaZESlPz_ZSdvS3RBKjheS1/view?usp=sharing",
    },
    {
      title: "CodeRumble 4.0",
      team: "Fixer Se Fixers",
      badgeId: "stud_ring_18",
      highlight: "3rd Place",
      countValue: 3,
      countSuffix: "rd Place",
      scale: "200+ participants",
      summary:
        "Secured 3rd place among 200+ participants in a coding competition organized at IIIT Jabalpur. (ID: stud_ring_18)",
      linkLabel: "Ranking",
      url: "https://drive.google.com/file/d/1FwnzYkEKCLFL0lgaYJr4kx5K7DgdYLx1/view?usp=sharing",
    },
  ],

  projects: [
    {
      id: "resumearn",
      title: "ResumEarn",
      subtitle: "AI-Powered Career Discovery",
      oneLiner:
        "AI career-matching SaaS platform extracting structured resume data with Gemini Flash, scoring jobs across 6 weighted dimensions with atomic PostgreSQL credit transactions.",
      techStack: [
        "React.js",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Prisma",
        "Gemini AI",
      ],
      metric: "6 Weighted Dimensions · Atomic Prisma Transactions · RBAC",
      liveUrl: "https://resum-earn.vercel.app/",
      githubUrl: "https://github.com/Gupta-sachin25/ResumEarn",
      bullets: [
        "Engineered a career-matching SaaS platform using Google Gemini Flash and pdf-parse to extract structured profiles, skills, and graduation batches from PDF resumes.",
        "Designed a deterministic matching engine scoring candidate-job fit across 6 weighted dimensions (Skills 35%, Eligibility 25%, Role 20%) with strict graduation-year checks.",
        "Built a concurrency-safe credit system with Prisma transactions on PostgreSQL, plus a job validation pipeline (URL canonicalization, health checks, deduplication) and RBAC for Users, Hirers, and Admins.",
      ],
    },
    {
      id: "portfolio",
      title: "Interactive Portfolio Platform",
      subtitle: "Runtime Developer Portfolio",
      oneLiner:
        "Responsive, data-driven React.js & Vite portfolio featuring a Three.js BFS particle graph, Canvas force-directed skills graph, and GSAP / Framer Motion animations.",
      techStack: [
        "React.js",
        "JavaScript",
        "Vite",
        "Three.js",
        "GSAP",
        "Framer Motion",
        "CSS3",
      ],
      metric: "Three.js BFS Graph · Canvas Force Graph · CI/CD on Vercel",
      liveUrl: "https://sachingupta25-portfolio.vercel.app/",
      githubUrl: "https://github.com/Gupta-sachin25/Portfolio",
      bullets: [
        "Built a responsive, data-driven React.js & Vite portfolio featuring a lazy-loaded Three.js BFS particle graph, an interactive HTML5 Canvas force-directed skills graph, and GSAP ScrollTrigger / Framer Motion animations.",
        "Designed with semantic HTML5, modular CSS3 variables (dark/light themes), prefers-reduced-motion accessibility, and AJAX contact form integration, deployed via CI/CD on Vercel.",
      ],
    },
    {
      id: "kavyasagar",
      title: "KavyaSagar",
      subtitle: "Full-Stack Literary Content Platform",
      oneLiner:
        "Full-stack literary platform enabling users to upload, share, discover, and engage with poetry, stories, and literary works.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
      metric: "Auth · Content Management · RESTful APIs",
      githubUrl: "https://github.com/Gupta-sachin25/KavyaSagar",
      bullets: [
        "Developed a full-stack literary platform enabling users to upload, share, discover, and engage with poetry, stories, and other literary content.",
        "Implemented user authentication and content management, with responsive React.js interfaces backed by RESTful Node.js/Express.js APIs and MongoDB.",
      ],
    },
  ],

  skills: [
    {
      category: "Languages",
      accent: "cyan",
      items: ["C/C++", "Java", "Python", "JavaScript", "HTML/CSS"],
    },
    {
      category: "Frameworks & Libraries",
      accent: "violet",
      items: ["React.js", "Node.js", "Express.js", "Tailwind CSS"],
    },
    {
      category: "Databases",
      accent: "lime",
      items: ["MongoDB", "MySQL"],
    },
    {
      category: "Developer Tools",
      accent: "amber",
      items: [
        "Git",
        "GitHub",
        "VS Code",
        "Postman",
        "Jupyter",
        "Google Cloud Platform",
        "Visual Studio",
        "PyCharm",
      ],
    },
    {
      category: "Core Concepts",
      accent: "coral",
      items: [
        "Data Structures and Algorithms (DSA)",
        "System Design",
        "Database Management Systems (DBMS)",
        "Operating Systems (OS)",
        "Object-Oriented Programming (OOP)",
        "Computer Networks",
      ],
    },
  ],

  positions: [
    {
      role: "Core Member – BitByte (Coding Society)",
      organization: "IIIT Jabalpur",
      type: "Student Organization",
      period: "Jan 2026 – Present",
      bullets: [
        "Selected as a core member of the college coding club based on strong problem-solving skills and active participation.",
      ],
    },
    {
      role: "Programming Mentor – BitByte (Coding Society)",
      organization: "IIIT Jabalpur",
      type: "Student Organization",
      period: "Sept 2025 – Present",
      bullets: [
        "Mentored and guided 20+ students in programming, data structures, algorithms, and competitive programming.",
      ],
    },
  ],

  education: [
    {
      institution: "Indian Institute of Information Technology, Jabalpur",
      location: "Madhya Pradesh, India",
      degree: "Bachelor of Technology in Computer Science and Engineering",
      period: "Aug 2024 – Apr 2028",
      scoreLabel: "CPI",
      scoreValue: "7.9",
      highlights: ["JEE Mains: 98.81 Percentile; Qualified JEE Advanced"],
    },
    {
      institution: "Hans International School",
      location: "Rajasthan, India",
      degree: "Class XII (CBSE)",
      period: "2023",
      scoreLabel: "Percentage",
      scoreValue: "89.4%",
      highlights: [],
    },
  ],

  experience: [],

  certifications: [
    {
      title: "NPTEL – Introduction to Modern C++",
      description: "Secured Silver Elite certification and ranked in the Top 5% among participants.",
      badge: "Silver Elite · Top 5%",
    },
    {
      title: "CodeRumble 4.0",
      description: "Certificate of securing 3rd place.",
      badge: "3rd Place",
      linkLabel: "Certificate",
      url: "https://drive.google.com/file/d/1Tko-gsuh6s-di0DSsDNRZdC_3RtWZgiY/view?usp=sharing",
    },
  ],
};

export default portfolio;
