import { DONT_LIST, DO_LIST } from "../data/greetings";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-leaf" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-coral" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export default function Etiquette() {
  return (
    <section id="etiqueta" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHead
          kicker="03 · etiqueta básica"
          title={
            <>
              Como dar um oi <span className="text-coral">de respeito</span>.
            </>
          }
          text="O “oi” é simples, mas tem protocolo. Um manual rápido para não desperdiçar nem uma letra — porque oi mal dado é conversa perdida."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal delay={60}>
            <div className="flex h-full flex-col border-2 border-pine-950 bg-pine-800 shadow-[8px_8px_0_rgba(116,196,124,0.3)]">
              <div className="flex items-center justify-between border-b-2 border-pine-950 bg-leaf px-6 py-4">
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
                  Sempre
                </h3>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-ink/60">
                  regra nº 1 em diante
                </span>
              </div>
              <ul className="flex flex-col gap-5 p-6">
                {DO_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-paper/85">
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="flex h-full flex-col border-2 border-pine-950 bg-pine-800 shadow-[8px_8px_0_rgba(255,98,66,0.3)]">
              <div className="flex items-center justify-between border-b-2 border-pine-950 bg-coral px-6 py-4">
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-paper">
                  Nunca
                </h3>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-paper/70">
                  sob hipótese alguma
                </span>
              </div>
              <ul className="flex flex-col gap-5 p-6">
                {DONT_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-paper/85">
                    <CrossIcon />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
