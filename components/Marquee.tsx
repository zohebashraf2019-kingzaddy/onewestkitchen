import { FlameIcon } from "./Icons";

const WORDS = ["Five-Star Flavor", "Packed To Go", "Seats Waiting Inside", "Proudly Serving the 775", "Beef Saltado", "Smash Burgers", "Philly Cheesesteaks", "Downtown Reno"];

export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="relative -rotate-1 overflow-hidden border-y-2 border-char bg-flame py-4 text-char" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-8">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8 display text-3xl md:text-5xl">
            {w}
            <FlameIcon className="h-6 w-6 text-burgundy md:h-8 md:w-8" />
          </span>
        ))}
      </div>
    </div>
  );
}
