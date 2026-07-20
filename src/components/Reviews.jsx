"use client";

import React from 'react';
import { motion } from 'framer-motion';
import './Reviews.css';

const Reviews = () => {
  return (
    <section className="reviews section-padding" id="reviews">
      <div className="container">
        <motion.div 
          className="reviews-header text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2>visitor reviews</h2>
          <p>Don't just take our word for it — hear from the guests who've personally experienced every moment for themselves.</p>
        </motion.div>
      </div>

      <div className="reviews-marquee-container">
        <motion.div
          className="reviews-marquee-track"
          animate={{ x: [0, -1500] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 30
          }}
        >
          {/* We repeat the review block multiple times for infinite scroll */}
          {[...Array(4)].map((_, i) => (
            <div className="review-card" key={i}>
              <blockquote>
                "From the moment we arrived, every detail was perfectly taken care of. The rooms are stunning, the service impeccable, and the views absolutely breathtaking. We will absolutely be returning."
              </blockquote>
              <p className="review-author">Sarah M. | TripAdvisor</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
