import { useState } from "react";
import { roles, projects } from "@/content";
import { Head, Project, Rest } from "../bits";
import "../bits.css";
import "./style.css";

/* Developer: an editing suite. Projects are clips on a timeline. */
export default function Studio() {
  const order = roles.sde.order;
  const [at, setAt] = useState(0);
  return (
    <main className="x ci ci-studio">
      <div className="ci-frame ci-open"><Head role="sde" /></div>
      <section id="projects"><h2>The cut</h2><p>Choose a clip to load it in the preview.</p>
        <div className="ci-monitor"><Project id={order[at]} /></div>
        <div className="ci-timeline">
          <i className="ci-head" style={{ left: `${at * 25 + 12.5}%` }} />
          {order.map((id, i) => <button key={id} aria-pressed={i === at} onClick={() => setAt(i)}><small>Clip {i + 1}</small>{projects[id].title.split(":")[0]}</button>)}
        </div>
      </section>
      <Rest role="sde" skills="Equipment" />
    </main>
  );
}
