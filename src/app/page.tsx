import Image from "next/image";
import Link from "next/link";
import {
  education,
  engagementSteps,
  principles,
  site,
  technologies,
} from "../data/site";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-brand reveal">
            <Image
              src="/cloudev-logo.png"
              alt={site.name}
              width={360}
              height={108}
              priority
              className="hero-logo"
            />
          </div>
          <p className="eyebrow reveal reveal--delay-1">{site.tagline}</p>
          <h1 className="reveal reveal--delay-2">
            Technology and education, built as one practice.
          </h1>
          <p className="lede reveal reveal--delay-3">{site.longDescription}</p>
          <div className="cta-row reveal reveal--delay-4">
            <Link className="btn" href={technologies.href}>
              ClouDev Technologies
            </Link>
            <Link className="btn btn--ghost" href={education.href}>
              ClouDev Education
            </Link>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-visual__glow" />
          <div className="hero-visual__ring" />
          <div className="hero-visual__grid" />
          <div className="hero-visual__code">
            <span>build</span>
            <span>secure</span>
            <span>teach</span>
          </div>
        </div>
      </section>

      <section className="pillars" aria-label="ClouDev business units">
        <Link href={technologies.href} className="pillar">
          <p className="pillar-kicker">01 · Services</p>
          <h2>{technologies.name}</h2>
          <p className="muted lead-muted">{technologies.tagline}</p>
          <p className="muted">{technologies.intro}</p>
          <ul className="compact-list">
            {technologies.services.slice(0, 4).map((service) => (
              <li key={service.title}>{service.title}</li>
            ))}
          </ul>
          <span className="pillar-arrow">Explore services →</span>
        </Link>
        <Link href={education.href} className="pillar">
          <p className="pillar-kicker">02 · Learning</p>
          <h2>{education.name}</h2>
          <p className="muted lead-muted">{education.tagline}</p>
          <p className="muted">{education.intro}</p>
          <ul className="compact-list">
            {education.programmes.map((programme) => (
              <li key={programme.title}>{programme.title}</li>
            ))}
          </ul>
          <span className="pillar-arrow">Explore programmes →</span>
        </Link>
      </section>

      <section className="section">
        <div className="section-head section-head--wide">
          <p className="eyebrow">Capabilities</p>
          <h2>What teams ask us to own.</h2>
          <p className="muted">
            Product delivery, cloud platforms, automation, and security—connected
            end to end so shipping stays reliable as you grow.
          </p>
        </div>
        <div className="capability-grid">
          {technologies.capabilities.map((item) => (
            <p key={item} className="capability-item">
              {item}
            </p>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">How we work</p>
          <h2>Secure delivery, taught by people who ship.</h2>
          <p className="muted">
            Clients get production-ready systems. Learners get curricula shaped
            by the same cloud, DevOps, and security practice.
          </p>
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
          <p className="eyebrow">Principles</p>
          <h2>What stays true across every engagement.</h2>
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
          <p className="eyebrow">Sectors</p>
          <h2>Experience where trust matters.</h2>
        </div>
        <div className="sector-strip" aria-label="Sectors served">
          {technologies.sectors.map((sector) => (
            <span key={sector}>{sector}</span>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div>
          <p className="eyebrow">Next step</p>
          <h2>Tell us what you are building—or learning.</h2>
          <p className="muted" style={{ marginTop: "0.75rem", maxWidth: "32rem" }}>
            Project kickoff, architecture review, cohort enrolment, or a quick
            question—we will point you to the right side of ClouDev.
          </p>
        </div>
        <div className="cta-row">
          <Link className="btn" href="/contact">
            Contact ClouDev
          </Link>
          <a
            className="btn btn--ghost"
            href={education.externalUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open Education site
          </a>
        </div>
      </section>
    </main>
  );
}
