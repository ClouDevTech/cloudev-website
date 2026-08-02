import type { Metadata } from "next";
import Link from "next/link";
import {
  education,
  founder,
  principles,
  site,
  technologies,
  timeline,
} from "../../data/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${site.name}, founded in ${site.founded} in ${site.location}.`,
};

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">About</p>
        <h1>{site.name}</h1>
        <p className="lede lede--wide">
          Founded in {site.founded} and based in {site.location}, ClouDev helps
          organisations ship secure digital systems—and trains the engineers who
          run them. One brand. Two connected sides.
        </p>
      </section>

      <section className="section">
        <div className="split">
          <article className="stack">
            <p className="eyebrow">One company, two sides</p>
            <h2>Practice and teaching, connected on purpose.</h2>
            <p className="muted">
              <Link href={technologies.href}>{technologies.name}</Link> delivers
              web and application development, cloud engineering, DevOps, and
              security consulting for teams that need to scale with confidence.
            </p>
            <p className="muted">
              <Link href={education.href}>{education.name}</Link> turns that same
              practice into mentor-led programmes—labs, live sessions, and
              verifiable certificates for modern engineers.
            </p>
            <p className="muted">
              The result is a single brand with a clear promise: build securely,
              and teach what actually works in production. Client work informs
              the curriculum; teaching keeps our delivery sharp.
            </p>
          </article>

          <aside className="panel stack">
            <p className="eyebrow">At a glance</p>
            <p className="muted">
              Founded: <strong>{site.founded}</strong>
            </p>
            <p className="muted">
              Location: <strong>{site.location}</strong>
            </p>
            <p className="muted">
              Website:{" "}
              <a href={site.url}>
                <strong>cloudev.lk</strong>
              </a>
            </p>
            <p className="muted">
              Education:{" "}
              <a href={education.externalUrl} target="_blank" rel="noreferrer">
                <strong>education.cloudev.lk</strong>
              </a>
            </p>
            <div className="chip-row">
              <span className="chip">Technologies</span>
              <span className="chip">Education</span>
              <span className="chip">DevOps</span>
              <span className="chip">Cloud security</span>
              <span className="chip">DevSecOps</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Story</p>
          <h2>From founding to a dual practice.</h2>
        </div>
        <div className="timeline">
          {timeline.map((item) => (
            <article key={item.title} className="timeline-item">
              <p className="timeline-year">{item.year}</p>
              <div>
                <h3>{item.title}</h3>
                <p className="muted">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Principles</p>
          <h2>How we decide what “good” looks like.</h2>
        </div>
        <div className="principle-list">
          {principles.map((item, index) => (
            <article key={item.title} className="principle-item">
              <span className="item-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{item.title}</h3>
                <p className="muted">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Founder</p>
          <h2>{founder.fullName}</h2>
          <p className="muted">
            {founder.title} · {founder.role} · {founder.company}
          </p>
        </div>
        <div className="split">
          <article className="stack">
            <p className="lede" style={{ marginTop: 0 }}>
              {founder.headline}
            </p>
            {founder.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 28)} className="muted">
                {paragraph}
              </p>
            ))}
            <div>
              <p className="sublabel">Education</p>
              <ul className="detail-list">
                {founder.education.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="cta-row">
              <a
                className="btn btn--ghost"
                href={founder.links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="btn btn--ghost"
                href={founder.links.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                className="btn btn--ghost"
                href={founder.links.website}
                target="_blank"
                rel="noreferrer"
              >
                Personal site
              </a>
            </div>
          </article>
          <aside className="panel stack">
            <p className="eyebrow">Focus</p>
            <div className="chip-row">
              {founder.focus.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="cta-band">
        <div>
          <p className="eyebrow">Work with us</p>
          <h2>Projects, training, or both—start a conversation.</h2>
        </div>
        <Link className="btn" href="/contact">
          Contact ClouDev
        </Link>
      </section>
    </main>
  );
}
