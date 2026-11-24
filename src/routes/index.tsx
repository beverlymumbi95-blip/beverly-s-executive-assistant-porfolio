import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Menu,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import pearlskyDashboard from "@/assets/pearlsky-dashboard-tight.png.asset.json";
import pearlskyReadme from "@/assets/pearlsky-readme-crop.png.asset.json";
import pearlskyMonthly from "@/assets/pearlsky-monthly-summary-crop.png.asset.json";
import pearlskyComparison from "@/assets/pearlsky-content-comparison-crop.png.asset.json";
import execReadme from "@/assets/exec-readme.png.asset.json";
import execDash1 from "@/assets/exec-dashboard-1.png.asset.json";
import execDash2 from "@/assets/exec-dashboard-2.png.asset.json";
import execTasks from "@/assets/exec-tasks.png.asset.json";
import execMeetings from "@/assets/exec-meetings.png.asset.json";
import execKpi from "@/assets/exec-kpi.png.asset.json";
import execWeekly1 from "@/assets/exec-weekly-1.png.asset.json";
import execWeekly2 from "@/assets/exec-weekly-2.png.asset.json";
import execPriority from "@/assets/exec-priority.png.asset.json";
import project01Image from "@/assets/project-01-executive-operations-dashboard.png.asset.json";
import project02Image from "@/assets/project-02-executive-calendar-management-system.png.asset.json";
import project03Image from "@/assets/project-03-executive-meeting-brief-pack.png.asset.json";
import project04Image from "@/assets/project-04-executive-travel-logistics-planner.png.asset.json";
import project05Image from "@/assets/project-05-meeting-to-minutes-action-tracker.png.asset.json";
import project06Image from "@/assets/project-06-inbox-triage-reply-drafting.png.asset.json";
import pearlskySocialImage from "@/assets/pearlsky-social-media.png.asset.json";

const description =
  "Beverly Mumbi Njoroge is a Nairobi-based Executive Assistant combining proactive executive support, structured operations and clear communication, with supporting strengths in marketing and AI-assisted workflows.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beverly Mumbi Njoroge | Executive Assistant | Operations & AI Workflows" },
      { name: "description", content: description },
      { property: "og:title", content: "Beverly Mumbi Njoroge | Executive Assistant | Operations & AI Workflows" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Portfolio,
});

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "My Work", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

const services = [
  {
    number: "01",
    title: "Executive Assistance",
    items: [
      "Executive calendar & appointment management",
      "Inbox & correspondence support",
      "Meeting coordination & preparation",
      "Travel arrangements & itinerary planning",
      "Document preparation & organisation",
      "Task tracking & follow-up",
    ],
  },
  {
    number: "02",
    title: "Executive Operations",
    items: [
      "Administrative & operational coordination",
      "Reporting & information organisation",
      "Action trackers & deadline management",
      "Workflow & process documentation",
      "Cross-functional coordination",
      "Customer enquiries & follow-up",
      "CRM & record management",
      "Stakeholder communication",
    ],
  },
  {
    number: "03",
    title: "Marketing & Digital Support",
    items: [
      "Marketing coordination",
      "Social media content planning & creation",
      "Research & presentation preparation",
      "Visual communication using Canva",
      "Digital tools & AI-assisted productivity",
    ],
  },
];

const experience = [
  {
    role: "Executive Assistant & Marketing Coordinator",
    company: "PearlSky Uganda",
    areas: "Executive Support • Marketing Coordination • Operations",
    text: "Combined executive support with marketing coordination — calendar and appointment management, correspondence and meeting coordination, travel arrangements, document and report preparation, task follow-up, stakeholder coordination, customer enquiries and bookings, and social media content.",
  },
  {
    role: "Executive Assistant to the Group CEO",
    company: "Samchi Group",
    areas: "Executive Support • Governance • Coordination",
    text: "Supported the Group CEO across executive scheduling, correspondence, board documentation, governance materials, stakeholder coordination and confidential administrative matters.",
  },
  {
    role: "Customer Relations & Operations Coordinator",
    company: "Chimpanzee Sanctuary & Wildlife Trust",
    areas: "Tourism • Customer Relations • Operations",
    text: "Supported visitor experience, customer communication and operational coordination within a conservation and tourism environment.",
  },
  {
    role: "Retail Sales & Showroom Associate",
    company: "Keju Designs",
    areas: "Retail • Customer Experience",
    text: "Supported customers through product discovery and purchase while contributing to showroom operations and customer experience.",
  },
];

type Project = {
  number: string;
  name: string;
  category: string;
  filter: string;
  subtitle: string;
  description: string;
  tools: string[];
  image?: string;
  clientWork?: boolean;
  disclosure?: string;
  caseStudyHref?: "/work/pearlsky-meeting-briefing";
  action?: "case-study" | "gallery";
  gallery?: { src: string; alt: string }[];
  evidence?: { src: string; caption: string }[];
  caseStudy?: {
    overview: string;
    role: string;
    responsibilities?: string[];
    approach: string;
    process?: string[];
    deliverables: string[];
    outcome: string;
    outcomeLabel: string;
  };
};

const projects: Project[] = [
  {
    number: "01",
    name: "Executive Operations Dashboard",
    category: "Executive Support",
    filter: "EXECUTIVE SUPPORT",
    subtitle: "Executive Workflow System",
    description: "A priority dashboard that scores every task automatically and brings priorities, meetings, KPIs and a weekly report into one view.",
    tools: ["Google Sheets"],
    image: project01Image.url,
    action: "case-study",
    evidence: [
      { src: execReadme.url, caption: "Read me" },
      { src: execDash1.url, caption: "Dashboard (1 of 2)" },
      { src: execDash2.url, caption: "Dashboard (2 of 2)" },
      { src: execTasks.url, caption: "Tasks" },
      { src: execMeetings.url, caption: "Meetings" },
      { src: execKpi.url, caption: "KPI view" },
      { src: execWeekly1.url, caption: "Weekly report (1 of 2)" },
      { src: execWeekly2.url, caption: "Weekly report (2 of 2)" },
      { src: execPriority.url, caption: "Priority logic" },
    ],
    caseStudy: {
      overview: "Executive work involves shifting priorities and information across meetings, tasks and stakeholders. This dashboard brings priorities, status, KPIs, meetings and follow-ups into one clear weekly view.",
      role: "Designed and built a structured executive workflow system in Google Sheets.",
      approach: "Grouped information by urgency, status and decision value, then designed a concise weekly review structure so important items remain visible.",
      process: ["Map executive information", "Set priority logic", "Build status views", "Add KPIs and meetings", "Create weekly report"],
      deliverables: ["Priority dashboard", "Task and deadline tracker", "Meeting register", "KPI view", "Weekly report"],
      outcome: "A clear view of priorities, commitments and follow-up ownership.",
      outcomeLabel: "What this project shows",
    },
  },
  {
    number: "02",
    name: "Executive Calendar Management System",
    category: "Executive Support",
    filter: "EXECUTIVE SUPPORT",
    subtitle: "Calendar Management System",
    description: "A calendar structure for a busy executive, with priority rules, buffers between meetings, protected focus time and a recurring meeting guide.",
    tools: ["Calendar Management", "Scheduling", "Process Design"],
    image: project02Image.url,
  },
  {
    number: "03",
    name: "Executive Meeting Brief Pack",
    category: "Executive Support",
    filter: "EXECUTIVE SUPPORT",
    subtitle: "Meeting Preparation System",
    description: "A briefing pack for every important meeting: objective, agenda, background, decisions needed, and actions with owners.",
    tools: ["Word", "Meeting Preparation"],
    image: project03Image.url,
  },
  {
    number: "04",
    name: "Executive Travel & Logistics Planner",
    category: "Executive Support",
    filter: "EXECUTIVE SUPPORT",
    subtitle: "Travel Planning System",
    description: "A planner for one business trip: itinerary, meetings, transport, accommodation, contacts, checklist and contingency plan.",
    tools: ["Google Sheets", "Logistics", "Planning"],
    image: project04Image.url,
  },
  {
    number: "05",
    name: "Meeting to Minutes to Action Tracker",
    category: "AI Workflows",
    filter: "AI WORKFLOWS",
    subtitle: "AI-Assisted Workflow",
    description: "A meeting transcript becomes minutes and a tracker of actions with owners and deadlines, checked by me before sharing.",
    tools: ["ChatGPT", "Prompting", "Follow-up"],
    image: project05Image.url,
  },
  {
    number: "06",
    name: "Inbox Triage & Reply Drafting",
    category: "AI Workflows",
    filter: "AI WORKFLOWS",
    subtitle: "AI-Assisted Workflow",
    description: "A busy inbox sorted into urgent, reply, delegate and read later, with drafted replies in the executive’s tone for approval.",
    tools: ["ChatGPT", "Outlook", "Prompting"],
    image: project06Image.url,
  },
  {
    number: "07",
    name: "AI-Assisted Executive Meeting Briefing",
    category: "AI Workflows",
    filter: "AI WORKFLOWS",
    subtitle: "Executive Intelligence & Decision Support",
    description: "Designed a connected executive meeting preparation system and tested AI-assisted briefing workflows, using human verification to improve decision-register consistency from 0/3 to 3/3 across two simulated tests.",
    tools: ["Notion", "ChatGPT", "Canva"],
    disclosure: "Independent Portfolio Simulation",
    caseStudyHref: "/work/pearlsky-meeting-briefing",
    image: "/pearlsky/project07/PearlSky_01_Executive_Overview.png",
  },
  {
    number: "08",
    name: "Weekly Executive Report",
    category: "AI Workflows",
    filter: "AI WORKFLOWS",
    subtitle: "AI-Assisted Workflow",
    description: "Tracker data turned into a one-page weekly report, with every number checked against the tracker.",
    tools: ["ChatGPT", "Google Sheets", "Reporting"],
  },
  {
    number: "09",
    name: "Tribute: Social Media Content",
    category: "Marketing",
    filter: "MARKETING",
    subtitle: "Social Media Content & Creative Design",
    description: "Instagram posters designed in Canva for Tribute.",
    tools: ["Canva", "Instagram", "Content Creation"],
    clientWork: true,
    action: "gallery",
    gallery: [],
  },
  {
    number: "10",
    name: "PearlSky Uganda: Social Media Content",
    category: "Marketing",
    filter: "MARKETING",
    subtitle: "Social Media Content & Creative Design",
    description: "Instagram posters designed in Canva for PearlSky Uganda, a travel and aviation business.",
    tools: ["Canva", "Instagram", "Content Creation"],
    image: pearlskySocialImage.url,
    clientWork: true,
    action: "gallery",
    gallery: [{ src: pearlskySocialImage.url, alt: "PearlSky Uganda social media poster" }],
  },
  {
    number: "11",
    name: "Marketing Performance Dashboard",
    category: "Marketing",
    filter: "MARKETING",
    subtitle: "Reporting System",
    description: "A Google Sheets dashboard for understanding marketing activity across reach, engagement, leads and conversions.",
    tools: ["Google Sheets", "Analytics", "Reporting"],
    action: "case-study",
    evidence: [
      { src: pearlskyDashboard.url, caption: "Dashboard view" },
      { src: pearlskyReadme.url, caption: "Read me & metric definitions" },
      { src: pearlskyMonthly.url, caption: "Monthly summary" },
      { src: pearlskyComparison.url, caption: "Content comparison" },
    ],
    caseStudy: {
      overview: "Marketing information is often spread across channels and difficult to compare month to month. This dashboard brings reach, engagement, CTR, leads, conversions and content performance into one readable view.",
      role: "Designed and built a Google Sheets reporting system with clearly organised sample data.",
      approach: "Structured the reporting around questions a marketing manager would need to answer quickly: what is working, what changed and where attention is needed.",
      process: ["Define reporting questions", "Structure the data", "Create KPI views", "Compare monthly activity", "Review readability"],
      deliverables: ["Reach and engagement view", "CTR and lead view", "Conversion view", "Content comparison", "Monthly summary"],
      outcome: "A concise view for comparing marketing activity and identifying areas that may need attention.",
      outcomeLabel: "What this project shows",
    },
  },
];

const toolGroups = [
  {
    title: "Executive & Administrative",
    label: "Working knowledge, used daily",
    tools: ["Microsoft 365", "Outlook", "Google Workspace", "Calendly"],
  },
  {
    title: "Project & Operations",
    label: "Used for coordination and reporting",
    tools: ["Asana", "Notion", "Google Sheets", "Workflow documentation"],
  },
  {
    title: "CRM & Customer Experience",
    label: "Used for customer and record management",
    tools: ["HubSpot", "CRM record management", "Customer follow-up systems"],
  },
  {
    title: "Marketing & Communication",
    label: "Used for content and visual work",
    tools: ["Canva", "PowerPoint", "Google Slides", "Social media content"],
  },
  {
    title: "AI & Productivity",
    label: "Working knowledge — AI use is human-reviewed",
    tools: ["ChatGPT", "AI-assisted research", "AI-assisted content workflows", "Prompting"],
  },
];

function Placeholder({ label, portrait = false }: { label: string; portrait?: boolean }) {
  return (
    <div className={`placeholder ${portrait ? "placeholder-portrait" : "placeholder-project"}`} role="img" aria-label={`${label} image placeholder`}>
      <div className="placeholder-mark"><span /><span /></div>
      <div>
        <p>{portrait ? "PORTRAIT / 01" : "VISUAL EVIDENCE"}</p>
        <strong>{label}</strong>
        <small>Image to be added</small>
      </div>
    </div>
  );
}

function ImageSlot({ label, src, className }: { label: string; src?: string | undefined; className?: string }) {
  return (
    <div className={`project-slot ${className ?? ""}`} role={src ? undefined : "img"} aria-label={src ? undefined : `${label} — illustration coming soon`}>
      {src ? <img src={src} alt={label} loading="lazy" /> : <span className="slot-note">Illustration coming soon</span>}
    </div>
  );
}

function EvidenceSlider({ evidence }: { evidence: { src: string; caption: string }[] }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const go = (delta: number) => setIndex((value) => (value + delta + evidence.length) % evidence.length);
  const current = evidence[index]!;
  return (
    <figure
      className="evidence-slider"
      tabIndex={0}
      aria-label={`Evidence image ${index + 1} of ${evidence.length}: ${current.caption}`}
      onKeyDown={(event) => { if (event.key === "ArrowLeft") go(-1); if (event.key === "ArrowRight") go(1); }}
      onTouchStart={(event) => { touchX.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        const endX = event.changedTouches[0]?.clientX;
        if (touchX.current === null || endX === undefined) return;
        const delta = endX - touchX.current;
        if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="evidence-frame">
        <img src={current.src} alt={current.caption} />
        {evidence.length > 1 && (
          <>
            <button type="button" className="evidence-arrow evidence-prev" onClick={() => go(-1)} aria-label="Previous image"><ChevronLeft /></button>
            <button type="button" className="evidence-arrow evidence-next" onClick={() => go(1)} aria-label="Next image"><ChevronRight /></button>
          </>
        )}
      </div>
      <figcaption className="evidence-bar">
        <span className="evidence-count">{String(index + 1).padStart(2, "0")} / {String(evidence.length).padStart(2, "0")}</span>
        <div className="evidence-dots">
          {evidence.map((item, dot) => (
            <button key={item.caption} type="button" className={dot === index ? "is-active" : ""} onClick={() => setIndex(dot)} aria-label={`Show ${item.caption}`} aria-current={dot === index} />
          ))}
        </div>
        <span className="evidence-caption">{current.caption}</span>
      </figcaption>
    </figure>
  );
}

function SectionIntro({ number, label, title, copy }: { number: string; label: string; title: string; copy?: string }) {
  return (
    <div className="section-intro reveal">
      <div className="section-kicker"><span>{number}</span><p>{label}</p></div>
      <div><h2>{title}</h2>{copy && <p className="section-copy">{copy}</p>}</div>
    </div>
  );
}

function ProjectCard({ project, total, onSelect, onGallery }: { project: Project; total: number; onSelect: (project: Project) => void; onGallery: (project: Project) => void }) {
  return (
    <article className="project-card reveal">
      <ImageSlot label={project.name} src={project.image} className={project.caseStudyHref ? "project-slot--briefing" : undefined} />
      <div className="project-body">
        <div className="project-meta"><span>{project.number} / {String(total).padStart(2, "0")}</span>{project.disclosure ? <span className="project-disclosure">{project.disclosure}</span> : project.clientWork && <span className="project-client-label">Client Work</span>}</div>
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <h4>{project.subtitle}</h4>
        <p>{project.description}</p>
        <div className="skill-list">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
        {project.caseStudyHref ? <Button asChild variant="outline"><Link to={project.caseStudyHref}>View case study <ExternalLink /></Link></Button> : project.action === "case-study" && <Button variant="outline" onClick={() => onSelect(project)}>View case study <ExternalLink /></Button>}
        {project.action === "gallery" && <Button variant="outline" onClick={() => onGallery(project)}>View gallery <ExternalLink /></Button>}
      </div>
    </article>
  );
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [filter, setFilter] = useState("ALL");
  const [selected, setSelected] = useState<Project | null>(null);
  const [galleryProject, setGalleryProject] = useState<Project | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => { window.removeEventListener("scroll", handleScroll); observer.disconnect(); };
  }, [filter]);

  const visibleProjects = filter === "ALL" ? projects : projects.filter((project) => project.filter === filter);
  const galleryImages = galleryProject?.gallery ?? [];
  const galleryImage = galleryImages[galleryIndex];

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="nav-inner" aria-label="Main navigation">
          <button className="wordmark" onClick={() => scrollTo("home")} aria-label="Go to home">BEVERLY MUMBI</button>
          <div className="desktop-nav">{navItems.map((item) => <button key={item.id} onClick={() => scrollTo(item.id)}>{item.label}</button>)}</div>
          <Button variant="ghost" size="icon" className="menu-button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</Button>
        </nav>
        {menuOpen && <div id="mobile-menu" className="mobile-nav">{navItems.map((item) => <button key={item.id} onClick={() => scrollTo(item.id)}>{item.label}<ChevronRight /></button>)}</div>}
      </header>

      <main>
        <section id="home" className="hero section-pad">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span /> Beverly Mumbi Njoroge</p>
            <h1>Executive Assistant <em>| Operations & AI Workflows</em></h1>
            <p className="hero-lede">Helping executives stay organised, informed, and one step ahead.</p>
            <p className="hero-lede hero-lede-small">Proactive executive support, dependable coordination, thoughtful communication, and practical digital solutions that keep work moving.</p>
            <div className="hero-actions">
              <Button size="lg" onClick={() => scrollTo("work")}>Explore my work <ArrowRight /></Button>
              <Button size="lg" variant="outline" onClick={() => scrollTo("contact")}>Let's connect</Button>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="portrait-note"><span>Based in</span><strong>Nairobi, Kenya</strong></div>
            <Placeholder portrait label="Beverly Mumbi Njoroge" />
            <div className="hero-monogram">BM</div>
          </div>
          <div className="hero-scroll"><ArrowDown /><span>EXECUTIVE SUPPORT — OPERATIONS — AI WORKFLOWS — MARKETING</span></div>
        </section>

        <section className="statement-band section-pad">
          <p className="eyebrow reveal"><span /> The common thread</p>
          <div className="statement-grid reveal">
            <h2>Different roles.<br /><em>One strength:</em><br />making things work.</h2>
            <p>I combine executive support, operational coordination, marketing communication and stakeholder experience to help leaders and businesses stay organised, communicate clearly and work more effectively.</p>
          </div>
        </section>

        <section id="about" className="section-pad content-section">
          <SectionIntro number="01" label="About me" title="A little about me." />
          <div className="about-grid reveal">
            <Placeholder portrait label="Professional portrait" />
            <div className="about-copy">
              <p className="lead">I'm Beverly Mumbi Njoroge, a Nairobi-based Executive Assistant with supporting strengths in operations, stakeholder communication and marketing coordination.</p>
              <p>My work centres on helping executives stay organised and focused — managing competing priorities, keeping information structured and easy to reach, and communicating clearly with the people around the business.</p>
              <p>I'm discreet and detail-oriented, calm with competing demands, and I like to anticipate needs before they're voiced — then follow through until things are genuinely done.</p>
              <div className="tags">{["Organised", "Discreet", "Detail-oriented", "Adaptable", "Communicative"].map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
          </div>
        </section>

        <section id="services" className="capabilities section-pad">
          <SectionIntro number="02" label="Services" title="Structured support, applied where the work needs it." />
          <div className="capability-grid">{services.map((item) => <article className="capability-card reveal" key={item.title}><span>{item.number}</span><h3>{item.title}</h3><ul>{item.items.map((entry) => <li key={entry}>{entry}<ArrowRight /></li>)}</ul></article>)}</div>
        </section>

        <section id="experience" className="section-pad content-section">
          <SectionIntro number="03" label="Experience" title="Support, coordination and communication, in practice." />
          <div className="timeline">{experience.map((item, index) => <article className="timeline-item reveal" key={item.company}><div className="timeline-number">0{index + 1}</div><div className="timeline-role"><h3>{item.role}</h3><p>{item.company}</p></div><div className="timeline-detail"><span>{item.areas}</span><p>{item.text}</p></div></article>)}</div>
          <div className="education reveal"><div><span>Education</span><h3>Bachelor of Commerce — Marketing</h3></div><p>Catholic University of Eastern Africa</p></div>
        </section>

        <section id="work" className="work-section section-pad">
          <SectionIntro number="04" label="Portfolio" title="My Work" copy="Systems and workflows I designed and built, using fictional sample data." />
          <div className="filters reveal" aria-label="Filter projects">{[
            ["ALL", "All"],
            ["EXECUTIVE SUPPORT", "Executive Support"],
            ["AI WORKFLOWS", "AI Workflows"],
            ["MARKETING", "Marketing"],
          ].map(([value, label]) => <Button key={value ?? "all"} variant={filter === value ? "default" : "ghost"} size="sm" onClick={() => value && setFilter(value)} aria-pressed={filter === value}>{label}</Button>)}</div>
          <div className="project-grid">{visibleProjects.flatMap((project) => project.number === "05"
            ? [
              <p className="ai-work-note" key="ai-note">AI drafts. I review, correct and decide.</p>,
              <ProjectCard key={project.name} project={project} total={11} onSelect={setSelected} onGallery={(item) => { setGalleryProject(item); setGalleryIndex(0); }} />,
            ]
            : [<ProjectCard key={project.name} project={project} total={11} onSelect={setSelected} onGallery={(item) => { setGalleryProject(item); setGalleryIndex(0); }} />])}</div>
        </section>

        <section className="process-section section-pad">
          <SectionIntro number="05" label="How I work" title="Good work makes execution easier." copy="It starts with understanding what needs to happen, organizing the moving parts and creating a clear way forward." />
          <div className="process-grid">{[
            ["01", "Understand", "Understand the objective, priorities, people involved and desired outcome."],
            ["02", "Organize", "Turn information, tasks and priorities into a clear structure."],
            ["03", "Execute", "Move the work forward through communication, coordination, documentation and follow-through."],
            ["04", "Improve", "Look for smarter processes, better systems and useful digital tools."],
          ].map(([number, title, copy]) => <article className="process-step reveal" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </section>

        <section id="tools" className="tools-section section-pad">
          <SectionIntro number="06" label="Tools & workflows" title="The right tool, used with purpose." />
          <div className="tools-grid">{toolGroups.map((group) => <article className="tool-group reveal" key={group.title}><div><h3>{group.title}</h3><span>{group.label}</span></div><ul>{group.tools.map((tool) => <li key={tool}><Check /><span>{tool}</span></li>)}</ul></article>)}</div>
        </section>

        <section className="why-section section-pad">
          <p className="eyebrow reveal"><span /> Why work with me</p>
          <h2 className="reveal">I bring structure without losing <em>the human side</em> of the work.</h2>
          <div className="why-grid">{[
            ["I think ahead", "I look beyond the immediate task and anticipate what will be needed next."],
            ["I communicate clearly", "I value concise, professional and thoughtful communication."],
            ["I learn quickly", "I'm comfortable learning new tools, systems and ways of working."],
          ].map(([title, copy], index) => <article className="reveal" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </section>

        <section className="human-section section-pad">
          <div className="human-line reveal"><Sparkles /><span>Nairobi, Kenya</span></div>
          <div className="human-grid reveal"><h2>Curious about better ways of working.</h2><p>I'm interested in how better organization, communication and practical digital tools can make everyday work smoother — for executives and the teams around them.</p></div>
        </section>

        <section id="contact" className="contact-section section-pad">
          <div className="contact-inner reveal">
            <p className="eyebrow"><span /> Start a conversation</p>
            <h2>Let's make work<br /><em>run more smoothly.</em></h2>
            <p>Open to opportunities in Executive Assistance, Executive Operations, and Executive Partner support. If you're hiring, building a team or need dependable support, I'd love to hear what you're working on.</p>
            <Button size="lg" disabled aria-label="Email address to be added">Get in touch <ArrowRight /></Button>
            <small>Contact button will activate when an email address is added.</small>
          </div>
          <div className="contact-card reveal"><p>Beverly Mumbi Njoroge</p><div><MapPin /><span>Nairobi, Kenya</span></div></div>
        </section>
      </main>

      <footer><div><strong>Beverly Mumbi Njoroge</strong><p>Executive Assistant • Operations & AI Workflows</p></div><div><span>Nairobi, Kenya</span><span>© 2026 Beverly Mumbi Njoroge</span></div></footer>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        {selected?.caseStudy && <DialogContent className="case-dialog">
          <DialogHeader><div className="case-labels"><span>{selected.category}</span></div><DialogTitle>{selected.name}</DialogTitle><DialogDescription>{selected.subtitle}</DialogDescription></DialogHeader>
          <div className="case-visual">{selected.evidence ? <EvidenceSlider evidence={selected.evidence} /> : <Placeholder label={selected.name} />}</div>
          <div className="case-content">
            <section><h3>Overview</h3><p>{selected.caseStudy.overview}</p></section>
            <div className="case-columns">
              <section><h3>My role</h3><p>{selected.caseStudy.role}</p></section>
              <section><h3>Tools used</h3><div className="tags">{selected.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></section>
            </div>
            {selected.caseStudy.responsibilities && <section><h3>Responsibilities</h3><ul>{selected.caseStudy.responsibilities.map((item) => <li key={item}><Check />{item}</li>)}</ul></section>}
            <section><h3>My approach</h3><p>{selected.caseStudy.approach}</p></section>
            {selected.caseStudy.process && <section><h3>Process</h3><ol>{selected.caseStudy.process.map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol></section>}
            {selected.caseStudy.deliverables.length > 0 && <section><h3>Deliverables</h3><ul>{selected.caseStudy.deliverables.map((item) => <li key={item}><Check />{item}</li>)}</ul></section>}
            <section className="case-demonstrates"><h3>{selected.caseStudy.outcomeLabel}</h3><p>{selected.caseStudy.outcome}</p></section>
            <p className="case-sample-note">This project uses fictional sample data.</p>
          </div>
        </DialogContent>}
      </Dialog>
      <Dialog open={Boolean(galleryProject)} onOpenChange={(open) => !open && setGalleryProject(null)}>
        {galleryProject && <DialogContent className="gallery-dialog">
          <DialogHeader><DialogTitle>{galleryProject.name}</DialogTitle><DialogDescription>{galleryProject.subtitle}</DialogDescription></DialogHeader>
          <div className="gallery-stage">
            {galleryImage ? <img src={galleryImage.src} alt={galleryImage.alt} /> : <ImageSlot label={galleryProject.name} />}
            {galleryImages.length > 1 && <>
              <Button variant="outline" size="icon" className="gallery-arrow gallery-prev" aria-label="Previous image" onClick={() => setGalleryIndex((index) => (index - 1 + galleryImages.length) % galleryImages.length)}><ChevronLeft /></Button>
              <Button variant="outline" size="icon" className="gallery-arrow gallery-next" aria-label="Next image" onClick={() => setGalleryIndex((index) => (index + 1) % galleryImages.length)}><ChevronRight /></Button>
            </>}
          </div>
          {galleryImages.length > 1 && <p className="gallery-count">{galleryIndex + 1} / {galleryImages.length}</p>}
        </DialogContent>}
      </Dialog>
    </div>
  );
}
