"use client";
import { useEffect, useRef } from "react";
import Logo from "./Logo";

/* One shared scroll-velocity value for every marquee on the page. */
let velocity = 0;
let direction = 1;
let listening = false;
function listen() {
  if (listening) return;
  listening = true;
  let last = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      const d = y - last;
      if (d !== 0) direction = d > 0 ? 1 : -1;
      velocity = Math.min(Math.abs(d), 120);
      last = y;
    },
    { passive: true }
  );
}

/**
 * Infinite marquee driven by requestAnimationFrame: it drifts on its own, speeds
 * up and skews with scroll speed, flips direction with scroll direction, and
 * slows down while hovered.
 */
export default function Marquee({ items, speed = 0.6, reverse = false }) {
  const track = useRef(null);
  const hover = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    listen();
    const el = track.current;
    let x = 0;
    let boost = 0;
    let raf;
    const base = reverse ? -1 : 1;

    const loop = () => {
      boost += (velocity * 0.12 - boost) * 0.08; // ease toward current scroll speed
      velocity *= 0.9;
      const s = (hover.current ? speed * 0.25 : speed) + boost;
      x -= s * base * direction;
      const half = el.scrollWidth / 2;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      const skew = Math.max(Math.min(boost * base * direction * -1.2, 10), -10);
      el.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [speed, reverse]);

  // one group wide enough to cover the screen, rendered twice for a seamless loop
  const group = [...items, ...items, ...items];

  return (
    <div
      className="band"
      onMouseEnter={() => (hover.current = true)}
      onMouseLeave={() => (hover.current = false)}
      aria-hidden="true"
    >
      <div className="band__track" ref={track}>
        {[0, 1].map((copy) =>
          group.map((t, i) => (
            <span key={`${copy}-${i}`} className={"band__item"}>
              {typeof t === "object" && t.logo && (
                <span className="band__logo">
                  <Logo name={t.logo} size={40} />
                </span>
              )}
              <span className="band__name">{typeof t === "object" ? t.name : t}</span>
              <svg className="band__star" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
              </svg>
            </span>
          ))
        )}
      </div>
    </div>
  );
}
