/* Matches a job description against content.ts only. No AI, nothing invented. */
import { roles, projects, type Role } from "@/content";

const ids = roles.ml.order;
const norm = (s: string) => s.trim().replace(/ \d+$/, "").replace(/^React\.js$/, "React");
const stack = (id: (typeof ids)[number]) => projects[id].stack.split(", ").map(norm);
const vocab = [...new Set([
  ...ids.flatMap(stack),
  ...[roles.ml, roles.sde].flatMap((r) => r.skills.flatMap(([, items]) => items.flatMap((x) => x.split(", ").map(norm)))),
])];
const also: Record<string, string[]> = {
  "Node.js": ["node", "nodejs"], "Express.js": ["express"], PostgreSQL: ["postgres"], "scikit-learn": ["sklearn", "scikit"],
  React: ["reactjs"], TypeScript: ["ts"], "Tailwind CSS": ["tailwind"], "REST APIs": ["rest api", "restful"],
  "Computer vision": ["opencv"], "Federated learning": ["federated"], "Deep learning": ["neural network"], Docker: ["containers"],
};
const has = (text: string, term: string) => {
  const esc = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  /* one and two letter names such as C must match exactly, so "c" in "c-suite" is ignored */
  return new RegExp(`(^|[^\\w+#-])${esc}(?![\\w+#-])`, term.length <= 2 ? "" : "i").test(text);
};
export const skillsIn = (q: string) => vocab.filter((v) => has(q, v) || also[v]?.some((a) => has(q, a)));

const roleSkills = (r: Role) => roles[r].skills.flatMap(([, items]) => items.flatMap((x) => x.split(", ").map(norm)));

export const matchJob = (text: string) => {
  const found = skillsIn(text);
  const evidence = ids
    .map((id) => ({ id, title: projects[id].title.split(":")[0], skills: found.filter((s) => stack(id).includes(s)) }))
    .filter((p) => p.skills.length)
    .sort((a, b) => b.skills.length - a.skills.length);
  const shown = new Set(evidence.flatMap((p) => p.skills));
  const score = (r: Role) => found.filter((s) => roleSkills(r).includes(s)).length;
  const asksML = /machine learning|\bML\b|data scien|computer vision|deep learning/i.test(text);
  const role: Role = asksML || score("ml") > score("sde") ? "ml" : "sde";
  return { found, evidence, listed: found.filter((s) => !shown.has(s)), role };
};
