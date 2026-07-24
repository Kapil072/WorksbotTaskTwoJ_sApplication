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
        className={`fixed inset-0 z-50 bg-[#1d3d2b]/80 text-white backdrop-blur-xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? 'translate-y-0' : '-translate-y-full pointer-events-none'}`}
        id="menuPanel"
        aria-hidden={!open}
      >
        <div className="relative flex h-full w-full flex-col overflow-hidden px-5 py-5 sm:px-7 lg:px-8">
          <div className="flex items-center justify-between">
            <a href="#hero" className="inline-flex items-center" aria-label="Hotellia home" onClick={close}>
              <img src={BRAND.logo} alt={BRAND.alt} className="h-6 w-auto object-contain" />
            </a>
            <button
              className="text-2xl text-white/80 transition hover:text-white"
              onClick={close}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-1 items-center justify-center py-10">
            <div className="w-full max-w-2xl">
              <ul className="space-y-2 text-center sm:space-y-3">
                {LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`block font-serif text-[clamp(20px,3vw,32px)] leading-[1.1] tracking-[0.01em] text-white/90 transition hover:text-white ${link.italic ? 'italic' : ''}`}
                      onClick={close}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-end">
            <a
              href="#reserve"
              onClick={close}
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/90 transition hover:bg-white/20"
            >
              Dining
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
