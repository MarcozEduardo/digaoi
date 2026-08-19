import { useEffect, useRef, useState } from "react";

const CHARSET = "ÁÉÍÓÚÃÕÔÇAEIOUBCDLMNPRSTVX!*?#";

/**
 * Alterna entre palavras com um efeito de "decodificação":
 * letras aleatórias vão assentando da esquerda para a direita.
 */
export function useScramble(words: string[], holdMs = 2400): string {
  const [display, setDisplay] = useState(words[0]);
  const indexRef = useRef(0);
  const scrambleTimer = useRef<number | null>(null);

  useEffect(() => {
    let alive = true;

    const scrambleTo = (target: string) => {
      if (scrambleTimer.current) window.clearInterval(scrambleTimer.current);
      const totalFrames = Math.max(10, target.length * 4);
      let frame = 0;

      scrambleTimer.current = window.setInterval(() => {
        if (!alive) return;
        frame += 1;
        const settled = Math.floor((frame / totalFrames) * target.length);
        let out = "";
        for (let i = 0; i < target.length; i += 1) {
          if (i < settled) {
            out += target[i];
          } else if (target[i] === " ") {
            out += " ";
          } else {
            out += CHARSET[Math.floor(Math.random() * CHARSET.length)];
          }
        }
        setDisplay(out);
        if (frame >= totalFrames) {
          setDisplay(target);
          if (scrambleTimer.current) window.clearInterval(scrambleTimer.current);
        }
      }, 38);
    };

    const cycle = window.setInterval(() => {
      indexRef.current = (indexRef.current + 1) % words.length;
      scrambleTo(words[indexRef.current]);
    }, holdMs);

    return () => {
      alive = false;
      window.clearInterval(cycle);
      if (scrambleTimer.current) window.clearInterval(scrambleTimer.current);
    };
  }, [words, holdMs]);

  return display;
}
