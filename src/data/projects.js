import wardrobe from "../assets/projects/wardrobe.png";
import aiPrompt from "../assets/projects/AI_Prompt_generator.png";
import portfolio from "../assets/projects/nk_portfolio.png";
import nexus from "../assets/projects/nexus.png.jpeg";

const projects = [{
        id: 1,

        title: "Wardrobe Management System",

        status: "Completed",

        image: wardrobe,

        description: "A desktop application developed using Python that helps users organize clothing collections with categorization, search functionality, and inventory management.",

        tech: [
            "Python",
            "Tkinter",
            "SQLite",
            "Pillow",
        ],

        features: [
            "Clothing collection management",
            "Category-based organization",
            "Search functionality",
            "Inventory management",
            "Image handling",
            "SQLite database integration",
        ],

        learned: [
            "Python application development",
            "Tkinter GUI development",
            "SQLite database operations",
            "CRUD operations",
            "File and image handling",
            "Connecting GUI with database",
        ],
    },

    {
        id: 2,

        title: "AI Prompt Generator",

        status: "Completed",

        image: aiPrompt,

        description: "A responsive web application that helps users generate high-quality AI prompts for different use cases such as coding, writing, learning, and image generation.",

        tech: [
            "React",
            "JavaScript",
            "CSS",
        ],

        features: [
            "Prompt generation",
            "Multiple prompt categories",
            "Coding prompts",
            "Writing prompts",
            "Learning prompts",
            "Image generation prompts",
            "Responsive user interface",
        ],

        learned: [
            "React component development",
            "JavaScript logic",
            "State management",
            "Dynamic UI rendering",
            "Responsive web design",
            "Building reusable components",
        ],
    },

    {
        id: 3,

        title: "Personal Portfolio",

        status: "Completed",

        image: portfolio,

        description: "A modern personal portfolio built with React and Tailwind CSS to showcase my skills, projects, certifications, experience, and contact information.",

        tech: [
            "React",
            "Tailwind CSS",
            "JavaScript",
            "Framer Motion",
            "EmailJS",
        ],

        features: [
            "Responsive portfolio design",
            "Dark and light theme",
            "Skills section",
            "Experience timeline",
            "Project showcase",
            "Certifications section",
            "Contact form",
            "Resume download",
            "Mobile navigation",
            "Animated UI components",
        ],

        learned: [
            "React application development",
            "Component-based architecture",
            "Tailwind CSS",
            "Framer Motion animations",
            "Theme management",
            "Responsive design",
            "EmailJS integration",
            "Portfolio deployment",
        ],
    },

    {
        id: 4,

        title: "Project Nexus – Universal Multi-Account Workspace",

        status: "Upcoming Project",

        image: nexus,

        description: "A cross-platform desktop workspace designed to manage multiple accounts and connected services from one unified interface. Users will be able to run multiple account sessions simultaneously, organize them into workspaces, receive unified notifications, search across connected services, and use AI-powered assistance.",

        tech: [
            "Electron",
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "SQLite",
            "Prisma",
            "Zustand",
            "Docker",
            "Git & GitHub",
        ],

        features: [
            "Multi-account workspace",
            "Multiple accounts displayed simultaneously",
            "Resizable and rearrangeable panels",
            "Workspace creation and management",
            "Account and identity manager",
            "Unified notifications",
            "Universal search",
            "AI assistant",
            "Secure authentication",
            "Encrypted session storage",
            "Offline-first support",
            "Data synchronization",
            "Connector and API framework",
            "Plugin and extension system",
            "Cross-platform desktop support",
        ],

        learned: [
            "Desktop application architecture",
            "Electron application development",
            "React with TypeScript",
            "State management with Zustand",
            "Database design with PostgreSQL and SQLite",
            "Prisma ORM",
            "REST API development",
            "Secure session management",
            "Offline-first application design",
            "Docker-based development",
            "Cross-platform application development",
        ],
    },
];

export default projects;