import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, Github, Linkedin, Mail, Menu, X, ExternalLink,
  Code2, Cloud, Database, Terminal, Layers3, Cpu, MapPin, GraduationCap,
  Award, BriefcaseBusiness, ChevronDown
} from "lucide-react";
import Scene from "./components/Scene";

const GITHUB = "https://github.com/hemchand0809";
const projects = [
  {
    number: "01", name: "DeepSlot", type: "MERN STACK · APPOINTMENT PLATFORM",
    description: "A smart gateway for seamless preslot booking for property registration. Designed around citizen appointments, slot availability and Sub-Registrar office workflows.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    liveLink: "https://deep-slot-clean.vercel.app/",
    link: "https://github.com/hemchand0809/DeepSlot-Clean",
    linkLabel: "Source code"
  },
  {
    number: "02", name: "Attenex", type: "REACT · STUDENT PRODUCTIVITY",
    description: "A timetable-aware student attendance tracker with subject-wise analytics, attendance insights, and calculations for reaching or maintaining the 75% attendance threshold.",
    tags: ["React", "JavaScript", "Vite", "Responsive UI"],
    link: "https://github.com/hemchand0809/Attenex.App",
    linkLabel: "Source code"
  },
  {
    number: "03", name: "DevChat AI", type: "AI · REAL-TIME COMMUNICATION",
    description: "An AI assistant and chat application focused on persistent conversations, real-time messaging and secure API integration, with cloud deployment experience.",
    tags: ["React", "Node.js", "REST APIs", "AWS"],
    link: null, linkLabel: "Project details"
  },
  {
    number: "04", name: "MediConnect", type: "HEALTHCARE · VIDEO CONSULTATION",
    description: "A healthcare communication project using Jitsi SDK and JWT-based access for video consultation workflows, with attention to secure handling of sensitive information.",
    tags: ["Jitsi SDK", "JWT", "React", "Secure APIs"],
    link: null, linkLabel: "Project details"
  }
];

const skills = [
  { group: "FRONTEND", icon: Code2, items: ["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap"] },
  { group: "BACKEND", icon: Terminal, items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"] },
  { group: "DATABASE", icon: Database, items: ["MongoDB", "MySQL", "Mongoose"] },
  { group: "CLOUD & TOOLS", icon: Cloud, items: ["AWS", "Git", "GitHub", "Vercel", "VS Code"] },
  { group: "AI / PRODUCTIVITY", icon: Cpu, items: ["Generative AI", "API Integration", "ChatGPT", "Gemini"] }
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

function SectionHeading({ eyebrow, title, detail }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {detail && <p>{detail}</p>}
  </motion.div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Journey", "#journey"], ["Contact", "#contact"]];
  return <header className="header">
    <a className="brand" href="#home"><span className="brand-mark">H.</span><span>HEMCHAND<span className="brand-dot">.</span></span></a>
    <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
    <nav className={open ? "nav nav-open" : "nav"}>
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
    </nav>
  </header>;
}

function Hero() {
  const visualRef = useRef(null);

  const handleVisualMove = (event) => {
    const visual = visualRef.current;
    if (!visual) return;
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    visual.style.setProperty("--tilt-x", `${y * -10}deg`);
    visual.style.setProperty("--tilt-y", `${x * 14}deg`);
    visual.style.setProperty("--glow-x", `${(x + 0.5) * 100}%`);
    visual.style.setProperty("--glow-y", `${(y + 0.5) * 100}%`);
  };

  const resetVisual = () => {
    const visual = visualRef.current;
    if (!visual) return;
    visual.style.setProperty("--tilt-x", "0deg");
    visual.style.setProperty("--tilt-y", "0deg");
  };

  return <section className="hero wrap" id="home">
    <div className="hero-copy">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
        <div className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES</div>
        <p className="hero-kicker">HELLO, I'M</p>
        <h1>Sadamsetty<br /><span>Hemchand.</span></h1>
        <h2>Web Developer <i>·</i> Cloud Enthusiast</h2>
        <p className="hero-description">I build thoughtful digital experiences, practical web applications and technology that solves real-world problems.</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
          <a className="button secondary" href="#journey"><BriefcaseBusiness size={16} /> My journey</a>
        </div>
        <div className="hero-socials">
          <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <a href="mailto:hemchand265@gmail.com" aria-label="Email"><Mail /></a>
          <span className="social-line" /><span className="mono muted">BASED IN INDIA</span>
        </div>
        <div className="hero-proof" aria-label="Professional highlights">
          <div><strong>8.0</strong><span>CGPA</span></div>
          <div><strong>4+</strong><span>Projects</span></div>
          <div><strong>AWS</strong><span>Certified</span></div>
        </div>
      </motion.div>
    </div>
    <motion.div ref={visualRef} className="hero-visual" onMouseMove={handleVisualMove} onMouseLeave={resetVisual} initial={{ opacity: 0, scale: .88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .15 }}>
      <div className="visual-aura" />
      <div className="visual-grid" />
      <div className="visual-ring ring-one" /><div className="visual-ring ring-two" />
      <Scene />
      <div className="profile-3d" aria-label="Portrait of Sadamsetty Hemchand">
        <div className="profile-halo halo-back" />
        <div className="profile-halo halo-mid" />
        <div className="profile-frame">
          <img src="/hemchand-profile.png" alt="Sadamsetty Hemchand" />
          <div className="profile-gloss" />
          <div className="portrait-scan" />
        </div>
        <div className="profile-halo halo-front" />
        <div className="orbit-ring orbit-one" />
        <div className="orbit-ring orbit-two" />
        <div className="orbit-dot dot-a" />
        <div className="orbit-dot dot-b" />
        <div className="orbit-dot dot-c" />
        <div className="identity-card"><small>IDENTITY</small><b>HEMCHAND</b><span>FULL STACK</span></div>
      </div>
      <div className="visual-label label-top"><span className="tiny-dot" /> BUILD / ITERATE / IMPROVE</div>
      <div className="visual-label label-bottom">CREATIVE ENGINEERING <span>✳</span></div>
      <div className="floating-chip chip-a"><Code2 size={15} /> MERN STACK</div>
      <div className="floating-chip chip-b"><Cloud size={15} /> AWS CLOUD</div>
      <div className="corner-index index-a">A/01</div>
      <div className="corner-index index-b">PORTFOLIO</div>
    </motion.div>
    <a href="#about" className="scroll-cue"><span /> SCROLL TO EXPLORE <ChevronDown size={14} /></a>
  </section>;
}

function About() {
  return <section className="section wrap" id="about">
    <SectionHeading eyebrow="01 / ABOUT" title={<>Developer mindset.<br /><span className="gradient-text">Real-world impact.</span></>} />
    <div className="about-grid">
      <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-main">
        <p className="lead">I'm a developer who enjoys turning ideas into useful, reliable applications.</p>
        <p>My work spans web development, backend integration, cloud technologies and product prototyping. I enjoy understanding a problem end-to-end, building a clean solution and continuously improving the experience.</p>
        <p>From appointment workflows to student productivity and connected-vehicle insights, I focus on building technology with a clear purpose.</p>
      </motion.div>
      <div className="about-facts">
        <div className="fact-card"><span className="fact-icon"><Code2 /></span><div><strong>Web development</strong><small>Frontend, backend & APIs</small></div></div>
        <div className="fact-card"><span className="fact-icon"><Cloud /></span><div><strong>Cloud technologies</strong><small>AWS & deployment workflows</small></div></div>
        <div className="fact-card"><span className="fact-icon"><Cpu /></span><div><strong>Product thinking</strong><small>Building around real needs</small></div></div>
      </div>
    </div>
  </section>;
}

function Skills() {
  return <section className="section section-tint" id="skills"><div className="wrap">
    <SectionHeading eyebrow="02 / TOOLKIT" title={<>Tools I use to<br /><span className="gradient-text">make things work.</span></>} detail="A practical toolkit across the application development lifecycle." />
    <div className="skills-grid">
      {skills.map(({ group, icon: Icon, items }, i) => <motion.div key={group} className="skill-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .08 }}>
        <div className="skill-card-head"><span><Icon /></span><b>{group}</b><small>0{i + 1}</small></div>
        <div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
      </motion.div>)}
    </div>
  </div></section>;
}

function Projects() {
  const [active, setActive] = useState(0);
  const project = projects[active];

  return <section className="section projects-section wrap" id="projects">
    <SectionHeading eyebrow="03 / SELECTED WORK" title={<>Built for the<br /><span className="gradient-text">real world.</span></>} detail="A focused selection of products, experiments and engineering work." />

    <motion.div className="project-showcase" key={project.number} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }}>
      <div className={`project-world world-${active}`}>
        <div className="world-grid" />
        <div className="world-glow" />
        <div className="browser-shell">
          <div className="browser-bar">
            <div className="browser-dots"><span /><span /><span /></div>
            <div className="browser-address">{project.liveLink ? new URL(project.liveLink).hostname : `${project.name.toLowerCase()}.app`}</div>
            <div className="browser-status">{project.liveLink ? "LIVE" : "CONCEPT"}</div>
          </div>
          <div className="browser-body">
            <aside className="app-rail">
              <div className="app-logo">{project.name.slice(0, 1)}</div>
              <span /><span /><span /><span />
            </aside>
            <div className="app-content">
              <div className="app-heading"><div><small>OVERVIEW</small><b>{project.name}</b></div><i /></div>
              <div className="app-metrics">
                <div><small>USERS</small><strong>12.8K</strong><em>+18%</em></div>
                <div><small>STATUS</small><strong>Stable</strong><em>99.9%</em></div>
              </div>
              <div className="app-panels">
                <div className="chart-panel"><div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
                <div className="activity-panel"><span /><span /><span /><span /></div>
              </div>
            </div>
          </div>
        </div>
        <div className="world-tag tag-one"><span /> {project.liveLink ? "SYSTEM ONLINE" : "INTERFACE PREVIEW"}</div>
        <div className="world-tag tag-two">{String(active + 1).padStart(2, "0")} / 04</div>
        <button className="world-arrow arrow-prev" onClick={() => setActive((active - 1 + projects.length) % projects.length)} aria-label="Previous project">‹</button>
        <button className="world-arrow arrow-next" onClick={() => setActive((active + 1) % projects.length)} aria-label="Next project">›</button>
      </div>

      <div className="project-copy">
        <div className="project-index"><span>{project.number}</span><i /><small>FEATURED PROJECT</small></div>
        <h3>{project.name}</h3>
        <p className="project-type">{project.type}</p>
        <p className="project-description">{project.description}</p>

        <div className="project-highlights">
          {project.tags.slice(0, 4).map((tag, i) => <div key={tag}><span>{String(i + 1).padStart(2, "0")}</span><b>{tag}</b></div>)}
        </div>

        <div className="project-stack"><small>TECH STACK</small><div>{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>

        <div className="project-actions">
          {project.link && <a href={project.link} target="_blank" rel="noreferrer"><Github size={16} /><span><b>View source</b><small>Explore on GitHub</small></span><ArrowUpRight size={15} /></a>}
          {project.liveLink && <a href={project.liveLink} target="_blank" rel="noreferrer" className="live-link"><ExternalLink size={16} /><span>Live demo</span><ArrowUpRight size={15} /></a>}
          <span className="project-status"><span />{project.liveLink ? "Live deployment" : project.link ? "Repository available" : "Project in progress"}</span>
        </div>
      </div>
    </motion.div>

    <div className="project-selector" role="tablist" aria-label="Choose a project">
      {projects.map((item, i) => <button key={item.number} role="tab" aria-selected={i === active} className={i === active ? "active" : ""} onClick={() => setActive(i)}>
        <span>{item.number}</span><b>{item.name}</b><small>{item.type.split(" · ")[0]}</small>
      </button>)}
    </div>
  </section>;
}

function Journey() {
  return <section className="section section-tint" id="journey"><div className="wrap">
    <SectionHeading eyebrow="04 / THE JOURNEY" title={<>Learning is a<br /><span className="gradient-text">continuous process.</span></>} />
    <div className="journey-grid">
      <div className="journey-column">
        <h3><GraduationCap /> Education</h3>
        <div className="timeline">
          <div className="timeline-item"><span className="timeline-dot" /><small>UNDERGRADUATE</small><h4>B.Tech — CSE (Business Systems)</h4><p>Rajeev Gandhi Memorial College of Engineering and Technology</p><b>CGPA: 8.0</b></div>
          <div className="timeline-item"><span className="timeline-dot" /><small>DIPLOMA</small><h4>Diploma — Computer Engineering</h4><p>Sri Venkateshwara College of Engineering & Technology</p><b>75.0%</b></div>
        </div>
      </div>
      <div className="journey-column">
        <h3><Award /> Certifications</h3>
        <div className="cert-list">
          <div className="cert-item"><span className="cert-icon"><Cloud /></span><div><h4>AWS Certified Cloud Practitioner</h4><p>Amazon Web Services</p></div><ArrowUpRight /></div>
          <div className="cert-item"><span className="cert-icon"><Award /></span><div><h4>Salesforce Certified Agentforce Specialist</h4><p>Salesforce</p></div><ArrowUpRight /></div>
        </div>
        <div className="note-card"><BriefcaseBusiness /><p><b>Development experience</b><br />Web Developer Intern — Infotact Solutions (Jun 2025 – Oct 2025). Update or remove this entry if your current resume uses a different experience timeline.</p></div>
      </div>
    </div>
  </div></section>;
}

function Contact() {
  return <section className="section wrap contact-section" id="contact">
    <div className="contact-panel">
      <div className="contact-orb" />
      <div className="contact-copy">
        <span className="eyebrow">05 / GET IN TOUCH</span>
        <h2>Have an idea?<br /><span className="gradient-text">Let's build it.</span></h2>
        <p>I'm open to discussing web development opportunities, interesting projects and technology collaborations.</p>
        <a className="button primary" href="mailto:hemchand265@gmail.com">Send me an email <ArrowUpRight size={17} /></a>
      </div>
      <div className="contact-details">
        <div><Mail /><span><small>EMAIL</small><b>hemchand265@gmail.com</b></span></div>
        <div><Github /><span><small>GITHUB</small><a href={GITHUB} target="_blank" rel="noreferrer">github.com/hemchand0809</a></span></div>
        <div><MapPin /><span><small>LOCATION</small><b>India</b></span></div>
      </div>
    </div>
  </section>;
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  React.useEffect(() => {
    const updateProgress = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(available > 0 ? (window.scrollY / available) * 100 : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>;
}

function SignatureCursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    let frame;
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const move = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const render = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ring.current) ring.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      frame = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", move);
    frame = requestAnimationFrame(render);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <><div ref={dot} className="signature-cursor-dot" /><div ref={ring} className="signature-cursor-ring" /></>;
}

function BootSequence() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);
  return visible ? <div className="boot-screen" aria-hidden="true">
    <div className="boot-mark">HC<span>®</span></div>
    <div className="boot-meta"><span>INITIALIZING PORTFOLIO</span><span>2026</span></div>
    <div className="boot-track"><span /></div>
  </div> : null;
}

function SectionIndex({ number, label }) {
  return <div className="section-index" aria-hidden="true"><span>{number}</span><i /><b>{label}</b></div>;
}

function KineticStrip() {
  const text = "DESIGN · ENGINEERING · CLOUD · CREATIVE TECHNOLOGY ·";
  return <div className="kinetic-strip" aria-label="Creative capabilities">
    <div>{text.repeat(3)}<span>{text.repeat(3)}</span></div>
  </div>;
}

export default function App() {
  return <>
    <BootSequence />
    <SignatureCursor />
    <Header />
    <main>
      <Hero />
      <KineticStrip />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Contact />
    </main>
    <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">H.</span><span>HEMCHAND<span className="brand-dot">.</span></span></a><span>Designed & built with curiosity.</span><span className="mono">© {new Date().getFullYear()} SADAMSETTY HEMCHAND</span></footer>
    <ScrollProgress />
  </>;
}
