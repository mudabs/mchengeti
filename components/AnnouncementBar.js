"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

// Bump the key when the message changes, so people who closed the old one
// see the new one.
const KEY = "mchengeti-announcement-harare";

export default function AnnouncementBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "closed") setHidden(true);
    } catch {}
  }, []);

  if (hidden) return null;

  function close() {
    setHidden(true);
    try {
      localStorage.setItem(KEY, "closed");
    } catch {}
  }

  return (
    <aside className="announcement" aria-label="Announcement">
      <div className="container announcement-inner">
        <p>
          <span className="announcement-tag">Coming soon</span>
          <span>
            Mchengeti is expanding to <strong>Harare</strong>.
          </span>
          <a href="#enquiry">
            Register your interest <ArrowUpRight size={15} />
          </a>
        </p>
        <button
          type="button"
          onClick={close}
          aria-label="Close announcement"
        >
          <X size={17} />
        </button>
      </div>
    </aside>
  );
}
