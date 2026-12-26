import React from "react";
import { motion } from "framer-motion";
import "./Skills.css";

const skills = [
    "TypeScript",
    "JavaScript",
    "Java",
    "React",
    "Next.js",
    "Redux",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "SASS",
    "Bootstrap",
    "Node.js",
    "NestJS",
    "Express.js",
    "Azure Functions",
    "GraphQL",
    "gRPC",
    "Material-UI",
    "Vite",
    "Webpack",
    "Babel",
    "PostgreSQL",
    "Amazon Aurora",
    "Amazon RDS",
    "MongoDB",
    "MySQL",
    "Redis",
    "Azure Cosmos DB",
    "AWS",
    "Docker",
    "GitHub Actions",
    "Git",
    "GitHub",
    "Vercel",
    "Jest",
    "Postman",
    "Jenkins",
    "Azure Storage",
    "Azure DevOps",
    "Azure Event Grid"
];

const Skills = () => {
    return (
        <section id="skills" className="skills-section">
            <h1>Skills</h1>
            <div className="skills-container">
                <motion.ul
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="skills-list"
                >
                    {skills.map((skill, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="skill-item"
                        >
                            {skill}
                        </motion.li>
                    ))}
                </motion.ul>
            </div>
        </section>
    );
};

export default Skills;
