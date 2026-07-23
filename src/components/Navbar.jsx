"use client";
import { useEffect, useState } from 'react';
import navbarData from '../data/navbar';

const { BRAND, LINKS } = navbarData;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setHidden(currentScrollY > 40);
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
        id="siteHeader"
        className={`site-header fixed inset-x-0 top-0 z-50 flex items-center justify-between px-0 py-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-transparent`}
      >
        <a href="#hero" className="inline-flex items-center" aria-label="Hotellia home">
          <img src={BRAND.logo} alt={BRAND.alt} className="h-6 w-auto object-contain" />
        </a>

        <nav className="inline-flex items-center gap-3">
          <button className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shadow-sm transition hover:bg-slate-100" aria-label="Concierge">
            <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16">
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
            className="inline-flex items-center rounded-full bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.04em] text-black shadow-sm transition hover:bg-slate-100"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menuPanel"
          >
            Menu
          </button>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-slate-950/55 text-white backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? 'translate-y-0' : '-translate-y-full pointer-events-none'}`}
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
