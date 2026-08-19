import { useMemo, useState } from "react";
import { GREETINGS, REGIONS, type Greeting, type Region } from "../data/greetings";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

type Filter = "Todos" | Region;

const HEAD_STYLES = [
  "bg-butter text-ink",
  "bg-coral text-paper",
  "bg-azure text-ink",
  "bg-paper text-ink",
  "bg-leaf text-ink",
  "border border-paper/20 bg-pine-800 text-butter",
];

const REGION_TAG: Record<Region, string> = {
  Américas: "bg-butter text-ink",
  Europa: "bg-azure text-ink",
  Ásia: "bg-coral text-paper",
  África: "bg-leaf text-ink",
  Oceania: "bg-[#8ad4c0] text-ink",
  Inventados: "bg-tangerine text-ink",
};

function shuffleArr<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Card({ g, index, animKey }: { g: Greeting; index: number; animKey: string }) {
  const head = HEAD_STYLES[index % HEAD_STYLES.length];
  return (
    <article
      key={animKey}
      className="animate-pop group flex cursor-default flex-col border-2 border-pine-950/80 bg-pine-800 transition-all duration-300 hover:-translate-y-1.5 hover:-rotate-1 hover:border-butter hover:shadow-[10px_10px_0_rgba(255,200,49,0.28)]"
      style={{ animationDelay: `${Math.min(index, 12) * 35}ms` }}
    >
      <div className={`relative flex min-h-28 items-end overflow-hidden px-5 pb-4 pt-8 ${head}`}>
        <span className="halftone pointer-events-none absolute inset-0 opacity-[0.14]" aria-hidden />
        <h3 className="relative break-words font-display text-3xl font-extrabold leading-none tracking-tight md:text-[2rem]">
          {g.word}
        </h3>
        <span
          className={`absolute right-3 top-3 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] ${REGION_TAG[g.region]}`}
        >
          {g.region}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 px-5 py-4">
        <p className="font-display text-sm font-bold text-paper">
          {g.lang} <span className="font-body font-normal text-paper/50">· {g.place}</span>
        </p>
        <span className="w-fit border border-paper/25 px-2 py-0.5 font-mono text-xs text-butter">
          {g.pron}
        </span>
        <p className="text-sm leading-relaxed text-paper/70">{g.fact}</p>
      </div>
    </article>
  );
}

export default function Dictionary() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [seed, setSeed] = useState(0);

  const list = useMemo(() => {
    const base = filter === "Todos" ? GREETINGS : GREETINGS.filter((g) => g.region === filter);
    return seed === 0 ? base : shuffleArr(base);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, seed]);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { Todos: GREETINGS.length } as Record<Filter, number>;
    for (const r of REGIONS) c[r] = GREETINGS.filter((g) => g.region === r).length;
    return c;
  }, []);

  return (
    <section id="dicionario" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-pine-950/60 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHead
          kicker="01 · o dicionário"
          title={
            <>
              Trinta maneiras de{" "}
              <span className="text-butter">destravar</span> uma conversa.
            </>
          }
          text="Filtre por continente, embaralhe a ordem, decore dois ou três. Seu próximo “oi” pode muito bem sair em suaíli — e mudar a sua tarde."
          aside={
            <button
              type="button"
              onClick={() => setSeed((s) => s + 1)}
              className="btn-brutal inline-flex items-center gap-2.5 border-2 border-paper/60 px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-paper shadow-[5px_5px_0_rgba(242,237,221,0.2)] [--shadow-color:rgba(242,237,221,0.2)] hover:bg-paper hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 3h5v5" />
                <path d="M4 20 21 3" />
                <path d="M21 16v5h-5" />
                <path d="m15 15 6 6" />
                <path d="M4 4l5 5" />
              </svg>
              Embaralhar
            </button>
          }
        />

        <Reveal delay={80}>
          <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por região">
            {(["Todos", ...REGIONS] as Filter[]).map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setFilter(f);
                    setSeed(0);
                  }}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-widest transition-all duration-200 ${
                    active
                      ? "bg-butter font-bold text-ink shadow-[4px_4px_0_rgba(5,32,24,0.6)]"
                      : "border border-paper/25 text-paper/70 hover:border-butter hover:text-butter"
                  }`}
                >
                  {f}
                  <span className={`text-[10px] ${active ? "text-ink/60" : "text-paper/40"}`}>
                    {counts[f]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((g, i) => (
            <Card key={`${filter}-${seed}-${g.word}`} g={g} index={i} animKey={g.word} />
          ))}
        </div>

        <Reveal delay={100}>
          <p className="mt-10 border-l-4 border-coral pl-4 font-mono text-xs uppercase tracking-[0.2em] text-paper/50">
            {list.length} {list.length === 1 ? "oi catalogado" : "ois catalogados"} nesta região ·
            pronúncias aproximadas, carinho exato
          </p>
        </Reveal>
      </div>
    </section>
  );
}
