"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { siteData, type Lang, type LocalizedText } from "@/data/site-data";

const d = siteData;
const themeStorageKey = "rakib-portfolio-theme";
type Theme = "light" | "dark";
const themeListeners = new Set<() => void>();
let themeSnapshot: Theme | undefined;

function readThemePreference(): Theme {
  if (typeof window === "undefined") return "light";

  try {
    const savedTheme = window.localStorage.getItem(themeStorageKey);
    return savedTheme === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function getThemeSnapshot(): Theme {
  themeSnapshot ??= readThemePreference();
  return themeSnapshot;
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

function handleThemeStorageChange() {
  themeSnapshot = readThemePreference();
  themeListeners.forEach((listener) => listener());
}

function subscribeToTheme(listener: () => void) {
  themeListeners.add(listener);
  if (themeListeners.size === 1 && typeof window !== "undefined") {
    window.addEventListener("storage", handleThemeStorageChange);
  }

  return () => {
    themeListeners.delete(listener);
    if (themeListeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("storage", handleThemeStorageChange);
    }
  };
}

function saveTheme(theme: Theme) {
  themeSnapshot = theme;
  try {
    window.localStorage.setItem(themeStorageKey, theme);
  } catch {
    // The theme still works for this visit when browser storage is unavailable.
  }
  themeListeners.forEach((listener) => listener());
}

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

function SectionLink({
  target,
  children,
  onActivate,
  ...linkProps
}: {
  target: string;
  children: ReactNode;
  onActivate?: () => void;
  className?: string;
  "aria-label"?: string;
  tabIndex?: number;
}) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onActivate?.();
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const section = document.getElementById(target);
    if (!section) return;

    event.preventDefault();
    if (target === "top") {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    section.scrollIntoView({ block: "start" });
  }

  return (
    <Link href="/" data-scroll-target={target} onClick={handleClick} {...linkProps}>
      {children}
    </Link>
  );
}

const navigation = [
  { id: "about", text: d.nav.about },
  { id: "companies", text: d.nav.companies },
  { id: "products", text: d.nav.products },
  { id: "services", text: d.nav.services },
  { id: "certifications", text: d.nav.certifications },
  { id: "contact", text: d.nav.contact },
];

const socialLinks = [
  {
    name: "WhatsApp",
    action: "Open WhatsApp",
    detail: d.contact.mobile,
    href: `https://wa.me/${d.contact.mobile.replace(/\D/g, "")}`,
  },
];

export default function SiteContent() {
  const lang: Lang = "en";
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  useEffect(() => {
    if (!window.location.hash) return;

    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const themeActionLabel = theme === "light" ? "Switch to dark mode" : "Switch to light mode";
  const themeButtonLabel = theme === "light" ? "Dark" : "Light";

  return (
    <div className="portfolio" lang={lang}>
      <header className="site-header">
        <div className="header-inner">
          <SectionLink className="brand" target="top" aria-label={`${d.branding.monogramSub} home`}>
            <span className="brand-logo-frame">
              <Image
                className="brand-logo"
                src="/images/logo/spdg.jpg"
                alt=""
                width={474}
                height={474}
                preload
              />
            </span>
          </SectionLink>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <SectionLink key={item.id} target={item.id}>
                <T text={item.text} lang={lang} />
              </SectionLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="theme-toggle"
              type="button"
              onClick={() => saveTheme(theme === "light" ? "dark" : "light")}
              aria-label={themeActionLabel}
              aria-pressed={theme === "dark"}
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                {theme === "light" ? (
                  <path d="M16.4 12.8A7.1 7.1 0 0 1 7.2 3.6a7.2 7.2 0 1 0 9.2 9.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <>
                    <circle cx="10" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M10 1.8v1.5m0 13.4v1.5m8.2-8.2h-1.5M3.3 10H1.8m14-5.8-1.1 1.1m-9.4 9.4-1.1 1.1m11.6 0-1.1-1.1m-9.4-9.4L4.2 4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </>
                )}
              </svg>
              <span>{themeButtonLabel}</span>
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
            <SectionLink key={item.id} target={item.id} onActivate={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
              <T text={item.text} lang={lang} />
              <ArrowIcon />
            </SectionLink>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-grid">
            <div className="hero-copy">
              <h1 className="hero-title"><T text={d.hero.name} lang={lang} /><span className="name-period">.</span></h1>
              <p className="hero-role"><T text={d.hero.role} lang={lang} /></p>
              <p className="hero-tagline"><T text={d.hero.tagline} lang={lang} /></p>
              <p className="hero-intro"><T text={d.hero.intro} lang={lang} /></p>
              <div className="hero-actions">
                <SectionLink className="button button-accent" target="companies">
                  <T text={d.hero.ctaPrimary} lang={lang} />
                  <ArrowIcon />
                </SectionLink>
                <SectionLink className="button button-quiet" target="contact">
                  <T text={d.hero.ctaSecondary} lang={lang} />
                </SectionLink>
              </div>
              <div className="hero-caption">
                <span className="caption-line" />
                <span><T text={d.hero.location} lang={lang} /></span>
              </div>
            </div>

            <div className="hero-portrait-wrap">
              <div className="portrait-halo" />
              <div className="hero-card-frame">
                <Image
                  src="/images/img/Professional Corporate Business Card Mockup.png"
                  alt="SPDG and Hwa Tai Industry business card mockup"
                  width={1536}
                  height={1024}
                  className="hero-card-image"
                  preload
                />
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
            <SectionLink target="about" className="scroll-cue">
              <span>SCROLL TO EXPLORE</span>
              <span className="scroll-cue-line" />
            </SectionLink>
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
              <Image
                className="about-portrait"
                src="/images/img/rakib.jpeg"
                alt="Md. Rakibul Islam working in his office"
                width={864}
                height={1152}
              />
              <SectionLink target="contact" className="text-link">
                <T text={d.hero.ctaSecondary} lang={lang} />
                <ArrowIcon />
              </SectionLink>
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
          <div className="group-identity" aria-label={d.companies.subheading[lang]}>
            <div className="group-identity-brand">
              <span className="group-identity-label"><T text={d.companies.identityLabels.parent} lang={lang} /></span>
              <div className="group-identity-logo-frame">
                <Image
                  className="group-identity-logo group-identity-logo-parent"
                  src="/images/logo/siampro-logo.png"
                  alt="Siam Pro Dyechem Group"
                  width={273}
                  height={65}
                />
              </div>
            </div>
            <div className="group-identity-connector" aria-hidden="true">
              <span className="group-identity-line" />
              <span className="group-identity-relationship"><T text={d.companies.identityLabels.relationship} lang={lang} /></span>
              <span className="group-identity-line" />
            </div>
            <div className="group-identity-brand">
              <span className="group-identity-label"><T text={d.companies.identityLabels.company} lang={lang} /></span>
              <div className="group-identity-logo-frame">
                <Image
                  className="group-identity-logo group-identity-logo-company"
                  src="/images/logo/hwa-tai-logo.png"
                  alt="Hwa Tai Industry"
                  width={132}
                  height={150}
                />
              </div>
            </div>
          </div>
          <div className="company-grid">
            {d.companies.items.map((company, index) => (
              <article className="company-card" key={index}>
                <div className="company-card-top">
                  <span className="company-number">0{index + 1}</span>
                  <span className="company-location"><PinIcon /><T text={company.location} lang={lang} /></span>
                </div>
                <div className="company-card-logo" aria-hidden="true">
                  <Image
                    className="company-card-logo-image"
                    src={company.logo}
                    alt=""
                    width={273}
                    height={150}
                  />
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
              <article className={`product-card${index === d.products.groups.length - 1 ? " product-card-care" : ""}`} key={index}>
                <div className="product-card-heading">
                  <span className="product-card-index">0{index + 1}</span>
                  <span className="product-card-count">{String(group.items.length).padStart(2, "0")} items</span>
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

        <section id="services" className="content-section services-section">
          <div className="section-heading section-heading-row">
            <div>
              <span className="section-index">04 — CUSTOMER SUPPORT</span>
              <p className="section-kicker"><T text={d.services.heading} lang={lang} /></p>
              <h2><T text={d.services.subheading} lang={lang} /></h2>
            </div>
          </div>
          <div className="service-grid">
            {d.services.items.map((service) => (
              <article className="service-card" key={service.code}>
                <div className="service-card-top">
                  <span>{service.code}</span>
                  <ArrowIcon />
                </div>
                <h3><T text={service.title} lang={lang} /></h3>
                <p><T text={service.desc} lang={lang} /></p>
                <ul>
                  {service.points.map((point, index) => (
                    <li key={index}><span className="product-bullet" /><T text={point} lang={lang} /></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" className="content-section credentials-section">
          <div className="credentials-intro">
            <span className="section-index">05 — TRUST, BUILT IN</span>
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
            <span className="section-index">06 — LET&apos;S TALK</span>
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
        <section className="content-section social-section" aria-labelledby="social-title">
          <div className="social-layout">
            <div className="social-intro">
              <span className="section-index">07 — CONNECT ONLINE</span>
              <h2 id="social-title">Connect with Rakib</h2>
              <p>Get textile product updates or send Rakib a business enquiry directly on WhatsApp.</p>
            </div>
            <div className="social-links">
              {socialLinks.map((social) => (
                <a
                  className="social-link"
                  href={social.href}
                  key={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Message Rakib on WhatsApp at ${social.detail}`}
                >
                  <span className="social-link-mark" aria-hidden="true">
                    <svg viewBox="0 0 32 32" fill="none">
                      <path d="M16.1 4.5A11.4 11.4 0 0 0 6.2 21.6l-1.5 5.8 5.9-1.5a11.4 11.4 0 1 0 5.5-21.4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                      <path d="M12.1 10.4c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.2-1.3 3s1.3 3.5 1.5 3.8c.2.2 2.5 3.8 6.1 5.2 3 .1 3.6.1 4.3-.2.7-.3 2-1 2.3-1.8s.3-1.6.2-1.8c-.1-.2-.4-.3-.9-.5l-2.6-1.2c-.3-.1-.6-.2-.8.2s-.9 1.2-1.1 1.4c-.2.2-.4.3-.8.1-.4-.2-1.7-.6-3.2-2-1.2-1.1-2-2.4-2.2-2.8-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.2.1-.5 0-.6l-1.2-2.6Z" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="social-link-copy">
                    <small>{social.name} · Direct message</small>
                    <strong>Message Rakib</strong>
                    <span>{social.detail}</span>
                  </span>
                  <span className="social-link-action">
                    {social.action}
                    <ArrowIcon />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <SectionLink className="footer-brand" target="top" aria-label="Hwa Tai Industry, back to top">
          <Image
            src="/images/logo/hwa-tai-logo.png"
            alt="Hwa Tai Industry"
            width={132}
            height={150}
          />
        </SectionLink>
        <div className="footer-copy">
          <p><T text={d.footer.tagline} lang={lang} /></p>
          <small><T text={d.footer.rights} lang={lang} /></small>
        </div>
        <SectionLink className="back-to-top" target="top"><T text={d.footer.backToTop} lang={lang} /><span>↑</span></SectionLink>
      </footer>
    </div>
  );
}
