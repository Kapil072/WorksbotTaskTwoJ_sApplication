"use client";
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Letter() {
  const sectionRef = useRef(null);

  // 1. Track the scroll progress of the entire section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    // Triggers as the letter enters the bottom of the screen, finishes in the center
    offset: ["start end", "center center"]
  });

  // 2. The New Framer Motion Math:
  // Starts pushed down 150px, scales up from 85% size, and tilts very slightly
  const y = useTransform(scrollYProgress, [0, 1], [150, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  // Optional: A tiny 3D rotation from the center makes it feel like it has weight
  const rotateX = useTransform(scrollYProgress, [0, 1], [15, 0]); 

  return (
    <section className="note-section" id="note" ref={sectionRef}>
      
      <motion.div 
        className="note-wrapper"
        style={{
          y: y,
          scale: scale,
          opacity: opacity,
          rotateX: rotateX,
          // Transforms from the absolute center of the card now, not the bottom
          transformOrigin: "center center", 
          transformPerspective: 1200,       
          transformStyle: "preserve-3d",
          willChange: "transform"
        }}
      >
        
        <div className="note-first-part">
          <div className="note-head">
            <img src="/images/image6.png" alt="Hotellia Logo" className="note-mark" />
            <h2>DEAR GUEST,</h2>
          </div>
          
          <div className="note-body-text">
            {/* ── Paragraph 1: No delay ── */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
              Welcome to Hotellia. We are honoured to have you with us. This hotel was built
              around a single idea — that a great stay is felt in the details. From the thread
              count of your sheets to the view from your window, everything here has been chosen
              with one purpose: your complete comfort.
            </motion.p>
            
            {/* ── Paragraph 2: 0.1s delay ── */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            >
              Our team is available around the clock to assist with anything you may need —
              whether that is a dinner reservation, local recommendations, extra pillows, or
              simply a question. We are here, and we are glad you are here too.
            </motion.p>
            
            {/* ── Paragraph 3: 0.2s delay ── */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            >
              We hope your time with us feels like a genuine pause from the ordinary. Rest well,
              explore freely, and make yourself entirely at home.
            </motion.p>
          </div>
        </div>

        <div className="note-hinge-spacer"></div>

        <div className="note-second-part">
          <div className="signature-content">
            <p className="script-sign">Marco Delacroix</p>
            <p className="signature">Marco Delacroix, General Manager</p>
          </div>
        </div>

      </motion.div>
    </section>
  );
}