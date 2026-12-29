KHWishing v5 — layout audit update

- Two templates retained.
- Header blessing now appears in the upper area above the circular portrait frame:
  1) សូមបួងសួងដល់គុណបុណ្យព្រះរតនត្រ័យ និងវត្ថុស័ក្តិសិទ្ធិក្នុងលោក
  2) តាមបីបាច់ ថែរក្សា និងប្រសិទ្ធពរជ័យ សិរីមង្គល បវរមហាប្រសើរ
  3) ជូនចំពោះ
- Recipient name and optional position appear below the portrait.
- Recipient name is repeated dynamically in the main blessing.
- Khmer body typography and spacing adjusted for the tall 1240x1548 artwork.
- Portrait crop coordinates aligned to the central gold circular frame.
- JPG export uses the same canvas rendering as the preview.
- Optional Wing Bank KHQR remains separate from free download.

Open index.html in a modern browser. Internet access is needed for Google Fonts.

V8 refinements:
- Added zoom, horizontal pan, and vertical pan controls for circular portrait crop.
- The photo remains clipped to a fixed circular frame in preview and JPG export.
- Rebalanced the header and lower blessing block to use more of the available canvas.
- Replaced “ព្រមទាំងបុត្រាបុត្រី” with “ព្រមទាំងក្រុមគ្រួសារ”.
- Node syntax check passed. Visual validation on both templates and actual iPhone is still recommended.

V9 photo-frame correction:
- Removed manual crop controls as requested.
- Photo is always clipped to a true circle.
- Reduced photo diameter to fit inside the gold ring aperture (centered at x=50%, y=38.5%, diameter=21.8% of canvas width).
- Non-square uploads are center-cropped automatically to a square before being clipped to the circular frame.
- Upload UI recommends square 1:1 photos for best results.
- Both templates use the same centered circular frame geometry.
- Node syntax check passed.

V10 PNG download update:
- Download format changed from JPEG to PNG.
- Uses canvas.toBlob('image/png') and a temporary object URL for more reliable downloads.
- Includes a data URL fallback for browsers without toBlob support.
- Exports the preview at its native 1400px-wide canvas size (no artificial upscaling).
- Download button shows a short preparing/ready state.
- Node syntax check required before release.

V11 attribution:
- Added a small, low-contrast “Made on khwishing.vercel.app” watermark at the bottom of the artwork canvas.
- Watermark is part of the canvas render, so it appears in downloaded PNGs for both templates.
- It is intentionally subtle and does not dominate the design.

V13 template collection update:
- Added two new supplied backgrounds as New Year 2027 - 3 and New Year 2027 - 4.
- The website now contains four templates total.
- Both new templates use the centered circular photo aperture and automatic center-square crop.
- Existing editable Khmer text, optional position fields, PNG export, subtle copyright watermark, Telegram PSD link, and optional KHQR support remain included.

V14 layout update:
- Replaced Template 1 background with the user's revised artwork.
- Added shared large Khmer headline “សួស្ដី​ឆ្នាំ​ថ្មី​ ឆ្នាំ​សកល​ ២០២៧” at the same normalized position on all four templates.
- Shifted the formal blessing slightly lower to accommodate the headline.
- Recipient name and recipient position now use the same centered text width and paragraph wrapping.
- Recipient-position row reserves consistent vertical space even when left blank, preventing the following blessing text from shifting.
- Sender name and position use the same width and wrapping behavior.

V15 homepage demo update:
- Replaced the blank Template 1 hero preview with the user's supplied finished wishing-paper image created using KHWishing.
- Optimized the example as WebP for lighter homepage loading.
- Updated template collection count from 02 to 04 designs.
- The uploaded final-result image is used only as the homepage example; editable template assets remain unchanged.

V16 desktop text-rendering fix:
- Replaced whitespace-only Khmer line wrapping with Intl.Segmenter-based Khmer word/grapheme wrapping.
- Long Khmer tokens are safely broken at grapheme boundaries when required.
- Added a final measured-width guard so no line can exceed its text column and be clipped at the canvas edge.
- Kept centered alignment and native export canvas dimensions unchanged.
- Increased preview max-height to 900px and centered the canvas in its preview column for easier desktop inspection.

V17 desktop layout correction:
- Fixed malformed editor HTML: recipient and sender fields had been placed outside the .controls panel because its closing div appeared too early.
- All labels and their inputs now live together inside the left form column, each in a full-width .form-field wrapper.
- Added explicit box-sizing, width, min-width and alignment rules so labels sit directly above their corresponding inputs.
- Preview canvas is centered in its own right column and constrained by both available width and viewport height without stretching.
- Kept the existing mobile breakpoint and one-column mobile layout.

V18 canvas alignment and export correction:
- Canvas drawing state is reset before each artwork render.
- Explicit LTR text direction and centered text alignment are applied to all centered text drawing calls.
- Text is constrained to 76% of canvas width to keep it in the safe central area, away from decorative side borders.
- Headline uses the same safe text column.
- PNG export redraws from current input values immediately before encoding, keeping preview and exported PNG synchronized.
- Preview canvas now displays the complete artwork without max-height clipping or overflow cropping.

V19 critical centering fix:
- Removed reliance on CanvasRenderingContext2D.textAlign='center' for all Khmer artwork text.
- Each rendered line now uses measureText() to calculate its own exact left coordinate: (canvas.width - measuredLineWidth) / 2.
- Applied the same explicit centering to the title and watermark.
- This directly addresses the desktop screenshot where every line started at the canvas midpoint and extended to the right, despite the intended center alignment.

V20 favicon:
- Added the supplied KHWishing icon as favicon.png and favicon.ico.
- Added apple-touch-icon.png for iOS home-screen bookmarks.
- Linked all icons in the HTML document head. Vercel serves these static root files directly.

V21 wording update: Changed the Khmer donation/support phrase to “សម្រាប់​បងប្អូន​ចង់​ប៉ាវ​កាហ្វេខ្ញុំ!” in both the default HTML content and JavaScript language dictionary.

V22 Android-friendly PNG export:
- On Android/iOS, open a fallback tab synchronously from the download tap before awaiting canvas encoding.
- Prefer the native file share sheet when the browser supports sharing PNG files; users can choose an available save/download destination.
- If file sharing is unavailable, open the PNG in a new tab so Android users can use the browser menu to download/save it.
- Keep the direct Blob download for desktop browsers.
- Extend object URL lifetime to 120 seconds for slower mobile devices.
