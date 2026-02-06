
import {
    Briefcase,
    Code2,
    Cpu,
    Globe,
    Layout,
    Server,
    Terminal,
    User,
    Wrench
} from "lucide-react";

export const profile = {
    name: "Mohamad Azlan Saifi",
    role: "Software Engineer",
    location: "India",
    headline: "Hi, I’m Mohamad Azlan Saifi — a Frontend-Focused Developer.",
    subheadline: "I build accessible, pixel-perfect, and performant web experiences.",
    email: "azlansaifi6@gmail.com",
    phone: "+91 9686963541",
    socials: {
        github: "https://github.com/azlan",
        website: "https://azlan.dev",
        linkedin: "https://linkedin.com/in/azlan", // Placeholder if not provided
    },
};

export const skills = [
    {
        category: "Frontend",
        icon: <Layout className="w-5 h-5 text-blue-400" />,
        items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js", "Tailwind CSS", "Framer Motion"],
    },
    {
        category: "Backend",
        icon: <Server className="w-5 h-5 text-green-400" />,
        items: ["Node.js", "Express", "REST APIs", "PostgreSQL", "Prisma"],
    },
    {
        category: "Tools",
        icon: <Wrench className="w-5 h-5 text-orange-400" />,
        items: ["Git", "GitHub", "VS Code", "Postman", "Vercel"],
    },
    {
        category: "Soft Skills",
        icon: <User className="w-5 h-5 text-purple-400" />,
        items: ["Problem Solving", "Quick Learner", "Team Collaboration", "Communication"],
    },
];

export const projects = [
    {
        id: "portfolio",
        title: "Portfolio Pro",
        desc: "A premium, recruiter-ready developer portfolio with advanced animations and clean UI.",
        tech: ["React", "TypeScript", "Tailwind", "Framer Motion"],
        demo: "#",
        github: "#",
    },
    {
        id: "ecommerce",
        title: "E-Commerce Dashboard",
        desc: "Full-stack admin dashboard for managing products, orders, and analytics.",
        tech: ["Next.js", "Prisma", "PostgreSQL", "Stripe"],
        demo: "#",
        github: "#",
    },
    {
        id: "task-app",
        title: "TaskMaster",
        desc: "Collaborative task management tool with real-time updates.",
        tech: ["React", "Firebase", "Redux"],
        demo: "#",
        github: "#",
    },
];

export const experiences = [
    {
        company: "Freelance",
        role: "Full-Stack Developer",
        period: "2024 — Present",
        desc: "Building custom web solutions for clients, focusing on performance and SEO.",
    },
    {
        company: "University Project",
        role: "Lead Developer",
        period: "2023",
        desc: "Led a team of 4 to build a campus event management system.",
    },
];

export const education = [
    {
        school: "MIT Mysore",
        degree: "Bachelor’s in Computer Science",
        period: "2021 — 2025",
        details: "Focus on Data Structures, Algorithms, and Web Technologies.",
    },
];
