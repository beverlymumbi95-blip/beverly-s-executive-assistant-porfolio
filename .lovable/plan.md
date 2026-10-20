# Executive Operations Dashboard Slider + Fixes

## Build
- Trim the empty margins around the nine uploaded screenshots so each table fills its frame, then upload them as CDN images.
- Add an image slider to the "Executive Operations Dashboard" case study, in the order you asked for:
  1. Read Me
  2. Dashboard (part 1)
  3. Dashboard (part 2)
  4. Tasks
  5. Meetings
  6. KPI View
  7. Weekly Report (part 1)
  8. Weekly Report (part 2)
  9. Priority Logic
- Use the first Dashboard image as the project's thumbnail on its work card.
- Captions stay neutral and still say "demonstration data".

## Marketing dashboard fix
- Crop the first slide (Dashboard) of the Marketing Performance Dashboard tightly to where the table content ends, so it shows larger and easier to read. Upload the new version and swap it in, leaving the other three slides as they are.

## Error fixes
- Add safety checks to the slider's swipe/keyboard handlers so the strict type checks pass and the preview builds cleanly.

## Technical details
- Crop with Python (PIL) by detecting the content bounding box against the background, with a small padding; verify each crop visually before upload.
- Create `.asset.json` pointers via `lovable-assets create`; reuse the existing `evidence` array and `EvidenceSlider`.
- Verify the build log, then check both sliders (order, captions, thumbnails) on desktop and 390px mobile.
