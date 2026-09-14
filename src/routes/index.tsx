import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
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
  { number: "01", title: "Marketing", items: ["Content strategy", "Social media", "Digital marketing", "Campaign planning", "Brand communication"] },
  { number: "02", title: "Executive Support", items: ["Calendar management", "Executive communication", "Meeting coordination", "Travel coordination", "Document management"] },
  { number: "03", title: "Operations", items: ["CRM", "Customer operations", "SOPs", "Reporting", "Workflow organization", "Stakeholder coordination"] },
  { number: "04", title: "AI & Digital", items: ["AI-assisted research", "AI content workflows", "Digital tools", "Process improvement", "Productivity systems"] },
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
  approach: string;
  process: string[];
  deliverables: string[];
  demonstrates: string;
};

const projects: Project[] = [
  { number: "01", name: "PearlSky Uganda", category: "Marketing", filter: ["MARKETING"], subtitle: "Social Media & Content Strategy", description: "Developed a practical social media content direction focused on travel inspiration, destinations, travel tips and audience engagement using existing visual assets.", type: "Professional Project", skills: ["Content Strategy", "Social Media", "Travel Marketing", "Canva", "Research"], objective: "Create a clear, repeatable direction for travel content using the visual material already available.", approach: "Organized the content around useful audience themes, then shaped a consistent voice and practical publishing rhythm.", process: ["Review available assets", "Define audience themes", "Develop content pillars", "Plan post formats", "Structure the content calendar"], deliverables: ["Content direction", "Content pillars", "Post concepts", "Publishing framework"], demonstrates: "Audience awareness, practical planning, brand communication and the ability to turn existing resources into a coherent content system." },
  { number: "02", name: "Executive Operations Dashboard", category: "Executive Support / Operations", filter: ["EXECUTIVE SUPPORT", "OPERATIONS"], subtitle: "Executive Support & Reporting", description: "Designed a practical dashboard concept for organizing executive priorities, tasks, deadlines, meetings and operational information in one place.", type: "Demonstration Project", skills: ["Google Sheets", "Reporting", "Organization", "Executive Support"], objective: "Make changing priorities and important follow-ups easier to see, manage and communicate.", approach: "Mapped the information an executive support function needs most, then grouped it into a concise operating view.", process: ["Identify priority information", "Create information hierarchy", "Build tracking structure", "Add status logic", "Review for clarity"], deliverables: ["Priority overview", "Task tracker", "Meeting register", "Deadline view"], demonstrates: "Executive awareness, information design, prioritization and disciplined follow-through." },
  { number: "03", name: "Executive Calendar Management System", category: "Executive Support", filter: ["EXECUTIVE SUPPORT"], subtitle: "Executive Support", description: "Created a structured calendar system demonstrating meeting prioritization, time blocking, scheduling, coordination and protected focus time.", type: "Demonstration Project", skills: ["Google Calendar", "Scheduling", "Time Management"], objective: "Build a balanced calendar structure that protects priorities while keeping coordination practical.", approach: "Applied clear scheduling rules to meeting requests, focus blocks, preparation time and follow-up windows.", process: ["Map recurring commitments", "Define meeting priorities", "Block focus time", "Add preparation buffers", "Review weekly rhythm"], deliverables: ["Calendar structure", "Scheduling guidelines", "Priority rules", "Weekly review checklist"], demonstrates: "Judgement, time management, anticipation and respect for executive focus." },
  { number: "04", name: "Customer Experience Tracker", category: "Operations", filter: ["OPERATIONS"], subtitle: "Customer Operations", description: "Designed a customer tracking system to organize enquiries, issues, priorities, follow-ups and resolutions.", type: "Demonstration Project", skills: ["CRM", "Customer Experience", "Data Organization", "Reporting"], objective: "Create a dependable view of customer conversations so important follow-ups do not get lost.", approach: "Structured each enquiry around ownership, urgency, next action and resolution status.", process: ["Map the customer journey", "Define data fields", "Create priority levels", "Build follow-up views", "Add resolution reporting"], deliverables: ["Enquiry register", "Follow-up tracker", "Priority view", "Resolution summary"], demonstrates: "Customer empathy, operational accuracy, clear ownership and useful reporting." },
  { number: "05", name: "Digital Marketing Campaign", category: "Marketing & Digital", filter: ["MARKETING", "AI & DIGITAL"], subtitle: "Marketing & Digital", description: "Developed a demonstration campaign covering audience definition, messaging, content planning, digital channels and performance measurement.", type: "Demonstration Project", skills: ["Digital Marketing", "Campaign Planning", "Content Strategy", "Analytics"], objective: "Show how a campaign can move from a clear audience insight to coordinated execution and measurement.", approach: "Connected audience needs, messaging, channel choices and meaningful measures in one campaign framework.", process: ["Define the audience", "Clarify the message", "Select channels", "Plan content", "Set measurement criteria"], deliverables: ["Campaign brief", "Message framework", "Channel plan", "Measurement outline"], demonstrates: "Strategic thinking, integrated planning, concise communication and measurement awareness." },
  { number: "06", name: "SafiiSafarii", category: "Marketing / Brand Strategy", filter: ["MARKETING", "AI & DIGITAL"], subtitle: "Brand & Digital Strategy", description: "Developed a digital brand direction exploring African-rooted healing, spirituality, sobriety, storytelling and community through content and digital experiences.", type: "Personal Project", skills: ["Brand Strategy", "Content Strategy", "Social Media", "Digital Marketing", "AI"], objective: "Shape a thoughtful digital identity for nuanced personal and community-centered themes.", approach: "Explored language, visual direction and content themes with care for cultural context and an honest, human tone.", process: ["Clarify brand purpose", "Explore audience needs", "Define voice", "Develop content themes", "Shape digital direction"], deliverables: ["Brand direction", "Voice principles", "Content themes", "Digital experience ideas"], demonstrates: "Creative direction, sensitivity, research, storytelling and considered use of digital tools." },
];

const toolGroups = [
  { title: "Marketing", label: "Used professionally", tools: ["Canva", "Google Analytics", "Meta Business tools", "LinkedIn"] },
  { title: "Productivity & Operations", label: "Comfortable with", tools: ["Google Workspace", "Microsoft 365", "Notion", "Asana", "Calendly", "Zoom"] },
  { title: "CRM", label: "Used professionally", tools: ["HubSpot"] },
  { title: "AI & Digital", label: "Working knowledge", tools: ["AI-assisted research", "AI content workflows", "Prompting", "Digital productivity tools"] },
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
            <Placeholder label={project.name} />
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
          <div className="tools-grid">{toolGroups.map((group) => <article className="tool-group reveal" key={group.title}><div><h3>{group.title}</h3><span>{group.label}</span></div><ul>{group.tools.map((tool) => <li key={tool}><Check />{tool}</li>)}</ul></article>)}</div>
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
          <div className="case-visual"><Placeholder label={selected.name} /></div>
          <div className="case-content"><section><h3>Overview</h3><p>{selected.description}</p></section><div className="case-columns"><section><h3>The objective</h3><p>{selected.objective}</p></section><section><h3>My approach</h3><p>{selected.approach}</p></section></div><section><h3>Process</h3><ol>{selected.process.map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol></section><div className="case-columns"><section><h3>Deliverables</h3><ul>{selected.deliverables.map((item) => <li key={item}><Check />{item}</li>)}</ul></section><section><h3>Tools</h3><div className="tags">{selected.skills.map((tool) => <span key={tool}>{tool}</span>)}</div></section></div><section className="case-demonstrates"><h3>What this project demonstrates</h3><p>{selected.demonstrates}</p></section></div>
        </DialogContent>}
      </Dialog>
    </div>
  );
}