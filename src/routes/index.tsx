import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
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
  "Beverly Mumbi Njoroge is a Nairobi-based Executive Assistant combining proactive executive support, structured operations and clear communication, with complementary strengths in marketing coordination and customer experience.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beverly Mumbi Njoroge | Executive Assistant & Executive Operations" },
      { name: "description", content: description },
      { property: "og:title", content: "Beverly Mumbi Njoroge | Executive Assistant & Executive Operations" },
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
    ],
  },
  {
    number: "03",
    title: "Stakeholder & Customer Experience",
    items: [
      "Customer enquiries & follow-up",
      "Stakeholder communication",
      "CRM & record management",
      "Booking & service coordination",
      "Relationship management & issue resolution",
    ],
  },
  {
    number: "04",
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
  filter: string[];
  subtitle: string;
  type: string;
  group: "professional" | "demo";
  description: string;
  overview: string;
  role: string;
  responsibilities?: string[];
  approach: string;
  process?: string[];
  deliverables: string[];
  outcome: string;
  outcomeLabel: string;
  tools: string[];
  evidence?: { src: string; caption: string }[];
  hidden?: boolean;
};

const professionalProjects: Project[] = [
  {
    number: "01",
    name: "Maalim Group",
    category: "Executive Support",
    filter: ["EXECUTIVE SUPPORT", "OPERATIONS"],
    subtitle: "Executive Support & Business Coordination",
    type: "Professional Project",
    group: "professional",
    description: "Executive and business support within a group whose associated businesses include Tribute and Tandaza. Details of this engagement are being confirmed and completed here.",
    overview: "Support was provided within Maalim Group, a business group whose associated businesses include Tribute and Tandaza. The exact role title, period and scope of responsibilities are being confirmed and will be finalised in this case study.",
    role: "[Role title to be confirmed]",
    responsibilities: [
      "Executive support responsibilities — to be confirmed",
      "Coordination across the group and its associated businesses — to be confirmed",
    ],
    approach: "Approach notes will be added once the engagement details are confirmed. Nothing is claimed here that has not been verified.",
    deliverables: ["Case study content to be completed once details are confirmed"],
    outcome: "No outcomes or results are claimed until they can be confirmed. This case study will be completed with accurate, verified content.",
    outcomeLabel: "Outcomes & value",
    tools: ["[Tools to be confirmed]"],
  },
  {
    number: "02",
    name: "Samchi Group",
    category: "Executive Support",
    filter: ["EXECUTIVE SUPPORT"],
    subtitle: "Executive Assistant to the Group CEO",
    type: "Professional Project",
    group: "professional",
    description: "Direct executive support to the Group CEO of a multi-business group — scheduling, correspondence, board documentation and confidential coordination.",
    overview: "Samchi Group is a multi-business organisation. Supporting the Group CEO meant keeping schedules, information and commitments organised so the right matters reached the right people at the right time, with confidentiality throughout.",
    role: "Executive Assistant to the Group CEO",
    responsibilities: [
      "Executive calendar and scheduling support",
      "Correspondence and executive communication",
      "Board-related documentation and executive materials",
      "Confidential document handling",
      "Stakeholder coordination",
      "Administrative and executive support",
    ],
    approach: "Kept the CEO's schedule, information and commitments structured and easy to act on — preparing ahead, handling documents discreetly and coordinating with the people around the business.",
    deliverables: [
      "Managed executive calendar and scheduling",
      "Handled correspondence and communication",
      "Prepared board and executive documentation",
      "Maintained organised, confidential records",
    ],
    outcome: "This entry reflects the responsibilities performed in the role. No performance metrics are claimed.",
    outcomeLabel: "Outcomes & value",
    tools: ["Microsoft 365", "Outlook"],
  },
  {
    number: "03",
    name: "PearlSky Uganda",
    category: "Executive Support",
    filter: ["EXECUTIVE SUPPORT", "MARKETING", "OPERATIONS"],
    subtitle: "Executive Assistant & Marketing Coordinator",
    type: "Professional Project",
    group: "professional",
    description: "Executive support, operational coordination, customer operations and marketing coordination combined in one role within a travel and aviation business.",
    overview: "PearlSky Uganda is a travel and aviation business where executive support, customer operations and marketing coordination came together in a single role — supporting leadership while keeping customers, partners and content moving.",
    role: "Executive Assistant & Marketing Coordinator",
    responsibilities: [
      "Calendar and appointment management",
      "Correspondence and meeting coordination",
      "Travel arrangements",
      "Document and report preparation",
      "Task follow-up and stakeholder coordination",
      "Customer enquiries, bookings and operational support",
      "Marketing coordination and social media content",
    ],
    approach: "Combined dependable executive support with customer-facing coordination and consistent marketing communication — keeping leadership informed, customers answered and content published.",
    deliverables: [
      "Managed executive calendar and correspondence",
      "Prepared documents and reports",
      "Coordinated stakeholders and follow-up",
      "Handled customer enquiries and bookings",
      "Produced social media content",
    ],
    outcome: "This entry reflects the responsibilities performed in the role. No performance metrics are claimed.",
    outcomeLabel: "Outcomes & value",
    tools: ["Google Workspace", "Canva", "[CRM tool to be confirmed]"],
  },
  {
    number: "04",
    name: "Tribute",
    category: "Marketing",
    filter: ["MARKETING"],
    subtitle: "Social Media Content & Creative Support",
    type: "Professional Project",
    group: "professional",
    description: "Social media content creation and creative design support for Tribute, a business associated with Maalim Group.",
    overview: "Tribute (tribute.co.ke) is a business associated with Maalim Group. Its social media presence is supported with content creation and visual creative work aligned to the brand.",
    role: "Social Media Content & Creative Support",
    responsibilities: [
      "Social media content creation",
      "Visual creative design",
      "Content support aligned to the brand",
    ],
    approach: "Created social media content and visuals that fit the brand's voice, using Canva as the main design tool.",
    deliverables: ["Published social media creatives — examples to be added below"],
    outcome: "Visual examples of published social media creatives will be added here. No campaign results are claimed until they can be verified.",
    outcomeLabel: "Outcomes & value",
    tools: ["Canva", "[Other tools to be confirmed]"],
  },
  {
    number: "05",
    name: "Chimpanzee Sanctuary & Wildlife Trust",
    category: "Customer Experience",
    filter: ["CUSTOMER EXPERIENCE", "OPERATIONS"],
    subtitle: "Customer Relations & Operations",
    type: "Professional Project",
    group: "professional",
    description: "Customer communication and operational coordination within a conservation and tourism environment.",
    overview: "A conservation and tourism organisation where customer communication and operational coordination directly shaped the visitor experience.",
    role: "Customer Relations & Operations Coordinator",
    responsibilities: [
      "Visitor and customer communication",
      "Customer relations support",
      "Operational coordination",
    ],
    approach: "Kept communication with visitors and partners clear and responsive while supporting the day-to-day operations behind the experience.",
    deliverables: ["Responsive customer communication", "Coordinated operational support"],
    outcome: "This complementary experience demonstrates transferable communication, coordination and service skills.",
    outcomeLabel: "Outcomes & value",
    tools: ["[Tools to be confirmed]"],
  },
  {
    number: "06",
    name: "Keju Designs",
    category: "Customer Experience",
    filter: ["CUSTOMER EXPERIENCE"],
    subtitle: "Retail & Customer Experience",
    type: "Professional Project",
    group: "professional",
    description: "Earlier retail experience supporting customers through product discovery and purchase.",
    overview: "Retail showroom experience supporting customers through product discovery and purchase while contributing to showroom operations.",
    role: "Retail Sales & Showroom Associate",
    responsibilities: [
      "Customer discovery and purchase support",
      "Showroom operations",
      "Customer experience",
    ],
    approach: "Focused on understanding what each customer needed and guiding them through the purchase with clear, helpful communication.",
    deliverables: ["Customer sales and service support", "Showroom operations"],
    outcome: "An earlier role that built the customer-facing foundation behind today's coordination work.",
    outcomeLabel: "Outcomes & value",
    tools: ["[Tools to be confirmed]"],
  },
];

const demoProjects: Project[] = [
  {
    number: "01",
    name: "Executive Operations Dashboard",
    category: "Operations",
    filter: ["EXECUTIVE SUPPORT", "OPERATIONS"],
    subtitle: "Executive Workflow Demonstration",
    type: "Demonstration Project",
    group: "demo",
    description: "A dashboard concept bringing executive priorities, tasks, deadlines, meetings, follow-ups and weekly reporting into one view.",
    overview: "Executive work involves changing priorities and information moving across meetings, tasks and stakeholders. This demonstration shows how one organised dashboard could keep an executive's week under control — priorities, status, KPIs, meetings and follow-ups in a single view.",
    role: "Designed and built as a self-initiated demonstration. All data is fictional.",
    approach: "Grouped information by urgency, status and decision value, then designed a concise weekly review structure so nothing important sits hidden in a spreadsheet.",
    process: [
      "Map executive information",
      "Set priority logic",
      "Build status views",
      "Add KPIs and meetings",
      "Create weekly report",
    ],
    deliverables: [
      "Priority dashboard",
      "Task and deadline tracker",
      "Meeting register",
      "KPI view",
      "Weekly report",
    ],
    outcome: "How structured executive support keeps priorities, commitments and follow-ups visible, prioritised and owned — using demonstration data only. This system has not been used by a real company.",
    outcomeLabel: "What this project demonstrates",
    tools: ["Google Sheets"],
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
  },
  {
    number: "02",
    name: "Marketing Performance Dashboard",
    category: "Marketing",
    filter: ["MARKETING"],
    subtitle: "Reporting Demonstration",
    type: "Demonstration Project",
    group: "demo",
    description: "A Google Sheets dashboard concept for understanding marketing activity through clearly labelled demonstration data.",
    overview: "Marketing information is often spread across channels and difficult to compare month to month. This demonstration creates one readable view of reach, engagement, CTR, leads, conversions and content performance.",
    role: "Designed and built as a self-initiated demonstration. All data is fictional.",
    approach: "Structured demonstration data around the questions a marketing manager would need to answer quickly — what is working, what changed and where attention is needed.",
    process: [
      "Define reporting questions",
      "Structure demonstration data",
      "Create KPI views",
      "Compare monthly activity",
      "Review readability",
    ],
    deliverables: [
      "Reach and engagement view",
      "CTR and lead view",
      "Conversion view",
      "Content comparison",
      "Monthly summary",
    ],
    outcome: "Marketing measurement, data organisation and concise reporting using demonstration data only. This system has not been used by a real company.",
    outcomeLabel: "What this project demonstrates",
    tools: ["Google Sheets", "Google Analytics concepts"],
    evidence: [
      { src: pearlskyDashboard.url, caption: "Dashboard view" },
      { src: pearlskyReadme.url, caption: "Read me & metric definitions" },
      { src: pearlskyMonthly.url, caption: "Monthly summary" },
      { src: pearlskyComparison.url, caption: "Content comparison" },
    ],
  },
  {
    number: "03",
    name: "The Executive Command Centre",
    category: "Executive Support",
    filter: ["EXECUTIVE SUPPORT"],
    subtitle: "Executive Workflow Demonstration",
    type: "Demonstration Project",
    group: "demo",
    description: "A sample executive workflow dashboard bringing weekly priorities, calendar overview, outstanding tasks, deadlines, follow-ups and reminders into one place.",
    overview: "Executives juggle priorities across meetings, decisions and follow-ups. This demonstration shows how a single, well-organised view could keep the week under control — not a generic to-do list, but a professional executive workflow.",
    role: "A self-initiated demonstration. All sample information is fictional.",
    approach: "Organised the week around what matters most: top priorities first, then calendar commitments, then the tasks, deadlines, follow-ups and reminders that keep everything else moving.",
    process: [
      "Gather the week's priorities",
      "Structure calendar and task views",
      "Track follow-ups and reminders",
      "Review and adjust weekly",
    ],
    deliverables: [
      "Weekly priorities view",
      "Calendar overview",
      "Task and deadline tracker",
      "Follow-up and reminder list",
    ],
    outcome: "How structured executive support keeps priorities, commitments and follow-ups visible in one place. All sample information is fictional; this system has not been used by a real company.",
    outcomeLabel: "What this project demonstrates",
    tools: ["Google Sheets", "Google Calendar"],
  },
  {
    number: "04",
    name: "The Executive Meeting Brief",
    category: "Executive Support",
    filter: ["EXECUTIVE SUPPORT"],
    subtitle: "Meeting Preparation Demonstration",
    type: "Demonstration Project",
    group: "demo",
    description: "A sample meeting preparation pack — objectives, agenda, background, discussion points, decisions required, actions with owners and a follow-up tracker.",
    overview: "Meetings are only as useful as the preparation behind them. This demonstration shows a professional meeting pack an executive can walk in with — and the follow-up tracking that keeps decisions alive afterwards.",
    role: "A self-initiated demonstration. All sample information is fictional.",
    approach: "Built the pack so every meeting answers three questions before it starts: why we are meeting, what needs to be decided and who owns each action afterwards.",
    process: [
      "Define meeting objectives",
      "Build the agenda",
      "Compile background and discussion points",
      "List decisions required and owners",
      "Set follow-up tracking",
    ],
    deliverables: [
      "Meeting objectives & agenda",
      "Background brief",
      "Discussion points",
      "Decisions required & owners",
      "Follow-up tracker",
    ],
    outcome: "Preparation and follow-through that help meetings end with clear decisions and owners. All sample information is fictional.",
    outcomeLabel: "What this project demonstrates",
    tools: ["Microsoft Word", "PowerPoint"],
  },
  {
    number: "05",
    name: "Executive Travel & Logistics Planner",
    category: "Executive Support",
    filter: ["EXECUTIVE SUPPORT"],
    subtitle: "Travel Planning Demonstration",
    type: "Demonstration Project",
    group: "demo",
    description: "A sample travel-planning document covering the itinerary, meeting schedule, transport and accommodation, important contacts, a preparation checklist and contingency notes.",
    overview: "Multi-city executive travel requires critical details to stay accessible before and during the trip. This demonstration assembles a fictional trip into one practical planning document.",
    role: "A self-initiated demonstration. All trip details are fictional.",
    approach: "Prioritised decision-critical information first, then organised transport, accommodation, meetings and contacts around each stage of the journey — with contingencies planned before they are needed.",
    process: [
      "Map the itinerary",
      "Sequence the meeting schedule",
      "Organise transport and accommodation",
      "Build a preparation checklist",
      "Add contingency notes",
    ],
    deliverables: [
      "Travel itinerary",
      "Meeting schedule",
      "Transport & accommodation details",
      "Important contacts",
      "Preparation checklist",
      "Contingency notes",
    ],
    outcome: "Forward planning, attention to detail and contingency thinking for executive travel. All trip details are fictional.",
    outcomeLabel: "What this project demonstrates",
    tools: ["Google Sheets", "Google Docs"],
  },
];

const hiddenProjects: Project[] = [
  {
    number: "—",
    name: "Tandaza",
    category: "Executive Support",
    filter: [],
    subtitle: "Business & Executive Support",
    type: "Professional Project",
    group: "professional",
    description: "Business and executive support within a business associated with Maalim Group. This entry is prepared privately and will be published once its responsibilities and details are confirmed.",
    overview: "Draft entry — to be completed once responsibilities and details are confirmed.",
    role: "[To be confirmed]",
    approach: "[To be confirmed]",
    deliverables: [],
    outcome: "Not yet published.",
    outcomeLabel: "Outcomes & value",
    tools: [],
    hidden: true,
  },
];

const projects = [...professionalProjects, ...demoProjects, ...hiddenProjects];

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

function WorkSubhead({ label, note }: { label: string; note: string }) {
  return (
    <div className="work-subhead reveal">
      <h3>{label}</h3>
      <p>{note}</p>
    </div>
  );
}

function ProjectCard({ project, total, onSelect }: { project: Project; total: number; onSelect: (project: Project) => void }) {
  const thumb = project.evidence?.find((item) => item.caption.startsWith("Dashboard")) ?? project.evidence?.[0];
  return (
    <article className="project-card reveal">
      {thumb ? <div className="placeholder placeholder-project project-thumb"><img src={thumb.src} alt={`${project.name} — dashboard evidence, demonstration data`} /></div> : <Placeholder label={project.name} />}
      <div className="project-body">
        <div className="project-meta"><span>{project.number} / {String(total).padStart(2, "0")}</span><span>{project.type}</span></div>
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <h4>{project.subtitle}</h4>
        <p>{project.description}</p>
        <div className="skill-list">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
        <Button variant="outline" onClick={() => onSelect(project)}>View case study <ExternalLink /></Button>
      </div>
    </article>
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

  const byFilter = (group: Project[]) => (filter === "ALL" ? group : group.filter((project) => project.filter.includes(filter)));
  const visibleProfessional = byFilter(professionalProjects);
  const visibleDemo = byFilter(demoProjects);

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
            <h1>Executive Assistant <em>| Executive Operations | Marketing Coordination</em></h1>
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
          <div className="hero-scroll"><ArrowDown /><span>EXECUTIVE SUPPORT — OPERATIONS — CUSTOMER EXPERIENCE — MARKETING</span></div>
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
          <SectionIntro number="04" label="My Work" title="Selected work." copy="Practical projects that show how I think, organize, communicate and execute." />
          <div className="filters reveal" aria-label="Filter projects">{["ALL", "EXECUTIVE SUPPORT", "OPERATIONS", "CUSTOMER EXPERIENCE", "MARKETING"].map((item) => <Button key={item} variant={filter === item ? "default" : "ghost"} size="sm" onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</Button>)}</div>
          {visibleProfessional.length > 0 && (
            <>
              <WorkSubhead label="Professional Work" note="Real engagements and experience. Outcomes are stated only where they can be verified." />
              <div className="project-grid">{visibleProfessional.map((project) => <ProjectCard key={project.name} project={project} total={professionalProjects.length} onSelect={setSelected} />)}</div>
            </>
          )}
          {visibleDemo.length > 0 && (
            <>
              <WorkSubhead label="Executive Support in Practice" note="Self-initiated demonstration projects, built with fictional sample information and clearly labelled." />
              <div className="project-grid project-grid-demo">{visibleDemo.map((project) => <ProjectCard key={project.name} project={project} total={demoProjects.length} onSelect={setSelected} />)}</div>
            </>
          )}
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
          <div className="contact-card reveal"><p>Beverly Mumbi Njoroge</p><div><MapPin /><span>Nairobi, Kenya</span></div><div><Mail /><span>[ADD EMAIL]</span></div><div><ExternalLink /><span>[ADD LINKEDIN]</span></div></div>
        </section>
      </main>

      <footer><div><strong>Beverly Mumbi Njoroge</strong><p>Executive Assistant • Executive Operations • Marketing Coordination</p></div><div><span>Nairobi, Kenya</span><span>© 2026 Beverly Mumbi Njoroge</span></div></footer>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        {selected && <DialogContent className="case-dialog">
          <DialogHeader><div className="case-labels"><span>{selected.type}</span><span>{selected.category}</span></div><DialogTitle>{selected.name}</DialogTitle><DialogDescription>{selected.subtitle}</DialogDescription></DialogHeader>
          <div className="case-visual">{selected.evidence ? <EvidenceSlider evidence={selected.evidence} /> : <Placeholder label={selected.name} />}</div>
          <div className="case-content">
            <section><h3>Overview</h3><p>{selected.overview}</p></section>
            <div className="case-columns">
              <section><h3>My role</h3><p>{selected.role}</p></section>
              <section><h3>Tools used</h3><div className="tags">{selected.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></section>
            </div>
            {selected.responsibilities && <section><h3>Responsibilities</h3><ul>{selected.responsibilities.map((item) => <li key={item}><Check />{item}</li>)}</ul></section>}
            <section><h3>My approach</h3><p>{selected.approach}</p></section>
            {selected.process && <section><h3>Process</h3><ol>{selected.process.map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol></section>}
            {selected.deliverables.length > 0 && <section><h3>Deliverables</h3><ul>{selected.deliverables.map((item) => <li key={item}><Check />{item}</li>)}</ul></section>}
            <section className="case-demonstrates"><h3>{selected.outcomeLabel}</h3><p>{selected.outcome}</p></section>
          </div>
        </DialogContent>}
      </Dialog>
    </div>
  );
}
