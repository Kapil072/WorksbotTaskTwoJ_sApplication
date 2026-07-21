"use client";
import './Offers.css';

const OFFERS = [
  {
    id:    1,
    title: 'Weekend Retreat — Complimentary Spa',
    desc:  'Arrive Friday, leave refreshed on Sunday. Every weekend stay includes access to our spa and wellness facilities.',
    image: '/images/image16.jpg',
    alt:   'Weekend Retreat',
    href:  '#reserve',
  },
  {
    id:    2,
    title: 'Summer Escape — 30% Off',
    desc:  'Book direct and save on stays of 3 nights or more. Includes daily breakfast and late checkout.',
    image: '/images/image17.jpg',
    alt:   'Summer Escape',
    href:  '#reserve',
  },
];

export default function Offers() {
  return (
    <section className="offers-section" id="offers">
      <div className="section-head">
        <h2 className="section-title">OFFERS</h2>
        <p className="section-lead">
          Exceptional stays, made even more rewarding. Our latest offers are waiting.
        </p>
      </div>

      <div className="offers-list">
        {OFFERS.map(offer => (
          <article className="offer-row" key={offer.id} data-anim>
            <div className="offer-body">
              <h3>{offer.title}</h3>
              <p>{offer.desc}</p>
              <a className="pill-btn" href={offer.href}>Read More</a>
            </div>
            <div className="offer-media">
              <img src={offer.image} alt={offer.alt} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
