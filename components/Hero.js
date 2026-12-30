export default function Hero() {
  return (
    <section id="overview" className="hero" aria-labelledby="hero-title">
      <img
        className="hero-photo"
        src="/images/lifestyle/family-veranda.webp"
        alt="A smiling father sharing a quiet afternoon with his family on their veranda."
        fetchPriority="high"
      />
      <div className="container">
        <div className="hero-copy">
          <div className="eyebrow">PEACE OF MIND, DELIVERED</div>
          <h1 id="hero-title">
            Switch off. Live fully. <br />
            We’ll keep watch.
          </h1>
          <p>
            Whether you are tucking your family into bed, locking up the shop
            for the evening or the weekend, or flying away on holiday,
            Mchengeti protects what you’ve worked hard to build—so you can
            truly enjoy it.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#enquiry">
              Protect your peace
            </a>
            <a className="button secondary" href="#services">
              How we watch over you
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
