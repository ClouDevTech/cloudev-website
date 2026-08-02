import type { Metadata } from "next";
import Link from "next/link";
import { education } from "../../data/site";

export const metadata: Metadata = {
  title: "Education",
  description: education.summary,
};

export default function EducationPage() {
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">ClouDev · Learning</p>
        <h1>{education.name}</h1>
        <p className="lede lede--wide">{education.intro}</p>
        <div className="cta-row" style={{ marginTop: "1.75rem" }}>
          <a
            className="btn"
            href={education.externalUrl}
            target="_blank"
            rel="noreferrer"
          >
            Visit education.cloudev.lk
          </a>
          <a
            className="btn btn--ghost"
            href={education.lmsUrl}
            target="_blank"
            rel="noreferrer"
          >
            Student LMS
          </a>
        </div>
      </section>

      <section className="section">
        <div className="section-head section-head--wide">
          <p className="eyebrow">Programmes</p>
          <h2>Training shaped by real delivery work.</h2>
          <p className="muted">
            Each programme combines live mentoring, weekly labs, and outcomes you
            can demonstrate in interviews and on the job.
          </p>
        </div>
        <div className="programme-list">
          {education.programmes.map((programme, index) => (
            <article
              key={programme.title}
              className="programme-item programme-item--rich"
            >
              <span className="item-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="programme-meta">
                  <h3>{programme.title}</h3>
                  <p className="meta-line">
                    {programme.duration} · {programme.level} · {programme.format}
                  </p>
                </div>
                <p className="muted">{programme.body}</p>
                <div className="rich-split">
                  <div>
                    <p className="sublabel">You will learn to</p>
                    <ul className="detail-list">
                      {programme.outcomes.map((outcome) => (
                        <li key={outcome}>{outcome}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="sublabel">Modules</p>
                    <ul className="detail-list">
                      {programme.modules.map((module) => (
                        <li key={module}>{module}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Why learn with us</p>
          <h2>Benefits that show up on the job.</h2>
        </div>
        <div className="benefit-list">
          {education.benefits.map((benefit, index) => (
            <article key={benefit.title} className="benefit-item">
              <span className="item-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{benefit.title}</h3>
                <p className="muted">{benefit.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Who it is for</p>
          <h2>Built for engineers at inflection points.</h2>
        </div>
        <ul className="audience-list">
          {education.audience.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="cta-band">
        <div>
          <p className="eyebrow">Ready to enrol</p>
          <h2>Explore courses, register, and verify certificates online.</h2>
          <p className="muted" style={{ marginTop: "0.75rem", maxWidth: "34rem" }}>
            Full syllabi, schedules, and registration live on the Education site.
            Students access materials through ClouDev LMS.
          </p>
        </div>
        <div className="cta-row">
          <a
            className="btn"
            href={education.externalUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open Education site
          </a>
          <Link className="btn btn--ghost" href="/contact">
            Ask a question
          </Link>
        </div>
      </section>
    </main>
  );
}
