"use client";
import './Rooms.css';

const ROOMS = [
  {
    id: 1,
    title:  'DOUBLE DELUXE',
    desc:   'Warm light, garden stillness, and a queen bed dressed for long mornings. Your private patio awaits just beyond the door.',
    bed:    'Queen Bed',
    guests: '2 Guests',
    size:   '55 Sqm',
    price:  '$199',
    image:  '/images/image13.jpg',
    alt:    'Double Deluxe room',
    href:   '#rooms',
  },
  {
    id: 2,
    title:  'JUNIOR SUITE',
    desc:   'Generous space, a king bed, and a sitting area made for unhurried evenings. Comfort elevated to something quietly luxurious.',
    bed:    'King Bed',
    guests: '2 Guests',
    size:   '76 Sqm',
    price:  '$450',
    image:  '/images/image14.jpg',
    alt:    'Junior Suite',
    href:   '#rooms',
  },
  {
    id: 3,
    title:  'FAMILY SUITE',
    desc:   "Two king bedrooms, a shared living space, and room to breathe. Everything a family needs, nothing they don't.",
    bed:    '2 King Beds',
    guests: '4 Guests',
    size:   '125 Sqm',
    price:  '$799',
    image:  '/images/image15.jpg',
    alt:    'Family Suite',
    href:   '#rooms',
  },
];

export default function Rooms() {
  return (
    <section className="rooms-section" id="rooms">
      <div className="section-head">
        <h2 className="section-title">rooms</h2>
        <p className="section-lead">
          Each room is a sanctuary — designed with care, finished with character,
          and made to feel like yours from the moment you arrive.
        </p>
      </div>

      <div className="rooms-grid">
        {ROOMS.map(room => (
          <article className="room-card" key={room.id} data-anim>
            <div className="room-media">
              <img src={room.image} alt={room.alt} />
            </div>
            <div className="room-body">
              <h3>{room.title}</h3>
              <p className="room-desc">{room.desc}</p>
              <div className="room-reveal">
                <div className="room-specs">
                  <span className="spec">
                    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                      <path d="M3 17v-4a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4M3 17h18M3 17v3M21 17v3M6 10V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"
                        stroke="currentColor" strokeWidth="1.4" fill="none"/>
                    </svg>
                    {room.bed}
                  </span>
                  <span className="spec">
                    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.4" fill="none"/>
                      <circle cx="17" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.4" fill="none"/>
                      <path d="M3 19c.5-3 3-5 6-5s5.5 2 6 5M14 19c.4-2 2-3.5 4-3.5s3 1 3.5 2.5"
                        stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
                    </svg>
                    {room.guests}
                  </span>
                  <span className="spec">
                    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                      <path d="M4 4h4M4 4v4M20 4h-4M20 4v4M4 20h4M4 20v-4M20 20h-4M20 20v-4"
                        stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
                    </svg>
                    {room.size}
                  </span>
                </div>
                <div className="room-price">
                  <span className="amt">{room.price}</span>
                  <em>/night</em>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
