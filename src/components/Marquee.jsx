"use client";
import './Marquee.css';

// Logo SVG matching the reference exactly
function Logo() {
  return (
    <span className="ticker-logo" aria-hidden="true">
      <svg viewBox="0 0 40 40" width="22" height="22">
        <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M14 13 V27 M14 20 H26 M26 13 V27" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="square"/>
      </svg>
      Hotellia
    </span>
  );
}

const ITEMS = [
  { type: 'offer', title: 'SUMMER ESCAPE', sub: 'Up to 30% off' },
  { type: 'logo' },
  { type: 'offer', title: 'SPRING SALE',   sub: 'Up to 40% off' },
  { type: 'logo' },
  { type: 'offer', title: 'SUMMER ESCAPE', sub: 'Up to 30% off' },
  { type: 'logo' },
  { type: 'offer', title: 'SPRING SALE',   sub: 'Up to 40% off' },
  { type: 'logo' },
];

export default function Marquee() {
  // Duplicate so the -50% translateX loops seamlessly
  const all = [...ITEMS, ...ITEMS];
  return (
    <section className="ticker-section" aria-label="Current offers">
      <div className="ticker-track">
        {all.map((item, i) =>
          item.type === 'logo' ? (
            <Logo key={i} />
          ) : (
            <a href="#offers" className="ticker-item" key={i}>
              <span className="ticker-title">{item.title}</span>
              <span className="ticker-sub">{item.sub}</span>
            </a>
          )
        )}
      </div>
    </section>
  );
}
