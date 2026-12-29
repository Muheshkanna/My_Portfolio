import { useState } from "react";
import { profile, roles, projects, type Role } from "@/content";
import { presets } from "./registry";
import { matchJob } from "./ask";
import type { useTheme } from "./useTheme";
import "./themes.css";

const genres = [["anime", "Samurai"], ["shonen", "Shonen"], ["countryside", "Soft countryside"], ["mecha", "Mecha"], ["dark fantasy", "Dark fantasy"]];
const looks = ["original", "anime", "gaming", "football", "aerospace", "healthcare", "cybersecurity", "futuristic", "cinematic", "minimalistic", "professional", "creative"];
const example = "Full stack developer with React, Node.js, PostgreSQL and Docker. Python and FastAPI are a plus.";

export default function ThemeSearch({ t, onRole }: { t: ReturnType<typeof useTheme>; onRole: (r: Role) => void }) {
  const [job, setJob] = useState("");
  const [checked, setChecked] = useState("");
  const [copied, setCopied] = useState("");
  const m = checked ? matchJob(checked) : null;
  const summary = m ? [`${profile.name}: skills matching this role`, ...m.evidence.map((p) => `- ${p.title}: ${p.skills.join(", ")} (${projects[p.id].code})`), ...(m.listed.length ? [`- Also listed: ${m.listed.join(", ")}`] : []), `Contact: ${profile.email}`].join("\n") : "";
  const show = (text: string) => { setChecked(text); setCopied(""); };
  const copy = () => navigator.clipboard.writeText(summary).then(() => setCopied("Copied"), () => setCopied("Couldn’t copy. Select the text instead."));

  return (
    <div className="ts wrap" data-look={t.choice.id.replace(" ", "-")}>
      <label className="ts-title" htmlFor="job">Hiring? Describe the role and see my proof.</label>
      <div className="ts-bar">
        <textarea id="job" rows={2} value={job} placeholder="Paste a job description: React, Python, FastAPI..." onChange={(e) => setJob(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); show(job.trim()); } }} />
        <button onClick={() => show(job.trim())} disabled={!job.trim()}>Show the evidence</button>
      </div>
      <p className="ts-note">Your text stays in your browser. <button onClick={() => { setJob(example); show(example); }}>Try an example</button></p>

      <div className="ts-looks" role="group" aria-label="Portfolio theme">
        <div className="ts-chips">
          <b>Themes</b>
          {looks.filter((k) => k !== "anime").map((k) => <button key={k} aria-pressed={t.choice.id === k} onClick={() => t.apply(k)}>{presets[k]?.name ?? "Original"}</button>)}
        </div>
        <div className="ts-chips">
          <b>Anime</b>
          {genres.map(([g, label]) => <button key={g} aria-pressed={t.choice.id === g} onClick={() => t.apply(g)}>{label}</button>)}
          {t.back && <button onClick={t.back}>Previous</button>}
        </div>
      </div>
      {m && (
        <div className="ts-panel">
          <div className="ts-row"><button onClick={() => show("")}>Close</button></div>
          {m && !m.found.length && <p className="ts-hit">I couldn’t match any keywords. Email me at {profile.email} and I’ll answer directly.</p>}
          {m && m.found.length > 0 && (
            <div aria-live="polite">
              {m.evidence.map((p) => (
                <div className="ts-hit" key={p.id}>
                  <b>{p.title}</b><p>Shows {p.skills.join(", ")}</p>
                  {projects[p.id].live && <a href={projects[p.id].live} target="_blank" rel="noopener noreferrer">Live app</a>}
                  <a href={projects[p.id].code} target="_blank" rel="noopener noreferrer">Source code</a>
                </div>
              ))}
              {m.listed.length > 0 && <p className="ts-hit">Also in my skills: {m.listed.join(", ")}</p>}
              <div className="ts-row ts-hit">
                <a className="go" href={`mailto:${profile.email}?subject=${encodeURIComponent("Role for " + profile.name)}&body=${encodeURIComponent("Hi Muhesh,\n\nWe are hiring for:\n\n" + checked.slice(0, 1200))}`}>Email me about this role</a>
                <a href={roles[m.role].resume} download>Download {m.role === "ml" ? "ML" : "developer"} resume</a>
                <button onClick={copy}>Copy summary for your team</button>
                <button onClick={() => onRole(m.role)}>View my {m.role === "ml" ? "ML" : "developer"} profile</button>
                <span role="status">{copied}</span>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
