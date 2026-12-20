import React, { useState } from "react";
import {
  ArrowUpRight, ArrowRight, Menu, X, Globe2, Code2, Layers3,
  Megaphone, Workflow, Headphones, Bot, Check, Mail, MapPin,
  Target, ShieldCheck, Zap, Sparkles, ChevronDown, Monitor,
  Database, TrendingUp, Play
} from "lucide-react";
import "./App.css";

const EMAIL = "ceenumenterprises@gmail.com";
const INSTAGRAM = "https://www.instagram.com/ceenumglobal/";

const services = [
  { number: "01", icon: Code2, title: "Web Development", desc: "Fast, responsive websites that communicate your value, strengthen credibility and turn visitors into enquiries.", tags: ["Business Websites", "E-commerce", "Web Applications"] },
  { number: "02", icon: Layers3, title: "Software Solutions", desc: "Purpose-built software and business tools designed around your operations, customers and workflows.", tags: ["Custom Software", "CRM Systems", "Business Tools"] },
  { number: "03", icon: Megaphone, title: "Digital Marketing", desc: "Practical digital campaigns that improve visibility, reach relevant audiences and support measurable growth.", tags: ["Social Media", "SEO", "Paid Campaigns"] },
  { number: "04", icon: Target, title: "Lead Generation", desc: "Research-led prospecting and lead generation systems that help your sales team find relevant opportunities.", tags: ["B2B Leads", "Prospecting", "Campaigns"] },
  { number: "05", icon: Headphones, title: "BPO & Customer Support", desc: "Reliable customer communication and operational support that helps businesses serve customers consistently.", tags: ["Customer Support", "Back Office", "Operations"] },
  { number: "06", icon: Bot, title: "AI & Automation", desc: "Useful automation that reduces repetitive work, connects tools and makes everyday business processes more efficient.", tags: ["AI Integration", "Workflow Automation", "Chatbots"] }
];

const process = [
  ["01", "Discover", "We learn about your business, audience, goals and current challenges."],
  ["02", "Plan", "We define the scope, priorities and a practical route to delivery."],
  ["03", "Build", "We execute with clear communication, thoughtful design and quality checks."],
  ["04", "Improve", "We review the outcome and identify opportunities for what comes next."]
];

const capabilities = [
  { icon: Monitor, title: "Digital experiences", text: "Websites and interfaces built around real customer journeys." },
  { icon: Database, title: "Connected operations", text: "Business tools and workflows that make everyday work easier." },
  { icon: TrendingUp, title: "Growth support", text: "Marketing and lead generation focused on relevant audiences." }
];

const conceptProjects = [
  { number: "01", type: "DIGITAL EXPERIENCE", title: "A sharper digital presence", text: "A considered website experience designed to make a business easier to understand and trust.", icon: Monitor, className: "project-visual-web", tag: "Web direction" },
  { number: "02", type: "CONNECTED OPERATIONS", title: "Workflows that work smarter", text: "A streamlined operations concept that brings everyday tasks into a clearer digital flow.", icon: Workflow, className: "project-visual-flow", tag: "Systems direction" },
  { number: "03", type: "GROWTH SUPPORT", title: "From attention to action", text: "A campaign concept focused on clearer messaging, relevant audiences and meaningful enquiries.", icon: TrendingUp, className: "project-visual-growth", tag: "Growth direction" }
];

function Brand({ footer = false }) {
  return (
    <a href="#home" className={`brand ${footer ? "brand-footer" : ""}`} aria-label="CEENUM home">
      <span className="brand-symbol" aria-hidden="true"><span className="brand-c">C</span><span className="brand-cut" /></span>
      <span className="brand-word">CEENUM</span>
    </a>
  );
}

function SectionLabel({ children, light = false }) {
  return <div className={`section-label ${light ? "section-label-light" : ""}`}><span />{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "", message: "" });
  const [notice, setNotice] = useState("");

  const closeMenu = () => setMenuOpen(false);
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "Not provided"}\nService: ${form.service}\n\nProject details:\n${form.message}`
    );
    setNotice("Your email app is opening with the enquiry prepared. Please review it and press Send to deliver your message.");
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const navLinks = [
    ["Home", "#home"], ["About", "#about"], ["Services", "#services"],
    ["Work", "#work"], ["Approach", "#approach"], ["Contact", "#contact"]
  ];

  return (
    <>
      <div className="announcement"><span className="announcement-dot" /> DIGITAL SOLUTIONS FOR AMBITIOUS BUSINESSES <span className="announcement-divider">/</span> PAKISTAN · WORLDWIDE</div>
      <header className="header">
        <div className="container nav-container">
          <Brand />
          <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
            {navLinks.map(([label, link]) => <a key={label} href={link} onClick={closeMenu}>{label}</a>)}
            <a className="mobile-cta" href="#contact" onClick={closeMenu}>Start a project <ArrowUpRight size={17} /></a>
          </nav>
          <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={17} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(value => !value)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="eyebrow"><span className="live-dot" /> DIGITAL SOLUTIONS AGENCY</div>
              <h1>Make your next<br />move <span>matter.</span></h1>
              <p className="hero-description">We bring technology, strategy and execution together to help businesses build better digital experiences and work smarter.</p>
              <div className="hero-actions">
                <a href="#contact" className="button button-primary">Start a project <ArrowUpRight size={18} /></a>
                <a href="#services" className="button button-outline">Explore services <ArrowRight size={18} /></a>
              </div>
              <div className="hero-trust"><span><Check size={14} /> Business-first thinking</span><span><Check size={14} /> Clear communication</span></div>
              <div className="hero-note"><span className="note-line" /> TECHNOLOGY. STRATEGY. EXECUTION.</div>
            </div>
            <div className="hero-visual" aria-label="Abstract CEENUM digital solutions graphic">
              <div className="visual-grid-card">
                <div className="visual-card-top"><span className="visual-mini-brand"><i /> CEENUM / STUDIO</span><span className="visual-status"><b /> SYSTEMS THINKING</span></div>
                <div className="visual-main-mark"><span>C</span><i>.</i></div>
                <div className="visual-caption">IDEAS INTO IMPACT</div>
                <div className="visual-bottom-line"><span>01 — STRATEGY</span><span>02 — BUILD</span><span>03 — GROW</span></div>
              </div>
              <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
              <div className="float-card float-card-top"><div className="float-icon"><Globe2 size={19} /></div><div><strong>Think globally</strong><small>Work without borders</small></div></div>
              <div className="float-card float-card-bottom"><div className="float-icon blue"><Zap size={19} /></div><div><strong>Build intelligently</strong><small>Solutions with purpose</small></div></div>
              <div className="visual-index">CEENUM <span>®</span> / 001</div>
            </div>
          </div>
          <div className="hero-bottom container"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /><span>01 — 06</span></div>
        </section>

        <section className="intro section-padding" id="about">
          <div className="container intro-layout">
            <div className="intro-left"><SectionLabel>WHO WE ARE</SectionLabel><h2>Good ideas deserve<br /><span>good execution.</span></h2></div>
            <div className="intro-right">
              <p className="intro-lead">CEENUM is a digital solutions agency helping businesses build a stronger presence and work smarter.</p>
              <p className="muted-text">We bring together technology, creativity and business thinking across web development, software, marketing, lead generation, customer support and automation. We start by understanding the problem — then focus on a solution that makes sense for your goals.</p>
              <a href="#contact" className="text-link">Tell us what you're building <ArrowUpRight size={18} /></a>
            </div>
          </div>
        </section>

        <section className="services section-padding" id="services">
          <div className="container">
            <div className="section-heading"><div><SectionLabel>WHAT WE DO</SectionLabel><h2>One partner.<br /><span>Multiple capabilities.</span></h2></div><p>Digital and business services designed to help you connect with customers, improve operations and move forward.</p></div>
            <div className="services-grid">
              {services.map(service => {
                const Icon = service.icon;
                return <article className="service-card" key={service.number}>
                  <div className="service-top"><span>{service.number} / 06</span><div className="service-icon"><Icon size={22} /></div></div>
                  <h3>{service.title}</h3><p>{service.desc}</p>
                  <div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <a href="#contact" className="service-link" aria-label={`Enquire about ${service.title}`} onClick={() => update("service", service.title)}><ArrowUpRight size={19} /></a>
                </article>;
              })}
            </div>
          </div>
        </section>

        <section className="statement" id="approach">
          <div className="container statement-inner"><SectionLabel light>THE CEENUM APPROACH</SectionLabel><h2>Technology is the tool.<br /><span>Progress is the goal.</span></h2><p>We focus on the business challenge behind every brief — so the work has a clear purpose, not just a polished appearance.</p><a href="#contact" className="statement-link">Let's discuss your goals <ArrowUpRight size={17} /></a></div>
          <div className="statement-watermark">C</div>
        </section>

        <section className="work section-padding" id="work">
          <div className="container">
            <div className="section-heading"><div><SectionLabel>SELECTED DIRECTIONS</SectionLabel><h2>Thoughtful work.<br /><span>Made with purpose.</span></h2></div><p>A glimpse into the kind of digital experiences and business solutions CEENUM is built to create.</p></div>
            <div className="projects-grid">
              {conceptProjects.map(project => {
                const Icon = project.icon;
                return <article className="project-card" key={project.number}>
                  <div className={`project-visual ${project.className}`}><div className="project-visual-head"><span>CEENUM / CONCEPT</span><span>{project.number}</span></div><div className="project-art"><Icon size={52} strokeWidth={1.15} /><span className="project-art-line line-a" /><span className="project-art-line line-b" /><span className="project-art-line line-c" /></div><span className="project-visual-tag">{project.tag}</span></div>
                  <div className="project-copy"><div className="project-type">{project.type}</div><h3>{project.title}</h3><p>{project.text}</p><a href="#contact" aria-label={`Discuss ${project.title}`}>Discuss a similar project <ArrowUpRight size={16} /></a></div>
                </article>;
              })}
            </div>
            <p className="portfolio-note"><Sparkles size={15} /> These are illustrative creative directions, not claims of completed client projects.</p>
          </div>
        </section>

        <section className="capabilities section-padding">
          <div className="container">
            <div className="section-heading"><div><SectionLabel>BUILT AROUND YOUR BUSINESS</SectionLabel><h2>From first idea<br /><span>to everyday impact.</span></h2></div><p>Every business is different. We shape the work around the outcomes you need rather than forcing every project into the same template.</p></div>
            <div className="capability-grid">{capabilities.map(({ icon: Icon, title, text }, index) => <article className="capability-card" key={title}><span className="capability-index">0{index + 1}</span><div className="capability-icon"><Icon size={24} /></div><h3>{title}</h3><p>{text}</p></article>)}</div>
            <div className="capability-note"><Sparkles size={17} /> Not sure what you need? Tell us the challenge and we'll help define a sensible starting point.</div>
          </div>
        </section>

        <section className="process section-padding" id="process">
          <div className="container"><div className="section-heading"><div><SectionLabel>HOW WE WORK</SectionLabel><h2>A clear path from<br /><span>brief to delivery.</span></h2></div><p>Good work needs a shared understanding. Our process keeps expectations clear and the project moving.</p></div>
            <div className="process-grid">{process.map(([number, title, description]) => <article className="process-item" key={number}><span className="process-number">{number}</span><div className="process-line" /><h3>{title}</h3><p>{description}</p></article>)}</div>
          </div>
        </section>

        <section className="why section-padding"><div className="container why-layout"><div><SectionLabel>WHY CEENUM</SectionLabel><h2>Clear thinking.<br /><span>Purposeful work.</span></h2><p className="muted-text why-description">We value useful solutions, honest communication and work that is connected to a real business need.</p></div>
          <div className="why-points"><div className="why-point"><div className="why-icon"><Target /></div><div><h3>Business-first thinking</h3><p>We begin with your goals and the problem to solve.</p></div></div><div className="why-point"><div className="why-icon"><ShieldCheck /></div><div><h3>Quality-minded delivery</h3><p>We pay attention to the details that shape the outcome.</p></div></div><div className="why-point"><div className="why-icon"><Workflow /></div><div><h3>Connected capabilities</h3><p>Technology and business support under one roof.</p></div></div><div className="why-point"><div className="why-icon"><Check /></div><div><h3>Clear communication</h3><p>Practical discussions and aligned expectations.</p></div></div></div>
        </div></section>

        <section className="cta-section"><div className="container cta-inner"><div className="cta-orb"><ArrowUpRight size={38} /></div><SectionLabel light>HAVE A CHALLENGE TO SOLVE?</SectionLabel><h2>Let's make your<br /><span>next move count.</span></h2><p>Share a little about your business or project. We'll take it from there.</p><a href="#contact" className="button button-light">Start a conversation <ArrowUpRight size={18} /></a></div></section>

        <section className="contact section-padding" id="contact"><div className="container contact-layout">
          <div className="contact-info"><SectionLabel>GET IN TOUCH</SectionLabel><h2>Let's talk about<br /><span>what's next.</span></h2><p>Have a project, a business challenge or a question? Send us the details and start a conversation with CEENUM.</p>
            <a className="contact-detail contact-detail-link" href={`mailto:${EMAIL}`}><div className="contact-detail-icon"><Mail /></div><div><small>EMAIL US</small><strong>{EMAIL}</strong></div></a>
            <div className="contact-detail"><div className="contact-detail-icon"><MapPin /></div><div><small>LOCATION</small><strong>Pakistan · Working worldwide</strong></div></div>
            <a className="contact-detail contact-detail-link" href={INSTAGRAM} target="_blank" rel="noreferrer"><div className="contact-detail-icon"><Play /></div><div><small>FOLLOW CEENUM</small><strong>Instagram / @ceenumglobal</strong></div></a>
            <div className="contact-response"><span className="live-dot" /> For project enquiries, email is the best place to start.</div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}><div className="form-kicker">PROJECT ENQUIRY <span>01 / 01</span></div><h3>Tell us about your project</h3><p>Give us a little context. We'll use it to start a more useful conversation.</p>
            <div className="form-row"><label>Your name<input required value={form.name} onChange={e => update("name", e.target.value)} placeholder="Full name" autoComplete="name" /></label><label>Email address<input type="email" required value={form.email} onChange={e => update("email", e.target.value)} placeholder="you@example.com" autoComplete="email" /></label></div>
            <label>Company / business <span className="optional">(optional)</span><input value={form.company} onChange={e => update("company", e.target.value)} placeholder="Your company name" autoComplete="organization" /></label>
            <label>Interested service<div className="select-wrap"><select required value={form.service} onChange={e => update("service", e.target.value)}><option value="">Select a service</option>{services.map(service => <option key={service.number} value={service.title}>{service.title}</option>)}<option value="Other / Not sure yet">Other / Not sure yet</option></select><ChevronDown size={17} /></div></label>
            <label>Project details<textarea required rows="5" value={form.message} onChange={e => update("message", e.target.value)} placeholder="What are you looking to achieve?" /></label>
            <button className="button button-primary submit-button" type="submit">Prepare enquiry email <ArrowUpRight size={18} /></button>
            {notice && <div className="form-notice" role="status">{notice}</div>}
            <small className="form-footnote">This form prepares an email in your email app. Your enquiry is delivered only after you press Send.</small>
          </form>
        </div></section>
      </main>

      <footer className="footer"><div className="container"><div className="footer-top"><div className="footer-brand"><Brand footer /><p>Digital solutions for businesses<br />ready to move forward.</p><a className="footer-email" href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
        <div className="footer-links"><div><strong>Explore</strong><a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#work">Selected work</a><a href="#process">Our process</a></div><div><strong>Connect</strong><a href="#contact">Contact us</a><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram ↗</a><a href={`mailto:${EMAIL}`}>Email CEENUM ↗</a></div></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} CEENUM. All rights reserved.</span><span>Technology. Strategy. Growth.</span><a href="#home">Back to top ↑</a></div></div></footer>
    </>
  );
}

export default App;
