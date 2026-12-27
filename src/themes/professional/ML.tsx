import { profile, roles, results, projects, experience, education } from "@/content";
import { List, Links, Me, Contact } from "../anime/samurai/shared";
import "../bits.css";
import "./style.css";

/* ML: set like a research paper */
export default function Paper() {
  const r = roles.ml;
  return (
    <main className="x pr pr-paper">
      <header><h1>{profile.name}</h1><p>{r.title}</p><Me role="ml" /></header>
      <div className="pr-abstract"><h2>Abstract</h2><p>{r.summary}</p></div>
      <dl>{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <section id="results"><h2>Results</h2><table><tbody>{results.map(([n, t]) => <tr key={n}><th>{n}</th><td>{t}</td></tr>)}</tbody></table></section>
      <section id="projects"><h2>Projects</h2>
        {r.order.map((id) => { const p = projects[id]; return (
          <article key={id}><aside><p>{p.dates}</p><List items={p.stack.split(", ")} c="x-tags" /></aside>
            <div><h3>{p.title}</h3><p><em>{p.outcome}</em></p><List items={p.points} c="x-pts" /><Links live={p.live} code={p.code} /></div></article>); })}
      </section>
      <section id="skills"><h2>Methods and tools</h2>{r.skills.map(([g, items]) => <p key={g}><b>{g}.</b> {items.join(", ")}</p>)}</section>
      <section id="experience"><h2>Experience</h2>{experience.map((e) => <div key={e.role}><h3>{e.role}</h3><p>{e.org}, {e.dates}</p><List items={e.points} c="x-pts" /></div>)}</section>
      <section id="education"><h2>Education</h2>{education.map((e) => <p key={e.name}><b>{e.name}.</b> {e.where}, {e.dates}, {e.note}</p>)}</section>
      <Contact />
    </main>
  );
}
