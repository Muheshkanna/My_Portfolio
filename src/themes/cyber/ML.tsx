import { useState } from "react";
import { profile, roles, projects } from "@/content";
import { Me } from "../anime/samurai/shared";
import { Project, Rest } from "../bits";
import Decrypt from "./Decrypt";
import "../bits.css";
import "./style.css";

/* ML: a threat detection console. Projects are log entries to open. */
export default function Console() {
  const r = roles.ml;
  const [pick, setPick] = useState(r.order[0]);
  return (
    <main className="x cy">
      <div className="cy-radar-row">
        <div><h1><Decrypt text={profile.name} /></h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="ml" /></div>
        <div className="cy-radar" aria-hidden><i /><i /><i /></div>
      </div>
      <section id="projects"><h2>Detection log</h2>
        <div className="cy-log">{r.order.map((id, i) => <button key={id} aria-pressed={id === pick} onClick={() => setPick(id)}><code>{String(i + 1).padStart(2, "0")}</code><span>{projects[id].title}</span><small>{projects[id].dates}</small></button>)}</div>
        <Project id={pick} />
      </section>
      <Rest role="ml" skills="Defence stack" />
    </main>
  );
}
