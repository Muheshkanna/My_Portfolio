import { useState } from "react";
import { profile, roles, projects } from "@/content";
import { List, Me } from "../samurai/shared";
import { Readouts, Spec, Record } from "./common";
import "./style.css";

/* Developer: a launch hangar. Blast doors open on the chosen project. */
export default function MechaDev() {
  const r = roles.sde;
  const [pick, setPick] = useState(r.order[0]);
  return (
    <main className="mk mk-hangar">
      <div className="mk-gate"><p className="mk-boot">Hangar 01</p><h1>{profile.name}</h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="sde" /></div>
      <section id="projects"><h2>Launch bays</h2><p>Open a bay to deploy a project.</p>
        <div className="mk-doors">
          {r.order.map((id, i) => (
            <button key={id} aria-pressed={id === pick} onClick={() => setPick(id)}>
              <span className="mk-num">Bay {i + 1}</span>
              <span className="mk-name">{projects[id].title.split(":")[0]}</span>
              <span className="mk-state">{id === pick ? "Deployed" : "Sealed"}</span>
              <i aria-hidden /><i aria-hidden />
            </button>
          ))}
        </div>
        <div className="mk-runway"><Spec id={pick} /></div>
      </section>
      <Readouts />
      <section id="skills"><h2>Parts inventory</h2><div className="mk-grid">{r.skills.map(([g, items]) => <div className="mk-plate" key={g}><h3>{g}</h3><List items={items} c="mk-chips" /></div>)}</div></section>
      <Record />
    </main>
  );
}
