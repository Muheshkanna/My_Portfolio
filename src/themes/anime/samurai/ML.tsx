import { useRef } from "react";
import { profile, roles, results, projects, experience, education } from "@/content";
import { List, Links, Me, Contact } from "./shared";
import "./style.css";

/* ML: a moonlit handscroll. Projects unroll sideways as chapters. */
export default function SamuraiML() {
  const r = roles.ml;
  const strip = useRef<HTMLDivElement>(null);
  const turn = (d: number) => strip.current?.scrollBy({ left: d * strip.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <main className="sm ml-scroll">
      <div className="night">
        <svg className="land" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <circle className="moon" cx="880" cy="200" r="150" />
          <path fill="#2a3a66" d="M0 430 210 250 340 370 520 200 760 420 930 320 1200 460V600H0Z" />
          <path className="mist" fill="#ffffff22" d="M-200 420q200-50 400 0t400 0 400 0 400 0v60H-200Z" />
          <path fill="#121a33" d="M0 520q200-90 420-20t420-10 360 0V600H0Z" />
          <g fill="#05070f" transform="translate(850 300)">
            <path d="M-62 42 30-6 122 42Q30 24-62 42Z" />
            <circle cx="30" cy="48" r="17" />
            <path className="cloak" d="M12 66Q-22 130-38 214L22 196 40 232 62 196 92 208Q74 110 50 66Z" />
            <path stroke="#05070f" strokeWidth="6" d="M-64 190 130 92" />
          </g>
        </svg>
        <div className="intro">
          <h1>{profile.name}</h1>
          <svg className="stroke" viewBox="0 0 400 30" aria-hidden><path d="M5 20C90 2 190 30 395 8" /></svg>
          <h3>{r.title}</h3><p>{r.summary}</p><Me role="ml" />
        </div>
      </div>
      <div className="paper">
        <dl className="sm-facts">{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <ul className="seals">{results.map(([n, t]) => <li key={n}><b>{n}</b><span>{t}</span></li>)}</ul>
        <section id="projects"><h2>The journey</h2>
          <p className="turn"><button onClick={() => turn(-1)}>Roll back</button><button onClick={() => turn(1)}>Unroll</button></p>
          <div className="hand" ref={strip} tabIndex={0}>
            {r.order.map((id, i) => { const p = projects[id]; return (
              <article key={id}>
                <span className="hanko" aria-hidden>侍</span>
                <p>Chapter {i + 1}, {p.dates}</p><h3>{p.title}</h3><p><b>{p.outcome}</b></p>
                <List items={p.points} c="pts" /><List items={p.stack.split(", ")} c="ink" /><Links live={p.live} code={p.code} />
              </article>); })}
          </div>
        </section>
        <section id="skills"><h2>Arts practised</h2>
          {r.skills.map(([g, items]) => <div className="verse" key={g}><h3>{g}</h3><List items={items} c="ink" /></div>)}
        </section>
        <section id="experience"><h2>Experience</h2>
          {experience.map((e) => <div className="verse" key={e.role}><div><h3>{e.role}</h3><p>{e.org}, {e.dates}</p></div><List items={e.points} c="pts" /></div>)}
        </section>
        <section id="education"><h2>Education</h2>
          {education.map((e) => <div className="verse" key={e.name}><h3>{e.name}</h3><p>{e.where}, {e.dates}, {e.note}</p></div>)}
        </section>
        <Contact />
      </div>
    </main>
  );
}
