import { profile, roles, results, projects, experience, education } from "@/content";
import { List, Links, Me, Contact } from "../samurai/shared";
import "./style.css";

/* ML: a field journal kept in the hills */
export default function CountryML() {
  const r = roles.ml;
  return (
    <main className="cs">
      <div className="cs-sky"><i className="cs-cloud" /><i className="cs-hill" /><i className="cs-hill two" />
        <div className="cs-note"><h1>{profile.name}</h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="ml" /></div>
      </div>
      <dl className="cs-grid">{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <ul className="cs-grid">{results.map(([n, t]) => <li className="cs-page" key={n}><b>{n}</b> {t}</li>)}</ul>
      <section id="projects"><h2>Field journal</h2>
        {r.order.map((id, i) => { const p = projects[id]; return (
          <article className="cs-page cs-entry" key={id}><p>Entry {i + 1}, {p.dates}</p><h3>{p.title}</h3><p><b>{p.outcome}</b></p>
            <List items={p.points} c="pts" /><List items={p.stack.split(", ")} c="cs-leaves" /><Links live={p.live} code={p.code} /></article>); })}
      </section>
      <section id="skills"><h2>Seeds I’ve grown</h2><div className="cs-grid">{r.skills.map(([g, items]) => <div className="cs-page" key={g}><h3>{g}</h3><List items={items} c="cs-leaves" /></div>)}</div></section>
      <section id="experience"><h2>Experience</h2>{experience.map((e) => <div className="cs-page" key={e.role}><h3>{e.role}</h3><p>{e.org}, {e.dates}</p><List items={e.points} c="pts" /></div>)}</section>
      <section id="education"><h2>Education</h2><div className="cs-grid">{education.map((e) => <div className="cs-page" key={e.name}><h3>{e.name}</h3><p>{e.where}, {e.dates}, {e.note}</p></div>)}</div></section>
      <Contact />
    </main>
  );
}
