import Image from "next/image";
import type { ReactNode } from "react";
import { siteData, type Lang, type LocalizedText } from "@/data/site-data";
import MobileNavigation from "@/components/MobileNavigation";
import ThemeToggle from "@/components/ThemeToggle";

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

function BrandMonogram({ size = 44 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      className="brand-monogram-svg"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
    >
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="11"
        fill="var(--surface-raised)"
        stroke="var(--accent-border-hover)"
        strokeWidth="1.5"
      />
      <rect x="2" y="2" width="44" height="44" rx="10.5" fill="var(--accent-wash)" />
      <path
        d="M10.1 34V14.5H18.8C22.5 14.5 24.9 16.6 24.9 19.9C24.9 22.8 23.1 24.7 20.2 25.2L25.5 34H21.3L16.5 25.5H13.7V34H10.1ZM13.7 22.5H18.4C20.3 22.5 21.3 21.6 21.3 20C21.3 18.4 20.3 17.5 18.4 17.5H13.7V22.5Z"
        fill="var(--foreground)"
      />
      <rect x="28.8" y="14.5" width="3.7" height="19.5" rx="0.6" fill="var(--accent)" />
      <circle cx="35.8" cy="32" r="2.1" fill="var(--accent-deep)" />
    </svg>
  );
}

function EmployerBadge({ size = "sm" }: { size?: "sm" | "md" | "icon" }) {
  return (
    <span className={`employer-logo-frame employer-logo-${size}`}>
      <Image
        src={d.employer.logo}
        alt={d.employer.name.en}
        width={72}
        height={96}
        className="employer-logo-img"
      />
    </span>
  );
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionLink({
  target,
  children,
  ...linkProps
}: {
  target: string;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}) {
  return (
    <a href={`#${target}`} {...linkProps}>
      {children}
    </a>
  );
}

const navigation = [
  { id: "about", text: d.nav.about },
  { id: "focus", text: d.nav.expertise },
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

  return (
    <div className="portfolio" lang={lang}>
      <header className="site-header">
        <div className="header-inner">
          <SectionLink className="brand" target="top" aria-label={`${d.branding.fullName[lang]} home`}>
            <span className="brand-monogram" aria-hidden="true">
              <BrandMonogram size={44} />
            </span>
            <span className="brand-text">
              <strong><T text={d.branding.fullName} lang={lang} /></strong>
              <small>Sales &amp; Business Dev</small>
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
            <ThemeToggle />
            <MobileNavigation items={navigation.map((item) => ({ id: item.id, label: item.text[lang] }))} />
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-grid">
            <div className="hero-copy">
              <h1 className="hero-title">
                <T text={d.hero.name} lang={lang} />
                <span className="name-period">.</span>
              </h1>
              <p className="hero-role"><T text={d.hero.role} lang={lang} /></p>
              <div className="hero-employer-badge">
                <EmployerBadge size="sm" />
                <span>
                  <small><T text={d.employer.badgePrefix} lang={lang} /></small>{" "}
                  <strong><T text={d.employer.name} lang={lang} /></strong>
                  <span className="hero-employer-sep" aria-hidden="true">·</span>
                  <span><T text={d.employer.location} lang={lang} /></span>
                </span>
              </div>
              <p className="hero-tagline"><T text={d.hero.tagline} lang={lang} /></p>
              <p className="hero-intro"><T text={d.hero.intro} lang={lang} /></p>
              <div className="hero-actions">
                <SectionLink className="button button-accent" target="services">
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
              <div className="hero-card-frame hero-portrait-frame">
                <Image
                  src="/images/img/rakib.jpeg"
                  alt="Md. Rakibul Islam working at his desk"
                  width={864}
                  height={1152}
                  className="hero-card-image hero-portrait-image"
                  preload
                  fetchPriority="high"
                />
              </div>
              <div className="portrait-note">
                <span className="note-symbol">R.</span>
                <span>
                  <strong><T text={d.hero.portraitNoteTitle} lang={lang} /></strong>
                  <small><T text={d.hero.portraitNoteText} lang={lang} /></small>
                </span>
              </div>
              <span className="portrait-index">{d.hero.portraitIndex}</span>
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
            <p className="section-kicker"><T text={d.about.heading} lang={lang} /></p>
            <h2><T text={d.about.subheading} lang={lang} /></h2>
          </div>
          <div className="about-layout">
            <div className="about-story">
              {d.about.paragraphs.map((paragraph, index) => (
                <p key={index}><T text={paragraph} lang={lang} /></p>
              ))}
              <dl className="profile-facts">
                {d.about.profileFacts.map((fact) => (
                  <div className="profile-fact" key={fact.label.en}>
                    <dt><T text={fact.label} lang={lang} /></dt>
                    <dd><T text={fact.value} lang={lang} /></dd>
                  </div>
                ))}
              </dl>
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

        <section id="focus" className="content-section group-section">
          <div className="section-heading section-heading-row">
            <div>
              <p className="section-kicker"><T text={d.expertise.heading} lang={lang} /></p>
              <h2><T text={d.expertise.subheading} lang={lang} /></h2>
            </div>
            <ul className="section-aside" aria-label="Core textile segments">
              {d.expertise.tags.map((tag) => (
                <li className="section-country-chip section-focus-chip" key={tag}>
                  <span className="focus-chip-dot" aria-hidden="true" />
                  <span>{tag}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="group-identity role-snapshot" aria-label="Career and focus overview">
            <div className="role-snapshot-block">
              <span className="group-identity-label"><T text={d.expertise.snapshot.leftLabel} lang={lang} /></span>
              <strong><T text={d.expertise.snapshot.leftValue} lang={lang} /></strong>
              <small><T text={d.expertise.snapshot.leftMeta} lang={lang} /></small>
            </div>
            <div className="group-identity-connector role-snapshot-connector" aria-hidden="true">
              <span className="group-identity-line" />
              <span className="group-identity-relationship"><T text={d.expertise.snapshot.connector} lang={lang} /></span>
              <span className="group-identity-line" />
            </div>
            <div className="role-snapshot-block role-snapshot-employer">
              <span className="group-identity-label"><T text={d.expertise.snapshot.rightLabel} lang={lang} /></span>
              <div className="role-employer-row">
                <EmployerBadge size="md" />
                <div className="role-employer-copy">
                  <strong><T text={d.expertise.snapshot.rightValue} lang={lang} /></strong>
                  <small><T text={d.expertise.snapshot.rightMeta} lang={lang} /></small>
                </div>
              </div>
            </div>
          </div>

          <div className="company-grid">
            {d.expertise.items.map((item, index) => (
              <article className="company-card focus-card" key={item.title.en}>
                <div className="company-card-top">
                  <span className="company-number">0{index + 1}</span>
                  <span className="focus-card-tag">{item.tag}</span>
                </div>
                <div className="company-card-body">
                  <span className="company-role"><T text={item.role} lang={lang} /></span>
                  <h3><T text={item.title} lang={lang} /></h3>
                  <p><T text={item.desc} lang={lang} /></p>
                </div>
                <span className="company-card-rule" />
              </article>
            ))}
          </div>
          <p className="group-note"><T text={d.expertise.note} lang={lang} /></p>
        </section>

        <section id="products" className="content-section products-section">
          <div className="section-heading">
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
          <div className="section-heading service-heading">
            <p className="section-kicker"><T text={d.services.heading} lang={lang} /></p>
            <h2><T text={d.services.subheading} lang={lang} /></h2>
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
            <p className="section-kicker"><T text={d.contact.heading} lang={lang} /></p>
            <h2><T text={d.contact.subheading} lang={lang} /></h2>
            <a className="button button-dark" href={`mailto:${d.contact.email}`}>
              <T text={d.contact.cta} lang={lang} />
              <ArrowIcon />
            </a>
          </div>
          <div className="contact-details">
            <div className="office-grid">
              <article className="office-card">
                <div className="office-card-heading">
                  <span className="contact-icon"><PinIcon /></span>
                  <span className="office-region"><T text={d.contact.baseCard.region} lang={lang} /></span>
                </div>
                <h3><T text={d.contact.baseCard.title} lang={lang} /></h3>
                <address>
                  {d.contact.baseCard.lines.map((line, lineIndex) => (
                    <span key={lineIndex}><T text={line} lang={lang} /></span>
                  ))}
                </address>
                <div className="office-map-frame">
                  <iframe
                    title={`${d.contact.baseCard.title[lang]} location map`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(d.contact.baseCard.mapQuery)}&z=14&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <a
                  className="office-map-link"
                  aria-label="Open Uttara, Dhaka in Google Maps"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.contact.baseCard.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Open in Google Maps</span>
                  <ArrowIcon />
                </a>
              </article>

              <article className="office-card enquiry-card">
                <div className="office-card-heading">
                  <span className="contact-icon"><ClockIcon /></span>
                  <span className="office-region"><T text={d.contact.enquiryCard.region} lang={lang} /></span>
                </div>
                <h3><T text={d.contact.enquiryCard.title} lang={lang} /></h3>
                <p className="enquiry-card-desc"><T text={d.contact.enquiryCard.desc} lang={lang} /></p>
                <div className="enquiry-meta">
                  <div>
                    <small>Working Hours</small>
                    <strong><T text={d.contact.enquiryCard.availability} lang={lang} /></strong>
                  </div>
                  <div>
                    <small>Preferred Channels</small>
                    <strong><T text={d.contact.enquiryCard.responseNote} lang={lang} /></strong>
                  </div>
                </div>
                <p className="enquiry-note"><T text={d.contact.enquiryCard.note} lang={lang} /></p>
              </article>
            </div>

            <div className="contact-link-grid">
              <a className="contact-link" href={`tel:${d.contact.mobile.replace(/[^\d+]/g, "")}`}>
                <span className="contact-icon"><PhoneIcon /></span>
                <span><small><T text={d.contact.mobileLabel} lang={lang} /></small><strong>{d.contact.mobile}</strong></span>
                <ArrowIcon />
              </a>
              <a className="contact-link" href={`mailto:${d.contact.email}`}>
                <span className="contact-icon"><MailIcon /></span>
                <span><small><T text={d.contact.emailLabel} lang={lang} /></small><strong>{d.contact.email}</strong></span>
                <ArrowIcon />
              </a>
              <div className="contact-link">
                <span className="contact-icon"><PinIcon /></span>
                <span><small><T text={d.contact.locationLabel} lang={lang} /></small><strong><T text={d.contact.locationValue} lang={lang} /></strong></span>
              </div>
              <div className="contact-link">
                <EmployerBadge size="icon" />
                <span><small><T text={d.contact.affiliationLabel} lang={lang} /></small><strong><T text={d.contact.affiliationValue} lang={lang} /></strong></span>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section social-section" aria-labelledby="social-title">
          <div className="social-layout">
            <div className="social-intro">
              <h2 id="social-title">Connect with Rakib</h2>
              <p>Reach out directly on WhatsApp for textile chemical enquiries, scheduling, or follow-ups.</p>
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
        <SectionLink className="footer-brand footer-monogram" target="top" aria-label={`${d.branding.fullName[lang]}, back to top`}>
          <BrandMonogram size={44} />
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
