import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { profile, roles, results, projects, experience, education, type Role } from "@/content";
import "@/portfolio.css";
import ThemeSearch from "@/themes/ThemeSearch";
import ThemedView, { themeVars } from "@/themes/ThemedView";
import { useTheme } from "@/themes/useTheme";
import { worlds } from "@/themes/worlds";

const flows: Record<string, string[]> = {
  anchor: ["Data integrity", "Model integrity", "Provenance", "Distribution shift"],
  argos: ["Institutions keep raw records", "Federated learning", "Real-time insights"],
  stock: ["Sign-in", "Market lists", "Paper trading", "Charts"],
  mathquest: ["AST answer verification", "Bayesian Knowledge Tracing", "Gemini AI"],
};
type R = (typeof roles)[Role];
const ext = { target: "_blank", rel: "noopener noreferrer" };

const Count = ({ value }: { value: string }) => {
  const end = parseInt(value, 10);
  const ref = useRef<HTMLParagraphElement>(null);
  const [n, setN] = useState(end);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let start = 0;
      const tick = (t: number) => {
        start ||= t;
        const k = Math.min((t - start) / 1200, 1);
        setN(Math.round(end * (1 - (1 - k) ** 3)));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current!);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [end]);
  return <p ref={ref} className="big">{n}{value.replace(String(end), "")}</p>;
};

const Tags = ({ items }: { items: string[] }) => (
  <ul className="tags">{items.map((s) => <li key={s}>{s}</li>)}</ul>
);
const Points = ({ items }: { items: string[] }) => (
  <ul className="pts">{items.map((s) => <li key={s}>{s}</li>)}</ul>
);


const Links = ({ id }: { id: string }) => {
  const p = projects[id];
  return (
    <div className="btns">
      {p.live && <a className="btn main" href={p.live} {...ext}>Live app</a>}
      <a className="btn" href={p.code} {...ext}>Source code</a>
    </div>
  );
};
const Hello = ({ r }: { r: R }) => (
  <>
    <h1>{profile.name}</h1>
    <h3 className="role">{r.title}</h3>
    <p>{r.summary}</p>
    <div className="btns">
      <a className="btn main" href={r.resume} download>Download resume</a>
      <a className="btn" href={profile.github} {...ext}>GitHub</a>
      <a className="btn" href={profile.linkedin} {...ext}>LinkedIn</a>
    </div>
  </>
);
const Facts = () => <dl className="facts">{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
const Stats = () => <ul className="stats">{results.map(([n, t]) => <li key={n}><Count value={n} /><p>{t}</p></li>)}</ul>;
const Rows = ({ list }: { list: { a: string; t: string; s: string; points?: string[] }[] }) => (
  <div className="line">
    {list.map((e) => (
      <div key={e.t} className="item rv">
        <p className="when">{e.a}</p>
        <div><h3>{e.t}</h3><p>{e.s}</p>{e.points && <Points items={e.points} />}</div>
      </div>
    ))}
  </div>
);
const History = ({ middle }: { middle?: ReactNode }) => (
  <>
    <section id="experience"><Title t="Experience" />
      <Rows list={experience.map((e) => ({ a: e.dates, t: e.role, s: e.org, points: e.points }))} />
    </section>
    {middle}
    <section id="education"><Title t="Education" />
      <Rows list={education.map((e) => ({ a: e.dates, t: e.name, s: `${e.where}, ${e.note}` }))} />
    </section>
  </>
);

/* ML: tools feed forward into focus areas */
const tools = ["Python", "PyTorch", "scikit-learn", "FastAPI"];
const focus = ["Computer vision", "Federated learning", "Secure ML"];
const ys = (n: number) => Array.from({ length: n }, (_, i) => 40 + (i * 320) / (n - 1));
const Net = () => {
  const [on, setOn] = useState<number | null>(null);
  const [out, setOut] = useState<number | null>(null);
  const clear = () => { setOn(null); setOut(null); };
  const a = ys(4), h = ys(5), o = ys(3);
  return (
    <svg className="net" viewBox="0 0 520 400" role="img" aria-label={`${tools.join(", ")} feeding into ${focus.join(", ")}`}>
      {a.map((y, i) => h.map((z, j) => <line key={`a${i}${j}`} className={on === i ? "hot" : out !== null ? "warm" : ""} x1={130} y1={y} x2={260} y2={z} />))}
      {h.map((z, j) => o.map((y, k) => <line key={`b${j}${k}`} className={out === k ? "hot" : on !== null ? "warm" : ""} x1={260} y1={z} x2={370} y2={y} />))}
      {a.map((y, i) => (
        <g key={i} tabIndex={0} onPointerEnter={() => setOn(i)} onPointerLeave={clear} onFocus={() => setOn(i)} onBlur={clear}>
          <circle cx={130} cy={y} r={13} /><text x={108} y={y + 5} textAnchor="end">{tools[i]}</text>
        </g>
      ))}
      {h.map((y) => <circle key={y} cx={260} cy={y} r={10} />)}
      {o.map((y, i) => (
        <g key={y} tabIndex={0} onPointerEnter={() => setOut(i)} onPointerLeave={clear} onFocus={() => setOut(i)} onBlur={clear}><circle cx={370} cy={y} r={13} />
          {focus[i].split(" ").map((w, j) => <text key={w} x={392} y={y + j * 17 - 3}>{w}</text>)}
        </g>
      ))}
    </svg>
  );
};

/* Recruiter shortcut: pick a skill, see where it was used */
const Proof = ({ r }: { r: R }) => {
  const norm = (x: string) => x.replace(/ \d+$/, "");
  const stack = (id: keyof typeof projects) => projects[id].stack.split(", ").map(norm);
  const all = r.order.flatMap(stack);
  const skills = [...new Set(all)].sort((a, b) => all.filter((x) => x === b).length - all.filter((x) => x === a).length);
  const [pickd, setPick] = useState(skills[0]);
  const skill = skills.includes(pickd) ? pickd : skills[0];
  return (
    <section className="proof">
      <h2>Find projects by skill</h2>
      <p>Choose a tool to see where I used it.</p>
      <div className="picks">{skills.map((k) => <button key={k} aria-pressed={k === skill} onClick={() => setPick(k)}>{k}</button>)}</div>
      <div className="hits">
        {r.order.map((id) => {
          const p = projects[id], on = stack(id).includes(skill);
          return (
            <a key={id} className={on ? "on" : ""} href={p.live ?? p.code} {...ext}>
              <b>{p.title}</b><span>{on ? p.outcome : `${skill} not found in this repo`}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
};

const spot = (e: React.PointerEvent<HTMLElement>) => {
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - b.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - b.top}px`);
};

const MLView = ({ r }: { r: R }) => (
  <main>
    <div className="aurora">
      <div className="wrap hero">
        <div>
          <p className="role">{r.title}</p>
          <h1 aria-label={profile.name}>
            {profile.name.split(" ").map((w) => (
              <span key={w} className="word" aria-hidden>{[...w].map((l, i) => <i key={i} style={{ ["--i" as string]: i }}>{l}</i>)}</span>
            ))}
          </h1>
          <p>{r.summary}</p>
          <div className="btns">
            <a className="btn main" href={r.resume} download>Download resume</a>
            <a className="btn" href={profile.github} {...ext}>GitHub</a>
            <a className="btn" href={profile.linkedin} {...ext}>LinkedIn</a>
          </div>
        </div>
        <Net />
      </div>
    </div>
    <div className="wrap">
      <ul className="orbs">{results.map(([n, t]) => <li key={n}><div><Count value={n} /></div><p>{t}</p></li>)}</ul>
      <Facts />
      <Proof r={r} />
      <section id="projects"><h2>Projects</h2>
        {r.order.map((id) => {
          const p = projects[id];
          return (
            <article key={id} className="panel" onPointerMove={spot}>
              <div>
                <p>{p.dates}</p><h3>{p.title}</h3><p className="outcome">{p.outcome}</p>
                <Points items={p.points} />
                <Tags items={p.stack.split(", ")} />
                <Links id={id} />
              </div>
              <ol className="chain">{flows[id]?.map((t, j) => <li key={t} style={{ ["--i" as string]: j }}><span>{t}</span></li>)}</ol>
            </article>
          );
        })}
      </section>
      <section id="skills"><h2>Skills</h2>
        <div className="clusters">{r.skills.map(([g, items]) => <div key={g}><h3>{g}</h3><Tags items={items} /></div>)}</div>
      </section>
      <History />
    </div>
  </main>
);

/* Developer view */
const Title = ({ t }: { t: string }) => <h2><span className="tag">{t}</span></h2>;
const SDEView = ({ r, toggle }: { r: R; toggle: ReactNode }) => (
  <main className="wrap">
    <div className="hero">
      <div>
        <div className="view">View profile as {toggle}</div>
        <Hello r={r} />
      </div>
      <div className="stack" aria-hidden>
        {[["Frontend", "React, Nuxt, TypeScript"], ["API", "FastAPI, Node"], ["Data", "PostgreSQL, SQL"]].map(([n, t]) => (
          <div key={n}><b>{n}</b><code>{t}</code></div>
        ))}
      </div>
    </div>
    <Facts />
    <section className="rv"><Title t="Results" /><Stats /></section>
    <section id="projects" className="rv"><Title t="Projects" />
      <div className="bento">
        {r.order.map((id) => {
          const p = projects[id];
          return (
            <article key={id} className="app">
              <div className="chrome"><i /><i /><i /><span>{(p.live ?? p.code).replace("https://", "")}</span></div>
              <div className="body">
                <p className="when">{p.dates}</p><h3>{p.title}</h3><p>{p.outcome}</p>
                <Points items={p.points} />
                <Tags items={p.stack.split(", ")} />
                <Links id={id} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
    <History middle={
      <section id="skills" className="rv"><Title t="Skills" />
      {r.skills.map(([g, items]) => <div key={g} className="row"><h3>{g}</h3><Tags items={items} /></div>)}
    </section>
    } />
    <section id="contact" className="rv"><Title t="Contact" />
      <p>I’m available immediately for full-time roles. Email is the quickest way to reach me.</p>
      <ul className="reach">
        <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
        <li><a href={`tel:+91${profile.phone}`}>{profile.phone}</a></li>
        <li><a href={profile.linkedin} {...ext}>LinkedIn</a></li>
        <li><a href={profile.github} {...ext}>GitHub</a></li>
      </ul>
      <p>Resume: <a href={roles.ml.resume} download>ML engineer</a> or <a href={roles.sde.resume} download>Software developer</a></p>
      <p>© 2026 {profile.name}</p>
    </section>
  </main>
);

const Index = () => {
  const [role, setRole] = useState<Role>(() =>
    {
    let saved: string | null = null;
    try { saved = localStorage.getItem("role"); } catch { /* storage blocked */ }
    return (new URLSearchParams(window.location.search).get("role") ?? saved) === "sde" ? "sde" : "ml";
  });
  const t = useTheme();
  const theme = t.choice.theme;
  const World = worlds[t.choice.id]?.[role];
  const r = roles[role];
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("role", role);
    window.history.replaceState(null, "", url);
    document.documentElement.dataset.theme = role;
    try { localStorage.setItem("role", role); } catch { /* storage blocked */ }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("in");
    }));
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [role, theme]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const pick = (k: Role) => {
    const doc = document as Document & { startViewTransition?: (f: () => void) => void };
    if (doc.startViewTransition) doc.startViewTransition(() => flushSync(() => setRole(k)));
    else setRole(k);
  };

  const toggle = (
    <div className="switch" role="group" aria-label="Choose which profile to view">
      {(Object.keys(roles) as Role[]).map((k) => (
        <button key={k} onClick={() => pick(k)} aria-pressed={role === k}>{roles[k].label}</button>
      ))}
    </div>
  );

  return (
    <div className={theme ? `pf themed motion-${theme.motion} decor-${theme.decor}` : `pf ${role}`} style={theme ? themeVars(theme) : undefined} id="top">
      {theme && <div key={JSON.stringify(theme)} className="wipe" aria-hidden>{theme.name}</div>}
      <header className="top">
        <nav className="wrap" aria-label="Main">
          <a href="#top"><b>{profile.name}</b></a>
          {(theme || role === "ml") && toggle}
          <span><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#contact">Contact</a></span>
        </nav>
        <div ref={bar} className="bar" />
      </header>

      <ThemeSearch t={t} />
      {World ? <Suspense fallback={<p className="wrap">Loading the theme…</p>}><World /></Suspense> : theme ? <ThemedView role={role} theme={theme} /> : role === "ml" ? <MLView r={r} /> : <SDEView r={r} toggle={toggle} />}

      {!theme && role === "ml" && <footer id="contact">
        <div className="wrap">
          <h2>I can start right away.</h2>
          <p>Email is the quickest way to reach me. {profile.phone}</p>
          <div className="btns">
            <a className="btn main" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="btn" href={`tel:+91${profile.phone}`}>Call</a>
            <a className="btn" href={profile.linkedin} {...ext}>LinkedIn</a>
            <a className="btn" href={profile.github} {...ext}>GitHub</a>
            <a className="btn" href={roles.ml.resume} download>ML resume</a>
            <a className="btn" href={roles.sde.resume} download>Developer resume</a>
          </div>
          <p style={{ marginTop: "2rem" }}>© 2026 {profile.name}</p>
        </div>
      </footer>}
    </div>
  );
};

export default Index;
