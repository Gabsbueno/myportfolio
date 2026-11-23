import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { also, dict, jobMeta, links, metricMeta, projects, techs, type Lang, type Project } from "./data";
import { useCountUp, useInView, useScrollProgress, useTyped } from "./hooks";

const LANGS: Lang[] = ["pt", "en", "es"];
const initialLang = (): Lang => {
  try { const s = localStorage.getItem("lang") as Lang | null; if (s && LANGS.includes(s)) return s; } catch { /* ignore */ }
  const n = navigator.language.slice(0, 2);
  return n === "es" ? "es" : n === "en" ? "en" : "pt";
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <section id={id} ref={ref} className={`sec ${seen ? "in" : ""}`}>
      <h2 className="sec-title">{title}</h2>
      {children}
    </section>
  );
}

function Progress() {
  const p = useScrollProgress();
  return <div className="progress" style={{ transform: `scaleX(${p})` }} />;
}

function Counter({ p, v, s, label }: { p: string; v: number; s: string; label: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const n = useCountUp(v, seen);
  return (
    <div ref={ref} className="metric">
      <strong>{p}{n}{s}</strong>
      <span>{label}</span>
    </div>
  );
}

function Orbit({ title, hint }: { title: string; hint: string }) {
  const ref = useRef<HTMLElement>(null);
  const [scrollRot, setScrollRot] = useState(0);
  const [offset, setOffset] = useState(0);
  const drag = useRef<{ x: number; o: number; moved: boolean } | null>(null);
  const raf = useRef(0);
  const n = techs.length, step = 360 / n;
  useEffect(() => {
    let queued = false;
    const f = () => {
      queued = false;
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      setScrollRot(-Math.min(Math.max((vh - r.top) / (vh + r.height), 0), 1) * 540);
    };
    const on = () => { if (!queued) { queued = true; requestAnimationFrame(f); } };
    f();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf.current); };
  }, []);
  const rot = scrollRot + offset;
  const active = ((Math.round(-rot / step) % n) + n) % n;
  const cur = techs[active];
  const focusOn = (i: number) => {
    const from = offset, delta = ((((-i * step - scrollRot) - from) % 360) + 540) % 360 - 180, t0 = performance.now();
    const go = (t: number) => {
      const k = Math.min((t - t0) / 450, 1);
      setOffset(from + delta * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf.current = requestAnimationFrame(go);
    };
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(go);
  };
  const down = (e: PointerEvent<HTMLDivElement>) => { cancelAnimationFrame(raf.current); drag.current = { x: e.clientX, o: offset, moved: false }; };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) { d.moved = true; e.currentTarget.setPointerCapture(e.pointerId); }
    if (d.moved) setOffset(d.o + dx * 0.6);
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current; drag.current = null;
    if (d && !d.moved) { const i = (e.target as HTMLElement).closest<HTMLElement>("[data-i]")?.dataset.i; if (i) focusOn(Number(i)); }
  };
  return (
    <section id="tech" ref={ref} className="orbit">
      <div className="orbit-stick">
        <h2 className="sec-title">{title}</h2>
        <div className="ring-wrap" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { drag.current = null; }}>
          <div className="ring" style={{ transform: `rotate(${rot}deg)` }}>
            {techs.map((t, i) => {
              const a = i * step;
              return (
                <div key={t.name} data-i={i} className={`tech ${i === active ? "on" : ""}`}
                  style={{ transform: `rotate(${a}deg) translateY(calc(var(--R) * -1)) rotate(${-a - rot}deg)` }}>
                  <Icon t={t} />
                </div>
              );
            })}
          </div>
          <div className="center" key={cur.name}>
            <div className="big"><Icon t={cur} /></div>
            <strong>{cur.name}</strong>
          </div>
        </div>
        <p className="hint">{hint}</p>
        <p className="also">{also}</p>
      </div>
    </section>
  );
}

function Icon({ t }: { t: { name: string; icon?: string } }) {
  const [bad, setBad] = useState(false);
  return t.icon && !bad
    ? <img src={t.icon} alt={t.name} loading="lazy" onError={() => setBad(true)} />
    : <b>{t.name === "IA" ? "IA" : t.name.slice(0, 2)}</b>;
}

function Card({ p, desc, labels }: { p: Project; desc: string; labels: { open: string; soon: string; local: string } }) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const reset = (e: MouseEvent<HTMLElement>) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };
  const Tag = p.url ? "a" : "div";
  return (
    <Tag className="card" onMouseMove={onMove} onMouseLeave={reset} {...(p.url ? { href: p.url, target: "_blank", rel: "noreferrer" } : {})}>
      <div className="thumb">
        {p.img ? <img src={p.img} alt={p.name} loading="lazy" onError={(e) => (e.currentTarget.style.display = "none")} /> : null}
        <span>{p.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
      </div>
      <h3>{p.name}</h3>
      <p>{desc}</p>
      <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      <small>{p.url ? (p.url === links.erp ? labels.local : labels.open) : labels.soon}</small>
    </Tag>
  );
}

function Bar({ name, level, v }: { name: string; level: string; v: number }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="bar">
      <div><b>{name}</b><span>{level}</span></div>
      <i><u style={{ width: seen ? `${v}%` : "0%" }} /></i>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const c = dict[lang];
  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    try { localStorage.setItem("lang", lang); } catch { /* ignore */ }
  }, [lang]);
  const typed = useTyped(c.roles);
    const [photoOk, setPhotoOk] = useState(true);
  const onHero = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const s = e.currentTarget.style;
    s.setProperty("--x", `${e.clientX - r.left}px`); s.setProperty("--y", `${e.clientY - r.top}px`);
    s.setProperty("--px", `${(e.clientX - r.left) / r.width - 0.5}`); s.setProperty("--py", `${(e.clientY - r.top) / r.height - 0.5}`);
  };
  const ids = ["about", "experience", "tech", "projects", "contact"];

  return (
    <>
      <Progress />
      <header className="top">
        <a href="#top" className="brand">Gabriel Bueno</a>
        <nav>{c.nav.map((n, i) => <a key={n} href={`#${ids[i]}`}>{n}</a>)}</nav>
        <div className="lang" role="group" aria-label="Language">
          {LANGS.map((l) => <button key={l} aria-pressed={l === lang} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
        </div>
      </header>

      <main id="top">
        <section className="hero" onMouseMove={onHero}>
          <div className="grid" aria-hidden />
          <div className="hero-copy">
            <p className="hello">{c.hello}</p>
            <h1>{c.h1.map((l) => <span key={l}>{l}<br /></span>)}</h1>
            <p className="role"><span>{typed}</span><i className="caret" /></p>
            <p className="lead">{c.lead}</p>
            <div className="cta">
              <a className="btn primary" href="#projects">{c.cta[0]}</a>
              <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">{c.cta[1]}</a>
            </div>
          </div>
          <div className="photo">
            {photoOk ? <img src="/img/profile.png" alt="Gabriel Bueno" onError={() => setPhotoOk(false)} /> : <span>GB</span>}
          </div>
        </section>

        <Section id="about" title={c.aboutT}>
          <div className="about">{c.about.map((p) => <p key={p}>{p}</p>)}</div>
          <div className="sol">{c.sol.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </Section>

        <Section id="experience" title={c.expT}>
          <ol className="timeline">
            {jobMeta.map((j, i) => (
              <li key={j.company}>
                <div className="when">{j.period}</div>
                <h3>{c.jobs[i][0]} <em>· {j.company}</em></h3>
                <ul>{c.jobs[i].slice(1).map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
          <div className="metrics">{metricMeta.map((m, i) => <Counter key={i} {...m} label={c.metrics[i]} />)}</div>
        </Section>
      </main>

      <Orbit title={c.techT} hint={c.techHint} />

      <main>
        <Section id="projects" title={c.projT}>
          <div className="cards">{projects.map((p, i) => <Card key={p.name} p={p} desc={c.projects[i]} labels={c} />)}</div>
        </Section>

        <Section id="edu" title={c.eduT}>
          <div className="edu">
            <ul>{c.edu.map((e) => <li key={e}>{e}</li>)}</ul>
            <div>{c.langs.map(([n, l, v]) => <Bar key={n} name={n} level={l} v={v} />)}</div>
          </div>
        </Section>

        <Section id="contact" title={c.contactT}>
          <p className="lead">{c.contactLead}</p>
          <div className="cta">
            <a className="btn primary" href={links.email}>gabsbueno555@gmail.com</a>
            <a className="btn" href={links.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
            <a className="btn" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </Section>
      </main>
      <footer>© 2026 Gabriel Bueno</footer>
    </>
  );
}
