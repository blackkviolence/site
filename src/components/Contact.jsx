import { SITE } from "../config.js";
export default function Contact() {
  return (
    <section className="contact">
      <p className="bio">{SITE.bio}</p>
      <a className="mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
      <ul>
        {SITE.links.map((l) => (
          <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>
        ))}
      </ul>
    </section>
  );
}
