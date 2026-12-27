import { useState } from "react";
import { roles, projects } from "@/content";
import { Head, Project, Rest } from "../bits";
import "../bits.css";
import "./style.css";

/* ML: a diagnostic scan. A scanner sweeps, each project is a finding. */
export default function Scan() {
  const [pick, setPick] = useState(roles.ml.order[0]);
  return (
    <main className="x hc">
      <div className="hc-scan"><i className="hc-beam" /><Head role="ml" /></div>
      <section id="projects"><h2>Findings</h2>
        <div className="hc-deck">
          <ol className="hc-slices">{roles.ml.order.map((id) => <li key={id}><button aria-pressed={id === pick} onClick={() => setPick(id)}>{projects[id].title}</button></li>)}</ol>
          <Project id={pick} />
        </div>
      </section>
      <Rest role="ml" skills="Toolkit" />
    </main>
  );
}
