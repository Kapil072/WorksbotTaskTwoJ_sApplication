"use client";
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <img
          src="/images/image5.jpg"
          alt="The hotel main view"
        />
      </div>
      <div className="hero-overlay" />
      <div className="hero-foot">
        <div className="hero-tag-row">
          <p className="eyebrow">A boutique hotel designed for slow living</p>
          <p className="eyebrow right">Life, Unhurried</p>
        </div>
        <h1 className="brand-title" aria-label="HOTELLIA">
          <svg viewBox="0 0 1700 280" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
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
        </h1>
      </div>
    </section>
  );
}
