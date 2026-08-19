const BYE_WORDS = [
  "tchau!",
  "até logo",
  "adeus",
  "bye!",
  "au revoir",
  "chau",
  "さようなら",
  "hejdá",
  "khuda hafiz",
  "ciao!",
  "adeusinho",
  "vale!",
];

export default function Footer() {
  const items = [...BYE_WORDS, ...BYE_WORDS];

  return (
    <footer className="relative overflow-hidden border-t border-paper/15 bg-pine-950">
      <div className="halftone pointer-events-none absolute inset-0 text-paper/[0.04]" />

      <div className="marquee-group overflow-hidden border-b border-paper/10 py-3" aria-hidden>
        <div className="animate-marquee-reverse flex w-max items-center">
          {items.map((w, i) => (
            <span key={i} className="flex items-center whitespace-nowrap">
              <span className="px-5 font-mono text-xs uppercase tracking-[0.3em] text-paper/50">{w}</span>
              <span className="text-coral">✳</span>
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-16 lg:px-8">
        <a
          href="#topo"
          className="group inline-block font-display text-[clamp(4rem,14vw,11rem)] font-extrabold leading-[0.85] tracking-tight text-outline-paper transition-colors duration-300 hover:text-coral"
          title="Voltar ao topo e dizer oi de novo"
        >
          TCHAU!
        </a>

        <p className="max-w-md text-base leading-relaxed text-paper/65">
          Foi bom te ver por aqui. O dicionário fica aberto — volte sempre que precisar de um
          “oi” novo, uma desculpa para puxar conversa ou coragem para mandar aquele “oi sumido”.
        </p>

        <div className="flex w-full flex-col justify-between gap-6 border-t border-paper/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/40">
            OI! · dicionário afetivo de cumprimentos · feito à mão, sem algoritmos
          </p>
          <a
            href="#topo"
            className="btn-brutal inline-flex w-fit items-center gap-2 border-2 border-paper/40 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-paper shadow-[4px_4px_0_rgba(242,237,221,0.15)] [--shadow-color:rgba(242,237,221,0.15)] hover:bg-butter hover:text-ink"
          >
            dizer oi de novo
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 14V3M3.5 7.5 8 3l4.5 4.5" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
