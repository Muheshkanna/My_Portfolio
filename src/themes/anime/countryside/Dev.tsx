import { useState } from "react";
import { profile, roles, results, projects, experience, education } from "@/content";
import { List, Links, Me, Contact } from "../samurai/shared";
import "./style.css";

/* Developer: an evening village. Each house is a project. */
export default function CountryDev() {
  const r = roles.sde;
  const [pick, setPick] = useState(r.order[0]);
  const p = projects[pick];
  return (
    <main className="cs cs-dusk">
      <div className="cs-welcome"><h1>{profile.name}</h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="sde" /></div>
      <section id="projects"><h2>Visit the village</h2><p>Knock on a door to see a project.</p>
        <div className="cs-village">{r.order.map((id) => <button key={id} aria-pressed={id === pick} onClick={() => setPick(id)}><span>{projects[id].title.split(":")[0]}</span></button>)}</div>
        <article className="cs-page" key={pick} aria-live="polite"><p>{p.dates}</p><h3>{p.title}</h3><p><b>{p.outcome}</b></p>
          <List items={p.points} c="pts" /><List items={p.stack.split(", ")} c="cs-leaves" /><Links live={p.live} code={p.code} /></article>
      </section>
      <dl className="cs-grid">{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <ul className="cs-grid">{results.map(([n, t]) => <li className="cs-page" key={n}><b>{n}</b> {t}</li>)}</ul>
      <section id="skills"><h2>Market stalls</h2><div className="cs-grid">{r.skills.map(([g, items]) => <div className="cs-page cs-stall" key={g}><h3>{g}</h3><List items={items} c="cs-leaves" /></div>)}</div></section>
      <section id="experience"><h2>Roads travelled</h2>{experience.map((e) => <div className="cs-page" key={e.role}><h3>{e.role}</h3><p>{e.org}, {e.dates}</p><List items={e.points} c="pts" /></div>)}</section>
      <section id="education"><h2>Schoolhouse</h2><div className="cs-grid">{education.map((e) => <div className="cs-page" key={e.name}><h3>{e.name}</h3><p>{e.where}, {e.dates}, {e.note}</p></div>)}</div></section>
      <Contact />
    </main>
  );
}
