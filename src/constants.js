// src/constants.js

export const PROFILE = {
    name: "Om Dhiraj Mishra",
    role: "Full-Stack Web Developer",
    tagline: "Engineering High-Performance Full Stack Applications.", 
};

export const ABOUT = {
    greeting: "Hi, I am",
    name: "Om Mishra",
    intro: "I am a",
    titles: [
        "Fullstack Developer",
        "Backend Architect",
        "UI/UX Designer",
        "Problem Solver"
    ],
    description: "Full-stack web developer skilled in JavaScript, TypeScript, React, Node.js, and SQL. Experienced in building backend APIs, authentication systems, and data-driven dashboards through open-source contributions and real-world projects.",
    resumeLink: "/resume.pdf"
};

export const EXPERIENCES = [
    {
        role: "Web Developer Intern",
        company: "Drona Aviation",
        type: "Remote",
        duration: "May 2025 – July 2025",
        description: [
            "Developed backend services using Node.js and Express, implementing authentication, middleware, and CRUD APIs.",
            "Built production systems for News Feed API and Invoice Verification.",
            "Improved backend reliability by handling edge cases and file uploads.",
            "Collaborated via Git-based code reviews in a remote team."
        ]
    }
];

export const PROJECTS = [
    {
        title: "Market Mind",
        techStack: ["React", "Node.js", "SQL", "Python", "Random Forest"],
        description: "Full-stack platform with a 1,400+ product catalog. Integrated a Python Random Forest model for price prediction and a Smart Budget algorithm.",
        image: null, 
        source_code_link: "https://github.com/Om-Mishra09/Market_Mind",
        demo_link: "https://market-mind-git-main-om-mishras-projects-fcb081a3.vercel.app/",
    },
    {
        title: "PlutoBlocks Feature Guide",
        techStack: ["JavaScript", "HTML", "CSS"],
        description: "Interactive feature guide for block-based UI components with responsive layouts and dynamic interactions.",
        image: null, 
        source_code_link: "https://github.com/Om-Mishra09/Drona-Aviation",
        demo_link: "https://drona-aviation.vercel.app/",
    },
    {
        title: "Trackify Dashboard",
        techStack: ["React", "Vite", "Recharts"],
        description: "Personalized student dashboard with subject-wise analytics, data persistence, and JSON export capabilities.",
        image: null, 
        source_code_link: "https://github.com/Om-Mishra09/Trackify",
        demo_link: "https://trackify-gules.vercel.app/", 
    },
    {
        title: "Dentrite Whiteboard",
        techStack: ["React", "Node.js", "Socket.io", "Fabric.js", "Clerk", "Tailwind CSS"],
        description: "A real-time collaborative workspace featuring live multi-user drawing, remote cursors, secure authentication, and PDF/PNG canvas exports.",
        image: null, 
        source_code_link: "https://github.com/Om-Mishra09/collaborative-whiteboard",
        demo_link: "https://collaborative-whiteboard-tawny.vercel.app/", 
    },
    {
        title: "Offline AI Tutor (SIH 2025)",
        techStack: ["Python", "Qwen 1.5B", "RAG", "Edge Computing", "QR Sync"], 
        description: "An offline AI education ecosystem for rural areas powered by a locally optimized 1.5B Qwen model and RAG. Features custom edge-computing protocols and a QR-sync tracking system. Reached the SIH 2025 National Waitlist.",
        image: null, 
        source_code_link: "https://github.com/Om-Mishra09/CookinSIH", 
        demo_link: "https://drive.google.com/file/d/1zVWc_7-dSbdYg0XmV5dB7dxO3Z-8EAao/view", 
    }
];

export const SKILLS = {
    Languages: ["JavaScript", "TypeScript", "SQL", "Python", "HTML", "CSS"],
    "Frameworks/Libs": ["React", "Node.js", "Express.js", "Three.js", "Recharts"],
    "Tools/DB": ["MySQL", "Prisma ORM", "Git/GitHub", "Figma", "Docker"],
    "Soft Skills": ["Critical Thinking", "Teamwork", "Leadership"]
};

export const EDUCATION = [
    {
        institution: "Newton School of Technology",
        degree: "B.Tech (AI & ML)",
        duration: "2024-2028",
        grade: "8.61/10"
    },
    {
        institution: "APJ College of Science",
        degree: "Intermediate (Class XII)",
        duration: "2023 - 2024",
        grade: "72.67%"
    },
    {
        institution: "CM International School",
        degree: "Matriculation (Class X)",
        duration: "2021 - 2022",
        grade: "90.2%"
    }
];

export const CONTACT = {
    linkedin: "https://www.linkedin.com/in/om-mishra-115529317/",
    github: "https://github.com/Om-Mishra09",
    email: "omdhirajmishra09@gmail.com",
    phone: "+91 8830668059"
};