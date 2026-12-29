"use client";
import { useEffect, useRef } from "react";

/**
 * All page motion lives here so page.js can stay a server component.
 *  .reveal        fades up when visible (grids get a staggered delay)
 *  .title         words rise out of a mask when visible
 *  [data-count]   counts up from 0 when visible
 *  .cover         scroll + mouse parallax (--cp, --cx, --cy)
 *  .nav           hides on scroll down, returns on scroll up
 *  desktop only:  cursor ring, magnetic buttons, 3D tilt on cards
 */
const STAGGER = ".expert__grid > li, .idx__grid > .tile, .made > li, .qa > div, .career__row, .tools li";

function splitWords(el) {
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.append(part);
          const outer = document.createElement("span");
          const inner = document.createElement("span");
          outer.className = "wd";
          inner.textContent = part;
          inner.style.setProperty("--i", i++);
          outer.append(inner);
          frag.append(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1) {
        walk(child);
      }
    });
  };
  walk(el);
  el.classList.add("split");
}

const KEYWORDS = /^(WordPress|Wix|Squarespace|Shopify|WooCommerce|GoHighLevel|Claude|Cursor|GitHub|Copilot|AI|Next|Key|Technologies)$/;

/* Wrap each word of a .scrub paragraph so it can light up with scroll. */
function splitScrub(el) {
  [...el.childNodes].forEach((child) => {
    if (child.nodeType !== 3) return;
    const frag = document.createDocumentFragment();
    child.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) return frag.append(part);
      const w = document.createElement("span");
      w.className = KEYWORDS.test(part.replace(/[^A-Za-z]/g, "")) ? "w kw" : "w";
      w.textContent = part;
      frag.append(w);
    });
    child.replaceWith(frag);
  });
}

function countUp(el) {
  const end = +el.dataset.count;
  const t0 = performance.now();
  const tick = (t) => {
    const p = Math.min((t - t0) / 1400, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default function Effects() {
  const bar = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups = [];

    /* ---- reveal, split titles, counters ---- */
    document.querySelectorAll(STAGGER).forEach((el) => {
      if (!el.classList.contains("reveal")) return;
      const idx = [...el.parentElement.children].indexOf(el);
      el.style.setProperty("--d", `${(idx % 4) * 110}ms`);
    });
    if (!reduced) document.querySelectorAll(".title").forEach(splitWords);
    const scrubs = reduced ? [] : [...document.querySelectorAll(".scrub")].map((el) => {
      splitScrub(el);
      return [el, [...el.querySelectorAll(".w")]];
    });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          el.classList.add("in");
          if (el.dataset.count && !reduced) countUp(el);
          // drop the stagger once revealed so hover transitions are instant
          if (el.style.getPropertyValue("--d")) setTimeout(() => el.style.removeProperty("--d"), 1600);
          io.unobserve(el);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal, .title, .spread, [data-count]").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    /* ---- scroll: progress bar, cover parallax, nav hide ---- */
    const cover = document.querySelector(".cover");
    const nav = document.querySelector(".nav");
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const vh = window.innerHeight;
      scrubs.forEach(([el, words]) => {
        const r = el.getBoundingClientRect();
        const p = (vh * 0.85 - r.top) / (r.height + vh * 0.4);
        words.forEach((w, i) => w.classList.toggle("lit", p * words.length > i));
      });
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (cover && !reduced) {
        const p = Math.min(Math.max(y / cover.offsetHeight, 0), 1);
        cover.style.setProperty("--cp", p.toFixed(4));
      }
      if (nav) {
        const locked = document.body.style.overflow === "hidden";
        nav.classList.toggle("is-hidden", !locked && y > 400 && y > lastY + 2);
        if (y < lastY - 2 || y < 400) nav.classList.remove("is-hidden");
      }
      lastY = y;
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });

    if (!fine || reduced) return () => cleanups.forEach((f) => f());

    /* ---- desktop: cover mouse parallax ---- */
    if (cover) {
      const move = (e) => {
        const r = cover.getBoundingClientRect();
        cover.style.setProperty("--cx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        cover.style.setProperty("--cy", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      };
      cover.addEventListener("pointermove", move);
      cleanups.push(() => cover.removeEventListener("pointermove", move));
    }

    /* ---- desktop: cursor ring ---- */
    const dot = ring.current;
    if (dot) {
      let x = -100, y = -100, cx = -100, cy = -100, raf;
      const loop = () => {
        cx += (x - cx) * 0.18;
        cy += (y - cy) * 0.18;
        dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        raf = requestAnimationFrame(loop);
      };
      const move = (e) => {
        x = e.clientX;
        y = e.clientY;
        dot.classList.add("is-on");
        const hit = e.target.closest?.("a, button, .tile, .spread__frame, .dirx__item, label");
        dot.classList.toggle("is-big", !!hit);
        dot.classList.toggle("is-view", !!e.target.closest?.(".spread__frame"));
      };
      const leave = () => dot.classList.remove("is-on");
      window.addEventListener("pointermove", move);
      document.addEventListener("pointerleave", leave);
      raf = requestAnimationFrame(loop);
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerleave", leave);
      });
    }

    /* ---- desktop: magnetic buttons ---- */
    document.querySelectorAll(".btn, .tile__go, .barcode, .nav__logo").forEach((el) => {
      const move = (e) => {
        const r = el.getBoundingClientRect();
        const mx = (e.clientX - r.left - r.width / 2) * 0.28;
        const my = (e.clientY - r.top - r.height / 2) * 0.28;
        el.style.translate = `${mx}px ${my}px`;
      };
      const leave = () => (el.style.translate = "");
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });

    /* ---- desktop: spotlight that follows the mouse inside expertise cards ---- */
    document.querySelectorAll(".expert__grid > li").forEach((el) => {
      const move = (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--gx", `${e.clientX - r.left}px`);
        el.style.setProperty("--gy", `${e.clientY - r.top}px`);
      };
      el.addEventListener("pointermove", move);
      cleanups.push(() => el.removeEventListener("pointermove", move));
    });

    /* ---- desktop: 3D tilt + glare ---- */
    document.querySelectorAll(".tile, .spread__frame, .dirx__panel").forEach((el) => {
      const power = el.classList.contains("tile") ? 7 : 4;
      const move = (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--rx", `${(0.5 - py) * power}deg`);
        el.style.setProperty("--ry", `${(px - 0.5) * power}deg`);
        el.style.setProperty("--gx", `${px * 100}%`);
        el.style.setProperty("--gy", `${py * 100}%`);
        el.classList.add("is-tilt");
      };
      const leave = () => {
        el.classList.remove("is-tilt");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });

    return () => cleanups.forEach((f) => f());
  }, []);

  return (
    <>
      <div className="progress" aria-hidden="true"><span ref={bar} /></div>
      <div className="cursor" ref={ring} aria-hidden="true"><span>View</span></div>
    </>
  );
}
