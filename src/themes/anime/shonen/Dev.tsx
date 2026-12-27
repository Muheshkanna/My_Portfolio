import { useState } from "react";
import { profile, roles, results, projects, experience, education } from "@/content";
import { List, Links, Me, Contact } from "../samurai/shared";
import "./style.css";

/* Developer: a tournament. Projects face off in a bracket; pick one to see its match card. */
export default function ShonenDev() {
  const r = roles.sde;
  const [pick, setPick] = useState(r.order[0]);
  const p = projects[pick];
  const side = (ids: typeof r.order) => (
    <div className="side">{ids.map((id) => <button key={id} aria-pressed={id === pick} onClick={() => setPick(id)}>{projects[id].title}</button>)}</div>
  );
  return (
    <main className="sh arena">
      <div className="versus">
        <div className="red"><h1>{profile.name}</h1><h3 className="shout">{r.title}</h3><Me role="sde" /></div>
        <b aria-hidden>VS</b>
        <div className="blue"><p>{r.summary}</p>
          <dl>{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
      <ul className="sh-stats">{results.map(([n, t]) => <li key={n}><b>{n}</b><span>{t}</span></li>)}</ul>
      <section id="projects"><h2>Project tournament</h2><p>Pick a contender.</p>
        <div className="bracket">{side(r.order.slice(0, 2))}<span className="cup" aria-hidden>★</span>{side(r.order.slice(2))}</div>
        <article className="koma match" key={pick} aria-live="polite">
          <p>{p.dates}</p><h3>{p.title}</h3><p><b>{p.outcome}</b></p>
          <List items={p.points} c="pts" /><List items={p.stack.split(", ")} c="chips" /><Links live={p.live} code={p.code} />
        </article>
      </section>
      <section id="skills"><h2>Move list</h2>
        {r.skills.map(([g, items]) => <div className="move" key={g}><h3>{g}</h3><List items={items} c="chips" /></div>)}
      </section>
      <section id="experience"><h2>Past battles</h2>
        <div className="moves">{experience.map((e) => <div className="koma" key={e.role}><h3>{e.role}</h3><p>{e.org}, {e.dates}</p><List items={e.points} c="pts" /></div>)}</div>
      </section>
      <section id="education"><h2>Education</h2>
        <div className="moves">{education.map((e) => <div className="koma" key={e.name}><h3>{e.name}</h3><p>{e.where}, {e.dates}, {e.note}</p></div>)}</div>
      </section>
      <Contact />
    </main>
  );
}
