import { useEffect, useRef, useState } from "react";
import { Download, Phone, MapPin, Menu, X } from "lucide-react";
import "./Portfolio.css";

const PHOTO_ID = "v1795880463/4A1609CE-8B14-4385-9EFC-C6D5A6893D7CDSC07401.jpg";
const photo = (t) =>
  `https://res.cloudinary.com/dgnhzhzrg/image/upload/${t}/${PHOTO_ID}`;

const PUBLIC = process.env.PUBLIC_URL;
const RESUME = `${PUBLIC}/Jenny-Lee-Resume.pdf`;
const PGA_BADGE = `${PUBLIC}/PGAA_MBR_RGB_FIN.jpg`;

const experiences = [
  {
    title: "Lead Assistant Golf Professional",
    company: "The Quarry at La Quinta",
    period: "Sep 2026 – Present",
    current: true,
    description:
      "Giving lessons, helping lead daily golf operations, and running events at The Quarry at La Quinta, one of America's Top 100 golf courses.",
  },
  {
    title: "Assistant Golf Professional",
    company: "The Hideaway Golf Club",
    period: "Aug 2025 – Aug 2026",
    description:
      "Taught lessons, assisted with running tournaments, and monitored pace of play to keep rounds moving smoothly for members and guests.",
  },
  {
    title: "Founder",
    company: "Connect ProAm",
    period: "May 2025 – Present",
    current: true,
    description:
      "Leading a platform that connects golf professionals with amateur players to elevate their experience on the golf course.",
  },
  {
    title: "Web Developer",
    company: "Self-employed",
    period: "Aug 2016 – Present",
    current: true,
    description:
      "Designing and developing responsive websites and applications using React, Tailwind CSS, and modern web technologies.",
  },
  {
    title: "Director of Player Development",
    company: "Las Posas Country Club",
    period: "Aug 2024 – Sep 2025",
    description:
      "Developed and implemented comprehensive player development programs, enhancing member engagement and satisfaction.",
  },
  {
    title: "Assistant Golf Professional",
    company: "Oakmont Country Club",
    period: "Jul 2023 – Aug 2024",
    description:
      "Assisted in daily golf operations, organized tournaments, and provided exceptional service to club members.",
  },
];

const wins = [
  { year: "2026", title: "SCPGA Women’s Section Champion" },
  { year: "2025", title: "SCPGA Women’s Match Play Champion" },
  { year: "2025", title: "SCPGA Women’s Section Champion" },
  { year: "2025", title: "Rolex Women’s Player of the Year" },
  {
    year: "Tour",
    title: "Former member of the Epson Tour & Ladies European Tour",
  },
];

const services = [
  {
    group: "On the course",
    items: [
      [
        "Golf instruction",
        "Swing analysis and practical tips to improve your game.",
      ],
      [
        "Golf operations",
        "Running events and daily operations, and making the member experience better.",
      ],
    ],
  },
  {
    group: "On the web",
    items: [
      [
        "Web design",
        "Modern, high-quality design made at a professional level.",
      ],
      [
        "Web development",
        "Fast, responsive sites built with React and Tailwind CSS.",
      ],
    ],
  },
];

const socials = [
  ["LinkedIn", "https://linkedin.com/in/jenny-lee-pga"],
  ["Instagram", "https://instagram.com/connectproam"],
  ["TikTok", "https://tiktok.com/@connectproam"],
];

const nav = [
  ["Experience", "experience"],
  ["Wins", "wins"],
  ["Swing", "swing"],
  ["Contact", "contact"],
];

// HashRouter owns the URL hash, so scroll manually instead of using #anchors.
const go = (id, after) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  after && after();
};

// Decorative background circles: [color, size px, top %, side, offset]
const circles = [
  ["flag", 220, 5, "right", "-90px"],
  ["grass", 130, 19, "left", "-50px"],
  ["sky", 70, 31, "left", "4%"],
  ["sun", 260, 36, "right", "-130px"],
  ["flag", 90, 49, "left", "-30px"],
  ["sky", 180, 57, "right", "-70px"],
  ["sun", 120, 66, "left", "-40px"],
  ["grass", 80, 74, "right", "5%"],
  ["flag", 150, 82, "left", "-70px"],
];

const Portfolio = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const rootRef = useRef(null);

  // Reveal sections as they scroll into view (skipped for reduced motion).
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    if (!("IntersectionObserver" in window)) return;
    root.classList.add("jl--motion");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="jl" ref={rootRef}>
      <div className="jl-bg" aria-hidden="true">
        {circles.map(([color, size, top, side, offset], i) => (
          <span
            key={i}
            className={`jl-bg__c jl-bg__c--${color}`}
            style={{
              width: size,
              height: size,
              top: `${top}%`,
              [side]: offset,
              "--dur": `${10 + (i % 4) * 2.5}s`,
              "--delay": `${-i * 1.7}s`,
            }}
          />
        ))}
      </div>
      <div className="jl-progress" aria-hidden="true" />
      <a className="jl-skip" href="#main" onClick={go("main")}>
        Skip to content
      </a>

      <header className="jl-bar">
        <a className="jl-bar__name" href="#top" onClick={go("top")}>
          Jenny Lee<span className="jl-bar__pga">PGA</span>
        </a>
        <nav
          className={`jl-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Sections"
        >
          {nav.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={go(id, () => setMenuOpen(false))}
            >
              {label}
            </a>
          ))}
          <a className="jl-btn jl-btn--small" href={RESUME} download>
            <Download size={16} aria-hidden="true" /> Download CV
          </a>
        </nav>
        <button
          className="jl-bar__menu"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="jl-hero" id="top">
          <div className="jl-hero__text">
            <h1 className="jl-hero__name">
              Jenny Lee,
              <br />
              PGA
            </h1>
            <p className="jl-hero__lede">
              Lead Assistant Golf Professional at The Quarry at La Quinta. I
              teach the game, run events, and design and build websites.
            </p>
            <div className="jl-hero__actions">
              <a className="jl-btn" href="#contact" onClick={go("contact")}>
                Get in touch
              </a>
              <a className="jl-btn jl-btn--ghost" href={RESUME} download>
                <Download size={18} aria-hidden="true" /> Download CV
              </a>
            </div>
          </div>
          <figure className="jl-hero__photo">
            <img
              src={photo("f_auto,q_auto,c_fill,g_face,w_720,h_900")}
              alt="Jenny Lee"
              width="720"
              height="900"
            />
            <span className="jl-hero__dot" aria-hidden="true" />
          </figure>
        </section>

        {/* Scorecard */}
        <section className="jl-card" aria-label="At a glance" data-reveal>
          <dl className="jl-card__grid">
            <div>
              <dt>Club</dt>
              <dd>The Quarry at La Quinta</dd>
            </div>
            <div>
              <dt>Membership</dt>
              <dd>PGA Class A</dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>UCLA, B.A. Psychology, Computing specialization</dd>
            </div>
            <div>
              <dt>Also certified in</dt>
              <dd>Golf Genius</dd>
            </div>
          </dl>
        </section>

        {/* About + services */}
        <section className="jl-section jl-about">
          <h2 className="jl-h2" data-reveal>About</h2>
          <div className="jl-about__body">
            <p className="jl-about__lead" data-reveal>
              I’m a versatile PGA Golf Professional with experience in
              competitive play, instruction, and club operations. I bring
              creativity and analytical skills to my work, combining my passion
              for golf with my expertise in web design and development.
            </p>
            <div className="jl-services">
              {services.map((s) => (
                <div key={s.group} className="jl-services__group" data-reveal>
                  <h3>{s.group}</h3>
                  <ul>
                    {s.items.map(([t, d]) => (
                      <li key={t}>
                        <strong>{t}</strong>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="jl-section" id="experience">
          <h2 className="jl-h2" data-reveal>Experience</h2>
          <ol className="jl-exp">
            {experiences.map((e, i) => (
              <li
                key={e.company + e.period}
                className="jl-exp__row"
                data-reveal
                style={{ "--i": i % 2 }}
              >
                <p className="jl-exp__period">
                  {e.period}
                  {e.current && <span className="jl-dot" aria-hidden="true" />}
                </p>
                <div>
                  <h3 className="jl-exp__title">{e.title}</h3>
                  <p className="jl-exp__company">{e.company}</p>
                  <p className="jl-exp__desc">{e.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Wins */}
        <section className="jl-section jl-wins" id="wins">
          <h2 className="jl-h2" data-reveal>Playing achievements</h2>
          <ul className="jl-wins__list">
            {wins.map((w, i) => (
              <li key={w.year + w.title} data-reveal style={{ "--i": i }}>
                <span className="jl-wins__year">{w.year}</span>
                <span className="jl-wins__title">{w.title}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Swing */}
        <section className="jl-section" id="swing">
          <h2 className="jl-h2" data-reveal>Golf swing</h2>
          <figure className="jl-video" data-reveal>
            <video
              controls
              playsInline
              preload="none"
              poster="https://res.cloudinary.com/djymzrhvb/image/upload/f_auto,q_auto,w_1600/v1757887087/12B4FCF8-34DC-4B4E-9079-15F51885D049IMG_2163_vqavvt.jpg"
            >
              <source
                src="https://res.cloudinary.com/djymzrhvb/video/upload/f_auto,q_auto/IMG_3177_1_bytsij.mov"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
            <figcaption>
              <strong>Driver down the line</strong>
              <span>Hole 18, Friendly Hills Country Club</span>
            </figcaption>
          </figure>
        </section>
      </main>

      {/* Contact */}
      <footer className="jl-contact" id="contact">
        <div className="jl-contact__inner" data-reveal>
          <h2 className="jl-contact__h">Let’s work together</h2>
          <p className="jl-contact__sub">
            Lessons, events, or a new website. Send me a note.
          </p>
          <a className="jl-contact__email" href="mailto:Jenny.Lee@pga.com">
            Jenny.Lee@pga.com
          </a>
          <div className="jl-contact__meta">
            <a href="tel:+12133930206">
              <Phone size={18} aria-hidden="true" /> 213-393-0206
            </a>
            <span>
              <MapPin size={18} aria-hidden="true" /> La Quinta, CA
            </span>
            <a href={RESUME} download>
              <Download size={18} aria-hidden="true" /> Download CV
            </a>
          </div>
          <ul className="jl-contact__social">
            {socials.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="jl-contact__bottom">
            <img
              className="jl-contact__badge"
              src={PGA_BADGE}
              alt="PGA of America Member"
              width="96"
              height="100"
              loading="lazy"
            />
            <p className="jl-contact__fine">
              © {new Date().getFullYear()} Jenny Lee, PGA. Designed and
              developed by me.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
