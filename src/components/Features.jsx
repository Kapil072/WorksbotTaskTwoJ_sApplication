"use client";
import './Features.css';

const ROWS = [
  {
    label: 'UNWIND',
    copy:  'Sink into pure relaxation with access to our spa, pool, and wellness amenities designed to melt the day away.',
    image: '/images/image9.jpg',
    alt:   'Unwind',
  },
  {
    label: 'FEAST',
    copy:  'Savor thoughtfully crafted dishes and seasonal menus that bring local flavors to your table, morning to night.',
    image: '/images/image10.jpg',
    alt:   'Feast',
  },
  {
    label: 'EXPLORE',
    copy:  'Discover the best of the area with curated local tips, guided tours, and everything you need to venture out with confidence.',
    image: '/images/image11.jpg',
    alt:   'Explore',
  },
  {
    label: 'REST',
    copy:  "Experience the art of a perfect night's sleep with premium bedding, a serene atmosphere, and every comfort taken care of.",
    image: '/images/image12.jpg',
    alt:   'Rest',
  },
];

export default function Features() {
  return (
    <section className="experiences-section" id="experiences">
      <div className="section-head center">
        <h2 className="section-title">Total escape</h2>
        <p className="section-lead">
          From intimate candlelit dinners to sun-drenched terrace breakfasts, our dining
          venues offer an unforgettable culinary journey crafted for every occasion.
        </p>
      </div>

      <div className="exp-list">
        {ROWS.map((row, i) => (
          <article className="exp-row" key={row.label} data-anim style={{ '--i': i }}>
            <div className="exp-label"><h3>{row.label}</h3></div>
            <div className="exp-media">
              <img src={row.image} alt={row.alt} />
            </div>
            <p className="exp-copy">{row.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
