import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Download, ExternalLink, ZoomIn, ZoomOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const executiveOverview = "/pearlsky/project07/PearlSky_01_Executive_Overview.png";
const researchOverview = "/pearlsky/project07/PearlSky_02_Research_Overview.png";
const decisionsOverview = "/pearlsky/project07/PearlSky_03_Decisions_Overview.png";
const workflowOverview = "/pearlsky/project07/PearlSky_04_AI_Briefing_Workflow_Final.png";
const decisionBrief = "/pearlsky/project07/PearlSky_05_Executive_Decision_Brief.pdf";

const pageTitle = "AI-Assisted Executive Meeting Briefing | Beverly Mumbi Njoroge";
const pageDescription =
  "An independent portfolio simulation showing an executive intelligence hub, source-verified AI briefing workflow, human quality checks, and the final decision brief.";
const pageUrl = "https://beverlymumbi.lovable.app/work/pearlsky-meeting-briefing";

export const Route = createFileRoute("/work/pearlsky-meeting-briefing")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "article" },
      { property: "og:url", content: pageUrl },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
  }),
  component: PearlSkyMeetingBriefingPage,
});

type EvidenceFigureProps = {
  src: string;
  alt: string;
  number: string;
  title: string;
  caption: string;
};

function EvidenceFigure({ src, alt, number, title, caption }: EvidenceFigureProps) {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) setZoomed(false);
  };

  return (
    <>
      <figure className="brief-evidence-figure">
        <div className="brief-evidence-frame">
          <Button
            type="button"
            variant="ghost"
            className="brief-image-trigger"
            onClick={() => setOpen(true)}
            aria-label={`Expand ${title} image`}
          >
            <img src={src} alt={alt} loading="lazy" />
            <span className="brief-image-hint">Open full-size image</span>
          </Button>
        </div>
        <figcaption className="brief-evidence-caption">
          <span className="brief-caption-number">{number}</span>
          <span>
            <strong>{title}</strong>
            <small>{caption}</small>
          </span>
        </figcaption>
      </figure>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="brief-lightbox">
          <DialogHeader className="brief-lightbox-heading">
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{caption}</DialogDescription>
          </DialogHeader>
          <div className="brief-lightbox-tools">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setZoomed((value) => !value)}
              aria-pressed={zoomed}
              aria-label={zoomed ? "Fit image to screen" : "View image at original size"}
            >
              {zoomed ? <ZoomOut /> : <ZoomIn />}
              {zoomed ? "Fit to screen" : "Original size"}
            </Button>
          </div>
          <div
            className={`brief-lightbox-stage${zoomed ? " is-zoomed" : ""}`}
            tabIndex={zoomed ? 0 : undefined}
            aria-label={zoomed ? "Scrollable full-size image" : "Image preview"}
          >
            <img className="brief-lightbox-image" src={src} alt={alt} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function BriefSection({
  number,
  label,
  title,
  children,
  id,
}: {
  number: string;
  label: string;
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="brief-section" id={id}>
      <div className="brief-section-heading">
        <span className="brief-section-number">{number}</span>
        <div>
          <p>{label}</p>
          <h2>{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

function PearlSkyMeetingBriefingPage() {
  return (
    <main className="brief-page">
      <header className="brief-header">
        <div className="brief-container brief-header-inner">
          <Link to="/" className="brief-wordmark">
            Beverly Mumbi Njoroge
          </Link>
          <Button asChild variant="outline" size="sm">
            <Link to="/" hash="work">
              <ArrowLeft /> Back to My Work
            </Link>
          </Button>
        </div>
      </header>

      <div className="brief-container">
        <section className="brief-hero">
          <div className="brief-hero-copy">
            <p className="brief-eyebrow">Portfolio case study · 07 / 11</p>
            <h1>AI-Assisted Executive Meeting Briefing</h1>
            <p className="brief-subtitle">Executive Intelligence &amp; Decision Support</p>
            <div className="brief-meta-grid">
              <div>
                <span>Context</span>
                <strong>PearlSky Uganda</strong>
              </div>
              <div>
                <span>Project type</span>
                <strong>Independent Portfolio Simulation</strong>
              </div>
            </div>
            <p className="brief-introduction">
              An executive intelligence workflow combining connected Notion databases, structured
              source verification, AI-assisted drafting, and human quality control to support
              leadership meeting preparation.
            </p>
          </div>
          <EvidenceFigure
            src={executiveOverview}
            alt="Executive Intelligence Hub with the simulated meeting preparation workspace and its preparation status."
            number="01"
            title="Executive Intelligence Hub"
            caption="Meeting Preparation overview"
          />
        </section>

        <BriefSection number="01" label="The executive challenge" title="A clear brief starts with verified information.">
          <div className="brief-readable-copy">
            <p>
              Leadership meeting preparation calls for information to be consolidated, missing
              evidence identified, proposed decisions organized, and a decision-focused briefing
              prepared. The workflow needed to make source limitations visible and keep proposed
              actions distinct from approved decisions.
            </p>
            <p className="brief-fiction-note">
              This is a fictional business scenario. PearlSky Uganda did not commission or deploy
              this system.
            </p>
          </div>
        </BriefSection>

        <BriefSection
          number="02"
          label="Executive Intelligence Hub"
          title="Three connected records, one preparation view."
        >
          <p className="brief-section-lede">
            The workspace connects meeting preparation, source verification, and decision follow-up.
            The records shown are fictional or planning information.
          </p>
          <div className="brief-database-list">
            <article className="brief-database-item">
              <div className="brief-database-copy">
                <span>Database 01</span>
                <h3>Meeting Preparation</h3>
                <p>Meeting information, preparation status, priorities, and related records.</p>
              </div>
              <EvidenceFigure
                src={executiveOverview}
                alt="Meeting Preparation database showing a simulated meeting name, date, priority and preparation status."
                number="01"
                title="Meeting Preparation"
                caption="Meeting information, priority, and preparation status"
              />
            </article>
            <article className="brief-database-item">
              <div className="brief-database-copy">
                <span>Database 02</span>
                <h3>Research &amp; Source Register</h3>
                <p>
                  Five fictional or planning records with verification classifications and
                  outstanding information requirements.
                </p>
              </div>
              <EvidenceFigure
                src={researchOverview}
                alt="Research and Source Register with five fictional or planning records and their verification classifications."
                number="02"
                title="Research & Source Register"
                caption="Verification classifications and information requirements"
              />
            </article>
            <article className="brief-database-item">
              <div className="brief-database-copy">
                <span>Database 03</span>
                <h3>Decisions &amp; Follow-ups</h3>
                <p>
                  Three proposed leadership decisions with owners, dates, statuses, and risk
                  classifications.
                </p>
              </div>
              <EvidenceFigure
                src={decisionsOverview}
                alt="Decisions and Follow-ups database showing three proposed actions with simulated owners, target dates, statuses and risk levels."
                number="03"
                title="Decisions & Follow-ups"
                caption="Proposed decisions, owners, dates, status, and risk"
              />
            </article>
          </div>
        </BriefSection>

        <BriefSection number="03" label="AI-assisted workflow" title="Draft, verify, improve, and check again.">
          <ol className="brief-workflow-steps">
            {[
              ["01", "Controlled sources"],
              ["02", "AI Draft V1"],
              ["03", "Human verification"],
              ["04", "Prompt improvement"],
              ["05", "AI Draft V2 — human-checked"],
            ].map(([number, label]) => (
              <li key={number}>
                <span>{number}</span>
                <strong>{label}</strong>
              </li>
            ))}
          </ol>
          <div className="brief-test-notes">
            <p>
              <strong>Test 01</strong> did not include the decision-register context, so existing
              proposals were not preserved in the first draft.
            </p>
            <p>
              <strong>Test 02</strong> used an expanded controlled source packet and improved
              instructions, then was checked against the source register.
            </p>
          </div>
          <EvidenceFigure
            src={workflowOverview}
            alt="Five-stage AI-assisted briefing workflow from controlled sources through human verification and a human-checked second draft."
            number="04"
            title="AI-assisted briefing workflow"
            caption="Controlled sources → AI Draft V1 → Human Verification → Prompt Improvement → AI Draft V2, Human-Checked"
          />
        </BriefSection>

        <BriefSection number="04" label="Observed test results" title="A simulated comparison across two drafts.">
          <div className="brief-table-wrap" role="region" aria-label="Test result comparison" tabIndex={0}>
            <table className="brief-results-table">
              <caption>Observed results from two simulated drafting tests</caption>
              <thead>
                <tr>
                  <th scope="col">Review criteria</th>
                  <th scope="col">Test 01</th>
                  <th scope="col">Test 02</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Numerical accuracy</th>
                  <td>Passed</td>
                  <td>Passed</td>
                </tr>
                <tr>
                  <th scope="row">Existing decision proposals preserved</th>
                  <td>0/3</td>
                  <td>3/3</td>
                </tr>
                <tr>
                  <th scope="row">Decision owners and dates</th>
                  <td>Not supplied</td>
                  <td>Matched</td>
                </tr>
                <tr>
                  <th scope="row">Source limitations</th>
                  <td>Identified</td>
                  <td>Identified</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="brief-result-highlight">
            <p>Decision-register consistency improved from 0/3 to 3/3 across two observed simulated drafting tests.</p>
          </div>
          <p className="brief-small-note">
            This is not a general AI performance benchmark or an actual PearlSky operational result.
          </p>
        </BriefSection>

        <BriefSection number="05" label="Human judgment & quality control" title="AI drafts. I verify, correct and decide.">
          <p className="brief-section-lede">
            The draft remains a starting point. Human review checks the evidence and preserves the
            distinction between what is proposed and what has been approved.
          </p>
          <ul className="brief-quality-list">
            <li>Check source accuracy and verify calculations.</li>
            <li>Identify statements that are not supported by the supplied information.</li>
            <li>Preserve existing decision proposals rather than silently replacing them.</li>
            <li>Distinguish proposed actions from approved decisions.</li>
            <li>Correct the prompt and source packet when the review identifies a gap.</li>
          </ul>
          <blockquote className="brief-principle">AI drafts. I verify, correct and decide.</blockquote>
        </BriefSection>

        <BriefSection number="06" label="Final executive deliverable" title="A one-page decision brief.">
          <p className="brief-section-lede">
            The supplied A4 brief brings the research and proposed decisions into a concise review
            document.
          </p>
          <div className="brief-pdf-actions">
            <Button asChild variant="outline">
              <a href={decisionBrief} target="_blank" rel="noreferrer">
                View PDF <ExternalLink />
              </a>
            </Button>
            <Button asChild>
              <a href={decisionBrief} download="PearlSky_05_Executive_Decision_Brief.pdf">
                Download PDF <Download />
              </a>
            </Button>
          </div>
          <div className="brief-pdf-frame">
            <iframe
              src={`${decisionBrief}#view=FitH`}
              title="Executive Decision Brief PDF preview"
              loading="lazy"
            />
          </div>
        </BriefSection>

        <BriefSection number="07" label="Skills demonstrated" title="Executive support, information design, and careful review.">
          <ul className="brief-skill-list">
            {[
              "Executive Meeting Preparation",
              "Notion Database Design",
              "Relational Information Management",
              "AI Prompt Engineering",
              "Source Verification",
              "Executive Communication",
              "Decision Tracking",
              "Human Quality Assurance",
              "Workflow Improvement",
            ].map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </BriefSection>

        <BriefSection number="08" label="Simulation disclosure" title="An independent portfolio simulation.">
          <p className="brief-disclosure">
            This is an independent portfolio simulation using fictional business data and PearlSky
            Uganda as its business setting. It is not an official company implementation, and no
            actual executive approvals or confidential business records are represented.
          </p>
        </BriefSection>
      </div>

      <footer className="brief-footer">
        <div className="brief-container brief-footer-inner">
          <span>Beverly Mumbi Njoroge</span>
          <Button asChild variant="outline" size="sm">
            <Link to="/" hash="work">
              <ArrowLeft /> Back to My Work
            </Link>
          </Button>
        </div>
      </footer>
    </main>
  );
}