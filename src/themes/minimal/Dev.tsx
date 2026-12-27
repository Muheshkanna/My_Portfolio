import { useState, type KeyboardEvent } from "react";
import { roles } from "@/content";
import { Head, Project, Rest } from "../bits";
import "../bits.css";
import "./style.css";

/* Developer: a command list. Arrow keys or click to open a project. */
export default function Commands() {
  const order = roles.sde.order;
  const [at, setAt] = useState(0);
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (at + d + order.length) % order.length;
    setAt(next);
    (e.currentTarget.children[next] as HTMLElement).focus();
  };
  return (
    <main className="x mn mn-cmd">
      <div className="mn-top"><Head role="sde" /></div>
      <section id="projects"><h2>Open a project</h2>
        <div className="mn-split">
          <div className="mn-list" onKeyDown={key}>{order.map((id, i) => <button key={id} aria-pressed={i === at} onClick={() => setAt(i)}>open {id}<kbd>{i === at ? "↵" : ""}</kbd></button>)}</div>
          <Project id={order[at]} />
        </div>
      </section>
      <Rest role="sde" skills="Skills" />
    </main>
  );
}
