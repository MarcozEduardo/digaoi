import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionHeadProps {
  kicker: string;
  title: ReactNode;
  text?: string;
  aside?: ReactNode;
}

export default function SectionHead({ kicker, title, text, aside }: SectionHeadProps) {
  return (
    <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
      <Reveal>
        <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-coral">
          <span className="inline-block h-px w-10 bg-coral" />
          {kicker}
        </p>
        <h2 className="max-w-2xl font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-paper md:text-5xl lg:text-6xl">
          {title}
        </h2>
        {text && <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/70">{text}</p>}
      </Reveal>
      {aside && <Reveal delay={120} className="shrink-0">{aside}</Reveal>}
    </div>
  );
}
