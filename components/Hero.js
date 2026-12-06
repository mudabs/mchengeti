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
const FRAME_COUNT = 33;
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
    turn = useRef(null),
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
    const canvas = turn.current;
    const ctx = canvas.getContext("2d");
    const frames = new Array(FRAME_COUNT).fill(null); // decoded images
    const requested = new Set();
    let target = 0, // frame position the scroll asks for (fractional)
      position = -1, // frame position currently drawn
      drawn = -1,
      raf = 0,
      last = 0,
      alive = true;

    function load(n) {
      if (n < 0 || n >= FRAME_COUNT || requested.has(n)) return;
      requested.add(n);
      const img = new Image();
      img.src = framePath(n);
      img
        .decode()
        .then(() => {
          if (!alive) return;
          frames[n] = img;
          drawn = -1; // a newly decoded frame may improve the current picture
          start();
        })
        .catch(() => requested.delete(n));
    }
    function nearestLoaded(n) {
      for (let d = 0; d < FRAME_COUNT; d++) {
        if (frames[n - d]) return n - d;
        if (frames[n + d]) return n + d;
      }
      return -1;
    }
    function draw(pos) {
      const a = Math.floor(pos),
        b = Math.min(FRAME_COUNT - 1, a + 1),
        mix = pos - a;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (frames[a] && frames[b] && mix > 0.01) {
        // Exact cross-fade between neighbouring frames: "lighter" adds the
        // two weighted images, so the silhouette stays fully opaque.
        ctx.globalAlpha = 1 - mix;
        ctx.drawImage(frames[a], 0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = mix;
        ctx.drawImage(frames[b], 0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
      } else {
        const n = nearestLoaded(Math.round(pos));
        if (n < 0) return false;
        ctx.drawImage(frames[n], 0, 0, canvas.width, canvas.height);
      }
      // The server-rendered <img> covers first paint; hide it once the canvas has a frame.
      portrait.current.style.visibility = "hidden";
      return true;
    }
    function measure() {
      if (reduced) return manualFrame;
      const rect = track.current.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(stage.current).top) || 0;
      const distance = Math.max(1, rect.height - stage.current.offsetHeight);
      const progress = Math.min(1, Math.max(0, (top - rect.top) / distance));
      // scroll-world's linger curve slows the camera around the central pose.
      const center = progress - 0.5;
      const eased =
        progress * 0.78 + 0.22 * (4 * center * center * center + 0.5);
      return eased * (FRAME_COUNT - 1);
    }
    function tick(now) {
      raf = 0;
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      if (position < 0 || reduced) position = target;
      else {
        // Glide toward the scroll position instead of jumping a few frames per wheel tick.
        position += (target - position) * (1 - Math.exp(-dt / 70));
        if (Math.abs(target - position) < 0.005) position = target;
      }
      if (position !== drawn && draw(position)) drawn = position;
      setScene(Math.round(position / ((FRAME_COUNT - 1) / 2)));
      // Keep animating only while gliding; a frame that finishes decoding calls start() again.
      if (position !== target) raf = requestAnimationFrame(tick);
      else last = 0;
    }
    function start() {
      if (!raf) raf = requestAnimationFrame(tick);
    }
    const update = () => {
      target = measure();
      const n = Math.round(target);
      for (const offset of [0, 1, -1, 2, -2]) load(n + offset);
      start();
    };

    update();
    // Decode every frame up front so fast scrolling never waits on the network.
    const preload = () => {
      for (let n = 0; n < FRAME_COUNT; n++) load(n);
    };
    const idle = window.requestIdleCallback
      ? requestIdleCallback(preload, { timeout: 1500 })
      : setTimeout(preload, 300);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      if (window.cancelIdleCallback) cancelIdleCallback(idle);
      else clearTimeout(idle);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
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
              <canvas ref={turn} width="560" height="880" aria-hidden="true" />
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
