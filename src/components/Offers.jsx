"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Offers.css';

const offersData = [
  {
    id: 1,
    title: "Weekend Retreat — Complimentary Spa",
    description: "Arrive Friday, leave refreshed on Sunday. Every weekend stay includes access to our spa and wellness facilities.",
    image: "/images/image13.jpg",
    alt: "Spa area view"
  },
  {
    id: 2,
    title: "Summer Escape — 30% Off",
    description: "Book direct and save on stays of 3 nights or more. Includes daily breakfast and late checkout.",
    image: "/images/image17.jpg",
    alt: "Summer Escape"
  }
];

const OfferCard = ({ offer, index, totalCards }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, index === totalCards - 1 ? 1 : 0.9]
  );
  
  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    [1, index === totalCards - 1 ? 1 : 0.5]
  );

  return (
    <motion.div 
      ref={cardRef}
      className="offer-card-wrapper"
      style={{
        position: 'sticky',
        top: '120px', 
        zIndex: index,
        scale,
        opacity
      }}
    >
      <div className="offer-card">
        <div className="offer-title-col">
          <h4>{offer.title.split('—')[0]} <br/><span className="offer-subtitle">— {offer.title.split('—')[1]}</span></h4>
        </div>
        <motion.div 
          className="offer-image-col"
          whileHover={{ scale: 0.96 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
        >
          <img src={offer.image} alt={offer.alt} />
        </motion.div>
        <div className="offer-desc-col">
          <p>{offer.description}</p>
          <button className="btn-link">Read More</button>
        </div>
      </div>
    </motion.div>
  );
};

const Offers = () => {
  return (
    <section className="offers section-padding" id="offers">
      <div className="container">
        <div className="offers-header">
          <h2>OFFERS</h2>
          <p>Exceptional stays, made even more rewarding. Our latest offers are waiting.</p>
        </div>

        <div className="offers-stack-container">
          {offersData.map((offer, index) => (
            <OfferCard 
              key={offer.id} 
              offer={offer} 
              index={index} 
              totalCards={offersData.length} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offers;
