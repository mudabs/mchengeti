const stories = [
  {
    title: "Restful Nights at Home",
    photo: "restful-nights",
    alt: "A woman asleep beside the soft glow of a bedside lamp.",
    copy: "Drift off knowing every entrance is watched and every alarm is connected to a live local response team that never sleeps.",
  },
  {
    title: "Carefree Family Holidays",
    photo: "family-holiday",
    alt: "A family laughing together over a picnic in the sunshine.",
    copy: "Pack the car and head out of town with zero lingering worry. From keeping an eye on your gate to welcoming you back, your home stays just as you left it.",
  },
  {
    title: "Off-the-Clock Business Owners",
    photo: "closing-time",
    alt: "A smiling bakery owner closing her shop for the evening.",
    copy: "Lock your premises at 5:00 PM and leave work at work. Focus on your family and your next big move while we safeguard your stock, equipment, and site.",
  },
];

export default function PromiseSection() {
  return (
    <section id="promise" className="section promise" aria-labelledby="promise-title">
      <div className="container">
        <div className="section-eyebrow">THE MCHENGETI PROMISE</div>
        <h2 id="promise-title">Your wealth is safe. Go enjoy your life.</h2>
        <p className="promise-copy">
          Real security isn’t about worrying over cameras, gates, or shift
          changes—it’s about forgetting they exist because you trust the people
          standing watch. When you partner with Mchengeti, the weight of
          protecting your home, business, or mine leaves your shoulders the
          moment you walk out the door.
        </p>
        <p className="promise-meaning">
          Mchengeti means Mgcini or Keeper. It is our name as well as our job
          and we do it well!
        </p>
        <div className="stories">
          {stories.map(({ title, photo, alt, copy }) => (
            <article key={photo}>
              <img
                src={"/images/lifestyle/" + photo + ".webp"}
                alt={alt}
                width="960"
                height="480"
                loading="lazy"
              />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
