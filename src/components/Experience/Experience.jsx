import React from "react";
import { motion } from "framer-motion";
import "./Experience.css";

const experiences = [
    {
        id: 1,
        role: "Software Engineer 2",
        company: "Mico",
        duration: "July 2025 - Present",
        responsibilities: [
            " - Architected and led the Catalogue Trigger epic for price-drop and back-in-stock campaigns with structured design documentation, pre-code reviews, and parallel engineering execution.",
            " - Owned cross-service Shopify-to-ME integration with per-client credentials, scheduled and manual sync, shared Redis caches, and pre-login visitor tracking.",
            " - Reduced onboarding time by approximately 50%, accelerated catalogue ingestion by 5x, improved message delivery by 30%, and increased sales for 80% of opted-in clients.",
            " - Delivered Cart Abandonment, Dynamic Card UI, Parameter Filter, and Event-Trigger-v2 capabilities, improving client sales and campaign tracking."
        ],
    },
    {
        id: 2,
        role: "Senior Software Developer",
        company: "Cogitate Technology Solutions",
        duration: "July 2021 - July 2025",
        responsibilities: [
            " - Designed a scalable full-stack and serverless platform using Node.js, Azure Serverless Functions, Cosmos DB, GraphQL, React, and Next.js.",
            " - Supported 500% user growth, single-digit response times, and cut delivery cycles from 16–20 weeks to 8 weeks through JSON-configurable UIs.",
            " - Re-engineered asynchronous processing with Azure Event Grid and queue-triggered document pipelines, achieving a 30x performance boost, 5x faster policy generation, and 20x parallel capacity.",
            " - Cut downtime by 50% and strengthened security and observability with SSO, payment gateways, Azure API Management, automated logging, and fault tolerance.",
            " - Accelerated insurance binding by 2x and improved quote-to-bind conversion with a Dropbox Sign e-signature workflow."
        ]
    }
];

const Experience = () => {
    return (
        <section id="experience" className="experience">
            <h1>Experience</h1>
            <div className="experience__container">
                {experiences.map(({ id, role, company, duration, responsibilities }) => (
                    <motion.div
                        key={id}
                        initial={{ opacity: 0, translateY: 30 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="experience__item"
                    >
                        <div className="desc">
                            <h3 className="experience__role">{role}</h3>
                            <p className="experience__company">{company}</p>
                            <p className="experience__duration">{duration}</p>
                        </div>
                        <motion.ul
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.4 }}
                            className="experience__responsibilities"
                        >
                            {responsibilities.map((item, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.6, delay: index * 0.2 }}
                                >
                                    {item}
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
