"use client";

import React from 'react';
import { motion } from 'framer-motion';
import './Gallery.css';

const galleryImages = [
  "/images/image12.jpg",
  "/images/image13.jpg",
  "/images/image14.jpg",
  "/images/image15.jpg"
];

const Gallery = () => {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, scale: 0.8, filter: 'blur(10px)' },
    show: { 
      opacity: 1, 
      scale: 1, 
      filter: 'blur(0px)',
      transition: {
        type: "spring",
        stiffness: 60,
        damping: 20
      }
    }
  };

  return (
    <section className="gallery section-padding" id="gallery">
      <div className="container">
        <motion.div 
          className="gallery-header text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2>Our Gallery</h2>
          <p>A glimpse into the serene beauty of Hotellia.</p>
        </motion.div>
        
        <motion.div 
          className="gallery-grid"
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {galleryImages.map((src, index) => (
            <motion.div 
              key={index} 
              className="gallery-item"
              variants={itemVars}
            >
              <img src={src} alt={`Gallery image ${index + 1}`} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
