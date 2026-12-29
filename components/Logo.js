import { logos } from "@/lib/logos";

/**
 * Brand mark. mode="brand" keeps the official colours; mode="mono" paints it
 * in the current text colour (used where the background is dark).
 */
export default function Logo({ name, size = 28, mode = "brand", className = "" }) {
  const logo = logos[name];
  if (!logo) return null;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={logo.viewBox}
      role="img"
      aria-label={logo.title}
    >
      {logo.paths.map((p, i) => (
        <path key={i} d={p.d} fill={mode === "mono" ? "currentColor" : p.fill} />
      ))}
    </svg>
  );
}
