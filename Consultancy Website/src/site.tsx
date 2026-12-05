import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Team", to: "/team" },
  { label: "Past work", to: "/past-work" },
  { label: "Work with us", to: "/work-with-us" },
];

const Arrow = () => (
  <svg viewBox="0 0 18 18" aria-hidden="true">
    <path d="M3 9h11M10 5l4 4-4 4" />
  </svg>
);

const ArrowDown = () => (
  <svg viewBox="0 0 20 28" aria-hidden="true">
    <path d="M10 1v23M4 18l6 6 6-6" />
  </svg>
);

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`logo ${compact ? "logo--compact" : ""}`} aria-label="KTLN">
      <span>K</span><span>T</span><span>L</span><span>N</span>
    </span>
  );
}

function PetalMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 220" fill="none" aria-hidden="true">
      <path d="M110 109C79 80 78 48 110 18c32 30 31 62 0 91Z" />
      <path d="M111 110c29-31 61-32 91 0-30 32-62 31-91 0Z" />
      <path d="M110 111c31 29 32 61 0 91-32-30-31-62 0-91Z" />
      <path d="M109 110c-29 31-61 32-91 0 30-32 62-31 91 0Z" />
      <circle cx="110" cy="110" r="11" />
    </svg>
  );
}

function ServiceBloom({ index }: { index: number }) {
  const drawings = [
    <>
      <circle cx="50" cy="50" r="11" />
      <path d="M50 39C38 21 27 22 25 27c-2 7 7 15 25 23M61 50c18-12 17-23 12-25-7-2-15 7-23 25M50 61c12 18 23 17 25 12 2-7-7-15-25-23M39 50C21 38 22 27 27 25c7-2 15 7 23 25Z" />
      <circle className="bloom-accent" cx="50" cy="50" r="3" />
    </>,
    <>
      <path d="M50 84V35M50 61C35 57 25 48 25 35c15-1 25 8 25 26ZM50 49c15-4 25-13 25-26-15-1-25 8-25 26Z" />
      <path className="bloom-accent" d="M34 84h32M40 90h20" />
    </>,
    <>
      <path d="M50 85c-3-25-3-43 0-58M50 58C35 56 26 47 25 34c14 0 24 8 25 24ZM50 68c14-1 24-9 27-22-14-2-25 5-27 22Z" />
      <circle className="bloom-accent" cx="50" cy="23" r="6" />
    </>,
    <>
      <path d="M20 70c18-6 29-19 30-39M80 70C62 64 51 51 50 31M50 31c-13 0-21-8-21-19 12-1 20 6 21 19ZM50 31c13 0 21-8 21-19-12-1-20 6-21 19Z" />
      <path className="bloom-accent" d="M19 78c20-5 42-5 62 0" />
    </>,
    <>
      <path d="M50 86V44M50 70c-17 0-27-8-30-22 16-3 28 5 30 22ZM50 58c17 0 27-8 30-22-16-3-28 5-30 22Z" />
      <path d="M36 33c0-10 6-18 14-22 8 4 14 12 14 22-8 6-20 6-28 0Z" />
      <path className="bloom-accent" d="M50 13v24" />
    </>,
    <>
      <path d="M18 61c15-1 27-8 32-20 5 12 17 19 32 20M50 42V85" />
      <path d="M18 61c1 15 11 24 25 25M82 61c-1 15-11 24-25 25" />
      <circle cx="50" cy="32" r="10" />
      <circle className="bloom-accent" cx="50" cy="32" r="3" />
    </>,
    <>
      <path d="M27 87c21-13 31-36 29-69M42 67c-13-1-21-8-24-19 12-2 21 4 24 19ZM51 49c14-2 23-10 25-23-14-1-23 7-25 23Z" />
      <path className="bloom-accent" d="M27 87c15 2 29-1 42-9" />
    </>,
    <>
      <path d="M50 86V47M50 68c-13-3-21-11-21-23 13 0 21 8 21 23ZM50 57c13-3 21-11 21-23-13 0-21 8-21 23Z" />
      <path d="M34 27c0-10 7-17 16-17s16 7 16 17c-8 8-24 8-32 0Z" />
      <path className="bloom-accent" d="M42 12c1 8 4 15 8 20 4-5 7-12 8-20" />
    </>,
    <>
      <path d="M18 77c23-5 36-23 38-55M56 22c10 5 17 14 18 27M56 22c-8 5-13 12-14 22" />
      <circle cx="75" cy="52" r="7" />
      <circle cx="39" cy="48" r="6" />
      <circle className="bloom-accent" cx="56" cy="20" r="4" />
    </>,
  ];

  return (
    <svg className="service-bloom" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <g>{drawings[index]}</g>
    </svg>
  );
}

function OrganicLines({ variant = "leaf" }: { variant?: "leaf" | "orbit" | "weave" }) {
  if (variant === "orbit") {
    return (
      <svg className="organic-lines" viewBox="0 0 420 420" fill="none" aria-hidden="true">
        <ellipse cx="210" cy="210" rx="170" ry="70" transform="rotate(35 210 210)" />
        <ellipse cx="210" cy="210" rx="170" ry="70" transform="rotate(-35 210 210)" />
        <circle cx="210" cy="210" r="42" />
        <circle cx="85" cy="124" r="10" className="accent-dot" />
        <circle cx="332" cy="304" r="10" className="accent-dot" />
      </svg>
    );
  }
  if (variant === "weave") {
    return (
      <svg className="organic-lines" viewBox="0 0 420 420" fill="none" aria-hidden="true">
        <path d="M40 270c70-180 180-180 340 0" />
        <path d="M40 150c70 180 180 180 340 0" />
        <path d="M85 80v260M210 50v320M335 80v260" />
        <circle cx="210" cy="210" r="23" className="accent-dot fill-dot" />
      </svg>
    );
  }
  return (
    <svg className="organic-lines" viewBox="0 0 420 420" fill="none" aria-hidden="true">
      <path d="M82 354C90 183 183 74 352 58c-8 170-101 280-270 296Z" />
      <path d="M87 348c77-71 156-142 259-278" />
      <path d="M157 280c-4-51-1-91 9-133M218 220c42 1 79 8 110 22M277 154c-2-25 1-48 8-69" />
      <circle cx="84" cy="351" r="12" className="accent-dot fill-dot" />
    </svg>
  );
}

function Intro() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setHidden(true), 2600);
    return () => window.clearTimeout(timer);
  }, []);
  if (hidden) return null;
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-lockup">
        <i className="logo-line logo-line--top" />
        <i className="logo-line logo-line--right" />
        <i className="logo-line logo-line--bottom" />
        <i className="logo-line logo-line--left" />
        <div className="intro-mark">
          <span>K</span><span>T</span><span>L</span><span>N</span>
        </div>
      </div>
    </div>
  );
}

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className="site-shell">
      {location.pathname === "/" && <Intro />}
      <header className="site-header">
        <Link to="/" className="brand"><Logo compact /></Link>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span /><span />
        </button>
        <nav className={menuOpen ? "open" : ""} aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => isActive ? "active" : ""}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link className="header-cta" to="/work-with-us">Start a conversation <Arrow /></Link>
      </header>
      <main><Outlet /></main>
      <footer>
        <div className="footer-brand">
          <Logo />
          <p>Boutique Research Consulting</p>
        </div>
        <div>
          <p className="eyebrow">Navigate</p>
          {navItems.slice(1).map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
        </div>
        <div>
          <p className="eyebrow">Get in touch</p>
          <a href="mailto:info@ktln.org">info@ktln.org</a>
          <p>Working with partners<br />across the U.S. and beyond.</p>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} KTLN Consulting</span><span>POC & women-owned</span></div>
      </footer>
    </div>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="text-link" to={to}>{children}<Arrow /></Link>;
}

const serviceData = [
  ["01", "Landscape and System Analysis", "We perform landscape and systems analyses for external and internal organizational needs."],
  ["02", "Diversity, Equity, and Inclusion Consulting", "We help organizations come up with effective DEI policies and analyze their existing policies."],
  ["03", "Survey Design, Conduction, and Analysis", "We design, conduct, and analyze survey data for your organization."],
  ["04", "Workshops and Facilitation", "We design and facilitate workshops, courses, and charrettes with outside experts virtually and in person for your organization."],
  ["05", "Data Science", "Conducting statistical analyses and collecting and processing quantitative data to help your organization make data informed decisions."],
  ["06", "Focus Groups", "We design and conduct focus groups for internal and external stakeholders."],
  ["07", "NLP Analysis", "We can take large amount of text files from your organization to summarize and find key insights for decision making and analysis."],
  ["08", "Qualitative Interview Studies", "We design and conduct research interviews to collect data and insights for your organization."],
  ["09", "Interactive Web Artifacts", "We make professional data visualizations, interactive maps, interactive worksheets, and more artifacts for your organization."],
];

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-logo-art">
          <svg className="hero-line-art" viewBox="0 0 620 500" fill="none" aria-hidden="true">
            <path className="hero-line hero-line--one" d="M35 387c79-19 131-66 154-140 18-57 14-117-12-181" />
            <path className="hero-line hero-line--two" d="M181 245c-54 2-89-23-105-73 51-8 88 16 105 73ZM184 201c48-13 76-46 78-98-50 4-77 36-78 98Z" />
            <path className="hero-line hero-line--three" d="M425 72c-22 72-11 132 34 181 41 45 77 92 107 174" />
            <path className="hero-line hero-line--four" d="M453 245c49-5 83 17 102 64-49 11-84-11-102-64ZM474 278c-17 47-5 85 37 114 23-45 11-83-37-114Z" />
            <circle className="hero-line-dot hero-line-dot--one" cx="35" cy="387" r="7" />
            <circle className="hero-line-dot hero-line-dot--two" cx="425" cy="72" r="7" />
          </svg>
          <h1 className="hero-logo-title"><Logo /></h1>
          <span className="hero-logo-caption">Consulting</span>
        </div>
        <div className="hero-copy">
          <p className="hero-lede">We are a POC and women-owned boutique consulting firm of interdisciplinary researchers, focused on research, education, communication, and broader projects at the intersection of STEM, policy, and equity.</p>
          <div className="button-row">
            <Link className="button button--light" to="/work-with-us">Let’s work together <Arrow /></Link>
            <TextLink to="/about">Discover our approach</TextLink>
          </div>
          <a className="scroll-cue" href="#methods">
            <ArrowDown />
            <span>Learn about what we do</span>
          </a>
        </div>
      </section>
      <section className="home-services" id="methods">
        <SectionHeading title="Methods we use" text="We are fluent in several methodological approaches " />
        <div className="service-preview">
          {serviceData.slice(0, 4).map(([number, title, body]) => (
            <Link to="/services" className="service-row" key={number}>
              <span>{number}</span><h3>{title}</h3><p>{body}</p><b><Arrow /></b>
            </Link>
          ))}
        </div>
        <TextLink to="/services">Explore all services</TextLink>
      </section>
      <Callout title={<>Let’s see what we can<br />discover together<em>.</em></>} />
    </>
  );
}

function PageHero({ eyebrow, title, intro, art = "orbit" }: { eyebrow: string; title: ReactNode; intro: string; art?: "leaf" | "orbit" | "weave" }) {
  return (
    <section className="page-hero">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      <div className="page-hero-art"><OrganicLines variant={art} /></div>
    </section>
  );
}

function CompactPageHeader({ title, text }: { title: string; text: string }) {
  return (
    <section className="compact-page-header">
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}

export function About() {
  const whoWeAre = [
    "We are a boutique consulting firm of interdisciplinary researchers, focused on research, education, communication, and broader projects at the intersection of STEM, policy, and equity.",
    "We partner with organizations large and small—from community based organizations (CBOs) to Big Greens. Our partners are US based and international.",
    "We partner with organizations interested in using research, education, and communication to advance their organizational goals at the intersection of STEM, policy, and equity.",
  ];
  const mission = [
    "We believe that STEM and policy can and should be woven together with principles of equity and justice, and that this makes organizations and our world better, not worse.",
    "As trained researchers and academics, we believe that the cutting-edge qualitative and quantitative research methods commonly used in academia and large corporations should be accessible and digestible to a variety of organizations and communities.",
    "We believe that individuals without formal research or equity and justice training can learn to implement these skills in their organizations, careers, and lives.",
    "We believe that the best and most durable solutions for our dynamic and complex world are interdisciplinary and at the intersection of STEM, policy, and equity.",
  ];
  const values = [
    "Rigorous research",
    "Clear communication",
    "Growth mindset",
    "Solutions that include everyone",
  ];
  const whyUs = [
    "POC and women-owned and operated, we are a diverse team with cultural competency and bilingual services.",
    "Our experienced and educated team bring a vast array of expertise and methods to advance equity-centered solutions and initiatives in your organization.",
    "We provide high quality services and empower your organization with training to take on future challenges and advancements.",
    "With affiliations across major research universities, we are continuously bringing the newest and most forward thinking methods to our work.",
  ];

  return (
    <>
      <CompactPageHeader title="KTLN Consulting" text="Who we are, what we believe, and why we do this work." />
      <section className="about-editorial">
        <div className="about-section-heading">
          <span>01</span>
          <h2>Who we are…</h2>
        </div>
        <EditorialList items={whoWeAre} />
      </section>
      <section className="about-editorial about-editorial--light">
        <div className="about-section-heading">
          <span>02</span>
          <h2>Our mission</h2>
        </div>
        <EditorialList items={mission} />
      </section>
      <section className="about-values">
        <div className="about-section-heading">
          <span>03</span>
          <h2>What we stand for</h2>
        </div>
        <div className="about-values-grid">
          {values.map((value, i) => (
            <article key={value}>
              <span>0{i + 1}</span>
              <ServiceBloom index={i} />
              <h3>{value}</h3>
            </article>
          ))}
        </div>
      </section>
      <section className="about-editorial about-editorial--why">
        <div className="about-section-heading">
          <span>04</span>
          <h2>Why us</h2>
        </div>
        <EditorialList items={whyUs} />
      </section>
      <Callout />
    </>
  );
}

function EditorialList({ items }: { items: string[] }) {
  return (
    <ul className="editorial-list">
      {items.map((item, index) => (
        <li key={item}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <p>{item}</p>
        </li>
      ))}
    </ul>
  );
}

export function Services() {
  return (
    <>
      <section className="services-grid-section">
        <div className="services-intro">
          <h1 className="services-title">Services</h1>
          <p>We can lead a complete engagement or strengthen your team at a key moment.</p>
        </div>
        <div className="services-grid">
          {serviceData.map(([number, title, body], i) => (
            <article key={title}>
              <div><span>{number}</span><ServiceBloom index={i} /></div>
              <h3>{title}</h3><p>{body}</p>
              <div className={`mini-pattern mini-pattern--${(i % 3) + 1}`} />
            </article>
          ))}
        </div>
      </section>
      <Callout />
    </>
  );
}

function PortraitPlaceholder({ initials }: { initials: string }) {
  return (
    <div className="portrait-placeholder">
      <svg viewBox="0 0 500 620" fill="none" aria-hidden="true">
        <path d="M-20 520C98 362 190 365 250 430c60-65 152-68 270 90" />
        <circle cx="250" cy="224" r="91" />
        <path d="M158 226c13-99 59-147 145-145 53 37 76 87 70 150M135 620c2-132 39-223 115-223s113 91 115 223" />
        <path d="M48 94c63 40 126 43 189 9M337 53c-16 59-4 111 37 156" className="accent-line" />
      </svg>
      <span>{initials}</span>
      <small>Portrait coming soon</small>
    </div>
  );
}

export function Team() {
  const people = [
    {
      initials: "KT",
      name: "Dr. Katlyn Turner",
      role: "Founder & Principal",
      bio: "Katlyn is an interdisciplinary researcher whose work explores complex technological systems, inequity, and intersectionality. Trained in geological sciences and engineering, she brings a systems lens to environmental justice, energy, policy, and organizational change.",
      note: "PhD, Geological Sciences · Stanford University",
    },
    {
      initials: "NL",
      name: "Nina Lutz",
      role: "Founding Partner & Computational Research Lead",
      bio: "Nina is a computer scientist, designer, and researcher who combines computational and qualitative methods to understand sociotechnical systems. Her work centers the people most impacted by data, technology, and visual information.",
      note: "MS, Media Arts & Sciences · MIT Media Lab",
    },
  ];
  return (
    <>
      <CompactPageHeader title="Team" text="Interdisciplinary researchers bringing technical depth and lived perspective to every project." />
      <section className="team-list">
        {people.map((person) => (
          <article className="person" key={person.name}>
            <div className="person-portrait"><PortraitPlaceholder initials={person.initials} /></div>
            <div className="person-copy">
              <p className="eyebrow">{person.role}</p>
              <h2>{person.name}</h2>
              <p>{person.bio}</p>
              <p className="person-note">{person.note}</p>
            </div>
          </article>
        ))}
      </section>
      <Callout />
    </>
  );
}

export function PastWork() {
  return (
    <>
      <CompactPageHeader title="Past work" text="A closer look at our research, facilitation, and interactive work." />
      <section className="past-work-placeholder">
        <div>
          <p className="eyebrow">Selected engagements</p>
          <h2>Our project archive is coming soon.</h2>
          <p>We’re preparing a selection of work that reflects our methods, collaborations, and impact. In the meantime, get in touch to learn more about relevant experience.</p>
          <Link className="button button--dark" to="/work-with-us">Ask about our work <Arrow /></Link>
        </div>
        <div className="past-work-art"><OrganicLines variant="leaf" /></div>
      </section>
    </>
  );
}

export function WorkWithUs() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <CompactPageHeader title="Work with us" text="Tell us about your organization and the question you’re working through." />
      <section className="contact-section">
        <div className="contact-copy">
          <p className="eyebrow">Start a conversation</p>
          <h2>Good work starts with a good first conversation.</h2>
          <p>Complete the form or contact us directly. We’ll respond within two business days.</p>
          <a href="mailto:info@ktln.org" className="email-link">info@ktln.org <Arrow /></a>
        </div>
        <div className="contact-card">
          {submitted ? (
            <div className="form-success" role="status">
              <PetalMark />
              <p className="eyebrow">Thank you</p>
              <h2>Your message is ready for the next step.</h2>
              <p>This is currently a preview form, so no message was sent. Please email us at <a href="mailto:info@ktln.org">info@ktln.org</a>.</p>
              <button className="text-button" type="button" onClick={() => setSubmitted(false)}>Send another message</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input name="name" type="text" autoComplete="name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input name="email" type="email" autoComplete="email" required />
                </label>
              </div>
              <label>
                <span>Organization <small>Optional</small></span>
                <input name="organization" type="text" autoComplete="organization" />
              </label>
              <label>
                <span>How can we help?</span>
                <textarea name="message" rows={6} required />
              </label>
              <button className="button button--dark" type="submit">Submit inquiry <Arrow /></button>
              <p className="form-note">Preview only—submissions are not yet sent or stored.</p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

function Callout({ title }: { title?: ReactNode }) {
  return (
    <section className="callout">
      <div className="callout-art"><PetalMark /><PetalMark /><PetalMark /></div>
      <p className="eyebrow">Have a complex question?</p>
      <h2>{title ?? <>Let’s find the clearest<br /><em>way through.</em></>}</h2>
      <Link className="button button--dark" to="/work-with-us">Start a conversation <Arrow /></Link>
    </section>
  );
}

export function NotFound() {
  return (
    <section className="not-found"><p className="eyebrow">404</p><h1>This path wandered off.</h1><TextLink to="/">Return home</TextLink></section>
  );
}
