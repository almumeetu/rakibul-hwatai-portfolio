"use client";

import { useState } from "react";
import { siteData, type Lang, type LocalizedText } from "@/data/site-data";

const d = siteData;

function T({ text, lang }: { text: LocalizedText; lang: Lang }) {
  return <>{text[lang]}</>;
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="m22 7-10 5L2 7" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
      <path d="M2 12h20m-10-10a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

const navigation = [
  { id: "about", text: d.nav.about },
  { id: "companies", text: d.nav.companies },
  { id: "products", text: d.nav.products },
  { id: "certifications", text: d.nav.certifications },
  { id: "contact", text: d.nav.contact },
];

export default function SiteContent() {
  const [lang, setLang] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio" lang={lang}>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={d.branding.monogramSub}>
            <span className="brand-mark">{d.branding.monogram.slice(0, 2)}</span>
            <span className="brand-copy">
              <strong>{d.branding.monogramSub}</strong>
              <span>TEXTILE COLOUR · CHEMISTRY</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                <T text={item.text} lang={lang} />
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="language-toggle"
              type="button"
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              aria-label={lang === "en" ? "Switch to Bengali" : "Switch to English"}
            >
              {lang === "en" ? d.langLabel.bn : d.langLabel.en}
            </button>
            <button
              className={`menu-toggle${menuOpen ? " is-open" : ""}`}
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <nav
          id="mobile-navigation"
          className={`mobile-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
        >
          {navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
              <T text={item.text} lang={lang} />
              <ArrowIcon />
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow hero-eyebrow">
                <span className="status-dot" />
                <T text={d.hero.kicker} lang={lang} />
              </div>
              <h1><T text={d.hero.name} lang={lang} /><span className="name-period">.</span></h1>
              <p className="hero-role"><T text={d.hero.role} lang={lang} /></p>
              <p className="hero-tagline"><T text={d.hero.tagline} lang={lang} /></p>
              <p className="hero-intro"><T text={d.hero.intro} lang={lang} /></p>
              <div className="hero-actions">
                <a className="button button-accent" href="#companies">
                  <T text={d.hero.ctaPrimary} lang={lang} />
                  <ArrowIcon />
                </a>
                <a className="button button-quiet" href="#contact">
                  <T text={d.hero.ctaSecondary} lang={lang} />
                </a>
              </div>
              <div className="hero-caption">
                <span className="caption-line" />
                <span><T text={d.hero.location} lang={lang} /></span>
              </div>
            </div>

            <div className="hero-portrait-wrap">
              <div className="portrait-halo" />
              <div className="portrait-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/rakibul-cutout.png" alt="Md. Rakibul Islam" className="portrait-image" />
              </div>
              <div className="portrait-note">
                <span className="note-symbol">R.</span>
                <span>
                  <strong><T text={d.hero.portraitNoteTitle} lang={lang} /></strong>
                  <small><T text={d.hero.portraitNoteText} lang={lang} /></small>
                </span>
              </div>
              <span className="portrait-index">HWA TAI · SPDG</span>
            </div>
          </div>

          <div className="hero-stats">
            {d.hero.stats.map((stat) => (
              <div className="stat-item" key={stat.value}>
                <strong>{stat.value}</strong>
                <span><T text={stat.label} lang={lang} /></span>
              </div>
            ))}
            <a href="#about" className="scroll-cue">
              <span>SCROLL TO EXPLORE</span>
              <span className="scroll-cue-line" />
            </a>
          </div>
        </section>

        <section id="about" className="content-section about-section">
          <div className="section-heading">
            <span className="section-index">01 — THE APPROACH</span>
            <p className="section-kicker"><T text={d.about.heading} lang={lang} /></p>
            <h2><T text={d.about.subheading} lang={lang} /></h2>
          </div>
          <div className="about-layout">
            <div className="about-story">
              {d.about.paragraphs.map((paragraph, index) => (
                <p key={index}><T text={paragraph} lang={lang} /></p>
              ))}
              <a href="#contact" className="text-link">
                <T text={d.hero.ctaSecondary} lang={lang} />
                <ArrowIcon />
              </a>
            </div>
            <div className="highlight-list">
              {d.about.highlights.map((highlight, index) => (
                <article className="highlight-card" key={index}>
                  <span className="highlight-number">0{index + 1}</span>
                  <div>
                    <h3><T text={highlight.title} lang={lang} /></h3>
                    <p><T text={highlight.desc} lang={lang} /></p>
                  </div>
                  <ArrowIcon />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="companies" className="content-section group-section">
          <div className="section-heading section-heading-row">
            <div>
              <span className="section-index">02 — A GLOBAL NETWORK</span>
              <p className="section-kicker"><T text={d.companies.heading} lang={lang} /></p>
              <h2><T text={d.companies.subheading} lang={lang} /></h2>
            </div>
            <span className="section-aside">THAILAND <i>·</i> BANGLADESH <i>·</i> TAIWAN <i>·</i> PAKISTAN</span>
          </div>
          <div className="company-grid">
            {d.companies.items.map((company, index) => (
              <article className="company-card" key={index}>
                <div className="company-card-top">
                  <span className="company-number">0{index + 1}</span>
                  <span className="company-location"><PinIcon /><T text={company.location} lang={lang} /></span>
                </div>
                <div className="company-card-body">
                  <span className="company-role"><T text={company.role} lang={lang} /></span>
                  <h3><T text={company.name} lang={lang} /></h3>
                  <p><T text={company.desc} lang={lang} /></p>
                </div>
                <span className="company-card-rule" />
              </article>
            ))}
          </div>
          <p className="group-note"><T text={d.companies.additionalEntities} lang={lang} /></p>
        </section>

        <section id="products" className="content-section products-section">
          <div className="section-heading">
            <span className="section-index">03 — MADE FOR TEXTILES</span>
            <p className="section-kicker"><T text={d.products.heading} lang={lang} /></p>
            <h2><T text={d.products.subheading} lang={lang} /></h2>
          </div>
          <div className="product-grid">
            {d.products.groups.map((group, index) => (
              <article className="product-card" key={index}>
                <div className="product-card-heading">
                  <span>0{index + 1}</span>
                  <ArrowIcon />
                </div>
                <h3><T text={group.title} lang={lang} /></h3>
                <ul>
                  {group.items.map((item, itemIndex) => (
                    <li key={itemIndex}><span className="product-bullet" /><T text={item} lang={lang} /></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" className="content-section credentials-section">
          <div className="credentials-intro">
            <span className="section-index">04 — TRUST, BUILT IN</span>
            <p className="section-kicker"><T text={d.certifications.heading} lang={lang} /></p>
            <h2><T text={d.certifications.subheading} lang={lang} /></h2>
          </div>
          <div className="credential-grid">
            {d.certifications.items.map((credential, index) => (
              <article className="credential-card" key={credential.name}>
                <span className="credential-number">0{index + 1}</span>
                <h3>{credential.name}</h3>
                <p><T text={credential.desc} lang={lang} /></p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="content-section contact-section">
          <div className="contact-intro">
            <span className="section-index">05 — LET&apos;S TALK</span>
            <p className="section-kicker"><T text={d.contact.heading} lang={lang} /></p>
            <h2><T text={d.contact.subheading} lang={lang} /></h2>
            <a className="button button-dark" href={`mailto:${d.contact.email}`}>
              <T text={d.contact.cta} lang={lang} />
              <ArrowIcon />
            </a>
          </div>
          <div className="contact-details">
            <div className="office-grid">
              {d.contact.offices.map((office, index) => (
                <article className="office-card" key={index}>
                  <span className="contact-icon"><PinIcon /></span>
                  <h3><T text={office.title} lang={lang} /></h3>
                  <address>
                    {office.lines.map((line, lineIndex) => (
                      <span key={lineIndex}><T text={line} lang={lang} /></span>
                    ))}
                  </address>
                </article>
              ))}
            </div>
            <div className="contact-link-grid">
              <a className="contact-link" href={`tel:${d.contact.mobile.replace(/[^\d+]/g, "")}`}>
                <span className="contact-icon"><PhoneIcon /></span>
                <span><small><T text={d.contact.mobileLabel} lang={lang} /></small><strong>{d.contact.mobile}</strong></span>
                <ArrowIcon />
              </a>
              {d.contact.phone !== d.contact.mobile && (
                <a className="contact-link" href={`tel:${d.contact.phone.replace(/[^\d+]/g, "")}`}>
                  <span className="contact-icon"><PhoneIcon /></span>
                  <span><small><T text={d.contact.phoneLabel} lang={lang} /></small><strong>{d.contact.phone}</strong></span>
                  <ArrowIcon />
                </a>
              )}
              {d.contact.fax && (
                <div className="contact-link">
                  <span className="contact-icon"><PhoneIcon /></span>
                  <span><small><T text={d.contact.faxLabel} lang={lang} /></small><strong>{d.contact.fax}</strong></span>
                </div>
              )}
              <a className="contact-link" href={`mailto:${d.contact.email}`}>
                <span className="contact-icon"><MailIcon /></span>
                <span><small><T text={d.contact.emailLabel} lang={lang} /></small><strong>{d.contact.email}</strong></span>
                <ArrowIcon />
              </a>
              {d.contact.websites.map((website) => (
                <a className="contact-link" href={`https://${website}`} target="_blank" rel="noreferrer" key={website}>
                  <span className="contact-icon"><GlobeIcon /></span>
                  <span><small><T text={d.contact.webLabel} lang={lang} /></small><strong>{website}</strong></span>
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#top">{d.branding.monogram}<span>.</span></a>
        <div className="footer-copy">
          <p><T text={d.footer.tagline} lang={lang} /></p>
          <small><T text={d.footer.rights} lang={lang} /></small>
        </div>
        <a className="back-to-top" href="#top"><T text={d.footer.backToTop} lang={lang} /><span>↑</span></a>
      </footer>
    </div>
  );
}
