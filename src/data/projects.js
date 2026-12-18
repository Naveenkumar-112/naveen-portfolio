import wardrobe from "../assets/projects/wardrobe.png";
import aiPrompt from "../assets/projects/AI_Prompt_generator.png";
import portfolio from "../assets/projects/nk_portfolio.png";
import nexus from "../assets/projects/nexus.png.jpeg";
import smartdesk from "../assets/projects/smartdesk.png";

const projects = [
  // 01 - SMARTDESK AI
  {
    id: 1,
    title: "SmartDesk AI – Intelligent ITSM Assistant",
    status: "Completed",
    image: smartdesk,

    description:
      "An AI-powered IT Service Management assistant designed to simplify incident management, automate support workflows, and provide intelligent responses using Gemini AI.",

    tech: [
      "Python",
      "Flask",
      "MongoDB",
      "Gemini AI",
      "REST API",
    ],

    features: [
      "AI-powered incident management",
      "Automated incident classification",
      "Intelligent knowledge search",
      "Incident status tracking",
      "Activity monitoring",
      "Gemini AI integration",
      "Employee authentication",
      "Interactive dashboard",
    ],

    learned: [
      "Python backend development",
      "Flask REST API development",
      "MongoDB integration",
      "Generative AI integration",
      "AI-powered application development",
      "Authentication and API handling",
    ],
  },

  // 02 - WARDROBE MANAGEMENT
  {
    id: 2,
    title: "Wardrobe Management System",
    status: "Completed",
    image: wardrobe,

    description:
      "A desktop application developed using Python that helps users organize clothing collections with categorization, search functionality, and inventory management.",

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

  // 03 - AI PROMPT GENERATOR
  {
    id: 3,
    title: "AI Prompt Generator – Prompt Master",
    status: "Completed",
    image: aiPrompt,

    description:
      "A responsive web application that helps users discover, generate, customize, and reuse high-quality AI prompts for coding, writing, learning, and image generation.",

    tech: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Generative AI",
      "Prompt Engineering",
    ],

    features: [
      "AI prompt generation",
      "Multiple prompt categories",
      "Coding prompts",
      "Writing prompts",
      "Learning prompts",
      "Image generation prompts",
      "Prompt customization",
      "Responsive user interface",
    ],

    learned: [
      "React component development",
      "JavaScript logic",
      "State management",
      "Dynamic UI rendering",
      "Responsive web design",
      "Building reusable components",
      "Prompt engineering concepts",
    ],
  },

  // 04 - WINTERSHIELD AI
  {
    id: 4,
    title: "WinterShield AI",
    status: "In Progress",
    image: null,

    description:
      "An AI-powered winter emergency support concept being developed for Amazon Winter Hacks. The project focuses on intelligent risk analysis, emergency preparedness, and efficient resource allocation.",

    tech: [
      "AWS",
      "Artificial Intelligence",
      "Generative AI",
      "Cloud Computing",
    ],

    features: [
      "Winter emergency risk analysis",
      "Intelligent resource allocation",
      "Emergency preparedness support",
      "What-If impact simulation",
      "Community emergency reporting",
      "Urgency-based prioritization",
    ],

    learned: [
      "Cloud application architecture",
      "AWS cloud services",
      "AI-powered problem solving",
      "Resource allocation concepts",
      "Hackathon project development",
    ],
  },

  // 05 - PERSONAL PORTFOLIO
  {
    id: 5,
    title: "Personal Portfolio Website",
    status: "Completed",
    image: portfolio,

    description:
      "A modern personal portfolio built with React and Tailwind CSS to showcase my skills, projects, certifications, experience, and contact information.",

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

  // 06 - PROJECT NEXUS
  {
    id: 6,
    title: "Project Nexus – Universal Multi-Account Workspace",
    status: "Upcoming Project",
    image: nexus,

    description:
      "A cross-platform desktop workspace concept designed to manage multiple accounts and connected services through one unified interface, with AI assistance and centralized notifications.",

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
    ],

    features: [
      "Multi-account workspace",
      "Multiple account sessions",
      "Resizable panels",
      "Workspace management",
      "Account manager",
      "Unified notifications",
      "Universal search",
      "AI assistant",
      "Secure authentication",
      "Offline-first support",
      "Data synchronization",
      "Plugin system",
      "Cross-platform desktop support",
    ],

    learned: [
      "Desktop application architecture",
      "Electron development",
      "React with TypeScript",
      "State management",
      "Database design",
      "REST API development",
      "Secure session management",
      "Cross-platform development",
    ],
  },
];

export default projects;