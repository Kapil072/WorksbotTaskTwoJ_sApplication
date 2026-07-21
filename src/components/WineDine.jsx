"use client";
import './WineDine.css';

const CARDS = [
  {
    kicker:  'BAR MENU',
    title:   'Ember',
    image:   '/images/image7.jpg',
    alt:     'Ember bar',
    href:    '#dine',
  },
  {
    kicker:  'RESTAURANT MENU',
    title:   'Grove & Grain',
    image:   '/images/image8.jpg',
    alt:     'Grove & Grain restaurant',
    href:    '#dine',
  },
];

export default function WineDine() {
  return (
    <section className="dine-section" id="dine">
      <div className="section-head">
        <h2 className="section-title">wine &amp; dine</h2>
        <p className="section-lead">
          Whether you're settling into Ember for an evening cocktail or sitting down
          to a full dinner at Grove &amp; Grain, every visit is an occasion worth
          savouring.
        </p>
      </div>

      <div className="dine-grid">
        {CARDS.map(card => (
          <article className="dine-card" key={card.title} data-anim>
            {/* Image — shrinks to 46% on hover via CSS transform */}
            <div className="dine-media">
              <img src={card.image} alt={card.alt} />
            </div>
            {/* Label always visible at bottom-left */}
            <div className="dine-meta">
              <span className="kicker">{card.kicker}</span>
              <h3>{card.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
