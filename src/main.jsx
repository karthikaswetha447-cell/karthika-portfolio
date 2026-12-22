import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Sparkles,
  Code2, Search, Palette, Bot, BriefcaseBusiness, GraduationCap, ExternalLink
} from "lucide-react";
import "./style.css";

const skills = [
  { name: "HTML & CSS", group: "Web" },
  { name: "JavaScript", group: "Web" },
  { name: "React basics", group: "Web" },
  { name: "Python", group: "AI" },
  { name: "Gradio", group: "AI" },
  { name: "Prompt Engineering", group: "AI" },
  { name: "WordPress", group: "Digital" },
  { name: "SEO", group: "Digital" },
  { name: "Canva & Figma", group: "Design" },
  { name: "Market Research", group: "Research" },
  { name: "Data Collection", group: "Research" },
  { name: "Apollo & ZoomInfo", group: "Research" }
];

const projects = [
  {
    number: "01", type: "AI / PYTHON", title: "NeuroChatBot",
    description: "An interactive AI chatbot built with Python, Gradio and the Groq API. Includes configurable prompts, model parameters and structured responses.",
    tags: ["Python", "Gradio", "Groq API", "LLM"],
    link: "https://neurochatbot-ss85.onrender.com",
    github: "https://github.com/karthikaswetha447-cell/NeurochatBot",
    icon: Bot
  },
  {
    number: "02", type: "WEB DEVELOPMENT", title: "WordPress Website Development",
    description: "Worked on transforming static website content into dynamic WordPress pages, with attention to layout, content structure and usability.",
    tags: ["WordPress", "HTML", "CSS", "Website Design"],
    link: "",
    github: "",
    icon: Code2
  },
  {
    number: "03", type: "DIGITAL MARKETING", title: "SEO & Content Optimisation",
    description: "Supported keyword research, blog publishing, on-page SEO, meta titles and descriptions, and off-page SEO activities.",
    tags: ["SEO", "Keyword Research", "Content", "WordPress"],
    link: "",
    github: "",
    icon: Search
  },
  {
    number: "04", type: "CREATIVE WORK", title: "AI Learning Content",
    description: "Created educational presentation and video concepts that explain AI and technology topics through clear, engaging visual storytelling.",
    tags: ["AI Tools", "Presentations", "Canva", "Visual Design"],
    link: "",
    github: "",
    icon: Palette
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const sections = ["home", "about", "skills", "projects", "experience", "contact"];
      const current = sections.find((id) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= 140 && el.getBoundingClientRect().bottom > 140;
      });
      if (current) setActive(current);
      document.querySelectorAll(".reveal").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight - 70) el.classList.add("visible");
      });
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const nav = ["home", "about", "skills", "projects", "experience", "contact"];

  return (
    <>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">K</span> karthika<span className="brand-dot">.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {nav.map((item) => <a key={item} className={active === item ? "active" : ""} href={`#${item}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
            <p className="intro">Hello, I'm</p>
            <h1>Karthika <span>R.</span></h1>
            <h2>Curious mind. <em>Creative builder.</em></h2>
            <p className="hero-text">I bring together technology, research and creativity to build useful digital experiences and explore ideas with AI.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Get in touch</a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/karthikaswetha447-cell/NeurochatBot" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="mailto:your.email@example.com" aria-label="Email"><Mail /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative portfolio illustration">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="hero-core"><div className="core-glow" /><span>KR</span><small>BUILD • LEARN • CREATE</small></div>
            <div className="float-card card-code"><Code2 size={18}/><span>Web Development</span></div>
            <div className="float-card card-ai"><Sparkles size={18}/><span>AI Projects</span></div>
            <div className="float-card card-research"><Search size={18}/><span>Research</span></div>
            <div className="spark spark-a">✳</div><div className="spark spark-b">✦</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-kicker reveal">01 / ABOUT ME</div>
          <div className="about-grid">
            <div className="section-heading reveal"><h2>Learning by doing.<br/><em>Growing with purpose.</em></h2></div>
            <div className="about-copy reveal">
              <p className="lead">I'm a Computer Science Engineering graduate interested in the intersection of web technology, AI, digital marketing and research.</p>
              <p>I enjoy learning new tools, turning ideas into practical projects, researching businesses and creating clear digital content. I value curiosity, consistency and solving problems step by step.</p>
              <div className="about-facts">
                <div><strong>2024</strong><span>B.E. Computer Science</span></div>
                <div><strong>AI + Web</strong><span>Current learning focus</span></div>
                <div><strong>4 areas</strong><span>Tech • Research • SEO • Design</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-kicker reveal">02 / TOOLKIT</div>
          <div className="section-title-row reveal"><h2>Skills & <em>tools</em></h2><p>A growing toolkit for turning ideas into outcomes.</p></div>
          <div className="skills-grid">
            {["Web", "AI", "Digital", "Research", "Design"].map((group, i) => (
              <div className="skill-card reveal" key={group}>
                <div className="skill-card-top"><span>0{i+1}</span>{group === "Web" ? <Code2/> : group === "AI" ? <Bot/> : group === "Research" ? <Search/> : group === "Design" ? <Palette/> : <Sparkles/>}</div>
                <h3>{group === "Digital" ? "Digital Marketing" : group === "Research" ? "Market Research" : group}</h3>
                <div className="skill-tags">{skills.filter(s => s.group === group).map(s => <span key={s.name}>{s.name}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-kicker reveal">03 / SELECTED WORK</div>
          <div className="section-title-row reveal"><h2>Things I've <em>worked on</em></h2><p>A selection of projects and practical work.</p></div>
          <div className="projects-list">
            {projects.map((project) => {
              const Icon = project.icon;
              return <article className="project-card reveal" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-icon"><Icon size={23}/></div>
                <div className="project-content"><div className="project-type">{project.type}</div><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
                <div className="project-links">{project.link && <a href={project.link} target="_blank" rel="noreferrer" aria-label="Open project"><ExternalLink/></a>}{project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label="View source code"><Github/></a>}</div>
              </article>;
            })}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-kicker reveal">04 / JOURNEY</div>
          <div className="section-title-row reveal"><h2>Experience & <em>education</em></h2><p>Every step is part of the learning journey.</p></div>
          <div className="timeline">
            <div className="timeline-item reveal"><div className="timeline-pin"/><div className="timeline-date">PROFESSIONAL EXPERIENCE</div><div className="timeline-body"><h3>Market Research</h3><p>Business profile research, company data collection, social profile research and source-based information gathering using research platforms.</p><span className="timeline-note">Tools: Apollo • ZoomInfo • Online research</span></div></div>
            <div className="timeline-item reveal"><div className="timeline-pin"/><div className="timeline-date">INTERNSHIP & PROJECT WORK</div><div className="timeline-body"><h3>Digital Marketing & Web Development</h3><p>Hands-on exposure to WordPress website work, SEO activities, keyword research, content optimisation and basic web technologies.</p><span className="timeline-note">Tools: WordPress • HTML • CSS • SEO</span></div></div>
            <div className="timeline-item reveal"><div className="timeline-pin"/><div className="timeline-date">2024</div><div className="timeline-body"><h3>B.E. Computer Science and Engineering</h3><p>AAA College of Engineering and Technology, Sivakasi.</p><span className="timeline-note"><GraduationCap size={14}/> Education</span></div></div>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="contact-orb" />
          <div className="section-kicker reveal">05 / CONTACT</div>
          <div className="contact-content reveal">
            <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>
            <h2>Let's create<br/><em>something meaningful.</em></h2>
            <p>I'm open to connecting, learning and exploring opportunities in technology, AI, research and digital work.</p>
            <a className="button button-primary" href="mailto:your.email@example.com">Say hello <ArrowUpRight size={17}/></a>
            <div className="contact-links">
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
              <a href="https://github.com/karthikaswetha447-cell/NeurochatBot" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
              <a href="mailto:your.email@example.com"><Mail size={17}/> Email</a>
            </div>
          </div>
        </section>
      </main>
      <footer><a className="brand" href="#home"><span className="brand-mark">K</span> karthika<span className="brand-dot">.</span></a><span>Designed with curiosity & built with code.</span><span>© {new Date().getFullYear()} Karthika R</span></footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
