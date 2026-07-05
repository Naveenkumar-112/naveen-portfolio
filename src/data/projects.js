import wardrobe from "../assets/projects/wardrobe.png";
import aiPrompt from "../assets/projects/AI_Prompt_generator.png";
import portfolio from "../assets/projects/nk_portfolio.png";

const projects = [{
        id: 1,
        title: "Wardrobe Management System",
        image: wardrobe,
        description: "A desktop application developed using Python that helps users organize clothing collections with categorization, search functionality, and inventory management.",
        tech: ["Python", "Tkinter", "SQLite", "Pillow"],
        github: "https://github.com/Naveenkumar-112", // Replace with project repository
        demo: "#", // Replace with live demo link if available
    },

    {
        id: 2,
        title: "AI Prompt Generator",
        image: aiPrompt,
        description: "A responsive React web application that generates high-quality AI prompts for coding, writing, learning, and image generation.",
        tech: ["React", "JavaScript", "CSS"],
        github: "https://github.com/Naveenkumar-112", // Replace with project repository
        demo: "#",
    },

    {
        id: 3,
        title: "Personal Portfolio",
        image: portfolio,
        description: "A modern personal portfolio built with React and Tailwind CSS to showcase my skills, projects, certifications, and contact information.",
        tech: ["React", "Tailwind CSS", "Framer Motion", "EmailJS"],
        github: "https://github.com/Naveenkumar-112", // Replace with portfolio repository
        demo: "#",
    },
];

export default projects;