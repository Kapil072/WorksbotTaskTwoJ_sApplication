"use client";

import React from 'react';
import Link from "next/link";
import { Phone, AtSign } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-left">
            <h3 className="footer-statement">
              THOUGHTFULLY CRAFTED SPACES WHERE EVERY DETAIL INVITES YOU TO SLOW DOWN AND STAY A LITTLE LONGER.
            </h3>
          </div>
          
          <div className="footer-right">
            <div className="footer-links-grid">
              <div className="footer-nav">
                <Link href="/">Home</Link>
                <a href="/#rooms">Rooms</a>
                <a href="/#dining">Wine & Dine</a>
                <a href="/#gallery">Gallery</a>
                <Link href="/reserve">Reserve</Link>
              </div>
              <div className="footer-nav">
                <Link href="/privacy">Privacy Policy</Link>
                <Link href="/terms">Terms & Conditions</Link>
                <Link href="/404">404</Link>
              </div>
            </div>
            
            <div className="footer-contact">
              <p><Phone size={16} /> 022 5259-5200</p>
              <p><AtSign size={16} /> welcome@hotellia.com</p>
              <p><a href="#">Follow us on Facebook</a></p>
              <p><a href="#">Our Instagram</a></p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-logo">HOTELLIA</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
