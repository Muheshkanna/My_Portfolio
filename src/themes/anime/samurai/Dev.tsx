import { useState } from "react";
import { profile, roles, results, projects, experience, education } from "@/content";
import { List, Links, Me, Contact } from "./shared";
import "./style.css";

/* Developer: a dojo. Doors slide open, projects hang as technique scrolls. */
export default function SamuraiDev() {
  const r = roles.sde;
  const [open, setOpen] = useState<string>(r.order[0]);
  return (
    <main className="sm dojo">
      <div className="hall">
        <div className="door left" aria-hidden /><div className="door right" aria-hidden />
        <h1>{profile.name}</h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="sde" />
      </div>
      <dl className="sm-facts">{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <ul className="lanterns">{results.map(([n, t]) => <li key={n}><b>{n}</b><span>{t}</span></li>)}</ul>
      <section id="projects"><h2>Technique scrolls</h2>
        <div className="rack">
          {r.order.map((id) => { const p = projects[id], on = open === id; return (
            <article key={id} className={on ? "open" : ""}>
              <button aria-expanded={on} onClick={() => setOpen(on ? "" : id)}><small>{p.dates}</small>{p.title}<em>{on ? "Roll up" : "Unroll"}</em></button>
              <div className="roll"><div>
                <p><b>{p.outcome}</b></p><List items={p.points} c="pts" /><List items={p.stack.split(", ")} c="ink" /><Links live={p.live} code={p.code} />
              </div></div>
            </article>); })}
        </div>
      </section>
      <section id="skills"><h2>Weapon rack</h2>
        {r.skills.map(([g, items]) => <div className="rail" key={g}><h3>{g}</h3><List items={items} c="plaques" /></div>)}
      </section>
      <section id="experience"><h2>Training record</h2>
        {experience.map((e) => <div className="board" key={e.role}><h3>{e.role}</h3><p>{e.org}, {e.dates}</p><List items={e.points} c="pts" /></div>)}
      </section>
      <section id="education"><h2>Education</h2>
        {education.map((e) => <div className="board" key={e.name}><h3>{e.name}</h3><p>{e.where}, {e.dates}, {e.note}</p></div>)}
      </section>
      <Contact />
    </main>
  );
}
