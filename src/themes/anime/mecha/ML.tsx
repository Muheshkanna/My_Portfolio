import { useState } from "react";
import { profile, roles } from "@/content";
import { List, Me } from "../samurai/shared";
import { Readouts, Spec, Record } from "./common";
import "./style.css";

/* ML: the pilot's neural link. Each node on the spine is a project. */
export default function MechaML() {
  const r = roles.ml;
  const [pick, setPick] = useState(r.order[0]);
  return (
    <main className="mk">
      <div className="mk-cockpit">
        <div className="mk-reticle" aria-hidden><i /><i /><i /></div>
        <div><p className="mk-boot">Neural link established</p><h1>{profile.name}</h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="ml" /></div>
      </div>
      <Readouts />
      <section id="projects"><h2>Synapse map</h2><p>Select a node to load its memory.</p>
        <div className="mk-link">
          <div className="mk-spine">{r.order.map((id) => <button key={id} aria-pressed={id === pick} onClick={() => setPick(id)}>{id.toUpperCase()}</button>)}</div>
          <Spec id={pick} />
        </div>
      </section>
      <section id="skills"><h2>Installed modules</h2>{r.skills.map(([g, items]) => <div className="mk-bus" key={g}><h3>{g}</h3><List items={items} c="mk-chips" /></div>)}</section>
      <Record />
    </main>
  );
}
