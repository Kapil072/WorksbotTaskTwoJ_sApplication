"use client";
import { useState, useEffect, useRef } from 'react';
import './Navbar.css';

const LINKS = [
  { label: 'Home',        href: '#hero' },
  { label: 'Rooms',       href: '#rooms' },
  { label: 'Wine & Dine', href: '#dine' },
  { label: 'Offers',      href: '#offers' },
  { label: 'FAQ',         href: '#faq' },
  { label: 'Reserve',     href: '#reserve', italic: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  
  // 1. Create a reference to attach directly to the header HTML
  const headerRef = useRef(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      // If the header isn't rendered yet, do nothing
      if (!headerRef.current) return;
      
      const currentScrollY = window.scrollY;
      
      // 2. Directly manipulate the DOM (Bypasses React's slow render cycle)
      if (currentScrollY > 40) {
        headerRef.current.classList.add('scrolled');
      } else {
        headerRef.current.classList.remove('scrolled');
      }

      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        headerRef.current.classList.add('hidden'); // Scrolling down
      } else {
        headerRef.current.classList.remove('hidden'); // Scrolling up
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Run it once instantly on page load
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      {/* 3. Attach the ref to the header here, keep the default class */}
      <header ref={headerRef} className="site-header" id="siteHeader">
        <a href="#hero" className="brand" aria-label="Hotellia home">
          <svg className="brand-icon" viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M14 13 V27 M14 20 H26 M26 13 V27" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="square"/>
          </svg>
          <span className="brand-name">Hotellia</span>
        </a>

        <nav className="site-nav">
          <button className="icon-btn" aria-label="Concierge">
            <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18">
              <path d="M12 4 A6 6 0 0 1 18 10 V15 H6 V10 A6 6 0 0 1 12 4 Z M5 16 H19 M11 19 H13"
                stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            className="menu-btn"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menuPanel"
          >
            <span>Menu</span>
          </button>
        </nav>
      </header>

      {/* Full-screen menu */}
      <div className={`menu-panel${open ? ' open' : ''}`} id="menuPanel" aria-hidden={!open}>
        <div className="menu-inner">
          <button className="menu-close" onClick={close} aria-label="Close menu">✕</button>
          <ul>
            {LINKS.map(l => (
              <li key={l.href}>
                <a href={l.href} className={l.italic ? 'reserve' : ''} onClick={close}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}