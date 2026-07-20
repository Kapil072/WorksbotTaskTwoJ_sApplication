"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import WineDine from '../components/WineDine';
import Features from '../components/Features';
import Rooms from '../components/Rooms';
import Offers from '../components/Offers';
import Reviews from '../components/Reviews';
import Letter from '../components/Letter';
import FAQ from '../components/FAQ';

export default function Home() {
  return (
    <motion.div 
      className="home-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <Hero />
      <Marquee />
      <WineDine />
      <Features />
      <Rooms />
      <Offers />
      <Reviews />
      <Letter />
      <FAQ />
    </motion.div>
  );
}
