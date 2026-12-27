import { roles } from "@/content";
import { Head, Project, Rest } from "../bits";
import "../bits.css";
import "./style.css";

/* ML: a documentary told in chapters */
export default function Documentary() {
  return (
    <main className="x ci">
      <div className="ci-frame ci-open"><Head role="ml" /></div>
      <section id="projects"><h2>The film</h2>
        {roles.ml.order.map((id, i) => <div className="ci-scene" key={id}><p className="ci-title">Chapter {["one", "two", "three", "four"][i]}</p><Project id={id} /></div>)}
      </section>
      <Rest role="ml" skills="The crew" />
    </main>
  );
}
