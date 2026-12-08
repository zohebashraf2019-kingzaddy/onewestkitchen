export default function SectionHeading({
  eyebrow,
  lines,
  className = "",
  align = "left",
  tone = "light",
}: {
  eyebrow?: string;
  lines: string[];
  className?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  return (
    <div className={`${align === "center" ? "text-center" : ""} ${className}`}>
      {eyebrow && <p className={`rv eyebrow mb-5 ${tone === "light" ? "text-flame" : "text-burnt"}`}>{eyebrow}</p>}
      <h2 className={`display text-6xl sm:text-7xl lg:text-[8.5rem] ${tone === "light" ? "text-offwhite" : "text-char"}`}>
        {lines.map((l, i) => (
          <span key={l} className="block overflow-hidden pb-1">
            <span className={`rv-line block ${i % 2 === 1 ? "text-flame" : ""}`}>{l}</span>
          </span>
        ))}
      </h2>
    </div>
  );
}
