"use client";

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from "next/link";
import './MenuOverlay.css';

const MenuOverlay = ({ isOpen, onClose }) => {
  // Prevent body scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { title: "ROOMS", path: "/#rooms" },
    { title: "WINE & DINE", path: "/#dining" },
    { title: "GALLERY", path: "/#gallery" },
    { title: "RESERVE", path: "/reserve" }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="menu-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="menu-header container flex-between">
            <Link href="/" className="navbar-logo-container" onClick={onClose}>
              <img src="/images/image1.png" alt="Logo" className="navbar-logo-icon menu-logo-icon" />
              <span className="navbar-logo-text menu-logo-text">Hotellia</span>
            </Link>
            
            <div className="navbar-action-group">
              <Link href="/reserve" className="reserve-icon-btn menu-reserve-btn" onClick={onClose} aria-label="Reserve">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-concierge-bell" aria-hidden="true"><path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"></path><path d="M20 16a8 8 0 1 0-16 0"></path><path d="M12 4v4"></path><path d="M10 4h4"></path></svg>
              </Link>
              
              <button className="menu-pill-btn menu-close-btn" onClick={onClose}>
                Close
              </button>
            </div>
          </div>

          <div className="menu-content">
            <nav className="menu-nav-links">
              {navLinks.map((link, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ delay: 0.1 + (index * 0.1), duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
                >
                  {link.path.startsWith('/#') ? (
                    <a 
                      href={link.path} 
                      className="menu-link"
                      onClick={(e) => {
                        onClose();
                        // Optional smooth scroll to section
                      }}
                    >
                      {link.title}
                    </a>
                  ) : (
                    <Link href={link.path} className="menu-link" onClick={onClose}>
                      {link.title}
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>
          </div>
          
          <div className="menu-footer">
            <div className="menu-logo-massive">HOTELLIA</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MenuOverlay;
