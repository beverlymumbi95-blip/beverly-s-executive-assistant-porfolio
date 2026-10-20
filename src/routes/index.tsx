import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Mail,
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

const description =
  "Beverly Mumbi Njoroge is a Nairobi-based Marketing, Executive Support and Operations professional combining communication, organization, digital tools and AI-enabled workflows.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beverly Mumbi Njoroge | Marketing, Executive Support & Operations" },
      { name: "description", content: description },
      { property: "og:title", content: "Beverly Mumbi Njoroge | Marketing, Executive Support & Operations" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Portfolio,
});

const navItems = ["Home", "About", "Experience", "Work", "Skills", "Contact"];

const capabilities = [
  { number: "01", title: "Marketing", items: ["Social Media Strategy", "Content Strategy & Calendars", "Digital Marketing Campaigns", "Analytics & Reporting"] },
  { number: "02", title: "Executive Support", items: ["Executive Calendar Management", "Executive Briefing & Meetings", "Travel Planning & Logistics", "Communication & Documentation"] },
  { number: "03", title: "Operations", items: ["CRM & Customer Management", "SOP & Process Design", "Dashboards & Reporting", "Workflow & Project Management"] },
  { number: "04", title: "AI & Digital", items: ["AI-Assisted Workflows", "AI-Assisted Marketing", "AI Research & Intelligence", "AI Automation Concepts"] },
];

const experience = [
  { role: "Executive Assistant", company: "Samchi Group", areas: "Executive Support • Governance • Coordination", text: "Supported the Group CEO across executive scheduling, correspondence, board documentation, governance materials, stakeholder coordination and confidential administrative matters." },
  { role: "Sales & Customer Operations Specialist", company: "PearlSky Uganda", areas: "Aviation • Tourism • Customer Operations", text: "Managed customer enquiries, bookings, CRM activities, operational coordination and stakeholder communication while supporting clients and partners across international markets." },
  { role: "Customer Sales & Service Associate", company: "YouSwim", areas: "Customer Experience • Sales • Service", text: "Supported customers throughout the sales and service journey, handling enquiries, communication and customer needs in a fast-paced environment." },
  { role: "Customer Relations & Operations Coordinator", company: "Chimpanzee Sanctuary & Wildlife Trust", areas: "Tourism • Customer Relations • Operations", text: "Supported visitor experience, customer communication and operational coordination within a conservation and tourism environment." },
  { role: "Retail Sales & Showroom Associate", company: "Keju Designs", areas: "Retail • Sales • Customer Experience", text: "Supported customers through product discovery and purchase while contributing to showroom operations and customer experience." },
];

type Project = {
  number: string;
  name: string;
  category: string;
  filter: string[];
  subtitle: string;
  description: string;
  type: string;
  skills: string[];
  objective: string;
  context: string;
  challenge: string;
  approach: string;
  process: string[];
  deliverables: string[];
  demonstrates: string;
  evidence?: { src: string; caption: string }[];
};

const projects: Project[] = [
  { number: "01", name: "PearlSky Uganda", category: "Marketing", filter: ["MARKETING"], subtitle: "Social Media Strategy", description: "Developed a practical social media content direction for a travel and aviation brand using destination storytelling, travel tips, educational content and existing visual assets.", type: "Professional Project", context: "A travel and aviation brand needed a practical way to communicate consistently using the assets already available.", objective: "Create a clear, repeatable social media direction built around useful travel content.", challenge: "Turn varied existing visuals into a coherent content system without relying on unverified campaign claims.", approach: "Organized content around audience needs, destination storytelling and a sustainable publishing rhythm.", process: ["Audit available assets", "Define audience themes", "Build content pillars", "Plan post formats", "Structure the calendar"], deliverables: ["Content direction", "Content pillars", "Post concepts", "Publishing framework"], skills: ["Social Media Strategy", "Content Strategy", "Travel Marketing", "Canva", "Research"], demonstrates: "Audience awareness, practical planning and the ability to build a coherent brand communication system. Project evidence will be added when available." },
  { number: "02", name: "Marketing Performance Dashboard", category: "Marketing", filter: ["MARKETING"], subtitle: "Analytics & Reporting", description: "Designed a Google Sheets dashboard concept for understanding marketing activity through clearly labelled demonstration data.", type: "Demonstration Project", context: "Marketing information is often spread across channels and difficult to compare month to month.", objective: "Create one readable view of reach, engagement, CTR, leads, conversions and content performance.", challenge: "Make performance information useful without presenting fictional data as real business results.", approach: "Structured demonstration data around the questions a marketing manager would need to answer quickly.", process: ["Define reporting questions", "Structure demonstration data", "Create KPI views", "Compare monthly activity", "Review readability"], deliverables: ["Reach and engagement view", "CTR and lead view", "Conversion view", "Content comparison", "Monthly summary"], skills: ["Google Sheets", "Analytics", "Reporting", "Data Organization"], demonstrates: "Marketing measurement, data organization and concise reporting using demonstration data only.", evidence: [
    { src: pearlskyDashboard.url, caption: "Dashboard view" },
    { src: pearlskyReadme.url, caption: "Read me & metric definitions" },
    { src: pearlskyMonthly.url, caption: "Monthly summary" },
    { src: pearlskyComparison.url, caption: "Content comparison" },
  ] },
  { number: "03", name: "Executive Operations Dashboard", category: "Operations", filter: ["OPERATIONS"], subtitle: "Operations & Reporting", description: "Designed a dashboard concept bringing executive priorities, tasks, deadlines, meetings, follow-ups and weekly reporting into one view.", type: "Demonstration Project", context: "Executive work involves changing priorities and information moving across meetings, tasks and stakeholders.", objective: "Create a dependable operating view for priorities, status, KPIs and follow-ups.", challenge: "Surface what matters without overcrowding the dashboard or hiding ownership and deadlines.", approach: "Grouped information by urgency, status and decision value, then designed a concise weekly review structure.", process: ["Map executive information", "Set priority logic", "Build status views", "Add KPIs and meetings", "Create weekly report"], deliverables: ["Priority dashboard", "Task and deadline tracker", "Meeting register", "KPI view", "Weekly report"], skills: ["Google Sheets", "Dashboards", "Reporting", "Executive Operations"], demonstrates: "Prioritization, information design, operational visibility and disciplined follow-through.", evidence: [
    { src: execReadme.url, caption: "Read me" },
    { src: execDash1.url, caption: "Dashboard (1 of 2)" },
    { src: execDash2.url, caption: "Dashboard (2 of 2)" },
    { src: execTasks.url, caption: "Tasks" },
    { src: execMeetings.url, caption: "Meetings" },
    { src: execKpi.url, caption: "KPI view" },
    { src: execWeekly1.url, caption: "Weekly report (1 of 2)" },
    { src: execWeekly2.url, caption: "Weekly report (2 of 2)" },
    { src: execPriority.url, caption: "Priority logic" },
  ] },
  { number: "04", name: "Executive Calendar Management System", category: "Executive Support", filter: ["EXECUTIVE SUPPORT"], subtitle: "Executive Calendar Management", description: "Created a structured calendar system balancing meeting priorities, focus time, recurring commitments, travel and necessary buffers.", type: "Demonstration Project", context: "An executive calendar needs to reflect priorities, not simply accommodate every request.", objective: "Build a calendar structure that protects strategic focus while keeping coordination practical.", challenge: "Balance meetings, travel, preparation, recurring commitments and changing priorities.", approach: "Applied scheduling principles to protect focus, create buffers and make prioritization decisions visible.", process: ["Map priorities", "Classify meetings", "Block focus time", "Add travel and buffers", "Review the weekly rhythm"], deliverables: ["Calendar structure", "Priority rules", "Buffer framework", "Recurring meeting guide"], skills: ["Google Calendar", "Scheduling", "Time Management", "Executive Support"], demonstrates: "Judgement, anticipation and the reasoning required to manage executive time well." },
  { number: "05", name: "Executive Travel Brief", category: "Executive Support", filter: ["EXECUTIVE SUPPORT"], subtitle: "Executive Travel & Logistics", description: "Structured a fictional multi-city trip into a concise travel brief with logistics, meetings and contingency information.", type: "Demonstration Project", context: "Multi-city executive travel requires critical details to remain accessible before and during a trip.", objective: "Create a one-page executive summary supported by complete travel information.", challenge: "Coordinate flights, hotels, transport, meetings and time zones while planning for disruption.", approach: "Prioritized decision-critical information, then organized supporting details around each stage of the journey.", process: ["Map the itinerary", "Confirm time zones", "Sequence meetings", "Build checklists", "Add contingencies"], deliverables: ["Flights and hotel plan", "Ground transport schedule", "Meeting itinerary", "Travel checklist", "Emergency information", "Executive summary"], skills: ["Travel Planning", "Logistics", "Research", "Documentation"], demonstrates: "Forward planning, detail management, clear documentation and contingency thinking." },
  { number: "06", name: "Customer CRM & Follow-Up System", category: "Operations", filter: ["OPERATIONS"], subtitle: "CRM & Customer Management", description: "Designed a fictional CRM workflow from lead and enquiry through follow-up, conversion, customer care and retention.", type: "Demonstration Project", context: "Customer opportunities can be lost when ownership, status and the next action are unclear.", objective: "Create a visible customer journey with dependable follow-up at every stage.", challenge: "Keep the workflow simple while capturing the information needed for service and reporting.", approach: "Defined clear pipeline stages and connected every record to an owner, priority and next action.", process: ["Map journey stages", "Define CRM fields", "Set follow-up rules", "Build dashboard views", "Add retention status"], deliverables: ["Lead pipeline", "Enquiry tracker", "Follow-up view", "Customer dashboard", "Retention stage"], skills: ["CRM", "Customer Management", "Data Organization", "Reporting"], demonstrates: "Customer focus, process clarity, ownership and consistent follow-through using fictional data." },
  { number: "07", name: "Customer Complaint Resolution SOP", category: "Operations", filter: ["OPERATIONS"], subtitle: "SOP & Process Design", description: "Created a clear complaint-handling process from receipt and prioritization through resolution, follow-up and reporting.", type: "Demonstration Project", context: "Customer complaints require a consistent response while allowing urgent or sensitive issues to escalate quickly.", objective: "Design a practical SOP that supports fair, timely and documented complaint handling.", challenge: "Clarify ownership and escalation without making the process cumbersome for staff or customers.", approach: "Mapped each decision point and defined priority, assignment, response and reporting expectations.", process: ["Receive and categorize", "Set priority", "Assign ownership", "Resolve or escalate", "Follow up and report"], deliverables: ["Complaint workflow", "Priority guide", "Escalation path", "Response checklist", "Reporting outline"], skills: ["SOP Design", "Customer Experience", "Process Improvement", "Reporting"], demonstrates: "Process thinking, customer empathy, risk awareness and clear operational communication. A final SOP file can be added later." },
  { number: "08", name: "AI-Assisted Business Workflow", category: "AI & Digital", filter: ["AI & DIGITAL"], subtitle: "AI-Assisted Workflows", description: "Designed a human-reviewed AI workflow concept for categorizing enquiries, drafting responses and supporting CRM follow-up.", type: "Demonstration Project", context: "Repeated customer enquiries can consume time, but customer communication still requires human judgement.", objective: "Explore where AI could support speed and consistency without removing human review.", challenge: "Use AI responsibly and avoid presenting a workflow concept as a production automation.", approach: "Kept people responsible for approval while assigning AI narrowly defined research and drafting tasks.", process: ["Receive enquiry", "AI categorization", "AI response draft", "Human review", "CRM update and reminder"], deliverables: ["Workflow map", "Review checkpoints", "Prompt concept", "CRM handoff", "Follow-up logic"], skills: ["AI Workflows", "Prompting", "Workflow Design", "Customer Operations"], demonstrates: "Practical AI thinking, responsible human oversight and process design. This is a concept, not a production automation." },
  { number: "09", name: "SafiiSafarii", category: "Marketing / Digital", filter: ["MARKETING", "AI & DIGITAL"], subtitle: "Brand & Digital Strategy", description: "Developed a digital brand direction exploring African-rooted healing, spirituality, sobriety, storytelling and community through content, visual identity and digital experiences.", type: "Personal Project", context: "A personal concept exploring nuanced themes needed a thoughtful identity and cohesive digital expression.", objective: "Shape a distinctive brand direction that feels grounded, human and culturally considered.", challenge: "Bring sensitive themes together without flattening their meaning or relying on generic wellness language.", approach: "Connected brand purpose, voice, visual direction and content themes into one digital foundation.", process: ["Clarify purpose", "Explore the audience", "Define voice", "Develop visual direction", "Plan digital experiences"], deliverables: ["Brand identity space", "Content strategy", "Website direction", "Social media direction", "Visual system"], skills: ["Brand Strategy", "Content Strategy", "Visual Direction", "Digital Marketing"], demonstrates: "Creative direction, sensitivity, storytelling and considered digital brand building." },
];

const toolGroups = [
  { title: "Marketing", label: "Supporting tools: Canva • Google Analytics • Email Marketing", tools: [["Social Media Strategy", "PearlSky Uganda"], ["Content Strategy & Calendars", "PearlSky Uganda"], ["Analytics & Reporting", "Marketing Performance Dashboard"], ["Digital Campaigns", "Marketing Performance Dashboard"]] },
  { title: "Executive Support", label: "Supporting skills: Inbox • Meetings • Documentation", tools: [["Calendar Management", "Executive Calendar System"], ["Travel & Logistics", "Executive Travel Brief"], ["Executive Briefing", "Executive Operations Dashboard"], ["Stakeholder Coordination", "Executive Operations Dashboard"]] },
  { title: "Operations", label: "Supporting skills: Reporting • Service • Coordination", tools: [["CRM & Customer Management", "Customer CRM System"], ["SOP & Process Design", "Complaint Resolution SOP"], ["Dashboards & Reporting", "Executive Operations Dashboard"], ["Workflow Management", "Customer CRM System"]] },
  { title: "AI & Digital", label: "Working knowledge; concepts are clearly labelled", tools: [["AI-Assisted Workflows", "AI-Assisted Business Workflow"], ["AI Research", "AI-Assisted Business Workflow"], ["Prompting", "AI-Assisted Business Workflow"], ["Workflow Design", "AI-Assisted Business Workflow"]] },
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
        <img src={current.src} alt={`${current.caption} — demonstration data`} />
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
        <span className="evidence-caption">{current.caption} — demonstration data</span>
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

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [filter, setFilter] = useState("ALL");
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => { window.removeEventListener("scroll", handleScroll); observer.disconnect(); };
  }, []);

  const visibleProjects = filter === "ALL" ? projects : projects.filter((project) => project.filter.includes(filter));
  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="nav-inner" aria-label="Main navigation">
          <button className="wordmark" onClick={() => scrollTo("home")} aria-label="Go to home">BEVERLY MUMBI</button>
          <div className="desktop-nav">{navItems.map((item) => <button key={item} onClick={() => scrollTo(item)}>{item}</button>)}</div>
          <Button variant="ghost" size="icon" className="menu-button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</Button>
        </nav>
        {menuOpen && <div id="mobile-menu" className="mobile-nav">{navItems.map((item) => <button key={item} onClick={() => scrollTo(item)}>{item}<ChevronRight /></button>)}</div>}
      </header>

      <main>
        <section id="home" className="hero section-pad">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span /> Beverly Mumbi Njoroge</p>
            <h1>Marketing, Executive Support &amp; Operations <em>— with a Digital Edge.</em></h1>
            <p className="hero-lede">I bring together communication, organization, marketing and digital tools to help businesses stay organized, communicate effectively and turn ideas into well-executed work.</p>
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
          <div className="hero-scroll"><ArrowDown /><span>MARKETING — EXECUTIVE SUPPORT — OPERATIONS — DIGITAL</span></div>
        </section>

        <section className="statement-band section-pad">
          <p className="eyebrow reveal"><span /> The common thread</p>
          <div className="statement-grid reveal">
            <h2>Different roles.<br /><em>One strength:</em><br />making things work.</h2>
            <p>My experience has moved across marketing, executive support, customer experience and operations. The common thread has always been the same — bringing structure to information, clarity to communication and momentum to the work that needs to get done.</p>
          </div>
        </section>

        <section id="about" className="section-pad content-section">
          <SectionIntro number="01" label="About me" title="A little context behind the work." />
          <div className="about-grid reveal">
            <Placeholder portrait label="Professional portrait" />
            <div className="about-copy">
              <p className="lead">I'm Beverly Mumbi Njoroge, a Nairobi-based professional with experience across marketing, executive support, customer experience, aviation, tourism and business operations.</p>
              <p>I've had the opportunity to work in environments where organization, communication and attention to detail matter — from supporting senior leadership and coordinating executive priorities to working directly with customers and developing digital content.</p>
              <p>I enjoy work that sits at the intersection of people, organization and technology.</p>
              <p>Whether I'm coordinating a busy calendar, preparing professional communication, organizing customer information, developing content or finding a smarter way to approach a workflow, I bring curiosity, structure and a practical mindset to the work.</p>
              <div className="tags">{["Organized", "Curious", "Creative", "Adaptable", "Detail-oriented"].map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
          </div>
        </section>

        <section className="capabilities section-pad">
          <SectionIntro number="02" label="What I bring" title="One professional perspective, applied across the business." />
          <div className="capability-grid">{capabilities.map((item) => <article className="capability-card reveal" key={item.title}><span>{item.number}</span><h3>{item.title}</h3><ul>{item.items.map((entry) => <li key={entry}>{entry}<ArrowRight /></li>)}</ul></article>)}</div>
        </section>

        <section id="experience" className="section-pad content-section">
          <SectionIntro number="03" label="Experience" title="A career built across people, communication and operations." />
          <div className="timeline">{experience.map((item, index) => <article className="timeline-item reveal" key={item.company}><div className="timeline-number">0{index + 1}</div><div className="timeline-role"><h3>{item.role}</h3><p>{item.company}</p></div><div className="timeline-detail"><span>{item.areas}</span><p>{item.text}</p></div></article>)}</div>
          <div className="education reveal"><div><span>Education</span><h3>Bachelor of Commerce — Marketing</h3></div><p>Catholic University of Eastern Africa</p></div>
        </section>

        <section id="work" className="work-section section-pad">
          <SectionIntro number="04" label="Selected work" title="Evidence of how I think, organize and execute." copy="A collection of professional, personal and demonstration projects." />
          <div className="filters reveal" aria-label="Filter projects">{["ALL", "MARKETING", "EXECUTIVE SUPPORT", "OPERATIONS", "AI & DIGITAL"].map((item) => <Button key={item} variant={filter === item ? "default" : "ghost"} size="sm" onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</Button>)}</div>
          <div className="project-grid">{visibleProjects.map((project) => <article className="project-card reveal" key={project.number}>
            {project.evidence ? <div className="placeholder placeholder-project project-thumb"><img src={(project.evidence.find((e) => e.caption.startsWith("Dashboard")) ?? project.evidence[0]!).src} alt={`${project.name} — dashboard evidence, demonstration data`} /></div> : <Placeholder label={project.name} />}
            <div className="project-body"><div className="project-meta"><span>{project.number} / 06</span><span>{project.type}</span></div><p className="project-category">{project.category}</p><h3>{project.name}</h3><h4>{project.subtitle}</h4><p>{project.description}</p><div className="skill-list">{project.skills.map((skill) => <span key={skill}>{skill}</span>)}</div><Button variant="outline" onClick={() => setSelected(project)}>View case study <ExternalLink /></Button></div>
          </article>)}</div>
        </section>

        <section className="process-section section-pad">
          <SectionIntro number="05" label="How I work" title="Good work makes execution easier." copy="It starts with understanding what needs to happen, organizing the moving parts and creating a clear way forward." />
          <div className="process-grid">{[
            ["01", "Understand", "Understand the objective, priorities, people involved and desired outcome."],
            ["02", "Organize", "Turn information, tasks and priorities into a clear structure."],
            ["03", "Execute", "Move the work forward through communication, coordination, content, research or administration."],
            ["04", "Improve", "Look for smarter processes, better systems and useful digital tools."],
          ].map(([number, title, copy]) => <article className="process-step reveal" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </section>

        <section id="skills" className="tools-section section-pad">
          <SectionIntro number="06" label="Tools I work with" title="The right tool, used with purpose." />
          <div className="tools-grid">{toolGroups.map((group) => <article className="tool-group reveal" key={group.title}><div><h3>{group.title}</h3><span>{group.label}</span></div><ul>{group.tools.map(([skill, evidence]) => <li key={skill}><Check /><span>{skill}<small> → {evidence}</small></span></li>)}</ul></article>)}</div>
        </section>

        <section className="why-section section-pad">
          <p className="eyebrow reveal"><span /> Why work with me</p>
          <h2 className="reveal">I bring structure without losing <em>the human side</em> of the work.</h2>
          <div className="why-grid">{[
            ["I think ahead", "I look beyond the immediate task and consider what needs to happen next."],
            ["I communicate clearly", "I value concise, professional and thoughtful communication."],
            ["I learn quickly", "I'm comfortable learning new tools, systems and ways of working."],
          ].map(([title, copy], index) => <article className="reveal" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </section>

        <section className="human-section section-pad">
          <div className="human-line reveal"><Sparkles /><span>Nairobi, Kenya</span></div>
          <div className="human-grid reveal"><h2>Curious about better ways of working.</h2><p>I'm interested in the space where people, business and technology meet — particularly how better organization, communication and digital tools can make everyday work more effective.</p></div>
        </section>

        <section id="contact" className="contact-section section-pad">
          <div className="contact-inner reveal">
            <p className="eyebrow"><span /> Start a conversation</p>
            <h2>Let's make<br /><em>something work.</em></h2>
            <p>Whether you're hiring, building a team, improving operations or looking for marketing support, I'd love to hear what you're working on.</p>
            <Button size="lg" disabled aria-label="Email address to be added">Get in touch <ArrowRight /></Button>
            <small>Contact button will activate when an email address is added.</small>
          </div>
          <div className="contact-card reveal"><p>Beverly Mumbi Njoroge</p><div><MapPin /><span>Nairobi, Kenya</span></div><div><Mail /><span>[ADD EMAIL]</span></div><div><ExternalLink /><span>[ADD LINKEDIN]</span></div></div>
        </section>
      </main>

      <footer><div><strong>Beverly Mumbi Njoroge</strong><p>Marketing • Executive Support • Operations • Digital</p></div><div><span>Nairobi, Kenya</span><span>© 2026 Beverly Mumbi Njoroge</span></div></footer>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        {selected && <DialogContent className="case-dialog">
          <DialogHeader><div className="case-labels"><span>{selected.type}</span><span>{selected.category}</span></div><DialogTitle>{selected.name}</DialogTitle><DialogDescription>{selected.subtitle}</DialogDescription></DialogHeader>
          <div className="case-visual">{selected.evidence ? <EvidenceSlider evidence={selected.evidence} /> : <Placeholder label={selected.name} />}</div>
          <div className="case-content"><section><h3>Overview</h3><p>{selected.description}</p></section><div className="case-columns"><section><h3>The objective</h3><p>{selected.objective}</p></section><section><h3>My approach</h3><p>{selected.approach}</p></section></div><section><h3>Process</h3><ol>{selected.process.map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol></section><div className="case-columns"><section><h3>Deliverables</h3><ul>{selected.deliverables.map((item) => <li key={item}><Check />{item}</li>)}</ul></section><section><h3>Tools</h3><div className="tags">{selected.skills.map((tool) => <span key={tool}>{tool}</span>)}</div></section></div><section className="case-demonstrates"><h3>What this project demonstrates</h3><p>{selected.demonstrates}</p></section></div>
        </DialogContent>}
      </Dialog>
    </div>
  );
}