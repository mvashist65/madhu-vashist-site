import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { projects, plannedTopics } from "@/data/portfolio";
import { person } from "@/data/profile";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Case studies from ${person.name}'s AI and ERP work.`,
};

export default function Portfolio() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="band band--cobalt page-hero">
          <div className="wrap">
            <h1 className="page-hero__title">Portfolio</h1>
            <p className="page-hero__lede">
              Case studies from AI and ERP work: what the problem was, what got built and what changed.
            </p>
          </div>
        </section>

        <section className="band band--paper">
          <div className="wrap">
            {projects.length > 0 ? (
              <ul className="projects">
                {projects.map((project) => {
                  const inner = (
                    <>
                      <span className="projects__year">{project.year}</span>
                      <h2>{project.title}</h2>
                      <p>{project.summary}</p>
                      <ul className="projects__tags">
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </>
                  );
                  return (
                    <li key={project.slug} className="projects__item">
                      {project.href ? (
                        <a href={project.href} className="projects__link">
                          {inner}
                        </a>
                      ) : (
                        <div className="projects__link">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="empty">
                <h2>Nothing published here yet.</h2>
                <p>
                  Case studies will be published here. To hear about the work in the meantime, get in touch
                  on LinkedIn.
                </p>
                <div className="empty__actions">
                  <a className="btn btn--cobalt" href={person.linkedin} target="_blank" rel="noopener noreferrer">
                    Connect on LinkedIn
                  </a>
                  <Link className="btn btn--outline" href="/#journey">
                    See the career journey
                  </Link>
                </div>

                <h3 className="creds__heading">Topics the write-ups will cover</h3>
                <ul className="plain plain--two">
                  {plannedTopics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
