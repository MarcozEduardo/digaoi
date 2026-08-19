import { useMemo, useState, type CSSProperties } from "react";
import { PARTICLE_WORDS, RANKS } from "../data/greetings";
import Reveal from "./Reveal";

interface Particle {
  id: number;
  left: number;
  word: string;
  spin: number;
  color: string;
}

const P_COLORS = ["text-butter", "text-coral", "text-azure", "text-leaf", "text-paper"];

let uid = 0;

export default function Trainer() {
  const [count, setCount] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [rings, setRings] = useState<number[]>([]);

  const { rank, next, progress } = useMemo(() => {
    let current = RANKS[0];
    for (const r of RANKS) if (count >= r.min) current = r;
    const idx = RANKS.indexOf(current);
    const nxt = idx + 1 < RANKS.length ? RANKS[idx + 1] : null;
    const prog = nxt ? Math.min(100, ((count - current.min) / (nxt.min - current.min)) * 100) : 100;
    return { rank: current, next: nxt, progress: prog };
  }, [count]);

  const sayOi = () => {
    setCount((c) => c + 1);
    const ringId = ++uid;
    setRings((r) => [...r, ringId]);
    window.setTimeout(() => setRings((r) => r.filter((x) => x !== ringId)), 750);

    const burst = 2 + Math.floor(Math.random() * 2);
    const fresh: Particle[] = Array.from({ length: burst }, () => ({
      id: ++uid,
      left: 15 + Math.random() * 70,
      word: PARTICLE_WORDS[Math.floor(Math.random() * PARTICLE_WORDS.length)],
      spin: -14 + Math.random() * 28,
      color: P_COLORS[Math.floor(Math.random() * P_COLORS.length)],
    }));
    setParticles((p) => [...p, ...fresh]);
    const ids = fresh.map((f) => f.id);
    window.setTimeout(() => setParticles((p) => p.filter((x) => !ids.includes(x.id))), 1150);
  };

  return (
    <section id="treino" className="relative scroll-mt-20 overflow-hidden border-t border-paper/10 bg-pine-950/60 py-20 lg:py-28">
      <div className="pointer-events-none absolute -right-28 top-10 h-96 w-96 rounded-full bg-butter/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-azure/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:px-8">
        {/* coluna texto + ranking */}
        <div>
          <Reveal>
            <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-coral">
              <span className="inline-block h-px w-10 bg-coral" />
              04 · academia do oi
            </p>
            <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-paper md:text-5xl lg:text-6xl">
              Quantos ois <span className="text-azure">cabem</span> num dia?
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-paper/70">
              Cientistas* concordam: cumprimentar mais faz o dia render. Treine aqui — cada clique
              envia um oi simbólico ao universo. Nenhum dado sai do seu navegador; só carinho.
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/35">
              *cientistas não foram consultados
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 max-w-md">
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/50">
                  seu posto atual
                </span>
                <span className="font-display text-lg font-extrabold text-butter">{rank.title}</span>
              </div>
              <div className="h-3 w-full border border-paper/25 bg-pine-900 p-[3px]">
                <div
                  className="h-full bg-gradient-to-r from-butter to-coral transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
                {next ? (
                  <>
                    faltam <span className="text-butter">{next.min - count}</span> ois para virar{" "}
                    <span className="text-paper/80">{next.title}</span>
                  </>
                ) : (
                  <span className="text-butter">ranking máximo alcançado — o universo saúda você</span>
                )}
              </p>

              <ul className="mt-6 flex flex-col gap-1.5">
                {RANKS.map((r) => {
                  const reached = count >= r.min;
                  const isCurrent = r.title === rank.title;
                  return (
                    <li
                      key={r.title}
                      className={`flex items-center justify-between border px-3 py-1.5 font-mono text-xs transition-all duration-300 ${
                        isCurrent
                          ? "border-butter bg-butter/10 text-butter"
                          : reached
                            ? "border-paper/15 text-paper/70"
                            : "border-paper/10 text-paper/35"
                      }`}
                    >
                      <span className="uppercase tracking-widest">{r.title}</span>
                      <span className="tabular-nums">{r.min}+</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* coluna contador */}
        <Reveal delay={200}>
          <div className="relative flex flex-col items-center py-6">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
              {rings.map((id) => (
                <span
                  key={id}
                  className="animate-sonar absolute h-56 w-56 rounded-full border-4 border-butter/70 md:h-72 md:w-72"
                />
              ))}
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-1/3 top-0 z-10" aria-hidden>
              {particles.map((p) => (
                <span
                  key={p.id}
                  className={`animate-rise absolute bottom-0 font-display text-xl font-extrabold ${p.color}`}
                  style={
                    {
                      left: `${p.left}%`,
                      "--spin": `${p.spin}deg`,
                    } as CSSProperties
                  }
                >
                  {p.word}
                </span>
              ))}
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/50">
              ois enviados hoje
            </span>
            <div
              className="select-none font-display text-[clamp(6rem,16vw,11rem)] font-extrabold leading-none tabular-nums text-paper transition-transform duration-150"
              style={{ transform: rings.length > 0 ? "scale(1.04)" : "scale(1)" }}
              aria-live="polite"
            >
              {count}
            </div>

            <button
              type="button"
              onClick={sayOi}
              className="btn-brutal group relative mt-8 inline-flex items-center gap-3 border-2 border-pine-950 bg-coral px-10 py-5 font-display text-2xl font-extrabold uppercase tracking-tight text-paper shadow-[8px_8px_0_#052018] [--shadow-color:#052018] hover:bg-butter hover:text-ink md:text-3xl"
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7 transition-transform duration-300 group-hover:-rotate-12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M7 11.5V6a1.5 1.5 0 0 1 3 0v5" />
                <path d="M10 11V4.5a1.5 1.5 0 0 1 3 0V11" />
                <path d="M13 11V6a1.5 1.5 0 0 1 3 0v7.5c0 3.5-2.5 6.5-6.5 6.5S4 17 4 13.5L3.2 10a1.3 1.3 0 0 1 2.4-1L7 11.5" />
              </svg>
              Dizer um oi!
            </button>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40">
              cada clique conta · o placar não zera (mas você pode fechar a aba)
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
