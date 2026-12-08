INNOVATIX '26 2.0 WEBSITE


Files to upload (all in the same folder of your GitHub repository):
- index.html              the website (layout, styles and script)
- config.js               ALL editable content: form link, dates, fees, venue, transport, contacts, events, schedule, Instagram reels
- csi-logo.webp, kec-logo.webp, qs-i-gauge-logo.webp   compressed logos used by the page
- og-image.jpg            preview image shown when the link is shared on WhatsApp/Instagram/LinkedIn
- favicon.svg, favicon-32.png, apple-touch-icon.png    browser tab / home-screen icons

Not needed online: the original .png logos and the backup-original folder (kept only as a backup).

Editing content:
- Change anything in config.js; the page, FAQ and countdown update automatically.
- Registration closes automatically after "registrationCloses" (currently end of 27 Dec 2026).
  Set registrationOpen: false to close it earlier.
- The countdown switches to "WE ARE LIVE!" at eventDate and to a thank-you message after eventEnds.
- Event links look like  yoursite/#event/project-presentation  and can be shared directly.

After the first deploy on Vercel:
1. In index.html, replace content="og-image.jpg" with the full address,
   e.g. content="https://your-site.vercel.app/og-image.jpg" (WhatsApp needs the full URL for the preview).
2. Verify bus timings, schedule and contact numbers in config.js.

Fees: CSI ₹200; non-CSI ₹270. Prize pool ₹12,000.
Rules for CodeQuest, PixelForge and PromptCraft are still "to be announced" — update their
"participation" text in config.js when the organisers confirm them.

Files:
- index.html: responsive Doomsday-themed site, event cards, detail views, countdown, fees, schedule, transport and contacts.
- config.js: editable site content and registration link.

Before publishing:
1. Open config.js.
2. Replace PASTE_YOUR_GOOGLE_FORM_LINK_HERE with the actual published Google Form URL.
3. Verify venue, schedule, transport timings, deadline and contact numbers.
4. Upload index.html and config.js together to the same folder in your GitHub repository, then redeploy on Vercel.

Latest fees used: CSI ₹200; non-CSI ₹270.
Event-specific rules/team sizes were not provided, so the detail pages state that these will be announced by the organisers.
The schedule is a suggested draft based on the earlier information; verify it before publishing.

