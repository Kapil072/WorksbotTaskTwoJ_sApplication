"use client";
import { useState } from 'react';
import './FAQ.css';

const FAQS = [
  {
    q: 'What time is check-in and check-out?',
    a: 'Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out can be arranged on request, subject to availability.',
  },
  {
    q: 'Do you offer airport transfers?',
    a: 'Yes. Our concierge can arrange private transfers from the airport. Please share your flight details at least 24 hours before arrival.',
  },
  {
    q: 'Is breakfast included in the stay?',
    a: 'Breakfast is included in select rates and offers. You\'ll see it noted on your booking confirmation; otherwise, it can be added at any time.',
  },
  {
    q: 'Is the hotel suitable for families or children?',
    a: 'Absolutely. Our Family Suite is purpose-built for families, and we offer cribs, child-friendly menus, and activity recommendations on request.',
  },
  {
    q: 'Do you offer concierge or local experience services?',
    a: 'Yes. Our concierge curates everything from guided tours and tastings to private dinners and wellness experiences — just ask.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'Most bookings can be cancelled free of charge up to 48 hours before arrival. Promotional rates may carry different terms — please review at checkout.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const toggle = (i) => setOpen(open === i ? null : i);

  return (
    <section className="faq-section" id="faq">
      <div className="section-head">
        <h2 className="section-title">GOT QUESTIONS?</h2>
        <p className="section-lead">
          Everything you need to know, plan, and prepare before you arrive at your doorstep.
        </p>
      </div>

      <ul className="faq-list">
        {FAQS.map((item, i) => (
          <li className={`faq-item${open === i ? ' open' : ''}`} key={i}>
            <button className="faq-q" onClick={() => toggle(i)}>
              <span>{item.q}</span>
              <span className="faq-toggle" aria-hidden="true">+</span>
            </button>
            <div className="faq-a" style={{ maxHeight: open === i ? '300px' : '0' }}>
              <p>{item.a}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
