import { useState } from "react";
import { profile, roles, projects } from "@/content";
import { List, Me } from "../samurai/shared";
import { Tallies, Entry, Chronicle } from "./common";
import "./style.css";

/* ML: a grimoire. Each project is a spread; turn the pages. */
export default function GrimoireML() {
  const r = roles.ml;
  const [page, setPage] = useState(0);
  const id = r.order[page];
  const go = (d: number) => setPage((page + d + r.order.length) % r.order.length);
  return (
    <main className="df">
      <div className="df-altar">
        <svg className="df-circle" viewBox="0 0 200 200" aria-hidden>
          <circle cx="100" cy="100" r="95" /><circle cx="100" cy="100" r="72" strokeDasharray="4 7" />
          <path d="M100 8 180 146H20ZM100 192 20 54h160Z" />
        </svg>
        <h1>{profile.name}</h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="ml" />
      </div>
      <Tallies />
      <section id="projects"><h2>The grimoire</h2>
        <div className="df-tabs">{r.order.map((k, i) => <button key={k} aria-pressed={i === page} onClick={() => setPage(i)}>{projects[k].title.split(":")[0]}</button>)}</div>
        <article className="df-book" key={id} aria-live="polite"><Entry id={id} /></article>
        <div className="df-tabs"><button onClick={() => go(-1)}>Previous page</button><button onClick={() => go(1)}>Next page</button></div>
      </section>
      <section id="skills"><h2>Spells known</h2><div className="df-grid">{r.skills.map(([g, items]) => <div className="df-rune" key={g}><h3>{g}</h3><List items={items} c="df-sigils" /></div>)}</div></section>
      <Chronicle />
    </main>
  );
}
