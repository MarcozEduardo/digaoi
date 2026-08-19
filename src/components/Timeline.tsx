import { TIMELINE } from "../data/greetings";
import Reveal from "./Reveal";

export default function Timeline() {
  return (
    <section id="historia" className="relative scroll-mt-20 border-y border-paper/10 bg-pine-950/50 py-20 lg:py-28">
      <div className="halftone pointer-events-none absolute inset-0 text-paper/[0.04]" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8">
        {/* coluna fixa */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-coral">
              <span className="inline-block h-px w-10 bg-coral" />
              02 · um pouco de história
            </p>
            <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-paper md:text-5xl lg:text-6xl">
              De <span className="text-outline-paper">“salve!”</span> a{" "}
              <span className="text-butter">“oi sumido”</span>.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-paper/70">
              O cumprimento já foi receita médica, grito de caça, disputa de inventores e torpedo
              de 160 caracteres. A linha do tempo do “oi” é, no fundo, a história de como a
              humanidade aprendeu a chegar junto.
            </p>
          </Reveal>

          <Reveal delay={140}>
            <figure className="mt-10 max-w-md border-2 border-butter bg-pine-800 p-6 shadow-[8px_8px_0_rgba(255,200,49,0.25)]">
              <blockquote className="font-display text-xl font-bold leading-snug text-paper md:text-2xl">
                <span className="text-azure">— “Ahoy!”</span>{" "}
                <span className="text-paper/50">Alexander Bell, ao telefone.</span>
                <br />
                <span className="text-butter">— “Hello!”</span>{" "}
                <span className="text-paper/50">Thomas Edison, na resposta.</span>
              </blockquote>
              <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/50">
                O mundo escolheu Edison. O “alô” agradece.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* linha do tempo */}
        <ol className="relative border-l-2 border-paper/15 pl-8 md:pl-12">
          {TIMELINE.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 60} className="relative pb-12 last:pb-0">
              <span
                className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center md:-left-[57px]"
                aria-hidden
              >
                <span className="absolute h-5 w-5 rounded-full border-2 border-butter bg-pine-950" />
                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
              </span>
              <span className="inline-block bg-coral px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-paper">
                {item.era}
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-paper md:text-3xl">
                {item.title}
              </h3>
              <p className="mt-2.5 max-w-lg leading-relaxed text-paper/70">{item.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
