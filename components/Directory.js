"use client";
import { useState } from "react";
import Logo from "./Logo";

/* Platform index: hover or focus a name on the left to bring it into the panel on the right. */
export default function Directory({ items }) {
  const [active, setActive] = useState(0);
  const cur = items[active];
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="dirx reveal">
      <ol className="dirx__list">
        {items.map((p, i) => (
          <li key={p.name}>
            <button
              type="button"
              className={`dirx__item${i === active ? " is-active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
            >
              <span className="dirx__n">{pad(i + 1)}</span>
              <span className="dirx__logo"><Logo name={p.logo} size={24} /></span>
              <span className="dirx__name">{p.name}</span>
              <span className="dirx__bar" aria-hidden="true" />
            </button>
            <p className="dirx__mdesc">{p.desc}</p>
          </li>
        ))}
      </ol>

      <div className="dirx__panel" aria-live="polite">
        <span className="dirx__ghost" aria-hidden="true">{pad(active + 1)}</span>
        <div className="dirx__body" key={cur.name}>
          <span className="dirx__big"><Logo name={cur.logo} size={64} /></span>
          <p className="dirx__count">{pad(active + 1)} / {pad(items.length)}</p>
          <h3 className="dirx__title">{cur.name}</h3>
          <p className="dirx__desc">{cur.desc}</p>
          <ul className="dirx__tags">
            {cur.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="dirx__dots" aria-hidden="true">
          {items.map((p, i) => (
            <i key={p.name} className={i === active ? "is-on" : ""} />
          ))}
        </div>
      </div>
    </div>
  );
}
