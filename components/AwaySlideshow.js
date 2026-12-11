"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { awayScenes as slides } from "../lib/company";

const SLIDE_MS = 5000;

export default function AwaySlideshow() {
  const root = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false); // the pause button
  const [held, setHeld] = useState(false); // hover or keyboard focus
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(root.current);
    return () => {
      media.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  // With reduced motion the slides only change when the visitor asks.
  const playing = !paused && !held && visible && !reduced;
  const go = (n) => setIndex((n + slides.length) % slides.length);
  const current = slides[index];

  return (
    <section
      id="away"
      className="section away"
      aria-labelledby="away-title"
      ref={root}
    >
      <div className="container">
        <div className="section-eyebrow">
          <i className="slashes">///</i> WHILE YOU’RE AWAY
        </div>
        <div className="section-intro">
          <h2 id="away-title">
            Leave it with us<span>.</span>
          </h2>
          <div className="away-intro">
            <p>
              You sleep soundly through the night and enjoy your holiday in
              peace for one simple reason: you left your property with security
              you can trust. When Mchengeti guards are in charge, families and
              managers alike can truly switch off, knowing we are watching over
              and protecting their wealth around the clock.
            </p>
            <p className="away-motto">
              <span>Your wealth, our protection.</span>
              <span lang="sn">Pfuma yenyu, chengetedzo yedu.</span>
              <span lang="nd">Inotho yenu, isivikelo sethu.</span>
            </p>
          </div>
        </div>

        <div
          className="away-show"
          role="region"
          aria-roledescription="carousel"
          aria-label="While you’re away"
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false);
          }}
        >
          <div className="away-frame">
            <div className="away-stage">
              {slides.map((s, i) => (
                <div
                  key={s.id}
                  className={"away-slide" + (i === index ? " is-active" : "")}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${slides.length}: ${s.title}`}
                  aria-hidden={i !== index}
                >
                  <img
                    src={s.image}
                    alt={s.alt}
                    width="1600"
                    height="900"
                    loading="lazy"
                    style={{ objectPosition: s.focus }}
                  />
                </div>
              ))}
            </div>
            <div
              className="away-caption"
              key={current.id}
              aria-live={playing ? "off" : "polite"}
            >
              <span className="away-step">
                {current.label} · {index + 1}/{slides.length}
              </span>
              <h3>{current.title}</h3>
              <p>{current.text}</p>
            </div>
          </div>

          <div className="away-controls">
            <div className="away-stories">
              {slides.map((s, i) => (
                <div className="away-story" key={s.id}>
                  <button
                    type="button"
                    className={i === index ? "is-current" : ""}
                    onClick={() => go(i)}
                    aria-label={`Show slide ${i + 1}: ${s.title}`}
                  >
                    {s.label}
                  </button>
                  <div
                    className={
                      "away-bar" +
                      (i < index ? " done" : i === index ? " now" : "")
                    }
                    aria-hidden="true"
                  >
                    {/* The active bar's fill is the slide timer:
                        pausing it pauses the slideshow. */}
                    <i
                      key={i === index ? "now" + index : "idle"}
                      onAnimationEnd={
                        i === index ? () => go(index + 1) : undefined
                      }
                      style={{
                        animationDuration: SLIDE_MS + "ms",
                        animationPlayState: playing ? "running" : "paused",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="away-buttons">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous slide"
              >
                <ChevronLeft size={18} />
              </button>
              {!reduced && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                >
                  {paused ? <Play size={16} /> : <Pause size={16} />}
                </button>
              )}
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next slide"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
