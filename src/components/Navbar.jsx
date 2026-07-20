"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from "next/link";
import MenuOverlay from './MenuOverlay';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      >
        <div className="navbar-container container flex-between">
          <Link href="/" className="navbar-logo-container">
            <img src="/images/image1.png" alt="Logo" className="navbar-logo-icon" />
            <span className="navbar-logo-text">Hotellia</span>
          </Link>
          
          <div className="navbar-action-group">
            <Link href="/reserve" className="reserve-icon-btn" aria-label="Reserve">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-concierge-bell" aria-hidden="true"><path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"></path><path d="M20 16a8 8 0 1 0-16 0"></path><path d="M12 4v4"></path><path d="M10 4h4"></path></svg>
            </Link>
            
            <button className="menu-pill-btn" onClick={() => setIsMenuOpen(true)}>
              Menu
            </button>
          </div>
        </div>
      </motion.nav>
      
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

export default Navbar;
