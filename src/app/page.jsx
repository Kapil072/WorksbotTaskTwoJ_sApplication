"use client";
import { useEffect } from 'react';
import Lenis from 'lenis';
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
  useEffect(() => {
    /* ── 1. Lenis smooth scroll — exact same config as reference script.js ── */
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 1,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    /* Anchor links scroll via Lenis */
    const anchors = document.querySelectorAll('a[href^="#"]');
    const handleAnchor = function (e) {
      const id = this.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -20 });
    };
    anchors.forEach((a) => a.addEventListener('click', handleAnchor));

    /* ── 2. Scroll-reveal IntersectionObserver — exact same as reference ── */
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('[data-anim]').forEach((el) => io.observe(el));

    /* ── 3. Navbar show/hide — hide on scroll-down, show on scroll-up ── */
    const header = document.getElementById('siteHeader');
    let lastY = window.scrollY || 0;

    const onScroll = () => {
      if (!header) return;
      const y = window.scrollY || 0;

      if (y <= 40) {
        // At top: transparent, visible
        header.classList.remove('scrolled');
        header.classList.remove('is-hidden');
      } else {
        if (y > lastY && y > 80) {
          // scrolling down -> hide header
          header.classList.add('is-hidden');
        } else if (y < lastY) {
          // scrolling up -> reveal header and apply scrolled style
          header.classList.remove('is-hidden');
          header.classList.add('scrolled');
        }
      }

      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      anchors.forEach((a) => a.removeEventListener('click', handleAnchor));
    };
  }, []);

  return (
    <>
      <Hero />
      <Marquee />
      <WineDine />
      <Features />
      <Rooms />
      <Offers />
      <Reviews />
      <Letter />
      <FAQ />
    </>
  );
}
