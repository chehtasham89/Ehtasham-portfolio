"use client";
import { useRef, useState } from "react";
import Icon from "./Icon";

/**
 * A project laid out like a magazine feature spread. Hovering the framed
 * screen scrolls through the whole website; scroll time follows the image
 * height so every site moves at the same pace.
 */
export default function ProjectCard({ project, index, total }) {
  const [dur, setDur] = useState(8);
  const imgRef = useRef(null);
  const num = String(index + 1).padStart(2, "0");

  const measure = () => {
    const img = imgRef.current;
    if (!img) return;
    const travel = Math.max(img.clientHeight - img.parentElement.clientHeight, 0);
    setDur(Math.min(Math.max(travel / 450, 4), 16));
  };

  return (
    <article className={`spread reveal ${index % 2 ? "spread--flip" : ""}`}>
      <div className="spread__text">
        <p className="kicker">Feature No. {num}</p>
        <h3>{project.title}</h3>
        <p className="spread__meta">
          {project.category} <i /> {project.location}
        </p>
        <p className="spread__desc dropcap">{project.desc}</p>
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="spread__link">
          Visit the live site <Icon name="arrow" size={18} />
        </a>
      </div>
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="spread__frame" onMouseEnter={measure} tabIndex={-1} aria-hidden="true">
        <span className="bar"><i /><i /><i /><small>{project.domain}</small></span>
        <span className="spread__screen" style={{ "--dur": `${dur}s` }}>
          <img ref={imgRef} src={project.image} alt="" loading="lazy" onLoad={measure} />
        </span>
      </a>
      <span className="spread__folio">{num} / {String(total).padStart(2, "0")}</span>
    </article>
  );
}
