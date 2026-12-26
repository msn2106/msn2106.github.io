import React from "react";
import "./Header.css";
import CTA from "./CTA";
import HeroImage from "../../assets/HeroSection.jpg";
import Headersocial from "./Headersocial";
import { motion } from "framer-motion";

const header = () => {
  const initial = {
    translateY: 30,
    opacity: 0,
  };
  const animate = {
    translateY: 0,
    opacity: 1,
  };
  const transition = {
    duration: 0.8,
    delay: 0,
  };
  return (
    <header>
      <div className='container header__container'>
        <div className='heroSection'>
          <motion.div className='intro'>
            <motion.h3 initial={initial} animate={animate} transition={transition} className='intro-greet'>
              Hey there, I'm{" "}
            </motion.h3>
            <motion.h1
              initial={initial}
              animate={animate}
              transition={{
                ...transition,
                delay: 0.6,
              }}
              className='name'>
              Mayank Singh
            </motion.h1>
            <motion.h3
              initial={initial}
              animate={animate}
              transition={{
                ...transition,
                delay: 1.2,
              }}
              className='text-light'>
              Full-Stack Engineer
            </motion.h3>
          </motion.div>
          <motion.p className='subPara' initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.6 }}>
            Full-stack engineer with 6 years of experience building high-impact features that drive revenue and retention, from automated lifecycle
            triggers and third-party integrations to multi-tenant SaaS platforms. Experienced across React, Next.js, Node.js, Azure, AWS, event-driven
            systems, and scalable cloud architecture.
          </motion.p>
          <CTA />
        </div>
        <div className='midPannel'>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2, delay: 2 }} className='heroImage'>
            <img src={HeroImage} alt='Poster' />
          </motion.div>
          <Headersocial />
        </div>
      </div>
    </header>
  );
};

export default header;
