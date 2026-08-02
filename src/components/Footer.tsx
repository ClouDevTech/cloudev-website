import Link from "next/link";
import { education, site, technologies } from "../data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <p className="footer-name">{site.name}</p>
          <p className="footer-tag">{site.tagline}</p>
          <p className="muted">{site.description}</p>
        </div>

        <div>
          <p className="footer-label">Company</p>
          <ul className="footer-links">
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="footer-label">{technologies.shortName}</p>
          <ul className="footer-links">
            <li>
              <Link href={technologies.href}>Services</Link>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <p className="footer-label">{education.shortName}</p>
          <ul className="footer-links">
            <li>
              <Link href={education.href}>Programmes</Link>
            </li>
            <li>
              <a href={education.externalUrl} target="_blank" rel="noreferrer">
                education.cloudev.lk
              </a>
            </li>
            <li>
              <a href={`mailto:${education.email}`}>{education.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell footer-bottom">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}
