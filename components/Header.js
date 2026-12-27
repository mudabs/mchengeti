"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import { company } from "../lib/company";

const links = [
  ["overview", "Overview"],
  ["promise", "Our Promise"],
  ["services", "Our Protection"],
  ["about", "About Us"],
];

export function Brand() {
  return (
    <a
      className="brand"
      href="#overview"
      aria-label="Mchengeti Security Services home"
    >
      <img src="/images/mchengeti-shield.png" alt="" width="32" height="40" />
      <span>
        <strong>{company.name.toUpperCase()}</strong>
        <small>SECURITY SERVICES</small>
      </span>
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("overview");

  const menuRef = useRef(null);

  useEffect(() => {
    const sections = [
      ...links.map(([id]) => document.getElementById(id)),
      document.getElementById("testimonials"),
      document.getElementById("enquiry"),
    ].filter(Boolean);
    function sync() {
      const line = Math.min(innerHeight * 0.42, 300);
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= line)
        .at(-1);
      setActive(current?.id || "overview");
    }
    const close = (e) => {
      if (
        e.key === "Escape" &&
        menuRef.current?.getAttribute("aria-expanded") === "true"
      ) {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Brand />
        <nav
          id="primary-nav"
          aria-label="Main navigation"
          className={open ? "main-nav is-open" : "main-nav"}
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="expansion" href="#harare" onClick={() => setOpen(false)}>
            Harare Expansion
          </a>
        </nav>
        <div className="header-actions">
          <a
            className="header-cta"
            href="#enquiry"
            onClick={() => setOpen(false)}
          >
            Get in Touch
          </a>
          <button
            ref={menuRef}
            id="menu-toggle"
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
