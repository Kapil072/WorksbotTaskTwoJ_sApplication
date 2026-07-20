"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './WineDine.css';

const WineDine = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const image1Y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const image2Y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section className="wine-dine section-padding" id="dining" ref={sectionRef}>
      <div className="container">
        <motion.div 
          className="wine-dine-header text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2>Wine & Dine</h2>
          <p className="wine-dine-desc">
            Whether you're settling into Ember for an evening cocktail or sitting down to a full dinner at Grove & Grain, every visit is an occasion worth savouring.
          </p>
        </motion.div>

        <div className="wine-dine-grid">
          <div className="wine-dine-block">
            <motion.div 
              className="wine-dine-img-wrapper" 
              style={{ overflow: 'hidden', backgroundColor: 'var(--color-gray-lighter)' }}
              whileHover="hover"
            >
              <motion.div 
                style={{ y: image1Y, height: '120%', originX: 0.5, originY: 0.5 }}
                initial={{ filter: 'blur(10px)', scale: 1.1 }}
                whileInView={{ filter: 'blur(0px)', scale: 1 }}
                variants={{
                  hover: { scale: 0.5, transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] } }
                }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2 }}
              >
                <img src="/images/image11.jpg" alt="Ember - Main bar of the hotel" />
              </motion.div>
            </motion.div>
            <motion.div 
              className="wine-dine-info"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3>Ember</h3>
              <p>Ember - Main bar of the hotel</p>
              <button className="btn btn-outline">Bar menu</button>
            </motion.div>
          </div>

          <div className="wine-dine-block">
            <motion.div 
              className="wine-dine-img-wrapper" 
              style={{ overflow: 'hidden', backgroundColor: 'var(--color-gray-lighter)' }}
              whileHover="hover"
            >
              <motion.div 
                style={{ y: image2Y, height: '120%', originX: 0.5, originY: 0.5 }}
                initial={{ filter: 'blur(10px)', scale: 1.1 }}
                whileInView={{ filter: 'blur(0px)', scale: 1 }}
                variants={{
                  hover: { scale: 0.5, transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] } }
                }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, delay: 0.2 }}
              >
                <img src="/images/image12.jpg" alt="Grove & Grain restaurant interior" />
              </motion.div>
            </motion.div>
            <motion.div 
              className="wine-dine-info"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3>Grove & Grain</h3>
              <p>Grove & Grain restaurant interior</p>
              <button className="btn btn-outline">Restaurant menu</button>
            </motion.div>
          </div>
        </div>

        <motion.div 
          className="wine-dine-footer text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1 }}
        >
          <p>From intimate candlelit dinners to sun-drenched terrace breakfasts, our dining venues offer an unforgettable culinary journey crafted for every occasion.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default WineDine;
