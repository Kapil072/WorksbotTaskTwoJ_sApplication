const heroData = {
  title: 'HOTELLIA',
  subtitle: 'A boutique hotel designed for slow living',
  tagline: 'Life, Unhurried',
  backgroundImage: '/images/image5.jpg',
};

export default function Hero() {
  const { title, subtitle, tagline, backgroundImage } = heroData;

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      <img
        src={backgroundImage}
        alt="The hotel main view"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-slate-950/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/35 to-slate-950/98" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1800px] items-end justify-center px-6 pb-24">
        <div className="w-full max-w-[780px] text-center">
          <h1 className="mx-auto max-w-[16ch] text-[clamp(8rem,15vw,16rem)] font-serif uppercase leading-[0.84] tracking-[-0.05em] text-[#f6efe6] drop-shadow-[0_32px_80px_rgba(0,0,0,0.35)] sm:text-[clamp(9rem,14vw,16rem)]">
            {title}
          </h1>
          <div className="mt-4 space-y-2 text-center text-[0.78rem] uppercase tracking-[0.26em] text-white/90 sm:text-sm">
            <p>{subtitle}</p>
            <p>{tagline}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
