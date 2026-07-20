"use client";

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import FAQ from '../../components/FAQ';
import './reserve.css';

export default function Reserve() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      className="reserve-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <section className="reserve-hero">
        <div className="container">
          <motion.h1 
            className="reserve-title"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            RESERVE
          </motion.h1>
        </div>
      </section>

      <section className="reserve-form-section section-padding">
        <div className="container">
          <div className="reserve-form-header text-center">
            <h2>YOUR STAY STARTS HERE</h2>
            <p>Whether you're planning a weekend escape or a longer retreat, securing your room is just the beginning. Fill in your details below and our team will ensure every aspect of your stay is taken care of.</p>
          </div>
          
          <div className="reserve-form-container">
            <form className="reserve-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" placeholder="Jane" />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" placeholder="Smith" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="jane@framer.com" />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" placeholder="+34 201 500 155" />
                </div>
              </div>

              <div className="form-group">
                <label>Room Type</label>
                <div className="select-wrapper">
                  <select defaultValue="">
                    <option value="" disabled>Select...</option>
                    <option value="double">Double Deluxe</option>
                    <option value="junior">Junior Suite</option>
                    <option value="family">Family Suite</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Check in</label>
                  <input type="date" />
                </div>
                <div className="form-group">
                  <label>Check out</label>
                  <input type="date" />
                </div>
              </div>

              <button type="submit" className="reserve-submit-btn">
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>

      <FAQ />
    </motion.div>
  );
}
