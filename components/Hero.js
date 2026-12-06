"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Phone,
  MapPin,
  Rotate3d,
} from "lucide-react";

import { company } from "../lib/company";

const GlassShield = dynamic(() => import("./GlassShield"), { ssr: false });
const scenes = [
  {
    lead: "Always",
    accent: "on guard.",
    copy: "Guards on site, alarms monitored around the clock, and a local response team for homes and businesses in Zvishavane.",
    label: "Front view",
  },
  {
    lead: "A steady",
    accent: "presence.",
    copy: "From the first visitor to the last shift, a dedicated officer keeps watch over the people and places in your care.",
    label: "Three-quarter view",
  },
  {
    lead: "Every angle",
    accent: "covered.",
    copy: "From residential gates to industrial grounds, we work with you to choose the right security team for your site.",
    label: "Profile view",
  },
];
const framePath = (n) => "/images/turn/" + String(n).padStart(2, "0") + ".webp";
const clockFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Harare",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function FieldClock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setTime(clockFormat.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock">
      <Clock3 /> <span>{time} CAT</span>
    </span>
  );
}

export default function Hero() {
  const track = useRef(null),
    stage = useRef(null),
    portrait = useRef(null),
    pointer = useRef({ x: 0, y: 0 });
  const [scene, setScene] = useState(0),
    [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(true),
    [glassReady, setGlassReady] = useState(false);
  const [manualFrame, setManualFrame] = useState(0);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    change();
    media.addEventListener("change", change);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(track.current);
    return () => {
      media.removeEventListener("change", change);
      observer.disconnect();
    };
  }, []);
  useEffect(() => {
    const frames = new Map();
    let desired = 0,
      displayed = -1,
      queued = 0,
      alive = true;
    function fetchFrame(n) {
      if (n < 0 || n > 32 || frames.has(n)) return;
      const img = new Image();
      frames.set(n, img);
      img.onload = () => {
        if (alive && desired === n) draw();
      };
      img.src = framePath(n);
    }
    function draw() {
      const img = frames.get(desired);
      if (!img?.complete || !img.naturalWidth || displayed === desired) return;
      portrait.current.src = img.src;
      displayed = desired;
    }
    function update() {
      queued = 0;
      const rect = track.current.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(stage.current).top) || 0;
      const distance = Math.max(1, rect.height - stage.current.offsetHeight);
      const progress = Math.min(1, Math.max(0, (top - rect.top) / distance));
      // scroll-world's linger curve slows the camera around the central pose.
      const center = progress - 0.5;
      const eased =
        progress * 0.78 + 0.22 * (4 * center * center * center + 0.5);
      desired = reduced ? manualFrame : Math.round(eased * 32);
      setScene(Math.round(desired / 16));
      fetchFrame(desired);
      draw();
      if (rect.bottom > 0 && !reduced) {
        for (const offset of [1, -1, 2, -2, 3, -3])
          fetchFrame(desired + offset);
      }
    }
    const schedule = () => {
      if (!queued) queued = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      alive = false;
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [reduced, manualFrame]);

  function view(i) {
    if (reduced) {
      setManualFrame(i * 16);
      return;
    }
    const top = parseFloat(getComputedStyle(stage.current).top) || 0;
    const offset = track.current.getBoundingClientRect().top + scrollY - top;
    window.scrollTo({
      top:
        offset +
        ((track.current.offsetHeight - stage.current.offsetHeight) * i) / 2,
      behavior: "smooth",
    });
  }
  const current = scenes[scene];
  const next = (scene + 1) % scenes.length;
  return (
    <section
      className="intro-track"
      id="overview"
      ref={track}
      aria-label="Mchengeti overview"
    >
      <div className="intro-stage" ref={stage}>
        <div
          className="hero"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            pointer.current = {
              x: ((e.clientX - r.left) / r.width) * 2 - 1,
              y: ((e.clientY - r.top) / r.height) * 2 - 1,
            };
          }}
          onPointerLeave={() => {
            pointer.current = { x: 0, y: 0 };
          }}
        >
          <div className="hero-grid" aria-hidden="true" />
          <div
            className="stage-art"
            role="img"
            aria-label={`Mchengeti guard with folded arms, wearing the company name and M-shield on his uniform. ${current.label}.`}
          >
            <div className="scope">
              <i className="orbit o1" />
              <i className="orbit o2" />
              <i className="orbit o3" />
              <i className="axis ax" />
              <i className="axis ay" />
              <span className="scope-plus p1">+</span>
              <span className="scope-plus p2">+</span>
            </div>
            <div className="glass-stage">
              {!glassReady && (
                <img
                  className="glass-placeholder"
                  alt=""
                  src="/images/mchengeti-shield.png"
                />
              )}
              <GlassShield
                {...{ pointer, reduced, visible }}
                onReady={() => setGlassReady(true)}
              />
            </div>
            <div className="portrait">
              <img
                fetchPriority="high"
                ref={portrait}
                src={framePath(0)}
                width="560"
                height="880"
                alt=""
              />
            </div>
          </div>
          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">
                <i className="slashes" aria-hidden="true">
                  ///
                </i>{" "}
                PRIVATE SECURITY SERVICES
              </div>
              <h1 key={scene}>
                {current.lead}
                <em>{current.accent}</em>
              </h1>
              <p>{current.copy}</p>
              <div className="hero-actions">
                <a className="button primary" href="#services">
                  Explore services <ArrowDownRight size={18} />
                </a>
                <a className="text-link" href="#enquiry">
                  Get in touch <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <div className="personnel-tag">
              <span className="tag-line" />
              <div>
                <span>FIELD PERSONNEL</span>
                <b>Guard unit 01</b>
              </div>
            </div>
            <div className="hero-bottom">
              <div className="view-controls">
                <Rotate3d size={17} />
                <span>PERSONNEL VIEW</span>
                <button
                  type="button"
                  className="view-next"
                  title={"Next angle: " + scenes[next].label}
                  aria-label={"Show next angle: " + scenes[next].label}
                  onClick={() => view(next)}
                >
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="status-rail">
          <div className="container rail-inner">
            <span>
              <i className="status-dot" />
              {company.hours} CONTROL ROOM
            </span>
            <span>
              <MapPin /> {company.city.toUpperCase()},{" "}
              {company.country.toUpperCase()}
            </span>
            <span className="coords">
              <Phone />
              <a href={"tel:" + company.contacts[0].international}>
                {company.contacts[0].display}
              </a>
            </span>
            <FieldClock />
          </div>
        </div>
      </div>
    </section>
  );
}
