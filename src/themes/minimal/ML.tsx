import { useState } from "react";
import { roles, projects } from "@/content";
import { Head, Project, Rest } from "../bits";
import "../bits.css";
import "./style.css";

/* ML: a quiet index. One line per project, opened in place. */
export default function Index() {
  const r = roles.ml;
  const [open, setOpen] = useState<string>(r.order[0]);
  return (
    <main className="x mn">
      <div className="mn-top"><Head role="ml" /></div>
      <section id="projects"><h2>Work</h2>
        {r.order.map((id) => (
          <div className="mn-row" key={id}>
            <button aria-expanded={open === id} onClick={() => setOpen(open === id ? "" : id)}><span>{projects[id].title}</span><small>{projects[id].dates}</small></button>
            {open === id && <Project id={id} />}
          </div>
        ))}
      </section>
      <Rest role="ml" skills="Skills" />
    </main>
  );
}
