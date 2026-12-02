import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CareerSpan from "@/components/CareerSpan";
import { buildSegments } from "@/lib/segments";
import {
  person,
  roles,
  focusAreas,
  targetRoles,
  education,
  certifications,
  memberships,
  languages,
  formatRange,
} from "@/data/profile";
import { projects } from "@/data/portfolio";

export default function Home() {
  const today = new Date();
  const now: [number, number] = [today.getFullYear(), today.getMonth() + 1];
  const segments = buildSegments(roles, now, formatRange);
  const startYear = Math.min(...roles.map((r) => r.start[0]));

  return (
    <>
      <Header />
      <main id="main">
        <section className="band band--cobalt hero">
          <div className="wrap hero__inner">
            <p className="hero__kicker">
              {person.name}, {person.credentials}
            </p>
            <h1 className="hero__title">
              <span className="hero__line hero__line--tight">Enterprise systems</span>{" "}
              <span className="hero__line hero__line--tight">since {startYear}.</span>{" "}
              <span className="hero__line hero__line--wide">Agentic AI now.</span>
            </h1>
            <div className="hero__foot">
              <p className="hero__lede">
                I started at Oracle supporting receivables. Today I&rsquo;m a solution architect at{" "}
                {person.currentCompany}, and my focus is making AI and intelligent agents work inside the
                systems enterprises already run.
              </p>
              <div className="hero__actions">
                <a className="btn btn--citron" href="#journey">
                  See the journey
                </a>
                <a className="btn btn--ghost" href={person.linkedin} target="_blank" rel="noopener noreferrer">
                  Connect on LinkedIn
                </a>
              </div>
            </div>
            <CareerSpan segments={segments} startYear={startYear} endYear={now[0]} />
          </div>
        </section>

        <section className="band band--paper" id="about" aria-labelledby="about-title">
          <div className="wrap about">
            <h2 className="about__statement" id="about-title">
              I make AI practical, safe and measurable for the enterprise.
            </h2>
            <div className="about__body">
              <p>
                I&rsquo;ve spent more than 25 years in enterprise IT, much of it deep in ERP: Oracle E-Business
                Suite financials, project accounting and the supply chain flows that feed them. That is the
                ground AI has to work on, and I know it well.
              </p>
              <p>
                Over the last few years I&rsquo;ve focused on generative AI, agentic workflows and AI for
                business strategy, with study at Caltech, MIT Sloan and Wharton. I bridge business,
                operations and technical teams: translating requirements, defining success metrics,
                prioritizing use cases and delivering in complex, regulated environments.
              </p>
              <p>My specialty is rapid adoption of AI and machine learning in small and mid-size enterprises.</p>
            </div>
          </div>

          <div className="wrap">
            <ul className="focus">
              {focusAreas.map((area) => (
                <li key={area.title} className="focus__item">
                  <h3>{area.title}</h3>
                  <p>{area.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band band--midnight" id="journey" aria-labelledby="journey-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="journey-title">Career journey</h2>
              <p>{roles.length} roles, newest first. Oracle financials at one end, AI agents at the other.</p>
            </div>
            <ol className="timeline">
              {roles.map((role) => (
                <li key={role.id} id={role.id} className="timeline__item" data-current={role.end === null}>
                  <p className="timeline__year">{role.start[0]}</p>
                  <div className="timeline__body">
                    <h3>{role.company}</h3>
                    <p className="timeline__title">{role.title}</p>
                    <p className="timeline__meta">
                      {formatRange(role)}, {role.location}
                    </p>
                    {role.summary ? <p className="timeline__summary">{role.summary}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band band--paper" id="credentials" aria-labelledby="credentials-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="credentials-title">Credentials</h2>
              <p>An MBA, then back to school for AI while still doing the day job.</p>
            </div>

            <div className="creds">
              <div className="creds__main">
                <h3 className="creds__heading">Education</h3>
                <ul className="rows">
                  {education.map((item) => (
                    <li key={`${item.school}-${item.program}`} className="rows__row">
                      <span className="rows__school">{item.school}</span>
                      <span className="rows__program">{item.program}</span>
                      <span className="rows__years">{item.years}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="creds__side">
                <h3 className="creds__heading">Certifications</h3>
                <ul className="plain">
                  {certifications.map((cert) => (
                    <li key={cert}>{cert}</li>
                  ))}
                </ul>

                <h3 className="creds__heading">Memberships</h3>
                <ul className="plain">
                  {memberships.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>

                <h3 className="creds__heading">Languages</h3>
                <p className="creds__inline">{languages.join(", ")}</p>
              </div>
            </div>

            <div className="seeking">
              <h3 className="creds__heading">Roles I&rsquo;m looking for</h3>
              <ul className="seeking__list">
                {targetRoles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="band band--cobalt teaser" aria-labelledby="portfolio-title">
          <div className="wrap teaser__inner">
            <h2 id="portfolio-title">Portfolio</h2>
            <p>
              {projects.length > 0
                ? `${projects.length} case ${projects.length === 1 ? "study" : "studies"} from recent AI and ERP work.`
                : "Case studies from AI and ERP work will be published here. The page is ready for them."}
            </p>
            <Link className="btn btn--citron" href="/portfolio">
              Open the portfolio
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
