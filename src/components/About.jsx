"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './About.css';

const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Subtle parallax for the image
  const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section className="about section-padding" id="about" ref={ref}>
      <div className="container grid-2">
        <div style={{ overflow: 'hidden', borderRadius: '4px' }}>
          <motion.div 
            className="about-image"
            style={{ y: imageY }}
            initial={{ scale: 1.2, filter: 'blur(10px)' }}
            whileInView={{ scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
          >
            <img src="/images/image7.jpg" alt="About Hotellia" />
          </motion.div>
        </div>
        
        <div className="about-content">
          <motion.div style={{ overflow: 'hidden' }}>
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
            >
              An Oasis of Calm in the City
            </motion.h2>
          </motion.div>
          
          <motion.div style={{ overflow: 'hidden' }}>
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.33, 1, 0.68, 1] }}
            >
              Welcome to Hotellia, a boutique hotel where modern luxury meets timeless elegance. 
              Nestled in the heart of the city, our hotel offers a peaceful retreat for travelers seeking comfort and style.
            </motion.p>
          </motion.div>

          <motion.div style={{ overflow: 'hidden' }}>
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
            >
              Experience our meticulously designed rooms, world-class dining, and exceptional service tailored just for you.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <button className="btn btn-outline">Read Our Story</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
