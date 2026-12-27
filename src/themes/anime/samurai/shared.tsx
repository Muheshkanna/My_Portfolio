import { profile, roles, type Role } from "@/content";
export const ext = { target: "_blank", rel: "noopener noreferrer" };
export const List = ({ items, c }: { items: string[]; c: string }) => <ul className={c}>{items.map((x) => <li key={x}>{x}</li>)}</ul>;
export const Links = ({ live, code }: { live?: string; code: string }) => (
  <p className="sm-links">{live && <a href={live} {...ext}>Live app</a>}<a href={code} {...ext}>Source code</a></p>
);
export const Me = ({ role }: { role: Role }) => (
  <p className="sm-links"><a href={roles[role].resume} download>Download resume</a><a href={profile.github} {...ext}>GitHub</a><a href={profile.linkedin} {...ext}>LinkedIn</a></p>
);
export const Contact = () => (
  <section id="contact"><h2>Contact</h2>
    <p>I can start right away.</p>
    <p className="sm-links"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={`tel:+91${profile.phone}`}>{profile.phone}</a><a href={roles.ml.resume} download>ML resume</a><a href={roles.sde.resume} download>Developer resume</a></p>
  </section>
);
