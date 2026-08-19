import { MARQUEE_WORDS } from "../data/greetings";

function Band({
  reverse = false,
  bg = "bg-butter",
  text = "text-ink",
  rotate = "-rotate-2",
}: {
  reverse?: boolean;
  bg?: string;
  text?: string;
  rotate?: string;
}) {
  const items = [...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div
      className={`marquee-group absolute inset-x-[-4%] overflow-hidden border-y-4 border-pine-950 py-2.5 ${bg} ${text} ${rotate}`}
    >
      <div
        className={`flex w-max items-center ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {items.map((w, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-4 font-display text-2xl font-extrabold uppercase tracking-tight md:text-3xl">
              {w}
            </span>
            <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 opacity-70" fill="currentColor" aria-hidden>
              <path d="M10 0c.9 4.6 5.4 9.1 10 10-4.6.9-9.1 5.4-10 10-.9-4.6-5.4-9.1-10-10 4.6-.9 9.1-5.4 10-10Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Duas faixas de cumprimentos cruzadas em diagonal, como num cartaz. */
export default function Marquee() {
  return (
    <div className="relative z-20 -my-2 h-36 overflow-hidden md:h-40" aria-hidden>
      <Band bg="bg-coral" text="text-paper" rotate="rotate-[2.5deg] translate-y-9" reverse />
      <Band />
    </div>
  );
}
