"use client";

import React from 'react';
import { motion } from 'framer-motion';
import './Letter.css';

const Letter = () => {
  return (
    <section className="letter section-padding" id="letter">
      <div className="container">
        <motion.div 
          className="letter-content text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <p className="letter-greeting">DEAR GUEST,</p>
          
          <div className="letter-body">
            <p>Welcome to Hotellia. We are honoured to have you with us. This hotel was built around a single idea — that a great stay is felt in the details. From the thread count of your sheets to the view from your window, everything here has been chosen with one purpose: your complete comfort.</p>
            
            <p>Our team is available around the clock to assist with anything you may need — whether that is a dinner reservation, local recommendations, extra pillows, or simply a question. We are here, and we are glad you are here too.</p>
            
            <p>We hope your time with us feels like a genuine pause from the ordinary. Rest well, explore freely, and make yourself entirely at home.</p>
          </div>
          
          <div className="letter-signoff">
            <p className="letter-signature">Marco Delacroix, General Manager</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Letter;
