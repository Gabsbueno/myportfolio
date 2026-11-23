import { useEffect, useRef, useState } from "react";

export function useTyped(words: string[], speed = 70, pause = 1400): string {
  const [text, setText] = useState("");
  useEffect(() => {
    let w = 0, i = 0, del = false;
    let t: number;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let d = del ? speed / 2 : speed;
      if (!del && i === word.length) { del = true; d = pause; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; d = 300; }
      t = window.setTimeout(tick, d);
    };
    tick();
    return () => clearTimeout(t);
  }, [words, speed, pause]);
  return text;
}

export function useInView<T extends HTMLElement>(once = true) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); if (once) io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [once]);
  return [ref, seen] as const;
}

export function useCountUp(target: number, run: boolean, ms = 1400): number {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    let raf: number;
    const step = (now: number) => {
      const p = Math.min((now - start) / ms, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run, ms]);
  return n;
}

export function useScrollProgress(): number {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => { const h = document.documentElement; setP(h.scrollTop / (h.scrollHeight - h.clientHeight || 1)); };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return p;
}
