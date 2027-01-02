import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, Code2, Command, Download, ExternalLink, Github, Globe, Linkedin, Mail, MapPin, Menu, MousePointer2, MoveUpRight, Play, Search, Send, Shield, Sparkles, Terminal, Trophy, X } from 'lucide-react'
import { ProjectVisual } from './ProjectVisuals.jsx'
import { personal, projects, projectFilters, highlights, skillGroups } from './data.js'

// The 3D world (three.js) is the heaviest part of the site, so it loads in its own chunk
// after the page text has already appeared.
const World = React.lazy(() => import('./World.jsx'))

const easing = [0.22, 1, 0.36, 1]
const sectionLinks = [['About', '#about'], ['Projects', '#projects'], ['Skills', '#skills'], ['Achievements', '#achievements'], ['Contact', '#contact']]

function Reveal({ children, delay = 0, className = '' }) {
  const reduceMotion = useReducedMotion()
  return <motion.div className={className}
    initial={reduceMotion ? false : { opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.7, delay, ease: easing }}
  >{children}</motion.div>
}

function Logo({ onClick }) {
  return <a className="brand" href="#home" onClick={onClick} aria-label="Lakshya Gupta, home">
    <span className="brand-mark">L<span>.</span></span>
    <span className="brand-name">LAKSHYA<span>GUPTA</span><small>CREATIVE DEVELOPER</small></span>
  </a>
}

function Navbar({ onExplore, onPalette }) {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActiveSection(entry.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    ;['home', 'about', 'projects', 'skills', 'achievements', 'contact'].forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30)
    update(); window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <header className={'nav ' + (scrolled ? 'nav-scrolled' : '')}>
    <div className="nav-inner container">
      <Logo onClick={() => setMenu(false)}/>
      <nav className={'nav-links ' + (menu ? 'is-open' : '')} aria-label="Main navigation">
        {sectionLinks.map(([label, href]) => { const current = activeSection === href.slice(1); return <a key={label} href={href} className={current ? 'is-active' : ''} aria-current={current ? 'true' : undefined} onClick={() => setMenu(false)}>{label}</a> })}
        <a className="mobile-contact" href={personal.resume} download onClick={() => setMenu(false)}>Download resume ↓</a>
      </nav>
      <div className="nav-actions"><button className="nav-cmdk" onClick={() => { setMenu(false); onPalette() }} aria-label="Open quick menu (Command K)" title="Quick menu (⌘K)"><Search size={14}/><kbd>⌘K</kbd></button><a className="nav-resume" href={personal.resume} download><Download size={14}/> Resume</a><button className="nav-world" onClick={() => { setMenu(false); onExplore() }}><span className="pulse-dot"/> <span><span className="nav-world-long">Explore </span>3D world</span> <ArrowUpRight size={15}/></button><button className="menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={22}/> : <Menu size={22}/>}</button></div>
    </div>
  </header>
}

function MiniLabel({ children, light = false }) {
  return <span className={'mini-label ' + (light ? 'light' : '')}><span className="label-square"/>{children}</span>
}

function SectionIntro({ number, overline, title, detail }) {
  return <Reveal className="section-intro"><div className="section-intro-top"><MiniLabel>{number} / {overline}</MiniLabel><span className="section-intro-cross">✳</span></div><div className="section-title-row"><h2>{title}</h2>{detail && <p>{detail}</p>}</div></Reveal>
}

function ExplorePad() {
  const press = (key, down) => window.dispatchEvent(new CustomEvent('portfolio-control', {detail:{key, down}}))
  const PadButton = ({ direction, icon }) => <button aria-label={'Move '+direction} onPointerDown={event => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); press(direction, true) }} onPointerUp={()=>press(direction, false)} onPointerCancel={()=>press(direction, false)} onLostPointerCapture={()=>press(direction, false)}>{icon}</button>
  return <div className="explore-pad"><div><PadButton direction="w" icon="↑"/></div><div><PadButton direction="a" icon="←"/><PadButton direction="s" icon="↓"/><PadButton direction="d" icon="→"/></div></div>
}

class WorldErrorBoundary extends React.Component {
  constructor(props) {super(props); this.state={hasError:false}}
  static getDerivedStateFromError() {return {hasError:true}}
  render() {return this.state.hasError ? <div className="world-fallback"><span>✳</span><strong>YOUR WORLD IS LOADING</strong><p>3D requires a browser with WebGL enabled. You can still explore every project below.</p><a href="#projects" onClick={this.props.onFallback}>View projects <ArrowRight size={16}/></a></div> : this.props.children}
}

function Hero({ exploring, onExplore, onCloseExplore, onProject }) {
  return <section id="home" className={'hero' + (exploring ? ' hero-exploring' : '')}>
    <div className="hero-grid-overlay" aria-hidden="true" />
    <div className="hero-orbit hero-orbit-a" aria-hidden="true"/><div className="hero-orbit hero-orbit-b" aria-hidden="true"/>
    <div className="hero-layout container">
      <div className="hero-copy">
        <Reveal><div className="status-pill"><span className="pulse-dot"/> AVAILABLE FOR INTERNSHIPS <span className="status-star">✳</span> 2026–27</div></Reveal>
        <Reveal delay={0.08}><p className="hero-overline">HELLO WORLD <span>↗</span> I'M LAKSHYA GUPTA</p></Reveal>
        <Reveal delay={0.15}><h1>BUILDING<br/><span className="text-outline">WHAT'S</span><br/><span className="future-word">NEXT<span className="hero-asterisk">✳</span></span></h1></Reveal>
        <Reveal delay={0.24}><p className="hero-description">A developer who loves turning complex problems into <em>intelligent, useful experiences.</em> From AI agents to cybersecurity and full-stack systems.</p></Reveal>
        <Reveal delay={0.31}><div className="hero-ctas"><button className="btn btn-lime" onClick={onExplore}><Play size={15} fill="currentColor"/> ENTER MY WORLD <ArrowUpRight size={16}/></button><a className="btn btn-dark" href="#projects">SEE MY WORK <ArrowDownRight size={18}/></a></div></Reveal>
        <Reveal delay={0.36}><div className="hero-social"><span>FIND ME ON</span><a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a><a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a><a href={`mailto:${personal.email}`} aria-label="Email"><Mail size={18}/></a><span className="hero-social-rule"/></div></Reveal>
      </div>
      <div className="hero-visual-copy"><div className="hero-visual-note"><span>EXPLORE THE UNEXPECTED</span><span>↘</span></div></div>
    </div>
    <div className={'world-shell ' + (exploring ? 'world-shell-expanded' : '')}>
      <div className="world-sky"/><div className="world-sun"/><div className="world-vignette"/>
      <WorldErrorBoundary onFallback={onCloseExplore}><Suspense fallback={<div className="world-loading"><span className="pulse-dot"/> LOADING 3D WORLD</div>}><World explore={exploring} onProject={onProject}/></Suspense></WorldErrorBoundary>
      {!exploring && <div className="world-preview-label"><span className="preview-live"><i/> LIVE 3D EXPERIENCE</span><span>THE BUILDER'S UNIVERSE <ArrowUpRight size={14}/></span></div>}
      {exploring && <div className="world-hud">
        <div className="world-hud-top"><div className="world-hud-logo"><span className="hud-diamond">✳</span><strong>THE BUILDER'S UNIVERSE</strong><small>INTERACTIVE EXPERIENCE · V1.0</small></div><button className="world-close" onClick={onCloseExplore}><X size={17}/> EXIT WORLD <span>ESC</span></button></div>
        <div className="world-hud-bottom"><div className="hud-controls"><strong>W A S D</strong><span>OR ARROW KEYS TO MOVE</span><small>Explore the landmarks · select a project ↗</small></div><ExplorePad/><div className="hud-chapters"><span>YOUR DESTINATIONS</span>{projects.map((p,i)=><button key={p.id} onClick={()=>onProject(p.id)}><span>0{i+1}</span>{p.title}<ArrowUpRight size={13}/></button>)}</div></div>
      </div>}
    </div>
    <div className="hero-bottom container"><div className="hero-bottom-left"><span className="vertical-line"/> SCROLL TO DISCOVER <ArrowDown size={16}/></div><div className="hero-bottom-right">CURRENTLY AT <strong>VIT VELLORE, INDIA</strong> <span>✳</span> EST. 2025</div></div>
  </section>
}

function Ticker() {
  const list = ['SOLVING REAL PROBLEMS', 'BUILDING WITH PURPOSE', 'THINKING IN SYSTEMS', 'ALWAYS CURIOUS']
  // Six copies: the strip slides by half its width, so each half must be wider than any screen.
  const items = Array.from({ length: 6 }, () => list).flat()
  return <div className="ticker" role="img" aria-label="Solving real problems, building with purpose, thinking in systems, always curious"><div className="ticker-track" aria-hidden="true">{items.map((text,i)=><span key={i}>{text}<i>✳</i></span>)}</div></div>
}

function CountUp({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()
  const [value, setValue] = useState(reduceMotion ? to : 0)
  useEffect(() => {
    if (!inView || reduceMotion) { if (reduceMotion) setValue(to); return }
    let frame
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min((now - start) / 1100, 1)
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to, reduceMotion])
  return <span ref={ref}>{String(value).padStart(2, '0')}</span>
}

function Impact() {
  const stats = [
    { value: projects.length, label: 'Projects built', note: 'AI, cloud, security and full-stack systems' },
    { value: projects.filter(p => p.live).length, label: 'Live demos', note: 'Deployed and ready to click through' },
    { value: highlights.length, label: 'Hackathon recognitions', note: 'Top 9% globally on HackerRank, InnoHack 2.0 runner-up' },
    { value: new Set(projects.flatMap(p => p.stack)).size, label: 'Technologies shipped', note: 'Across every featured project' },
  ]
  return <section className="impact container" aria-label="At a glance"><div className="impact-grid">{stats.map((stat, i) => <Reveal key={stat.label} delay={i * 0.05} className="impact-item"><span className="impact-index">0{i + 1} / AT A GLANCE</span><strong><CountUp to={stat.value}/></strong><span className="impact-label">{stat.label}</span><small>{stat.note}</small></Reveal>)}</div></section>
}

function About() {
  return <section id="about" className="about section-pad container"><SectionIntro number="01" overline="THE PERSON BEHIND THE CODE" title={<>More than <span className="serif-accent">just</span> code.</>} detail="A little context before the commits."/>
    <div className="about-layout">
      <Reveal className="about-feature"><div className="about-feature-graphic"><div className="about-sun"/><div className="about-spark a">✳</div><div className="about-spark b">✦</div><div className="about-big-type">LG<span>®</span></div><div className="about-graphic-footer"><span>CREATING MY OWN PATH.</span><span>2025 — ∞</span></div></div><div className="about-photo-caption"><span><i/> BUILDER / LEARNER / PROBLEM SOLVER</span><span>VLR, IN <MapPin size={12}/></span></div></Reveal>
      <Reveal className="about-copy" delay={0.1}><MiniLabel>WHO I AM</MiniLabel><h3>Curiosity is my<br/>favorite <em>superpower.</em></h3><p>I'm <strong>Lakshya</strong>, a B.Tech Computer Science student specializing in <strong>Cybersecurity at VIT Vellore.</strong></p><p>I enjoy building at the intersection of <strong>software engineering, AI, cloud infrastructure, and security.</strong> I learn best by shipping real projects, breaking things, figuring out why—and making them better.</p><p>Whether it's predicting failures in a power grid or helping Kubernetes recover from incidents, I like problems that actually matter.</p>
        <div className="about-facts"><div><span>EDUCATION</span><strong>B.Tech CSE · Cybersecurity</strong></div><div><span>BASED IN</span><strong>Vellore, Tamil Nadu</strong></div><div><span>GRADUATING</span><strong>2029</strong></div></div>
        <a className="text-link" href={personal.resume} download><Download size={18}/> DOWNLOAD MY RESUME <ArrowUpRight size={17}/></a>
      </Reveal>
    </div>
  </section>
}

function spotlight(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

// `wide` uses the full-width layout; `featured` also adds the "latest build" badge.
function ProjectCard({ project, index, featured = false, wide = featured }) {
  return <Reveal className={'project-card project-'+project.id+(wide ? ' project-wide' : '')+(featured ? ' project-featured' : '')} delay={wide ? 0 : index%2 * 0.08}><article id={'project-'+project.id} onPointerMove={spotlight}>
    <div className="project-illustration"><ProjectVisual id={project.id}/>{(project.live || project.github) && <a className="project-open" href={project.live || project.github} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true"><span>{project.live ? 'OPEN LIVE DEMO' : 'VIEW THE CODE'} <ArrowUpRight size={15}/></span></a>}<span className="project-category">{project.category}</span><span className="project-index">{project.number} / {String(projects.length).padStart(2, '0')}</span></div>
    <div className="project-info"><div className="project-eyebrow"><span className="small-dot" style={{background:project.accent}}/>{project.eyebrow}{featured && <span className="featured-badge">LATEST BUILD</span>}</div><h3>{project.title}</h3><p className="project-tagline">{project.tagline}</p><p className="project-description">{project.description}</p><div className="project-stack">{project.stack.map(tech=><span key={tech}>{tech}</span>)}</div><div className="project-actions"><span className="project-stat"><span>✳</span> {project.stat}</span><div className="project-links">{project.live&&<a className="project-btn project-btn-live" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open the ${project.title} live demo`}><span className="live-dot"/>Live demo<ArrowUpRight size={14}/></a>}{project.github?<a className="project-btn" href={project.github} target="_blank" rel="noreferrer" aria-label={`View the ${project.title} source code on GitHub`}><Github size={14}/>Code</a>:<span className="not-public">REPO COMING SOON</span>}</div></div></div>
  </article></Reveal>
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const visibleProjects = activeFilter === 'all' ? projects : projects.filter(project => project.filter === activeFilter)
  const hasFeatured = activeFilter === 'all' && visibleProjects.some(p => p.featured)
  // Two columns: when the cards below the featured one are an odd number, the last goes full width.
  const oddOneOut = (visibleProjects.length - (hasFeatured ? 1 : 0)) % 2 === 1
  return <section id="projects" className="projects section-pad"><div className="container">
    <SectionIntro number="02" overline="SELECTED WORK" title={<>Proof of <span className="serif-accent">building.</span></>} detail="Real systems, prototypes, and hackathon builds — from AI and cloud to secure software."/>
    <div className="projects-intro"><span>PROJECT LIBRARY <span className="project-counter">({String(projects.length).padStart(2, '0')})</span></span><span>2027 EDITION <ArrowDownRight size={15}/></span></div>
    <div className="project-filter-bar" aria-label="Filter projects by field">
      <div className="project-filters">{projectFilters.map(filter => <button key={filter.id} className={'project-filter ' + (activeFilter === filter.id ? 'is-active' : '')} aria-pressed={activeFilter === filter.id} onClick={()=>setActiveFilter(filter.id)}>{filter.label}<span>{String(filter.id === 'all' ? projects.length : projects.filter(p=>p.filter===filter.id).length).padStart(2, '0')}</span></button>)}</div>
      <span className="filter-count" aria-live="polite">SHOWING {String(visibleProjects.length).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span>
    </div>
    <div className="project-grid" aria-live="polite">{visibleProjects.map((p,i)=><ProjectCard key={p.id} project={p} index={i} featured={hasFeatured && Boolean(p.featured)} wide={(hasFeatured && Boolean(p.featured)) || (oddOneOut && i === visibleProjects.length - 1)}/>)}</div>
    <Reveal className="projects-end"><p>FROM EXPERIMENTS TO SYSTEMS — ALWAYS BUILDING WHAT'S NEXT.</p><a href={personal.github} target="_blank" rel="noreferrer">EXPLORE MY GITHUB REPOSITORIES <ArrowUpRight size={18}/></a></Reveal>
  </div></section>
}

function Skills() {
  return <section id="skills" className="skills section-pad container"><SectionIntro number="03" overline="THE TOOLKIT" title={<>Built to <span className="serif-accent">build.</span></>} detail="A toolkit that keeps growing with every new problem."/>
    <div className="skills-layout"><Reveal className="skills-left"><span className="skills-main-icon"><Code2 size={31}/></span><h3>Always learning.<br/><em>Always shipping.</em></h3><p>Strong foundations, a curious mindset, and tools chosen to solve the problem—not just follow the trend.</p><div className="terminal-quote"><span><i/><i/><i/></span><code><span>$</span> whoami<br/><b>developer · problem solver · lifelong learner</b><br/><span>$</span> <span className="cursor">▋</span></code></div></Reveal><div className="skills-list">{skillGroups.map((skill,i)=><Reveal key={skill.name} delay={i*.06}><div className="skill-row"><div className="skill-row-title"><span>{skill.number}</span><h4>{skill.name}</h4><small>{skill.items.length} skills</small></div><div className="skill-chips">{skill.items.map(item=><span key={item}>{item}</span>)}</div></div></Reveal>)}</div></div>
  </section>
}

const pad = n => String(n).padStart(2, '0')

// Wide card for the biggest result: headline on the left, rank stats and a bar showing where
// the team finished in the whole field on the right.
function FeaturedAchievement({ item, label }) {
  const reduceMotion = useReducedMotion()
  const marker = Math.min(item.placed / item.field, 1) * 100
  const cutoff = Math.ceil(marker)
  const field = item.field.toLocaleString('en-US')
  return <Reveal className="achievement-featured"><article id="achievement-featured">
    <div className="achievement-featured-main">
      <div className="achievement-top"><Trophy size={20}/><span>{label}</span></div>
      <span className="achievement-scope"><Globe size={13}/> {item.scope}</span>
      <div className="achievement-rank">{item.rank}<small>{item.suffix}</small></div>
      <div className="achievement-bottom"><strong>{item.title}</strong><span>{item.description}</span></div>
    </div>
    <div className="achievement-featured-data">
      <dl className="achievement-stats">
        <div><dt>FINAL RANK</dt><dd>#{item.placed}</dd></div>
        <div><dt>TEAMS COMPETING</dt><dd>{field}+</dd></div>
        <div><dt>TEAMS OUTRANKED</dt><dd>{(item.field - item.placed).toLocaleString('en-US')}+</dd></div>
      </dl>
      {item.note && <p className="achievement-featured-note">{item.note.split('*').map((part, i) => i % 2 ? <em key={i}>{part}</em> : part)}</p>}
      <figure className="rank-bar">
        <div className="rank-bar-track" role="img" aria-label={`Ranked ${item.placed} of ${field}+ teams, inside the top ${cutoff}%`}>
          <motion.span className="rank-bar-zone" style={{ width: cutoff + '%' }} initial={reduceMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.3, ease: easing }}/>
          <span className="rank-bar-marker" style={{ left: marker + '%' }}><b>#{item.placed}</b></span>
        </div>
        <figcaption className="rank-bar-scale"><span>#1</span><span><i/>TOP {cutoff}% OF THE FIELD</span><span>#{field}+</span></figcaption>
      </figure>
    </div>
  </article></Reveal>
}

function Achievements() {
  const featured = highlights.find(item => item.featured)
  const others = highlights.filter(item => item !== featured)
  const total = pad(highlights.length)
  const offset = featured ? 2 : 1
  return <section id="achievements" className="achievements section-pad"><div className="container"><SectionIntro number="04" overline="MILESTONES & MOMENTS" title={<>Made to <span className="serif-accent">compete.</span></>} detail="Good ideas get better when you put them to the test."/>{featured && <FeaturedAchievement item={featured} label={`01 / ${total}`}/>}<div className="achievement-grid">{others.map((item,i)=><Reveal key={item.title} delay={i*.06} className="achievement-item"><div className="achievement-top"><Trophy size={20}/><span>{pad(i + offset)} / {total}</span></div><div className="achievement-rank">{item.rank}<small>{item.suffix}</small></div><div className="achievement-bottom"><strong>{item.title}</strong><span>{item.description}</span></div></Reveal>)}</div><Reveal className="journey-band"><div className="journey-icon"><Sparkles size={21}/></div><div><span>PROGRAM COMPLETED</span><h3>McKinsey Forward <em>· Forward Learner</em></h3><p>Developed structured problem-solving, communication, and analytical thinking through guided learning.</p></div><span className="journey-date">2026</span></Reveal></div></section>
}

function Contact() {
  const [copied,setCopied] = useState(false)
  const copyEmail = async () => {try {await navigator.clipboard.writeText(personal.email);setCopied(true);setTimeout(()=>setCopied(false),1800)} catch {window.location.href=`mailto:${personal.email}`}}
  return <section id="contact" className="contact section-pad"><div className="container"><Reveal><div className="contact-top"><MiniLabel light>05 / LET'S CONNECT</MiniLabel><span>HAVE AN IDEA? AN OPPORTUNITY? LET'S TALK.</span></div><h2>LET'S MAKE<br/><span>SOMETHING</span><br/><em>MATTER.</em><span className="contact-star">✳</span></h2><div className="contact-bottom"><div><p>Currently open to software development, AI, cloud, and cybersecurity internship opportunities—and great conversations.</p><button className="copy-email" onClick={copyEmail}>{copied ? <Check size={17}/> : <Mail size={17}/>} {copied ? 'EMAIL COPIED!' : personal.email}<span>{copied ? '✓' : 'COPY ↗'}</span></button></div><a className="contact-circle" href={`mailto:${personal.email}`} aria-label="Email Lakshya"><ArrowUpRight size={45}/></a></div></Reveal></div></section>
}

function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-top"><a href="#home" className="footer-brand">LG<span>✳</span></a><p>CREATING THE FUTURE,<br/>ONE COMMIT AT A TIME.</p><div className="footer-links"><a href={personal.github} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={14}/></a><a href={personal.linkedin} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={14}/></a><a href={personal.resume} download>RESUME <ArrowUpRight size={14}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} LAKSHYA GUPTA. MADE WITH CURIOSITY.</span><span>DESIGNED & BUILT BY ME <span>✳</span> IN INDIA</span><a href="#home">BACK TO TOP ↑</a></div></div></footer>
}

function CommandPalette({ open, onClose, onExplore }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const scrollTo = (selector, block = 'start') => () => document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block })
  const openLink = (url) => () => window.open(url, '_blank', 'noopener,noreferrer')
  const commands = useMemo(() => [
    ...[['About me', '#about'], ['Projects', '#projects'], ['Skills', '#skills'], ['Achievements', '#achievements'], ['Contact', '#contact']]
      .map(([label, hash]) => ({ group: 'Jump to', label, icon: ArrowDownRight, run: scrollTo(hash) })),
    ...projects.map(p => ({ group: 'Projects', label: p.title, hint: p.category, icon: Code2, run: scrollTo('#project-' + p.id, 'center') })),
    ...highlights.filter(h => h.featured).map(h => ({ group: 'Achievements', label: h.title, hint: `${h.rank} ${h.suffix}`, icon: Trophy, run: scrollTo('#achievement-featured', 'center') })),
    ...projects.filter(p => p.live).map(p => ({ group: 'Live demos', label: `${p.title} live demo`, hint: 'opens in new tab', icon: ExternalLink, run: openLink(p.live) })),
    { group: 'Contact & links', label: 'Download resume', hint: 'PDF', icon: Download, run: () => { const a = document.createElement('a'); a.href = personal.resume; a.download = ''; a.click() } },
    { group: 'Contact & links', label: 'Copy email address', hint: personal.email, icon: Mail, run: () => navigator.clipboard?.writeText(personal.email) },
    { group: 'Contact & links', label: 'GitHub profile', icon: Github, run: openLink(personal.github) },
    { group: 'Contact & links', label: 'LinkedIn profile', icon: Linkedin, run: openLink(personal.linkedin) },
    { group: 'Explore', label: 'Enter the 3D world', icon: Play, run: onExplore },
  ], [onExplore])
  const q = query.trim().toLowerCase()
  const results = q ? commands.filter(c => `${c.label} ${c.hint || ''} ${c.group}`.toLowerCase().includes(q)) : commands
  useEffect(() => { if (open) { setQuery(''); setActive(0); requestAnimationFrame(() => inputRef.current?.focus()) } }, [open])
  useEffect(() => { setActive(0) }, [query])
  useEffect(() => { listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }) }, [active])
  const run = (command) => { onClose(); setTimeout(command.run, 80) }
  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') { event.preventDefault(); setActive(a => Math.min(a + 1, results.length - 1)) }
    else if (event.key === 'ArrowUp') { event.preventDefault(); setActive(a => Math.max(a - 1, 0)) }
    else if (event.key === 'Enter' && results[active]) { event.preventDefault(); run(results[active]) }
    else if (event.key === 'Escape') { event.preventDefault(); onClose() }
  }
  return <AnimatePresence>{open && <motion.div className="cmdk-backdrop" onMouseDown={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
    <motion.div className="cmdk" role="dialog" aria-modal="true" aria-label="Quick menu" onMouseDown={e => e.stopPropagation()} initial={{ opacity: 0, y: -14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }} transition={{ duration: 0.22, ease: easing }}>
      <div className="cmdk-search"><Search size={17}/><input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} onKeyDown={onKeyDown} placeholder="Search projects, sections, links…" role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-activedescendant={results[active] ? `cmdk-${active}` : undefined} aria-label="Search the quick menu"/><kbd>ESC</kbd></div>
      <ul id="cmdk-list" role="listbox" className="cmdk-list" ref={listRef}>
        {results.length === 0 && <li className="cmdk-empty">No results for “{query}”</li>}
        {results.map((command, i) => { const Icon = command.icon; const showGroup = i === 0 || results[i - 1].group !== command.group; return <React.Fragment key={command.group + command.label}>
          {showGroup && <li className="cmdk-group" role="presentation">{command.group}</li>}
          <li id={`cmdk-${i}`} role="option" aria-selected={i === active} className={'cmdk-item' + (i === active ? ' is-active' : '')} onMouseMove={() => setActive(i)} onClick={() => run(command)}><Icon size={16}/><span>{command.label}</span>{command.hint && <small>{command.hint}</small>}<ArrowRight size={14} className="cmdk-enter"/></li>
        </React.Fragment> })}
      </ul>
      <div className="cmdk-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>⌘</kbd><kbd>K</kbd> toggle anywhere</span></div>
    </motion.div>
  </motion.div>}</AnimatePresence>
}

export default function App() {
  const [exploring, setExploring] = useState(false)
  const [palette, setPalette] = useState(false)
  useEffect(() => {
    const toggle = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(open => !open) } }
    window.addEventListener('keydown', toggle)
    return () => window.removeEventListener('keydown', toggle)
  }, [])
  const explore = React.useCallback(() => setExploring(true), [])
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness:100, damping:30, restDelta:0.001 })
  useEffect(() => {
    document.body.style.overflow = exploring ? 'hidden' : ''
    const close = (e) => { if(e.key === 'Escape') setExploring(false) }
    window.addEventListener('keydown',close)
    return () => {document.body.style.overflow='';window.removeEventListener('keydown',close)}
  }, [exploring])
  const openProject = (id) => {setExploring(false);setTimeout(() => document.getElementById('project-'+id)?.scrollIntoView({behavior:'smooth',block:'center'}), 120)}
  return <>
    <motion.div className="scroll-progress" style={{ scaleX }} />
    <a className="skip-link" href="#projects">Skip to projects</a>
    <Navbar onExplore={explore} onPalette={()=>setPalette(true)}/>
    <CommandPalette open={palette} onClose={()=>setPalette(false)} onExplore={explore}/>
    <main><Hero exploring={exploring} onExplore={explore} onCloseExplore={()=>setExploring(false)} onProject={openProject}/><Ticker/><Impact/><About/><Projects/><Skills/><Achievements/><Contact/></main>
    <Footer/>
  </>
}
