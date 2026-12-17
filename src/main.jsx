import React, { Suspense, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  ExternalLink,
  Code2,
  Database,
  BrainCircuit,
  Layers3,
  MapPin,
  Phone,
  Download,
  Send,
  CheckCircle2,
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
  ChevronDown,
} from "lucide-react";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/dm-mono/400.css";
const Scene = React.lazy(() =>
  import("./Scenes").then((m) => ({ default: m.Scene })),
);
function Visual({ id }) {
  return (
    <Suspense fallback={null}>
      <Scene id={id} />
    </Suspense>
  );
}
import "./style.css";

const email = "taksshinamoorthy@gmail.com";
const github = "https://github.com/TAKSSHINAMOORTHY";
const linkedin = "https://www.linkedin.com/in/taksshinamoorthyvt/";
const projects = [
  {
    name: "PillBridge",
    type: "Healthcare · Full Stack",
    year: "2026",
    description:
      "A secure medication management platform with JWT authentication, smart reminders, adherence tracking and caregiver monitoring.",
    stack: ["React", "Node.js", "MongoDB", "Tailwind"],
    accent: "violet",
    mark: "PB",
    link: github,
  },
  {
    name: "SkillForge AI",
    type: "EdTech · Applied AI",
    year: "2025",
    description:
      "An AI-powered learning and career platform with personalized roadmaps, study plans, progress analytics and interactive learning tools.",
    stack: ["Next.js", "Node.js", "MongoDB", "Socket.IO"],
    accent: "cyan",
    mark: "SF",
    link: github + "/Skill-Forge",
  },
  {
    name: "GCC Hiring Platform",
    type: "Recruitment · Full Stack",
    year: "2025",
    description:
      "A multi-company hiring management system covering job posting, candidate screening, role-based dashboards and recruitment workflows.",
    stack: ["React", "TypeScript", "Express", "MongoDB"],
    accent: "orange",
    mark: "GCC",
    link: github,
  },
  {
    name: "AI Road Traffic Optimization",
    type: "Computer Vision · AI",
    year: "2025",
    description:
      "A YOLOv8 and OpenCV system that estimates traffic density, detects vehicle classes and recommends adaptive green-signal timing.",
    stack: ["Python", "YOLOv8", "OpenCV", "Streamlit"],
    accent: "green",
    mark: "AI",
    link: github + "/AI-powered-Road-Traffic-Optimization",
  },
  {
    name: "EvolvEd",
    type: "EdTech · Product Platform",
    year: "2026",
    description:
      "A campus placement intelligence platform connecting students, recruiters and administrators through a unified placement workflow.",
    stack: ["PostgreSQL", "Supabase", "Prisma", "REST API"],
    accent: "pink",
    mark: "EV",
    link: github,
  },
  {
    name: "Smart Helpdesk AI",
    type: "Automation · AI",
    year: "2026",
    description:
      "An intelligent helpdesk concept focused on streamlining IT service requests and support workflows.",
    stack: ["AI", "Web App", "Workflow"],
    accent: "blue",
    mark: "SH",
    link: github + "/AI-powered-HelpDesk-for-Ticket",
  },
];
const skills = [
  {
    title: "Frontend Engineering",
    icon: Code2,
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "HTML & CSS",
    ],
  },
  {
    title: "Backend & APIs",
    icon: Layers3,
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "JWT",
      "OAuth 2.0",
    ],
  },
  {
    title: "Data & AI",
    icon: BrainCircuit,
    items: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "LLM Integration",
      "YOLOv8",
      "OpenCV",
      "Streamlit",
    ],
  },
  {
    title: "Tools & Foundations",
    icon: Database,
    items: [
      "Git & GitHub",
      "Python",
      "Java",
      "DSA",
      "DBMS",
      "VS Code",
      "Google Colab",
    ],
  },
];
const experience = [
  {
    role: "Full Stack Data Scientist Intern",
    company: "PunchBiz",
    period: "Dec 2025 — Apr 2026",
    detail:
      "Delivered a live MERN e-commerce website for Shri Thillai Textiles. Built product catalog, shopping cart and order management modules, supported by RESTful APIs and NoSQL data models.",
  },
  {
    role: "Frontend Engineer Intern",
    company: "SR Groups",
    period: "Jan 2025 — Dec 2025",
    detail:
      "Built responsive React interfaces and reusable components across 5+ projects. Improved layout quality, styling and cross-browser consistency while collaborating through Git.",
  },
];
const awards = [
  [
    "Best Innovation in Hiring Award",
    "GCC X Shift 2025",
    "GCC Hiring Platform",
  ],
  ["1st Place — Ideathon 2026", "Tamizhan Skills", "Skill Twin"],
  [
    "1st Place — Hacksphere 2026",
    "AI Coding Club",
    "Smart Helpdesk Ticketing Solution",
  ],
  [
    "1st Prize — Thinkathon ’26",
    "Kongu Engineering College",
    "Smart-HelpDesk AI",
  ],
];

function TiltCard({ children, className = "" }) {
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg)",
  );
  return (
    <div
      className={className}
      style={{
        transform,
        transition: transform.includes("0deg")
          ? "transform .35s ease"
          : "transform .08s ease",
      }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        setTransform(
          `perspective(1000px) rotateX(${-y * 9}deg) rotateY(${x * 10}deg) translateY(-4px)`,
        );
      }}
      onMouseLeave={() =>
        setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg)")
      }
    >
      {children}
    </div>
  );
}
function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "obsidian",
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  React.useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);
  React.useEffect(() => {
    if (!activeProject) return;
    const last = document.activeElement;
    const modal = document.querySelector(".project-modal");
    const close = modal.querySelector("button"),
      link = modal.querySelector("a");
    close.focus();
    const keyboard = (e) => {
      if (e.key === "Escape") setActiveProject(null);
      if (e.key === "Tab") {
        e.preventDefault();
        (document.activeElement === close ? link : close).focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", keyboard);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", keyboard);
      last?.focus();
    };
  }, [activeProject]);
  const nav = [
    "About",
    "Experience",
    "Projects",
    "Skills",
    "Achievements",
    "Contact",
  ];
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${data.get("name")}`,
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return (
    <div
      className={`app theme-${theme}`}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") {
          e.currentTarget.style.setProperty("--x", e.clientX + "px");
          e.currentTarget.style.setProperty("--y", e.clientY + "px");
        }
      }}
    >
      <div className="noise" />
      <header className="header">
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("home");
          }}
        >
          <span className="brand-mark">
            T<span>.</span>
          </span>
          <span>
            TAKSSHINAMOORTHY <small>PORTFOLIO / 2026</small>
          </span>
        </a>
        <nav className="desktop-nav">
          {nav.map((n) => (
            <button key={n} onClick={() => scrollTo(n.toLowerCase())}>
              {n}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <div
            className="theme-switcher"
            role="group"
            aria-label="Choose portfolio theme"
          >
            <button
              className={`theme-swatch dark-swatch ${theme === "obsidian" ? "selected" : ""}`}
              onClick={() => setTheme("obsidian")}
              aria-label="Obsidian dark theme"
              title="Obsidian"
            />
            <button
              className={`theme-swatch light-swatch ${theme === "monochrome" ? "selected" : ""}`}
              onClick={() => setTheme("monochrome")}
              aria-label="Gallery white theme"
              title="Gallery"
            />
            <button
              className={`theme-swatch color-swatch ${theme === "aurora" ? "selected" : ""}`}
              onClick={() => setTheme("aurora")}
              aria-label="Prism colorful theme"
              title="Prism"
            />
          </div>
          <a
            className="resume-button"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume <Download size={14} />
          </a>
          <button
            className="mobile-menu"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {nav.map((n) => (
              <button key={n} onClick={() => scrollTo(n.toLowerCase())}>
                {n}
                <ArrowUpRight size={15} />
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="hero-copy">
            <motion.div
              className="availability"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="pulse-dot" /> OPEN TO OPPORTUNITIES{" "}
              <span className="availability-line" />
            </motion.div>
            <motion.p
              className="hero-kicker"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              HELLO, I'M TAKSSHINAMOORTHY V T
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              Engineering
              <br />
              <span className="gradient-text">digital experiences</span>
              <br />
              with purpose<span className="period">.</span>
            </motion.h1>
            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              I’m a full-stack developer building web products, AI applications
              and computer vision systems.
            </motion.p>
            <motion.div
              className="hero-ctas"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
            >
              <button
                className="primary-button"
                onClick={() => scrollTo("projects")}
              >
                Explore my work <ArrowUpRight size={17} />
              </button>
              <a className="text-link" href={`mailto:${email}`}>
                Let's talk <ArrowUpRight size={16} />
              </a>
            </motion.div>
            <div className="hero-meta">
              <span>
                <MapPin size={13} /> Tamil Nadu, India
              </span>
              <span className="meta-divider" />
              <span>CLASS OF 2027</span>
              <span className="meta-divider" />
              <span>FULL STACK + AI</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow" />
            <Visual />
            <div className="globe-caption caption-top">
              <span className="caption-pulse" /> TECHNOLOGY GLOBE
            </div>
            <div className="globe-caption caption-bottom">
              DRAG TO ROTATE <span>↗</span>
            </div>
            <div className="floating-chip chip-one">
              <Code2 size={15} /> <span>Full Stack</span>
            </div>
            <div className="floating-chip chip-two">
              <BrainCircuit size={15} /> <span>Applied AI</span>
            </div>
            <div className="hero-index">
              SKILL MAP <span>/ 01</span>
            </div>
          </div>
          <button className="scroll-cue" onClick={() => scrollTo("about")}>
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </button>
        </section>

        <section className="section about-section" id="about">
          <div className="section-number">01 — PROFILE</div>
          <div className="about-layout">
            <div>
              <SectionTitle
                eyebrow="A LITTLE ABOUT ME"
                title={
                  <>
                    Curiosity meets
                    <br />
                    <span className="muted-heading">execution.</span>
                  </>
                }
              />
            </div>
            <div className="about-content">
              <p className="lead">
                I turn ideas into useful digital products — combining clean
                full-stack engineering with practical applications of AI.
              </p>
              <p>
                I'm a B.Tech Artificial Intelligence and Data Science
                undergraduate at Kongu Engineering College, with hands-on
                internship experience building responsive interfaces, REST APIs,
                secure authentication and data-driven applications. I enjoy
                taking ownership across the stack, collaborating with teams and
                solving problems that matter.
              </p>
              <div className="about-stats">
                <div>
                  <strong>2</strong>
                  <span>Internship experiences</span>
                </div>
                <div>
                  <strong>5+</strong>
                  <span>Projects & products</span>
                </div>
                <div>
                  <strong>2027</strong>
                  <span>Graduation year</span>
                </div>
              </div>
              <div className="social-row">
                <a href={github} target="_blank" rel="noreferrer">
                  <Github size={17} /> GitHub <ArrowUpRight size={13} />
                </a>
                <a href={linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} />
                </a>
                <a
                  href="https://leetcode.com/u/TaksshinamoorthyVT/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Code2 size={17} /> LeetCode <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-number">02 — JOURNEY</div>
          <SectionTitle
            eyebrow="WHERE I'VE CONTRIBUTED"
            title={
              <>
                Experience<span className="period">.</span>
              </>
            }
            text="Learning by building, collaborating and shipping real-world work."
          />
          <div className="timeline">
            {experience.map((job, i) => (
              <motion.article
                className="timeline-item"
                key={job.company}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.12 }}
              >
                <div className="timeline-marker">
                  <BriefcaseBusiness size={16} />
                </div>
                <div className="timeline-card">
                  <div className="timeline-top">
                    <div>
                      <span className="eyebrow">{job.period}</span>
                      <h3>{job.role}</h3>
                      <p className="company">
                        {job.company} <span>· Remote</span>
                      </p>
                    </div>
                    <span className="timeline-count">0{i + 1}</span>
                  </div>
                  <p>{job.detail}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-number">03 — SELECTED WORK</div>
          <SectionTitle
            eyebrow="THINGS I'VE BUILT"
            title={
              <>
                Projects<span className="period">.</span>
              </>
            }
            text="A selection of products and prototypes spanning full-stack development, applied AI and computer vision."
          />
          <div className="projects-grid">
            {projects.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: (i % 2) * 0.1 }}
              >
                <TiltCard className={`project-card accent-${p.accent}`}>
                  <div className="project-art">
                    <div className="art-grid" />
                    {i < 4 ? (
                      <Visual id={p.mark} />
                    ) : (
                      <div className="project-orb">
                        <span>{p.mark}</span>
                      </div>
                    )}
                    <span className="art-index">PROJECT / 0{i + 1}</span>
                    <span className="art-year">{p.year}</span>
                    <a
                      className="project-open"
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={
                        p.link === github
                          ? "GitHub profile"
                          : `Open ${p.name} on GitHub`
                      }
                    >
                      <Github size={17} />
                      <span>
                        {p.link === github ? "GitHub profile" : "Repository"}
                      </span>
                    </a>
                  </div>
                  <div className="project-info">
                    <div className="project-type">{p.type}</div>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <div className="tag-row">
                      {p.stack.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <button
                      className="project-details"
                      onClick={() => setActiveProject(p)}
                    >
                      Explore project <ArrowUpRight size={14} />
                    </button>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-number">04 — TOOLKIT</div>
          <div className="skills-heading">
            <SectionTitle
              eyebrow="MY TECH STACK"
              title={
                <>
                  Tools of the
                  <br />
                  <span className="muted-heading">trade.</span>
                </>
              }
            />
            <p>
              I focus on choosing the right tools for the problem — building
              maintainable interfaces, dependable APIs and practical AI-powered
              features.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((s, i) => (
              <motion.div
                className="skill-card"
                key={s.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="skill-icon">
                  <s.icon size={20} />
                </div>
                <h3>{s.title}</h3>
                <div className="skill-tags">
                  {s.items.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
                <span className="skill-card-index">0{i + 1}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section awards-section" id="achievements">
          <div className="section-number">05 — RECOGNITION</div>
          <SectionTitle
            eyebrow="MILESTONES & EDUCATION"
            title={
              <>
                Built. Recognized.
                <br />
                <span className="muted-heading">Still learning.</span>
              </>
            }
          />
          <div className="awards-layout">
            <div className="awards-list">
              {awards.map((a, i) => (
                <div className="award-row" key={a[0]}>
                  <div className="award-icon">
                    <Trophy size={17} />
                  </div>
                  <div>
                    <h3>{a[0]}</h3>
                    <p>
                      {a[1]} <span>· {a[2]}</span>
                    </p>
                  </div>
                  <span className="award-year">2025–26</span>
                </div>
              ))}
            </div>
            <div className="education-card">
              <div className="education-icon">
                <GraduationCap size={22} />
              </div>
              <span className="eyebrow">EDUCATION / 2023—2027</span>
              <h3>Kongu Engineering College</h3>
              <p>B.Tech — Artificial Intelligence and Data Science</p>
              <div className="education-bottom">
                <span>Expected graduation</span>
                <strong>2027</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-bg-orb" />
          <div className="section-number">06 — LET'S CONNECT</div>
          <div className="contact-layout">
            <div className="contact-copy">
              <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
              <h2>
                Let's make
                <br />
                something <span className="gradient-text">matter.</span>
              </h2>
              <p>
                Have an opportunity, an interesting problem or just want to
                connect? My inbox is open.
              </p>
              <div className="contact-details">
                <a href={`mailto:${email}`}>
                  <Mail size={17} />
                  {email}
                  <ArrowUpRight size={14} />
                </a>
                <a href="tel:+916380332692">
                  <Phone size={17} />
                  +91 63803 32692
                </a>
                <span>
                  <MapPin size={17} />
                  Namakkal, Tamil Nadu, India
                </span>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading">
                <span>01 / SEND A MESSAGE</span>
                <span className="form-dot" />
              </div>
              <label>
                Your name
                <input
                  name="name"
                  placeholder="How should I call you?"
                  required
                />
              </label>
              <label>
                Your email
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Tell me a little about what you have in mind..."
                  required
                />
              </label>
              <button className="primary-button submit-button" type="submit">
                Send message <Send size={15} />
              </button>
              {sent && (
                <p className="form-note">
                  <CheckCircle2 size={14} /> Your email app should open with the
                  message ready to send.
                </p>
              )}
            </form>
          </div>
          <footer className="footer">
            <a
              className="brand"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("home");
              }}
            >
              <span className="brand-mark">
                T<span>.</span>
              </span>
              <span>
                TAKSSHINAMOORTHY <small>BUILT WITH INTENTION</small>
              </span>
            </a>
            <span>© 2026 TAKSSHINAMOORTHY V T</span>
            <button onClick={() => scrollTo("home")}>BACK TO TOP ↑</button>
          </footer>
        </section>
      </main>
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-label={activeProject.name}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                <X />
              </button>
              <span className="eyebrow">
                PROJECT OVERVIEW / {activeProject.year}
              </span>
              {projects.indexOf(activeProject) < 4 ? (
                <div className="modal-scene">
                  <Visual id={activeProject.mark} />
                </div>
              ) : (
                <div className={`modal-mark accent-${activeProject.accent}`}>
                  {activeProject.mark}
                </div>
              )}
              <h2>{activeProject.name}</h2>
              <p>{activeProject.description}</p>
              <div className="tag-row">
                {activeProject.stack.map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
              <a
                className="primary-button"
                href={activeProject.link}
                target="_blank"
                rel="noreferrer"
              >
                {activeProject.link === github
                  ? "GitHub profile"
                  : "View repository"}{" "}
                <ExternalLink size={15} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
