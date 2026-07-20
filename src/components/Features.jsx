"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Features.css';

const featuresData = [
  {
    id: 1,
    title: "UNWIND",
    description: "Sink into pure relaxation with access to our spa, pool, and wellness amenities designed to melt the day away.",
    image: "/images/image13.jpg"
  },
  {
    id: 2,
    title: "FEAST",
    description: "Savor thoughtfully crafted dishes and seasonal menus that bring local flavors to your table, morning to night",
    image: "/images/image14.jpg"
  },
  {
    id: 3,
    title: "EXPLORE",
    description: "Discover the best of the area with curated local tips, guided tours, and everything you need to venture out with confidence.",
    image: "/images/image15.jpg"
  },
  {
    id: 4,
    title: "REST",
    description: "Experience the art of a perfect night's sleep with premium bedding, a serene atmosphere, and every comfort taken care of.",
    image: "/images/image16.jpg"
  }
];

const FeatureCard = ({ feature, index, totalCards }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"]
  });

  // Only scale down the card if it's not the last one
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, index === totalCards - 1 ? 1 : 0.9]
  );
  
  // Also fade it out slightly as it gets covered
  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    [1, index === totalCards - 1 ? 1 : 0.5]
  );

  // Set the sticky top position so they stack beautifully under the navbar
  // Navbar is around 80px, so top: 120px gives some breathing room
  return (
    <motion.div 
      ref={cardRef}
      className="feature-card-wrapper"
      style={{
        position: 'sticky',
        top: `120px`, 
        zIndex: index,
        scale,
        opacity
      }}
    >
      <div className="feature-card">
        <div className="feature-title-col">
          <h4>{feature.title}</h4>
        </div>
        <div className="feature-image-col">
          <img src={feature.image} alt={feature.title} />
        </div>
        <div className="feature-desc-col">
          <p>{feature.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Features = () => {
  return (
    <section className="features section-padding" id="features">
      <div className="container">
        <div className="features-header">
          <h2>TOTAL ESCAPE</h2>
          {/* Note: The user mentioned the subtitle from Wine & Dine here, but we will leave it clean or add a placeholder subtitle if needed. The screenshot shows a subtitle under Total Escape, so I will add it to match the visual perfectly. */}
          <p>From intimate candlelit dinners to sun-drenched terrace breakfasts, our dining venues offer an unforgettable culinary journey crafted for every occasion.</p>
        </div>

        <div className="features-stack-container">
          {featuresData.map((feature, index) => (
            <FeatureCard 
              key={feature.id} 
              feature={feature} 
              index={index} 
              totalCards={featuresData.length} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
