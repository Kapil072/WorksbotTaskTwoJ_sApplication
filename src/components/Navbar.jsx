"use client";
import { useEffect, useRef, useState } from 'react';
import navbarData from '../data/navbar';

const { BRAND, LINKS } = navbarData;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 40);
      setHidden(currentScrollY > lastScrollY.current && currentScrollY > 80);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-8 py-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-sm' : ''} ${hidden ? '-translate-y-full' : ''}`}
      >
        <a href="#hero" className="inline-flex items-center" aria-label="Hotellia home">
          <img src={BRAND.logo} alt={BRAND.alt} className="h-10 w-auto object-contain" />
        </a>

        <nav className="inline-flex items-center gap-3">
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-sm transition hover:bg-slate-100" aria-label="Concierge">
            <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18">
              <path
                d="M12 4 A6 6 0 0 1 18 10 V15 H6 V10 A6 6 0 0 1 12 4 Z M5 16 H19 M11 19 H13"
                stroke="currentColor"
                strokeWidth="1.4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            className="inline-flex items-center rounded-full bg-white px-5 py-2 text-sm font-semibold uppercase tracking-[0.04em] text-black shadow-sm transition hover:bg-slate-100"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menuPanel"
          >
            Menu
          </button>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-slate-950 text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? 'translate-y-0' : '-translate-y-full pointer-events-none'}`}
        id="menuPanel"
        aria-hidden={!open}
      >
        <div className="relative flex h-full w-full items-center justify-center p-8">
          <button
            className="absolute right-7 top-6 text-3xl text-white/80 transition hover:text-white"
            onClick={close}
            aria-label="Close menu"
          >
            ✕
          </button>

          <ul className="space-y-4 text-center">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`block font-serif text-[clamp(32px,6vw,64px)] transition hover:opacity-60 ${link.italic ? 'italic' : ''}`}
                  onClick={close}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
