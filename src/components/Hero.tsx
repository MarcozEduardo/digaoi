import { useEffect, useState, type CSSProperties } from "react";
import { FLOATING_WORDS, HERO_WORDS, WORLD_CLOCKS } from "../data/greetings";
import { useScramble } from "../hooks/useScramble";

const FLOAT_SPOTS = [
  { top: "18%", left: "6%", size: "text-3xl", dur: "8s", r: "-8deg" },
  { top: "30%", left: "82%", size: "text-4xl", dur: "11s", r: "6deg" },
  { top: "58%", left: "88%", size: "text-2xl", dur: "9s", r: "-4deg" },
  { top: "70%", left: "4%", size: "text-5xl", dur: "12s", r: "10deg" },
  { top: "12%", left: "60%", size: "text-2xl", dur: "10s", r: "4deg" },
  { top: "80%", left: "70%", size: "text-3xl", dur: "13s", r: "-12deg" },
  { top: "44%", left: "2%", size: "text-2xl", dur: "10s", r: "8deg" },
  { top: "24%", left: "38%", size: "text-xl", dur: "14s", r: "-6deg" },
];

const LETTER_COLOR = ["text-butter", "text-coral", "text-outline-paper"];

function SpinBadge() {
  return (
    <div className="pointer-events-none absolute right-[6%] top-[24%] hidden h-36 w-36 lg:block xl:h-44 xl:w-44">
      <svg viewBox="0 0 120 120" className="animate-spin-slower h-full w-full">
        <defs>
          <path id="circ" d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-paper/80 font-mono text-[9.5px] uppercase tracking-[0.32em]">
          <textPath href="#circ">diga oi · say hello · dis bonjour · saluton ·</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-butter" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M7 11.5V6a1.5 1.5 0 0 1 3 0v5" strokeLinecap="round" />
          <path d="M10 11V4.5a1.5 1.5 0 0 1 3 0V11" strokeLinecap="round" />
          <path d="M13 11V6a1.5 1.5 0 0 1 3 0v7.5c0 3.5-2.5 6.5-6.5 6.5S4 17 4 13.5L3.2 10a1.3 1.3 0 0 1 2.4-1L7 11.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function WorldClockStrip() {
  const [now, setNow] = useState(() => new Date());
  const [spot, setSpot] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    const s = window.setInterval(() => setSpot((v) => (v + 1) % WORLD_CLOCKS.length), 4000);
    return () => {
      window.clearInterval(t);
      window.clearInterval(s);
    };
  }, []);

  return (
    <div className="relative z-10 border-t border-paper/15">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-x-auto px-0 sm:grid-cols-3 lg:grid-cols-6">
        {WORLD_CLOCKS.map((c, i) => {
          const time = new Intl.DateTimeFormat("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: c.tz,
          }).format(now);
          const active = i === spot;
          return (
            <div
              key={c.city}
              className={`flex flex-col gap-0.5 border-l border-paper/10 px-4 py-3 transition-colors duration-500 first:border-l-0 ${
                active ? "bg-paper/10" : ""
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
                {c.city}
              </span>
              <span
                className={`font-display text-xl font-bold tabular-nums leading-none transition-colors duration-500 ${
                  active ? "text-butter" : "text-paper/85"
                }`}
              >
                {time}
              </span>
              <span
                className={`truncate text-xs transition-colors duration-500 ${
                  active ? "text-coral" : "text-paper/45"
                }`}
              >
                {c.greet}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Hero() {
  const word = useScramble(HERO_WORDS, 2600);

  return (
    <section id="topo" className="relative flex min-h-screen flex-col overflow-hidden pt-16">
      {/* fundo em camadas */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#10402f_0%,#0a2e22_55%,#052018_100%)]" />
      <div className="halftone pointer-events-none absolute inset-0 text-paper/[0.05]" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-pine-700/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-24 h-80 w-80 rounded-full bg-coral/10 blur-3xl" />

      {/* palavras flutuantes */}
      {FLOAT_SPOTS.map((s, i) => (
        <span
          key={FLOATING_WORDS[i % FLOATING_WORDS.length] + i}
          aria-hidden
          className={`animate-drift text-outline-paper pointer-events-none absolute select-none font-display font-extrabold uppercase opacity-[0.13] ${s.size}`}
          style={
            {
              top: s.top,
              left: s.left,
              "--dur": s.dur,
              "--r": s.r,
              animationDelay: `${i * 0.7}s`,
            } as CSSProperties
          }
        >
          {FLOATING_WORDS[i % FLOATING_WORDS.length]}
        </span>
      ))}

      <SpinBadge />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-14 pt-10 lg:px-8">
        <p className="mb-6 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/60">
          <span className="inline-block h-2 w-2 rotate-45 bg-coral" />
          dicionário afetivo de cumprimentos
          <span className="hidden text-paper/30 sm:inline">·</span>
          <span className="text-butter">edição viva</span>
        </p>

        <h1
          aria-label="Oi! — um cumprimento que muda de idioma"
          className="font-display text-[clamp(4.5rem,19vw,16rem)] font-extrabold leading-[0.85] tracking-tight"
        >
          {word.split("").map((ch, i) => (
            <span
              key={i}
              className={`inline-block ${LETTER_COLOR[Math.min(i, 2)]}`}
              style={{ transitionDelay: `${i * 20}ms` }}
            >
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
          <span className="animate-caret text-paper/70" aria-hidden>
            _
          </span>
        </h1>

        <div className="mt-10 flex max-w-xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-md text-base leading-relaxed text-paper/80 lg:text-lg">
            Todo grande encontro começa com duas letras. O{" "}
            <em className="font-display font-bold not-italic text-butter">“oi”</em> é a menor porta
            do mundo — abre conversas, amizades, negócios e reconciliações. Este é um pequeno museu
            vivo do cumprimento: trinta maneiras de dizer oi, de Tóquio a Fiji.
          </p>

          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href="#dicionario"
              className="btn-brutal inline-flex items-center gap-2 bg-butter px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-ink shadow-[6px_6px_0_#052018] [--shadow-color:#052018]"
            >
              Explorar o dicionário
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#treino"
              className="btn-brutal inline-flex items-center gap-2 border-2 border-paper/70 px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-paper transition-colors hover:bg-paper hover:text-ink shadow-[6px_6px_0_rgba(242,237,221,0.25)] [--shadow-color:rgba(242,237,221,0.25)]"
            >
              Treinar meu oi
            </a>
          </div>
        </div>
      </div>

      <WorldClockStrip />
    </section>
  );
}
