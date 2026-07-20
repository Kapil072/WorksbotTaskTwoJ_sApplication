"use client";

import React from 'react';
import { motion } from 'framer-motion';
import './Marquee.css';

const Marquee = () => {
  return (
    <div className="marquee-container">
      <motion.div
        className="marquee-track"
        animate={{ x: [0, -1036] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 15
        }}
      >
        {/* We repeat the text multiple times to ensure seamless infinite scroll */}
        {[...Array(4)].map((_, i) => (
          <div className="marquee-content" key={i}>
            <span className="marquee-item">
              <strong>SPRING SALE</strong> <span className="marquee-sub">Up to 40% off</span>
            </span>
            <span className="marquee-item">
              <strong>SUMMER ESCAPE</strong> <span className="marquee-sub">Up to 30% off</span>
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
