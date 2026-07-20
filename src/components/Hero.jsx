"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Parallax effect for the background image
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  };

  return (
    <section className="hero" id="home" ref={ref}>
      <motion.div 
        className="hero-bg"
        style={{ y: backgroundY }}
      >
        <motion.img 
          src="/images/image5.jpg" 
          alt="Luxury Hotel" 
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.33, 1, 0.68, 1] }}
        />
        <div className="hero-overlay"></div>
      </motion.div>
      
      <motion.div 
        className="hero-content"
        style={{ y: textY, opacity }}
        variants={containerVars}
        initial="hidden"
        animate="show"
      >
        <div className="hero-text-top container flex-between">
          <motion.p variants={itemVars} className="hero-subtitle">
            A boutique hotel designed for slow living
          </motion.p>
          <motion.p variants={itemVars} className="hero-subtitle">
            Life, Unhurried
          </motion.p>
        </div>
        
        <div className="hero-title-wrapper" style={{ overflow: 'hidden' }}>
          <motion.h1 variants={itemVars} className="hero-title">
            HOTELLIA
          </motion.h1>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
