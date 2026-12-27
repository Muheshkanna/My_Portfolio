import { useRef } from "react";
import { roles } from "@/content";
import { Head, Project, Rest } from "../bits";
import "../bits.css";
import "./style.css";

/* ML: a gallery you walk through sideways */
export default function Gallery() {
  const hall = useRef<HTMLDivElement>(null);
  const walk = (d: number) => hall.current?.scrollBy({ left: d * hall.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <main className="x cr">
      <div className="cr-poster"><i aria-hidden /><i aria-hidden /><Head role="ml" /></div>
      <section id="projects"><h2>The exhibition</h2>
        <div className="cr-walk"><button onClick={() => walk(-1)}>Walk back</button><button onClick={() => walk(1)}>Walk on</button></div>
        <div className="cr-hall" ref={hall} tabIndex={0}>{roles.ml.order.map((id) => <div className="cr-frame" key={id}><Project id={id} /></div>)}</div>
      </section>
      <Rest role="ml" skills="Materials" />
    </main>
  );
}
