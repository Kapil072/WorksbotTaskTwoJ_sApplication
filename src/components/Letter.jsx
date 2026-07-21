"use client";
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Letter.css';

export default function Letter() {
  // We track the wrapper to know exactly when it enters the screen
  const wrapperRef = useRef(null);

  // useScroll works perfectly with Lenis because Lenis passes native scroll events
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    // Start folding when the top of the wrapper is 90% down the screen
    // Finish folding completely flat when it reaches the center
    offset: ["start 90%", "center center"] 
  });

  // Maps the scroll progress to Framer's exact rotation values (-90 to 0)
  const rotateX = useTransform(scrollYProgress, [0, 1], [-90, 0]);
  
  // Optional: Framer often fades the opacity slightly from 0 to 1 during the fold
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1]);

  return (
    <section className="note-section" id="note">
      {/* framer-hnckii (Wrapper) */}
      <div className="note-wrapper" ref={wrapperRef}>
        
        {/* framer-1ymxzjl (First Part) */}
        <div className="note-first-part">
          <div className="note-head">
           <img 
              src="/images/image6.png" 
              alt="Hotellia Logo" 
              className="note-mark" 
            />
            <h2>DEAR GUEST,</h2>
          </div>
          
          <div className="note-body-text">
            <p>
              Welcome to Hotellia. We are honoured to have you with us. This hotel was built
              around a single idea — that a great stay is felt in the details. From the thread
              count of your sheets to the view from your window, everything here has been chosen
              with one purpose: your complete comfort.
            </p>
            <p>
              Our team is available around the clock to assist with anything you may need —
              whether that is a dinner reservation, local recommendations, extra pillows, or
              simply a question. We are here, and we are glad you are here too.
            </p>
            <p>
              We hope your time with us feels like a genuine pause from the ordinary. Rest well,
              explore freely, and make yourself entirely at home.
            </p>
          </div>
        </div>

        {/* framer-o3hcys (Paper Transform) - acts as physical space/hinge point */}
        <div className="note-hinge-spacer"></div>

        {/* framer-1xnnjc (Second Part) - The 3D Fold */}
        <motion.div 
          className="note-second-part"
          style={{
            rotateX: rotateX,
            opacity: opacity,
            transformOrigin: "50% 0% 0px", // Exact origin from the Framer HTML
            transformPerspective: 1200,    // Exact perspective from the Framer HTML
            willChange: "transform"
          }}
        >
          <div className="signature-content">
            <p className="script-sign">Marco Delacroix</p>
            <p className="signature">Marco Delacroix, General Manager</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}