import { useEffect, useState } from "react";

const LINKS = [
  { href: "#dicionario", label: "Dicionário" },
  { href: "#historia", label: "História" },
  { href: "#etiqueta", label: "Etiqueta" },
  { href: "#treino", label: "Treino" },
];

export default function TopBar() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const t = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const fmt = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(time);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-paper/15 bg-pine-900/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <a href="#topo" className="group flex items-baseline gap-1.5">
          <span className="font-display text-2xl font-extrabold leading-none tracking-tight text-butter transition-transform duration-300 group-hover:-rotate-6">
            OI!
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/60">
            dicionário afetivo
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Seções">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-paper/70 transition-colors duration-200 hover:bg-paper/10 hover:text-butter"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div
          className="flex items-center gap-2 border border-paper/20 px-3 py-1.5"
          title="Agora mesmo, no seu fuso"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
          </span>
          <span className="font-mono text-xs tabular-nums text-paper/80">{fmt}</span>
        </div>
      </div>
    </header>
  );
}
