import type { Metadata } from "next";
import Link from "next/link";
import { education, engagementSteps, site, technologies } from "../../data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} for technology services or education programmes.`,
};

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">Contact</p>
        <h1>Let’s talk.</h1>
        <p className="lede lede--wide">
          Reach Technologies for projects and consulting, or Education for
          courses, registration, and learner support. Share a short brief and we
          will route you to the right conversation.
        </p>
      </section>

      <section className="section">
        <div className="split">
          <article className="panel stack panel--tall">
            <p className="eyebrow">{technologies.name}</p>
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 1.85rem)" }}>
              Projects & consulting
            </h2>
            <p className="muted">
              Web and application development, cloud engineering, DevOps,
              security partnerships, and solution consulting.
            </p>
            <div className="contact-list">
              <p>
                General{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              <p>
                Support{" "}
                <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
              </p>
              <p>
                Phone{" "}
                <a href={site.phoneHref}>{site.phone}</a>
              </p>
            </div>
            <p className="sublabel">Helpful to include</p>
            <ul className="detail-list">
              <li>What you are building or improving</li>
              <li>Current stack and cloud environment</li>
              <li>Timeline, constraints, and success criteria</li>
            </ul>
            <a className="btn" href={`mailto:${site.email}`}>
              Email Technologies
            </a>
          </article>

          <article className="panel stack panel--tall">
            <p className="eyebrow">{education.name}</p>
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 1.85rem)" }}>
              Courses & learners
            </h2>
            <p className="muted">
              Programme questions, registration, LMS access, and certificate
              verification.
            </p>
            <div className="contact-list">
              <p>
                Email{" "}
                <a href={`mailto:${education.email}`}>{education.email}</a>
              </p>
              <p>
                Education site{" "}
                <a href={education.externalUrl} target="_blank" rel="noreferrer">
                  education.cloudev.lk
                </a>
              </p>
              <p>
                Student LMS{" "}
                <a href={education.lmsUrl} target="_blank" rel="noreferrer">
                  edu.cloudev.lk
                </a>
              </p>
              <p>
                Phone{" "}
                <a href={site.phoneHref}>{site.phone}</a>
              </p>
            </div>
            <p className="sublabel">Popular programmes</p>
            <ul className="detail-list">
              {education.programmes.map((programme) => (
                <li key={programme.title}>
                  {programme.title} — {programme.duration}
                </li>
              ))}
            </ul>
            <div className="cta-row">
              <a className="btn" href={`mailto:${education.email}`}>
                Email Education
              </a>
              <a
                className="btn btn--ghost"
                href={education.externalUrl}
                target="_blank"
                rel="noreferrer"
              >
                Browse courses
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">What happens next</p>
          <h2>A simple path after you reach out.</h2>
        </div>
        <div className="process-list">
          {engagementSteps.map((step, index) => (
            <article key={step.title} className="process-item">
              <span className="item-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p className="muted">{step.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="panel stack" style={{ maxWidth: "40rem" }}>
          <p className="eyebrow">Visit & follow</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 1.85rem)" }}>
            {site.location}
          </h2>
          <p className="muted">
            ClouDev operates from Sri Lanka and works with clients and learners
            across industries. Prefer LinkedIn or GitHub? We are active there
            too.
          </p>
          <div className="cta-row">
            <a
              className="btn btn--ghost"
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="btn btn--ghost"
              href={site.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <Link className="btn btn--ghost" href="/about">
              About ClouDev
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
