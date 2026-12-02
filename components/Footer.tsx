import { person } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="band band--midnight contact" id="contact">
      <div className="wrap">
        <h2 className="contact__title">
          Have enterprise systems that should be doing more? Let&rsquo;s talk.
        </h2>
        <div className="contact__actions">
          <a className="btn btn--citron" href={person.linkedin} target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn
          </a>
          <a className="btn btn--ghost" href={`mailto:${person.email}`}>
            Email {person.email}
          </a>
        </div>
        <p className="contact__meta">
          {person.name}, {person.credentials}. Based in {person.location}. Open to relocation, hybrid and
          remote work.
        </p>
      </div>
    </footer>
  );
}
