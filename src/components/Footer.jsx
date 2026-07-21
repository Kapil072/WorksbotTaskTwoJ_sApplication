"use client";
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer" id="reserve">
      <div className="footer-inner">
        <div className="footer-tagline">
          Thoughtfully crafted spaces where every detail invites you to slow down
          and stay a little longer.
        </div>

        <div className="footer-links">
          <div className="footer-col primary">
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#rooms">Rooms</a></li>
              <li><a href="#dine">Wine &amp; Dine</a></li>
              <li><a href="#">Gallery</a></li>
              <li><a href="#reserve">Reserve</a></li>
            </ul>
          </div>
          <div className="footer-col secondary">
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms &amp; Conditions</a></li>
              <li><a href="#">404</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-contact">
          <a href="tel:0225259520" className="contact-item">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"
                stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            022 5259-5200
          </a>
          <a href="mailto:welcome@hotellia.com" className="contact-item">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="1" stroke="currentColor" strokeWidth="1.4" fill="none"/>
              <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
            </svg>
            welcome@hotellia.com
          </a>
          <a href="#" className="contact-item">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M14 4h3v4h-3c-1 0-1 .5-1 1.5V12h4l-1 4h-3v8h-4v-8H6v-4h3V9c0-3 2-5 5-5z" fill="currentColor"/>
            </svg>
            Follow us on Facebook
          </a>
          <a href="#" className="contact-item">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.4" fill="none"/>
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.4" fill="none"/>
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
            </svg>
            Our Instagram
          </a>
        </div>
      </div>

      {/* Giant HOTELLIA wordmark at the bottom */}
      <svg
        className="footer-mark"
        viewBox="0 0 1700 280"
        preserveAspectRatio="xMidYEnd meet"
        aria-label="HOTELLIA"
      >
        <text
          x="850" y="245"
          textAnchor="middle"
          fontFamily="'Libre Baskerville', Georgia, serif"
          fontSize="290"
          fontWeight="400"
          fill="currentColor"
          letterSpacing="-4"
        >
          HOTELLIA
        </text>
      </svg>

      <div className="footer-bottom">
        <small>© 2026 Hotellia. All rights reserved.</small>
      </div>
    </footer>
  );
}
