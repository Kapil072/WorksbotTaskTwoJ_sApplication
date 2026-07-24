const heroData = {
  title: 'HOTELLIA',
  subtitle: 'A boutique hotel designed for slow living',
  tagline: 'Life, Unhurried',
  backgroundImage: '/images/image5.jpg',
};

export default function Hero() {
  const { title, subtitle, tagline, backgroundImage } = heroData;

  return (
    <section id="hero" className="hero">
      <div className="hero-bg">
        <img src={backgroundImage} alt="The hotel main view" loading="eager" decoding="async" />
        <div className="hero-overlay" aria-hidden="true" />
      </div>
      <div className="hero-foot">
        <div className="hero-tag-row">
          <p className="eyebrow">{subtitle}</p>
          <p className="eyebrow right">{tagline}</p>
        </div>
        <h1 className="brand-title" aria-label="HOTELLIA">
          <svg viewBox="0 85 1700 245" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <text
              x="850"
              y="320"
              textAnchor="middle"
              fontFamily="'Libre Baskerville', Georgia, serif"
              fontSize="340"
              fontWeight="400"
              fill="currentColor"
              letterSpacing="-4"
            >
              {title}
            </text>
          </svg>
        </h1>
      </div>
    </section>
  );
}