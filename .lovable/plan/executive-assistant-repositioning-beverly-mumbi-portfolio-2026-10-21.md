# Executive Assistant Repositioning — Beverly Mumbi Portfolio

## Positioning
- Reposition the existing site from "Marketing, Executive Support & Operations" to: **Executive Assistant | Executive Operations | Marketing Coordination**, with customer experience and business support as complementary strengths.
- Update hero, SEO title/description, footer line, and all section copy to match the new brief. No invented dates, metrics, testimonials, or contact details. No CV button (no real CV file exists). YouSwim removed everywhere.

## Visual direction
- Keep the warm ivory / charcoal / forest green / muted gold palette, Playfair Display + Manrope, and the existing reveal animation system.
- Refine toward the reference site's lighter editorial feel (maryannmwikali.lovable.app, used as inspiration only): airier spacing, lighter serif headline emphasis with italic accent words, simpler card borders, fewer numbered kickers, more whitespace. No rebuild — restyle existing sections.

## Structure changes (src/routes/index.tsx + src/styles.css)
1. **Navigation**: Home | About | Services | My Work | Experience | Contact (replaces Skills nav item; new Services section id).
2. **Hero**: eyebrow "BEVERLY MUMBI NJOROGE"; headline "Executive Assistant | Executive Operations | Marketing Coordination"; tagline "Helping executives stay organised, informed, and one step ahead."; supporting text from the brief; same two buttons; Nairobi, Kenya stays discreet.
3. **Statement band**: trimmed to the executive-support message from the brief's central message.
4. **About**: rewritten concise introduction emphasising organisation, discretion, anticipation of needs, competing priorities, and letting executives focus on decisions. Keep portrait placeholder and tags.
5. **Services (new, replaces capability cards)**: four cards — Executive Assistance; Executive Operations; Stakeholder & Customer Experience; Marketing & Digital Support — with the brief's bullet lists, kept brief.
6. **Experience timeline**: 1. PearlSky Uganda — Executive Assistant & Marketing Coordinator; 2. Samchi Group — Executive Assistant to the Group CEO; 3. Chimpanzee Sanctuary & Wildlife Trust — Customer Relations & Operations; 4. Keju Designs (brief). Maalim Group appears through its work project, not as a separate employer row. Education entry unchanged.
7. **Tools**: grouped per brief (Executive & Administrative; Project & Operations; CRM & Customer Experience; Marketing & Communication; AI & Productivity) with modest proficiency language; the skill→project links row is simplified.
8. **Why work with me / human / contact**: keep structure, adjust copy to executive-support tone. Contact heading "Let's make work run more smoothly." with editable placeholders.
9. **Footer**: "Executive Assistant • Executive Operations • Marketing Coordination".

## My Work section
Two sub-sections: **Professional Work** (featured, larger cards first) and **Executive Support in Practice** (clearly labelled demonstration projects). Filters: All | Executive Support | Operations | Customer Experience | Marketing.

Professional projects (all published; case-study dialog format: Overview, My Role, Responsibilities, Approach, Deliverables, Outcomes & Value or "What this reflects", Tools Used — editable placeholders where unconfirmed):
1. **Maalim Group** — Executive Support & Business Coordination. Placeholder-rich; notes Tribute and Tandaza as associated businesses; no invented responsibilities or dates.
2. **Samchi Group** — Executive Assistant to the Group CEO. Confirmed responsibilities only.
3. **PearlSky Uganda** — Executive Assistant & Marketing Coordinator; combined support/operations/marketing story.
4. **Tribute** — Social Media Content & Creative Support; tribute.co.ke link; placeholder space for published creatives.
5. **Chimpanzee Sanctuary & Wildlife Trust** — concise complementary entry.
6. **Keju Designs** — brief, secondary.

Tandaza: kept as an internal hidden entry (a `hidden: true` flag), not rendered publicly.

Demonstration projects in "Executive Support in Practice":
1. **The Executive Command Centre** (new) — weekly priorities, calendar overview, tasks, deadlines, follow-ups, reminders; placeholder visual, fictional sample data, "Demonstration Project" label.
2. **The Executive Meeting Brief** (new) — objectives, agenda, background, discussion points, decisions required, actions, follow-up tracker.
3. **Executive Travel & Logistics Planner** (new, replaces the old travel brief) — itinerary, meetings, transport/accommodation, contacts, checklist, contingencies.
4. **Executive Operations Dashboard** — kept as-is with its nine-image slider (strongest existing evidence).
5. **Marketing Performance Dashboard** — kept as-is with its four-image slider.

Removed: Executive Calendar Management System, old Executive Travel Brief, Customer CRM & Follow-Up System, Complaint Resolution SOP, AI-Assisted Business Workflow, PearlSky social-media-strategy project, SafiiSafarii.

## Technical details
- All work stays in src/routes/index.tsx (data arrays + JSX) and src/styles.css tokens; existing Dialog, EvidenceSlider, Placeholder, and reveal systems are reused.
- Existing exec-* and pearlsky-* asset pointers stay in use; no new uploads.
- Project type gains an optional `hidden?: boolean`; the demo section is a second project group with its own label styling.
- Update the route head() title/description to the EA positioning; keep og/twitter tags.
- Roadmap.md is replaced with the new task list.

## Verification
- Check build log, then Playwright on desktop and 390px mobile: nav scroll, filters, professional vs demonstration grouping, case-study dialogs for Maalim/Samchi/PearlSky/Tribute, both sliders intact, no console errors.
