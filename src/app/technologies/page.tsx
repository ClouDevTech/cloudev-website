import type { Metadata } from "next";
import Link from "next/link";
import { engagementSteps, site, technologies } from "../../data/site";

export const metadata: Metadata = {
  title: "Technologies",
  description: technologies.summary,
};

export default function TechnologiesPage() {
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">ClouDev · Services</p>
        <h1>{technologies.name}</h1>
        <p className="lede lede--wide">{technologies.intro}</p>
        <div className="cta-row" style={{ marginTop: "1.75rem" }}>
          <Link className="btn" href="/contact">
            Start a project
          </Link>
          <a className="btn btn--ghost" href={`mailto:${site.email}`}>
            Email {site.email}
          </a>
        </div>
      </section>

      <section className="section">
        <div className="section-head section-head--wide">
          <p className="eyebrow">What we deliver</p>
          <h2>Services for teams that need to move with confidence.</h2>
          <p className="muted">
            Engage us for a focused workstream or a broader delivery partnership.
            Every engagement keeps security and operability in the same
            conversation as features.
          </p>
        </div>
        <div className="service-list">
          {technologies.services.map((service, index) => (
            <article key={service.title} className="service-item service-item--rich">
              <span className="item-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{service.title}</h3>
                <p className="muted">{service.body}</p>
                <ul className="detail-list">
                  {service.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Outcomes</p>
          <h2>What good looks like when we finish.</h2>
        </div>
        <div className="outcome-list">
          {technologies.outcomes.map((outcome, index) => (
            <article key={outcome.title} className="outcome-item">
              <span className="item-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{outcome.title}</h3>
                <p className="muted">{outcome.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Engagement</p>
          <h2>A clear path from discovery to enablement.</h2>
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
        <div className="section-head">
          <p className="eyebrow">Sectors</p>
          <h2>Experience across industries that demand trust.</h2>
          <p className="muted">
            We have delivered across sectors where reliability, compliance, and
            careful change management are non-negotiable.
          </p>
        </div>
        <div className="sector-strip">
          {technologies.sectors.map((sector) => (
            <span key={sector}>{sector}</span>
          ))}
        </div>
        <div className="capability-grid" style={{ marginTop: "2rem" }}>
          {technologies.capabilities.map((item) => (
            <p key={item} className="capability-item">
              {item}
            </p>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div>
          <p className="eyebrow">Partner with us</p>
          <h2>Need a secure build, a cloud plan, or a delivery partner?</h2>
          <p className="muted" style={{ marginTop: "0.75rem", maxWidth: "34rem" }}>
            Share your context—stack, timeline, and constraints—and we will
            propose a practical next step.
          </p>
        </div>
        <Link className="btn" href="/contact">
          Talk to Technologies
        </Link>
      </section>
    </main>
  );
}
