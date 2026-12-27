import { useState } from "react";
import { roles, projects } from "@/content";
import { Head, Project, Rest } from "../bits";
import "../bits.css";
import "./style.css";

/* Developer: a blueprint. Each rocket stage is a project. */
export default function Blueprint() {
  const [pick, setPick] = useState(roles.sde.order[0]);
  return (
    <main className="x ae ae-blue">
      <div className="ae-top"><Head role="sde" /></div>
      <section id="projects"><h2>Vehicle assembly</h2><p>Select a stage to inspect it.</p>
        <div className="ae-deck">
          <div className="ae-rocket"><i className="ae-nose" />{roles.sde.order.map((id, i) => <button key={id} aria-pressed={id === pick} onClick={() => setPick(id)}><small>Stage {4 - i}</small>{projects[id].title.split(":")[0]}</button>)}<i className="ae-flame" /></div>
          <Project id={pick} />
        </div>
      </section>
      <Rest role="sde" skills="Parts list" />
    </main>
  );
}
