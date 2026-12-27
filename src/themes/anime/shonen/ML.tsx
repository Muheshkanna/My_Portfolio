import { profile, roles, results, projects, experience, education } from "@/content";
import { List, Links, Me, Contact } from "../samurai/shared";
import "./style.css";

/* ML: a training arc. A power line runs down the page, one stage per project. */
export default function ShonenML() {
  const r = roles.ml;
  return (
    <main className="sh">
      <div className="burst"><div className="rays" aria-hidden />
        <h1>{profile.name.split(" ").map((w) => <span key={w}>{w}</span>)}</h1>
        <h3 className="shout">{r.title}</h3><p className="bubble">{r.summary}</p><Me role="ml" />
      </div>
      <dl className="sm-facts">{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <ul className="sh-stats">{results.map(([n, t]) => <li key={n}><b>{n}</b><span>{t}</span></li>)}</ul>
      <section id="projects"><h2>Training arc</h2>
        <ol className="arc">{r.order.map((id, i) => { const p = projects[id]; return (
          <li key={id}><span className="stage">Stage {i + 1}</span>
            <article className="koma"><p>{p.dates}</p><h3>{p.title}</h3><p><b>{p.outcome}</b></p>
              <List items={p.points} c="pts" /><List items={p.stack.split(", ")} c="chips" /><Links live={p.live} code={p.code} />
            </article>
          </li>); })}
        </ol>
      </section>
      <section id="skills"><h2>Techniques</h2>
        <div className="moves">{r.skills.map(([g, items]) => <div className="koma" key={g}><h3>{g}</h3><List items={items} c="chips" /></div>)}</div>
      </section>
      <section id="experience"><h2>Experience</h2>
        {experience.map((e) => <div className="koma" key={e.role}><h3>{e.role}</h3><p>{e.org}, {e.dates}</p><List items={e.points} c="pts" /></div>)}
      </section>
      <section id="education"><h2>Education</h2>
        {education.map((e) => <div className="koma" key={e.name}><h3>{e.name}</h3><p>{e.where}, {e.dates}, {e.note}</p></div>)}
      </section>
      <Contact />
    </main>
  );
}
