"use client";
import { useState, useEffect, useRef } from 'react';
import './Reviews.css';

const REVIEWS = [
  {
    quote: '"From the moment we arrived, every detail was perfectly taken care of. The rooms are stunning, the service impeccable, and the views absolutely breathtaking. We will absolutely be returning."',
    cite:  'Sarah M. | TripAdvisor',
  },
  {
    quote: '"A genuinely calming place. The bed was unreal, breakfast was lovely, and the staff made us feel like regulars by the second morning."',
    cite:  'Daniel R. | Google',
  },
  {
    quote: '"Ember has the best old fashioned I have had in years. Grove & Grain\'s tasting menu is worth the trip on its own."',
    cite:  'Aiko T. | Booking.com',
  },
  {
    quote: '"Brought our two kids and the Family Suite was perfect. The concierge had a stroller-friendly walk planned by the time we asked."',
    cite:  'The Patel family | Direct',
  },
  {
    quote: '"Quiet, beautiful, and deeply considered. You can feel the care in every corner — from the towels to the playlist in the lobby."',
    cite:  'Mateo G. | Expedia',
  },
];

export default function Reviews() {
  const [active, setActive] = useState(0);
  const [fading, setFading] = useState(false);
  const timerRef = useRef(null);

  function show(i) {
    setFading(true);
    setTimeout(() => {
      setActive((i + REVIEWS.length) % REVIEWS.length);
      setFading(false);
    }, 250);
  }

  function restart(i) {
    clearInterval(timerRef.current);
    show(i);
    timerRef.current = setInterval(() => {
      setActive(prev => {
        const next = (prev + 1) % REVIEWS.length;
        setFading(true);
        setTimeout(() => setFading(false), 250);
        return next;
      });
    }, 6500);
  }

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setActive(prev => (prev + 1) % REVIEWS.length);
        setFading(false);
      }, 250);
    }, 6500);
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <section className="reviews-section" id="reviews">
      <div className="section-head center">
        <h2 className="section-title">visitor reviews</h2>
        <p className="section-lead">
          Don't just take our word for it — hear from the guests who've personally
          experienced every moment for themselves.
        </p>
      </div>

      <div className="review-stage">
        <blockquote className={`review-quote${fading ? ' fading' : ''}`}>
          {REVIEWS[active].quote}
        </blockquote>
        <cite className={`review-cite${fading ? ' fading' : ''}`}>
          {REVIEWS[active].cite}
        </cite>
        <div className="review-dots" role="tablist">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              className={`dot${i === active ? ' active' : ''}`}
              onClick={() => restart(i)}
              aria-label={`Review ${i + 1}`}
              aria-selected={i === active}
              role="tab"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
