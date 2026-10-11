# PearlSky Dashboard — Evidence Image Slider

## Build
- Upload the four PearlSky screenshots to Lovable Assets as CDN assets: `pearlsky-dashboard.png`, `pearlsky-readme.png`, `pearlsky-monthly-summary.png`, `pearlsky-content-comparison.png`.
- Add an image slider to the "Marketing Performance Dashboard" case study, replacing its placeholder, showing the images in the requested order: Dashboard, Read Me, Monthly Summary, Content Comparison.
- Use the Dashboard image as the project's thumbnail on the work gallery card so recruiters see real evidence before opening the case study.
- Keep the honest labelling intact: captions stay neutral and the project copy continues to state the figures are demonstration data.

## Slider behavior
- Prev/next arrows, numbered dots, and a caption naming the current sheet (e.g. "Dashboard view").
- Keyboard accessible (arrow keys work while the slider has focus) and swipe-friendly on mobile.
- Images fit their container with object-fit: contain on the card's ivory background so full spreadsheet screenshots stay legible without cropping.

## Technical details
- Extend the Project type with an optional `evidence` array (src + caption); only project 02 uses it; all other projects keep their placeholders.
- Add slider styles to the existing semantic token system in src/styles.css (no hardcoded colors) and match the case-dialog typography.
- Reference the four `.asset.json` pointer files from src/assets and use their CDN URLs.
- Verify the slider on desktop and 390px mobile in the live preview: order, captions, arrows, dots, and the thumbnail on the project card.
