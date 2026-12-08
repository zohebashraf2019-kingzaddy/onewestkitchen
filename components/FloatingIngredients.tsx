import type { IngredientKind } from "@/lib/types";

function Shape({ kind }: { kind: IngredientKind }) {
  switch (kind) {
    case "onion":
      return (
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="38" fill="none" stroke="#8e2f6f" strokeWidth="11" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#c77db4" strokeWidth="3" />
          <circle cx="50" cy="50" r="25" fill="none" stroke="#b05a98" strokeWidth="5" opacity="0.8" />
        </svg>
      );
    case "tomato":
      return (
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="#c62f22" />
          <circle cx="50" cy="50" r="37" fill="#ec5a3f" />
          {[0, 72, 144, 216, 288].map((a) => (
            <g key={a} transform={`rotate(${a} 50 50)`}>
              <path d="M50 50 L50 18" stroke="#c62f22" strokeWidth="4" />
              <ellipse cx="60" cy="32" rx="5" ry="8" fill="#f6cf7a" opacity="0.9" />
            </g>
          ))}
          <circle cx="50" cy="50" r="7" fill="#f28b6c" />
        </svg>
      );
    case "cilantro":
      return (
        <svg viewBox="0 0 100 100">
          <path d="M50 92 C 48 70, 50 55, 52 45" stroke="#2f6b2a" strokeWidth="3" fill="none" />
          <path
            d="M52 46 C 20 44, 14 22, 30 12 C 36 22, 44 14, 50 8 C 56 16, 64 10, 72 14 C 86 26, 78 46, 52 46 Z"
            fill="#4b9a3c"
          />
          <path d="M52 44 L 50 14 M52 40 L 32 20 M52 40 L 72 20" stroke="#2f6b2a" strokeWidth="1.6" fill="none" />
        </svg>
      );
    case "parsley":
      return (
        <svg viewBox="0 0 100 100">
          <path d="M50 95 L50 50" stroke="#2c6a2c" strokeWidth="3" />
          {[
            [50, 40],
            [33, 52],
            [67, 52],
            [40, 28],
            [60, 28],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="14" fill={i % 2 ? "#3f8f3a" : "#2f7d32"} />
          ))}
        </svg>
      );
    case "fry":
      return (
        <svg viewBox="0 0 100 100">
          <defs>
            <linearGradient id="fryg" x1="0" x2="1">
              <stop offset="0" stopColor="#f7d26a" />
              <stop offset="1" stopColor="#d7952a" />
            </linearGradient>
          </defs>
          <rect x="40" y="6" width="20" height="88" rx="5" fill="url(#fryg)" transform="rotate(18 50 50)" />
          <rect x="44" y="10" width="4" height="78" rx="2" fill="#fff3b0" opacity="0.5" transform="rotate(18 50 50)" />
        </svg>
      );
    case "sesame":
      return (
        <svg viewBox="0 0 100 100">
          <ellipse cx="50" cy="50" rx="18" ry="30" fill="#f3e2b3" />
          <ellipse cx="44" cy="42" rx="5" ry="12" fill="#fff8e0" opacity="0.8" />
        </svg>
      );
    case "pickle":
      return (
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="44" fill="#6c8a2f" />
          <circle cx="50" cy="50" r="35" fill="#b7c968" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} cx="50" cy="32" rx="3.5" ry="6" fill="#e9eab0" transform={`rotate(${a} 50 50)`} />
          ))}
        </svg>
      );
    case "pepper":
      return (
        <svg viewBox="0 0 100 100">
          <path d="M18 70 C 30 30, 70 20, 86 34" stroke="#c9261f" strokeWidth="16" fill="none" strokeLinecap="round" />
          <path d="M24 64 C 36 34, 66 27, 80 36" stroke="#ef5a3c" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case "pepper-corn":
      return (
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="22" fill="#24170f" />
          <circle cx="43" cy="43" r="6" fill="#5b4433" />
        </svg>
      );
    case "parmesan":
      return (
        <svg viewBox="0 0 100 100">
          <path d="M20 40 L55 18 L84 46 L64 80 L28 74 Z" fill="#f2e0ab" />
          <path d="M55 18 L84 46 L64 80" fill="none" stroke="#d9c27d" strokeWidth="3" />
        </svg>
      );
    default:
      return null;
  }
}

/** Positions around the food stage (percent of stage box), size in % of stage width, depth drives parallax + blur. */
const SPOTS = [
  { left: 4, top: 12, size: 11, depth: 1.6, blur: 0 },
  { left: 82, top: 6, size: 9, depth: 2.2, blur: 2 },
  { left: 88, top: 62, size: 12, depth: 1.2, blur: 0 },
  { left: 8, top: 72, size: 8, depth: 2.6, blur: 3 },
  { left: 46, top: -4, size: 7, depth: 3, blur: 4 },
  { left: 66, top: 86, size: 9, depth: 1.8, blur: 1 },
  { left: 26, top: 90, size: 6, depth: 2.8, blur: 3 },
];

export default function FloatingIngredients({ kinds }: { kinds: IngredientKind[] }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {kinds.slice(0, SPOTS.length).map((k, i) => {
        const s = SPOTS[i];
        return (
          <div
            key={`${k}-${i}`}
            className="hero-ing absolute"
            data-depth={s.depth}
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: `${s.size}%`, filter: s.blur ? `blur(${s.blur}px)` : undefined }}
          >
            <div className="ing-float drop-shadow-[0_18px_18px_rgba(0,0,0,0.35)]">
              <Shape kind={k} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
