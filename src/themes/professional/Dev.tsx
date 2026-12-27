import { profile, roles, results, projects, experience, education } from "@/content";
import { List, Links, Me, Contact } from "../anime/samurai/shared";
import "../bits.css";
import "./style.css";

/* Developer: set like product documentation */
export default function Docs() {
  const r = roles.sde;
  return (
    <main className="x pr pr-docs">
      <nav aria-label="On this page"><b>Contents</b><a href="#overview">Overview</a><a href="#projects">Projects</a>{r.order.map((id) => <a className="sub" key={id} href={`#p-${id}`}>{projects[id].title.split(":")[0]}</a>)}<a href="#skills">Stack</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>
      <div>
        <header id="overview"><h1>{profile.name}</h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="sde" /></header>
        <dl>{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <ul className="x-grid">{results.map(([n, t]) => <li className="pr-note" key={n}><b>{n}</b> {t}</li>)}</ul>
        <section id="projects"><h2>Projects</h2>
          {r.order.map((id) => { const p = projects[id]; return (
            <article id={`p-${id}`} key={id}><h3>{p.title}</h3><p className="pr-note">{p.outcome}</p><p>{p.dates}</p><List items={p.points} c="x-pts" /><pre>{`stack: ${p.stack}`}</pre><Links live={p.live} code={p.code} /></article>); })}
        </section>
        <section id="skills"><h2>Stack</h2><table><tbody>{r.skills.map(([g, items]) => <tr key={g}><th>{g}</th><td>{items.join(", ")}</td></tr>)}</tbody></table></section>
        <section id="experience"><h2>Experience</h2>{experience.map((e) => <article key={e.role}><h3>{e.role}</h3><p>{e.org}, {e.dates}</p><List items={e.points} c="x-pts" /></article>)}</section>
        <section id="education"><h2>Education</h2>{education.map((e) => <article key={e.name}><h3>{e.name}</h3><p>{e.where}, {e.dates}, {e.note}</p></article>)}</section>
        <Contact />
      </div>
    </main>
  );
}
