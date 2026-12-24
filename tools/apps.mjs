// notechdebt's Atlassian Marketplace apps: vendor-wide support, privacy and security pages, linked from
// the Marketplace partner profile and every app listing. build.mjs renders each page to /apps/<slug>/.
// Adding an app = one entry in APPS; every page's app table picks it up. Keep the texts in step with
// the app's Marketplace "Privacy and security" answers.
// Block types: ['p', text] · ['ul', [items]] · ['table', [header], [[row]...]] · ['apps', column keys]
// · ['figure', image slug, { alt, caption }].
// `html: true` marks text that contains links (written here, never user input).
// Page images: img/<slug>.webp (1280 wide), -960, -640 and -1840 (opened on click), all 1840x900 in proportion;
// `hero` is shown under the page title, `og` names the social preview img/og/<og>.png (node tools/images.mjs),
// which shows `hero`, or `ogShot` on a page without one.
// Section labels are numbered automatically (end of this file): write `label: 'EDITOR'`, not '02 · EDITOR'.
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// ---------- Pearl releases ----------
// Pearl ships in releases: `base` (2.0.0, the first listing), `a` (styles, templates, download and copy)
// and `b` (convert code blocks, AI, admin settings; includes everything in `a`). Add a release here with the
// date its docs go live; the newest one listed is what the pages describe, and its date is "Last updated"
// on every /apps/ page. Preview another release locally: PEARL_PREVIEW=base node tools/build.mjs
export const PEARL_SHIPPED = { base: '10 November 2026', b: '14 November 2026' };

const RELEASES = ['base', 'a', 'b'];
const newest = RELEASES.filter((r) => r in PEARL_SHIPPED).at(-1);
const RELEASE = process.env.PEARL_PREVIEW || newest;
if (!RELEASES.includes(RELEASE)) throw new Error(`tools/apps.mjs: PEARL_PREVIEW must be one of ${RELEASES.join(', ')}`);
const has = (r) => RELEASES.indexOf(RELEASE) >= RELEASES.indexOf(r);

/** `x` from release `r` on; otherwise left out (works for sections, blocks, list items and table rows). */
const from = (r, x) => (has(r) ? x : null);
/** The text for the release being built: the newest of `{ base, a, b }` that applies. */
const by = (texts) => texts[RELEASES.filter((r) => has(r) && r in texts).at(-1)];
/** A release's screenshot `{ slug, alt, caption }`, once all four sizes are in img/; otherwise `prev` (or nothing). */
const shot = (r, next, prev = null) =>
  has(r) && ['', '-640', '-960', '-1840'].every((s) => existsSync(join(ROOT, 'img', `${next.slug}${s}.webp`))) ? next : prev;
const figure = (f) => (f ? ['figure', f.slug, { alt: f.alt, caption: f.caption }] : null);

// ---------- Opal ----------
// The date Opal's docs page and its cards on the support, privacy and security pages went live or last changed.
// Set to null to leave Opal out of every /apps/ page (for example while holding the page back).
export const OPAL_LIVE = '24 December 2026';
const OPAL_LISTING = 'https://marketplace.atlassian.com/apps/588271328/opal-markdown-for-confluence';

// ---------- Jade ----------
// The date Jade's docs page and its cards on the support, privacy and security pages went live
// (null leaves Jade out of every /apps/ page). Jade is free: no licence, so no price and nothing locked.
export const JADE_LIVE = '20 December 2026';

// ---------- Onyx ----------
// The date Onyx's docs page and its cards on the support, privacy and security pages went live
// (null leaves Onyx out of every /apps/ page).
export const ONYX_LIVE = '22 December 2026';
// Set this once Atlassian has approved Onyx: it adds the Marketplace link to Onyx's tile and publishes the guide
// /apps/plantuml-data-center-to-cloud/. Re-check the guide's facts that day and use it for both dates:
//   { url: 'https://marketplace.atlassian.com/apps/559192343/…', published: '2027-01-05', updated: '5 January 2027' }
// Until then, see both locally with: ONYX_PREVIEW=1 node tools/build.mjs
export const ONYX_LISTED = process.env.ONYX_PREVIEW
  ? { url: 'https://marketplace.atlassian.com/apps/559192343', published: '2026-12-24', updated: '24 December 2026' }
  : null;

// ---------- Demo videos ----------
// The MP4s live on media.notechdebt.dev (the notechdebt/media repo on GitHub Pages, its DNS record set to
// DNS only), not on this site: Cloudflare's CDN terms don't allow serving video through it. A page's `video`
// replaces its hero screenshot; a ['video', …] block shows one inside a section instead (one video per page). `poster` is img/<poster>.webp (1280×720, a frame of the video). `cues` are
// the narration ([start s, end s, text]): build.mjs writes them to /apps/<slug>/captions.vtt and shows them
// as the page's transcript. Re-recorded a video? Re-measure the cues and change `uploaded`.
export const MEDIA = 'https://media.notechdebt.dev';

const PEARL_VIDEO = {
  file: 'pearl-demo.mp4', poster: 'pearl-video', seconds: 55, uploaded: '2026-11-17',
  name: 'Pearl – Mermaid Diagrams for Confluence in 55 seconds',
  description: 'A short tour of Pearl in Confluence Cloud: paste Mermaid from an AI chat, pick a diagram style, zoom and open full screen on the page, convert existing Mermaid code blocks in one click, and fix a typo with AI.',
  cues: [
    [0.4, 3.1, 'Meet Pearl: Mermaid diagrams for Confluence.'],
    [3.7, 9.2, 'Paste a diagram from any AI tool. The code fences vanish, and the preview draws live.'],
    [12.2, 16.7, 'Pick from five styles that colour each node by its meaning, in light and dark.'],
    [20.9, 26.2, 'On the page, diagrams stay sharp at any zoom. Open full screen to explore the detail.'],
    [31.5, 35.7, 'Already have Mermaid code blocks? Convert them to diagrams in one click.'],
    [42.0, 45.6, 'Made a typo? Fix it with AI. Nothing leaves Atlassian.'],
    [49.7, 53.6, 'Pearl. Free for up to ten users, on the Atlassian Marketplace.'],
  ],
};

const OPAL_VIDEO = {
  file: 'opal-demo.mp4', poster: 'opal-video', seconds: 58, uploaded: '2026-11-17',
  name: 'Opal – Markdown for Confluence in 58 seconds',
  description: 'A short tour of Opal in Confluence Cloud: paste Markdown from an AI chat, a live preview with callouts, tasks, code and Mermaid diagrams, Confluence search finding the words inside, Word export, and converting existing Markdown macros in one click.',
  cues: [
    [0.3, 2.7, 'Meet Opal: Markdown for Confluence.'],
    [3.1, 5.1, 'Paste Markdown from any AI tool.'],
    [8.9, 12.9, 'The preview draws live, with callouts, tasks, code and diagrams.'],
    [13.3, 15.5, 'Mermaid diagrams come in five styles.'],
    [18.6, 21.4, 'On the page, diagrams stay sharp at any zoom.'],
    [23.7, 25.8, 'Opal follows light and dark mode.'],
    [28.9, 32.1, 'Confluence search finds the words inside your Markdown.'],
    [34.3, 38.6, 'Word and PDF exports keep real headings, code and diagrams.'],
    [40.8, 42.4, 'Coming from Render Markdown?'],
    [44.1, 45.8, 'Convert a page in one click.'],
    [49.3, 51.2, 'Same Markdown, now searchable.'],
    [52.9, 56.8, 'Opal. Free for up to ten users, on the Atlassian Marketplace.'],
  ],
};

const OPAL_SITE_VIDEO = {
  file: 'opal-site-conversion.mp4', poster: 'opal-site-video', seconds: 55, uploaded: '2026-12-24',
  name: 'Move a Confluence site off Render Markdown with Opal in 55 seconds',
  description: 'Opal converts the Markdown macros of a whole Confluence Cloud site from Confluence settings: find and check the pages, see the plan before anything changes, convert, download the report, and open a converted page. The pages are examples, and the run is sped up.',
  cues: [
    [0.4, 5.4, 'Moving off Render Markdown? Opal can convert your whole Confluence site in one go.'],
    [6.0, 12.8, 'In Confluence settings, open Opal, and find your pages. Pick some spaces, or leave it empty for all of them.'],
    [13.3, 18.2, 'Opal lists the pages and blog posts that use a Markdown macro, and checks each one.'],
    [18.5, 23.0, 'You see what it can convert, and what it will leave alone. Nothing has changed yet.'],
    [23.9, 28.9, 'Press Convert, and Opal works through the list. Your Markdown stays exactly as written.'],
    [32.7, 37.0, 'Page history keeps every old version, and a report lists every page.'],
    [39.4, 44.1, 'Open a page, and there it is: your Markdown, with callouts, code and diagrams.'],
    [45.0, 47.5, 'And Confluence search finds the words inside.'],
    [50.1, 54.0, 'Opal. Free for up to ten users, on the Atlassian Marketplace.'],
  ],
};

export const VENDOR = 'notechdebt';
// "Last updated" on every /apps/ page: the newest of Pearl's release date, Opal's, Jade's and Onyx's.
export const UPDATED = [by(PEARL_SHIPPED), OPAL_LIVE, JADE_LIVE, ONYX_LIVE].filter(Boolean)
  .sort((x, y) => Date.parse(x) - Date.parse(y)).at(-1);
export const SUPPORT_EMAIL = 'support@notechdebt.dev';
export const SECURITY_EMAIL = 'security@notechdebt.dev';

// Each app: its card on the support, privacy and security pages (the APP_COLUMNS keys), and its tile on /apps/:
// `docs` (slug of its docs page below), `logo` (img/<logo>.webp, 192×192, from the app's marketing/ logo),
// `tagline` (one sentence) and `marketplace` (the listing URL once Atlassian approves it; null until then).
export const APPS = [
  {
    name: 'Pearl – Mermaid Diagrams for Confluence',
    docs: 'pearl', logo: 'pearl-logo', marketplace: 'https://marketplace.atlassian.com/apps/1830219495/pearl-mermaid-diagrams-for-confluence',
    tagline: 'Sharp, zoomable Mermaid diagrams in Confluence: paste from any AI tool, edit with a live preview, and export PDFs without blur.',
    product: 'Confluence Cloud',
    platform: 'Atlassian Forge, Runs on Atlassian',
    stores: by({
      base: 'Export images (PNG and SVG) of saved diagrams, with the page id and the dates they were saved and last used. Diagram code is saved by Confluence in your page.',
      b: 'Export images (PNG and SVG) of saved diagrams, with the page id and the dates they were saved and last used; the site\'s AI on/off setting and its count of AI requests this month. Diagram code is saved by Confluence in your page. AI requests and answers are not stored.',
    }),
    where: 'Atlassian Forge storage for your Confluence site',
    kept: by({
      base: 'Replaced when a diagram is saved again; deleted after 12 months without being saved or exported',
      b: 'Export images are replaced when a diagram is saved again and deleted after 12 months without being saved or exported; the AI request count starts again each month',
    }),
    outside: by({
      base: 'Nothing',
      b: 'Nothing. AI features use models hosted by Atlassian (Forge LLMs)',
    }),
    permissions: by({
      base: 'App storage; a read-only check of whether the current user can edit a page',
      b: 'App storage; a read-only check of whether the current user can edit a page; reading and writing a page only when a user converts its code blocks, as that user; AI models hosted by Atlassian; an admin settings page',
    }),
    unlicensed: by({
      base: 'Read-only: diagrams keep rendering and exporting; editing returns when the licence is active',
      b: 'Read-only: diagrams keep rendering and exporting; editing, AI and converting code blocks return when the licence is active',
    }),
  },
  OPAL_LIVE && {
    name: 'Opal – Markdown for Confluence',
    docs: 'opal', logo: 'opal-logo', marketplace: OPAL_LISTING,
    tagline: 'Markdown in Confluence that search can find, with a live preview, Mermaid diagrams, real Word and PDF exports, and no lock-in.',
    product: 'Confluence Cloud',
    platform: 'Atlassian Forge, Runs on Atlassian',
    stores: 'Export images (PNG and SVG) of the diagrams in saved Markdown blocks, with the page id and the dates they were saved and last used. The Markdown and its plain-text copy for search are saved by Confluence in your page; attached Markdown files stay attachments of your page.',
    where: 'Atlassian Forge storage for your Confluence site',
    kept: 'Replaced when a block is saved again; deleted after 12 months without being saved or exported',
    outside: 'Nothing',
    permissions: 'App storage; a read-only check of whether the current user can edit a page; reading Markdown files attached to the page a block is on; searching for, reading and writing pages and blog posts only when a user converts them, as that user',
    unlicensed: 'Read-only: blocks keep rendering and exporting, and turning them into Confluence content keeps working; editing and converting Markdown macros return when the licence is active',
  },
  JADE_LIVE && {
    name: 'Jade – Markdown notes for Jira dashboards',
    docs: 'jade', logo: 'jade-logo', marketplace: null,
    tagline: 'Free Markdown notes for the new Jira dashboards, with callouts, checklists, links to work items and Mermaid diagrams.',
    product: 'Jira Cloud',
    platform: 'Atlassian Forge, Runs on Atlassian',
    stores: 'Nothing. Each note is saved by Jira as part of its dashboard widget.',
    where: 'Your Jira site, with the dashboard',
    kept: 'For as long as the widget is on the dashboard',
    outside: 'Nothing',
    permissions: 'None: no access to work items, projects, users or app storage',
    unlicensed: 'Not applicable: Jade is free, with nothing locked',
  },
  ONYX_LIVE && {
    name: 'Onyx – PlantUML Diagrams for Confluence',
    docs: 'onyx', logo: 'onyx-logo', marketplace: ONYX_LISTED?.url ?? null,
    tagline: 'PlantUML diagrams drawn inside Atlassian, with a live editor, C4 built in and one-click conversion of Data Center PlantUML macros.',
    product: 'Confluence Cloud',
    platform: 'Atlassian Forge, Runs on Atlassian',
    stores: 'Export images (PNG and SVG) of saved diagrams, with the page id and the dates they were saved and last used. The PlantUML code and its plain-text copy for search are saved by Confluence in your page.',
    where: 'Atlassian Forge storage for your Confluence site',
    kept: 'Replaced when a diagram is saved again; deleted after 12 months without being saved or exported',
    outside: 'Nothing',
    permissions: 'App storage; a read-only check of whether the current user can edit a page; reading and writing a page only when a user runs Onyx\'s page action, as that user',
    unlicensed: 'Read-only: diagrams keep rendering and exporting; editing and converting PlantUML macros return when the licence is active',
  },
].filter(Boolean);

// ---------- The /apps/ page (build.mjs: appsHub) ----------
// Every app above with a `docs` page gets a tile, in this order; the support, privacy and security pages are
// linked below them. The title names the Atlassian products the apps work with, so it grows with the list.
const PRODUCTS = [...new Set(APPS.map((a) => a.product))];
const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);
export const HUB = {
  title: `Atlassian Marketplace Apps for ${andList(PRODUCTS)} | notechdebt`,
  description: `notechdebt's apps for ${andList(PRODUCTS)}, built on Atlassian Forge: ${andList(APPS.map((a) => a.name.split(' – ')[0]))}. Your content stays in your Atlassian site.`,
  one: `Apps for ${andList(PRODUCTS)}, built on Atlassian Forge by the architect who answers your support requests. Your content stays in your Atlassian site, and one support, privacy and security policy covers every app.`,
};

// Column keys usable in an ['apps', [...]] block, with their headers.
export const APP_COLUMNS = {
  name: 'App', product: 'Product', platform: 'Runs on', stores: 'What it stores', where: 'Where',
  kept: 'Kept for', outside: 'Sent outside Atlassian', permissions: 'Permissions', unlicensed: 'Without an active licence',
};

// Every app screenshot is a Marketplace highlight image (1840x900), published at these sizes.
export const SHOT = [1280, 626];

const mail = (a) => `<a href="mailto:${a}">${a}</a>`;

// Pearl's screenshots: release A images (diagram styles) replace the 2.0.0 ones once committed in img/.
const PEARL_SHOTS = {
  sharp: shot('a',
    { slug: 'pearl-a-sharp', alt: 'An order service architecture flowchart drawn by Pearl in the Bold style on a Confluence page in dark mode, with a zoomed-in detail that stays sharp' },
    { slug: 'pearl-sharp', alt: 'An order service architecture flowchart drawn by Pearl on a Confluence page in dark mode, with a zoomed-in detail that stays sharp' }),
  editor: shot('a',
    { slug: 'pearl-a-editor', alt: 'Pearl\'s editor: Mermaid code pasted from an AI chat with coloured syntax on the left, a live preview in the Soft style on the right, with the style picker and the Templates menu', caption: 'Paste Mermaid from any AI chat as-is, or start from a template; the preview updates as you type.' },
    { slug: 'pearl-editor', alt: 'Pearl\'s editor: Mermaid code pasted from an AI chat on the left, a live preview of the sequence diagram on the right', caption: 'Paste Mermaid from any AI chat as-is; the preview updates as you type.' }),
  styles: shot('a',
    { slug: 'pearl-a-styles', alt: 'The same flowchart in Pearl\'s five styles, Soft, Bold, Minimal, Sketch and Classic, plus Bold in dark mode', caption: 'One diagram in each style. Soft, Bold and Sketch colour nodes by what they are.' }),
  export: shot('a',
    { slug: 'pearl-a-export', alt: 'Two zoomed-in views of the same diagram: a blurry low-resolution image on the left, Pearl\'s sharp vector PDF export in the Soft style on the right', caption: 'Zoomed in: a low-resolution diagram image (left) and Pearl\'s PDF export (right).' },
    { slug: 'pearl-export', alt: 'Two zoomed-in views of the same diagram: a blurry low-resolution image on the left, Pearl\'s sharp vector PDF export on the right', caption: 'Zoomed in: a low-resolution diagram image (left) and Pearl\'s PDF export (right).' }),
  gantt: shot('a',
    { slug: 'pearl-a-gantt', alt: 'A Gantt chart of a launch plan drawn by Pearl in the Bold style, with its weekly date labels evenly spaced and readable', caption: 'Gantt charts keep their date labels readable at any page width.' },
    { slug: 'pearl-gantt', alt: 'A Gantt chart of a launch plan drawn by Pearl, with its weekly date labels evenly spaced and readable', caption: 'Gantt charts keep their date labels readable at any page width.' }),
};

// Opal's screenshots: its Marketplace highlight and extra images (opal/marketing/*-1840x900.png), each
// shown once all four sizes are in img/ (sh tools/app-shot.sh <png> <slug>).
const opalShot = (s) => shot('base', s);
const OPAL_SHOTS = {
  search: opalShot({ slug: 'opal-search', alt: 'A runbook written in Markdown and shown by Opal on a Confluence page, with a warning callout, a task list, a bash command with a Copy button and a table, beside Confluence search finding the page for the word rollback' }),
  editor: opalShot({ slug: 'opal-editor', alt: 'Opal\'s editor: the runbook\'s Markdown with coloured syntax on the left, a live preview with a warning callout and a triage flowchart in the Soft style on the right, the diagram style buttons above it and the four starter templates', caption: 'Markdown on the left, the result on the right, updating as you type.' }),
  lightDark: opalShot({ slug: 'opal-light-dark', alt: 'The same runbook block in Confluence\'s light theme with its flowchart in the Soft style, and in the dark theme in the Bold style with the diagram\'s zoom toolbar showing', caption: 'Blocks follow Confluence\'s light and dark themes; hover a diagram to zoom or open it full screen.' }),
  file: opalShot({ slug: 'opal-attached-file', alt: 'Opal\'s editor with Source set to Attached file, listing README.md and CHANGELOG.md from the page, and a preview of the README with a note, a bash code block and a settings table', caption: 'Show a README attached to the page; the block follows each new version of the file.' }),
  export: opalShot({ slug: 'opal-export', alt: 'The runbook as exported to Word and PDF, with a native warning panel, headings, a flowchart image and a table, beside the Turn Opal blocks into Confluence content window listing two blocks', caption: 'Exports keep real headings, panels, tables and diagrams; turning blocks into Confluence content takes one click.' }),
  migration: opalShot({ slug: 'opal-migration', alt: 'The Convert Markdown macros to Opal window listing three Markdown macros on a page, beside the deploy guide after converting: the same Markdown as an Opal block with a tip callout, numbered steps and a command', caption: 'Three Markdown macros converted in one step; the Markdown stays exactly as written.' }),
};

// Jade's screenshots: its Marketplace highlight and extra images (jade/marketing/*-1840x900.png), each
// shown once all four sizes are in img/ (sh tools/app-shot.sh <png> <slug>).
const jadeShot = (s) => shot('base', s);
const JADE_SHOTS = {
  dashboard: jadeShot({ slug: 'jade-dashboard', alt: 'A Jira dashboard called Team Payments with three Jade notes: a sprint goal with a note callout, a checklist of work items and a pie chart; an on-call table with a triage flowchart; and team announcements with callouts and pinned work items' }),
  editor: jadeShot({ slug: 'jade-editor', alt: 'Jade in Jira\'s edit panel: the six starter notes offered while a note is empty, the Markdown of a release plan with a Gantt chart and a checklist, and the widget showing the result', caption: 'Pick a starter note, write Markdown, and the widget follows as you type.' }),
  diagrams: jadeShot({ slug: 'jade-diagrams', alt: 'A Jade note with work item keys linked in a table, a warning callout and a checklist, beside one Mermaid flowchart drawn in the five styles Soft, Bold, Minimal, Sketch and Classic', caption: 'Work item keys become links; diagrams come in five styles.' }),
  fullscreen: jadeShot({ slug: 'jade-fullscreen', alt: 'A triage flowchart from a Jade note opened full screen, with the zoom toolbar in the corner', caption: 'Open any diagram full screen to zoom and pan.' }),
  lightDark: jadeShot({ slug: 'jade-light-dark', alt: 'The same on-call note in Jira\'s light theme with its flowchart in the Soft style, and in the dark theme in the Bold style', caption: 'Notes follow Jira\'s light and dark themes.' }),
};

// Onyx's screenshots: its Marketplace highlight and extra images (onyx/marketing/*-1840x900.png).
const onyxShot = (s) => shot('base', s);
const ONYX_SHOTS = {
  diagrams: onyxShot({ slug: 'onyx-diagrams', alt: 'A sequence diagram of placing an order drawn by Onyx on a Confluence page, with its toolbar, next to a class diagram of accounts and a mind map of a product launch' }),
  editor: onyxShot({ slug: 'onyx-editor', alt: 'The Onyx editor: the PlantUML code of a help desk use case diagram with coloured syntax on the left, the template menu above it, and the live preview of the diagram on the right', caption: 'PlantUML on the left, the diagram on the right, updating as you type.' }),
  migration: onyxShot({ slug: 'onyx-migration', alt: 'The Convert PlantUML to Onyx window listing a page\'s PlantUML macros with a preview of each, beside the converted sequence diagram', caption: 'PlantUML macros from Data Center, previewed and converted in one step.' }),
  fullscreen: onyxShot({ slug: 'onyx-fullscreen', alt: 'A component diagram of a web shop opened full screen, with the toolbar in the corner and a hint to scroll or pinch to zoom', caption: 'Open any diagram full screen to zoom and pan.' }),
  lightDark: onyxShot({ slug: 'onyx-light-dark', alt: 'The same class diagram in Confluence\'s light theme and in its dark theme', caption: 'Diagrams follow Confluence\'s light and dark themes.' }),
  c4: onyxShot({ slug: 'onyx-c4', alt: 'A C4 container diagram of an online shop drawn by Onyx: a customer, a web app, an API, a database and an external payment provider', caption: 'The C4 library ships with Onyx, so nothing is fetched from the internet.' }),
};

const pagesSource = [
  {
    slug: 'pearl',
    name: 'Pearl',
    title: 'Pearl – Mermaid Diagrams for Confluence: Documentation | notechdebt',
    description: by({
      base: 'How to use Pearl in Confluence Cloud: insert and edit Mermaid diagrams, zoom and full screen, PDF and Word export, licensing, data and limits.',
      a: 'How to use Pearl in Confluence Cloud: insert and edit Mermaid diagrams, styles, templates, zoom, downloads, PDF and Word export, licensing and data.',
      b: 'How to use Pearl in Confluence Cloud: Mermaid diagrams with a live editor, styles, AI, converting code blocks, zoom, PDF and Word export, and data.',
    }),
    one: by({
      base: 'Pearl – Mermaid Diagrams for Confluence draws Mermaid diagrams as sharp vector graphics that fill the page, with a live editor, zoom, full screen and blur-free exports.',
      a: 'Pearl – Mermaid Diagrams for Confluence draws Mermaid diagrams as sharp vector graphics that fill the page, with a live editor, styles that colour by meaning, zoom, full screen and blur-free exports.',
      b: 'Pearl – Mermaid Diagrams for Confluence draws Mermaid diagrams as sharp vector graphics that fill the page, with a live editor, styles that colour by meaning, AI help, one-click conversion of code blocks, zoom, full screen and blur-free exports.',
    }),
    meta: 'Documentation for Pearl on Confluence Cloud.',
    hero: PEARL_SHOTS.sharp,
    video: from('b', PEARL_VIDEO), // shows release A and B features; replaces the hero screenshot
    og: 'pearl',
    ogSub: 'Sharp Mermaid diagrams in Confluence Cloud, with a live editor, zoom and crisp PDF export.',
    sections: [
      { id: 'insert', label: 'GET STARTED', h2: 'Insert a diagram', blocks: [
        ['ul', [
          'In the Confluence editor, type /Mermaid or /Pearl and choose Pearl – Mermaid diagram',
          by({
            base: 'Write Mermaid code, or paste it from any AI chat as-is: Markdown code fences are removed for you',
            a: 'Write Mermaid code, paste it from any AI chat as-is (Markdown code fences are removed for you), or start from a template',
            b: 'Write Mermaid code, paste it from any AI chat as-is (Markdown code fences are removed for you), start from a template, or describe the diagram and let AI draw it',
          }),
          'Select Save, or press Ctrl+Enter (Cmd+Enter on Mac); then publish the page as usual',
        ]],
        ['p', 'To change a diagram later, select it in the page editor and choose the pencil icon.'],
      ] },
      { id: 'edit', label: 'EDITOR', h2: 'Edit with a live preview', blocks: [
        ['p', by({
          base: 'The editor shows your code on one side and the diagram on the other, updating as you type. Mistakes show a readable error in place of the preview. Tab indents your code. Saving also creates the images Pearl uses for exports.',
          a: 'The editor shows your code on one side and the diagram on the other, updating as you type. The code is coloured so keywords, labels and arrows stand out. Mistakes show a readable error in place of the preview. Tab indents your code. Saving also creates the images Pearl uses for exports.',
        })],
        from('a', ['p', 'Templates… above the code offers 14 starting points: system architecture, a process with decisions, an API call sequence, a class diagram, a state machine, a database (ER), a project plan (Gantt), a mind map, a timeline, a user journey, Git branching, a pie chart, a priority matrix and a kanban board. A template replaces the code; Undo, next to Cancel, brings yours back.']),
        figure(PEARL_SHOTS.editor),
      ] },
      from('a', { id: 'styles', label: 'STYLES', h2: 'Diagram styles', blocks: [
        ['p', 'Choose a style above the preview. Each diagram keeps its own style, and every style has a light and a dark version that follows Confluence\'s theme. New diagrams start in Soft; diagrams made before styles existed keep the Classic look until you pick another.'],
        ['table', ['Style', 'Looks'], [
          ['Soft', 'Gentle colours by role'],
          ['Bold', 'Strong colours by role'],
          ['Minimal', 'Clean black and white'],
          ['Sketch', 'Hand-drawn, gentle colours'],
          ['Classic', 'Mermaid\'s standard look'],
        ]],
        ['p', 'Soft, Bold and Sketch colour flowchart nodes by what they are, read from the shape you draw them with:'],
        ['table', ['Shape in the code', 'Coloured as'], [
          ['([Label]) or ((Label))', 'People, start and end'],
          ['[(Label)]', 'Databases and data stores'],
          ['[[Label]]', 'Queues and subprocesses'],
          ['{Label}', 'Decisions'],
          ['[Label] naming an outside service (a provider, email, Slack, Stripe…)', 'External services'],
          ['[Label]', 'Steps'],
        ]],
        ['p', 'Your own colours win: if the code sets its own classDef, class, style or ::: colours, or its own theme, Pearl leaves them as they are. PDF, Word and downloaded images always use the light version of the style.'],
        figure(PEARL_SHOTS.styles),
      ] }),
      from('b', { id: 'ai', label: 'AI', h2: 'Create and fix diagrams with AI', blocks: [
        ['p', 'Select AI above the code and describe what you want in plain words. Create diagram draws a new diagram from your description; Tidy up this diagram makes the current one clearer without changing what it says, and follows an extra instruction if you give one. When a diagram doesn\'t render, Fix with AI appears next to the error and repairs it with as few changes as possible.'],
        ['ul', [
          'Every answer is drawn in the preview before it replaces your code; Undo brings your code back, and nothing reaches the page until you select Save',
          'Requests go to AI models hosted by Atlassian, so nothing leaves Atlassian; Pearl doesn\'t store or log your descriptions, diagrams or the answers',
          'Each site has 100 AI requests a month, shared by everyone on it; the count starts again on the 1st',
          'AI needs an active licence, and a Confluence admin can switch it off for the site',
        ]],
      ] }),
      from('b', { id: 'convert', label: 'CONVERT', h2: 'Convert Mermaid code blocks', blocks: [
        ['p', 'Pages that already hold Mermaid code in code blocks, for example from Atlassian\'s Mermaid diagrams viewer or pasted Markdown, become Pearl diagrams in one step. On the page, open ••• → Apps → Convert Mermaid code blocks.'],
        ['ul', [
          'Pearl lists the code blocks tagged as Mermaid, and untagged ones whose code is clearly Mermaid, each with a preview',
          'Choose a style for the new diagrams and select Convert; the diagrams stay editable in Pearl\'s editor',
          'Pearl saves the page as you, with the version note "Pearl: converted … Mermaid code blocks to diagrams"; the page history keeps the old version',
          'You need permission to edit the page, and an active licence',
          'Blocks inside a panel, a list or anywhere else Confluence allows no macro are flagged and left as they are',
          'If someone changes the page while the window is open, Pearl changes nothing and asks you to try again',
        ]],
      ] }),
      { id: 'view', label: 'VIEWING', h2: by({ base: 'Zoom, pan and full screen', a: 'Zoom, full screen and downloads' }), blocks: [
        ['ul', [
          'Diagrams fill the page width and follow Confluence\'s light or dark theme',
          'Zoom with Ctrl or Cmd + scroll, a trackpad pinch, or the toolbar that appears on hover; double-click zooms in, Shift + double-click zooms out',
          'Drag to pan once zoomed in; the keys + and − zoom, 0 fits, and the arrow keys pan',
          'Full screen opens the diagram over the page, where plain scrolling zooms; press Esc to close',
          from('a', 'The toolbar\'s download button saves the diagram as a PNG or SVG file, or copies it as an image, in the light version of its style'),
        ]],
        from('b', PEARL_SHOTS.sharp && figure({ ...PEARL_SHOTS.sharp, caption: 'Diagrams stay sharp at any zoom, in Confluence\'s light and dark themes.' })),
      ] },
      { id: 'export', label: 'EXPORT', h2: 'PDF, Word and page history', blocks: [
        ['table', ['Export', 'What you get'], [
          ['PDF', 'The diagram as vector graphics: sharp when printed or zoomed'],
          ['Word', 'A high-resolution image of the diagram'],
          ['Page history', 'The same image, sized to the page'],
        ]],
        ['p', 'Exports use the images made when the diagram was last saved in Pearl\'s editor. If a diagram has never been saved there, PDF draws it live and Word shows its Mermaid code; open it in the editor and save once to fix that.'],
        figure(PEARL_SHOTS.export),
      ] },
      { id: 'types', label: 'DIAGRAM TYPES', h2: 'Supported diagrams', blocks: [
        ['p', 'Every Mermaid diagram type: flowchart, sequence, class, state, entity relationship, Gantt, pie, mindmap, user journey, Git graph, timeline, quadrant, XY chart, requirement, C4, Sankey, block, packet, kanban, architecture and radar.'],
        figure(PEARL_SHOTS.gantt),
      ] },
      { id: 'licence', label: 'LICENSING', h2: 'Without an active licence', blocks: [
        ['p', by({
          base: 'Diagrams stay visible and keep exporting, so no page ever breaks. Creating or changing diagrams needs an active Pearl subscription; editing returns as soon as it is active again.',
          b: 'Diagrams stay visible and keep exporting, so no page ever breaks. Creating or changing diagrams, the AI features and converting code blocks need an active Pearl subscription; they return as soon as it is active again.',
        })],
      ] },
      from('b', { id: 'admins', label: 'FOR ADMINS', h2: 'Settings for Confluence admins', blocks: [
        ['p', 'In Confluence settings, Pearl – Mermaid diagrams has one switch: allow Pearl\'s AI features on this site. It also shows how many of this month\'s 100 AI requests have been used. With AI switched off, the AI button and Fix with AI no longer appear in the editor.'],
        ['p', 'This version of Pearl asks a site admin to approve its upgrade, because it adds two permissions: reading and writing pages, used only when someone converts code blocks and only as that person, and AI models hosted by Atlassian.'],
      ] }),
      { id: 'data', label: 'DATA', h2: 'Data and privacy', blocks: [
        ['p', by({
          base: 'Pearl runs on Atlassian\'s Forge platform and sends nothing outside Atlassian. Diagram code is saved by Confluence in your page. Export images of each saved diagram, with the page id and save dates, are kept in Forge storage for your site; these are the data in scope for data residency. Details: <a href="/apps/privacy/">privacy policy</a> and <a href="/apps/security/">security policy</a>.',
          b: 'Pearl runs on Atlassian\'s Forge platform and sends nothing outside Atlassian. Diagram code is saved by Confluence in your page. Export images of each saved diagram, with the page id and save dates, are kept in Forge storage for your site, with the AI on/off setting and this month\'s count of AI requests; these are the data in scope for data residency. AI requests go to models hosted by Atlassian, and Pearl doesn\'t store or log what is sent or returned. Pearl writes to a page only when someone converts its code blocks, as that person. Details: <a href="/apps/privacy/">privacy policy</a> and <a href="/apps/security/">security policy</a>.',
        }), { html: true }],
      ] },
      { id: 'limits', label: 'LIMITS', h2: 'Known limits', blocks: [
        ['ul', [
          'Public links to Confluence pages don\'t show diagrams: Confluence hides every app\'s macros there. Guests and anonymous visitors in public spaces do see them',
          'Diagram code can be up to 50,000 characters',
          'Very large diagrams are exported at a lower image resolution to stay within storage limits',
          from('b', 'AI descriptions can be up to 2,000 characters, and the AI features work on diagrams up to 20,000 characters'),
          from('b', 'Converting code blocks works on pages; blog posts aren\'t supported yet'),
        ]],
        ['p', 'Questions or problems: <a href="/apps/support/">support</a>, answered 24/7.', { html: true }],
      ] },
    ],
  },
  OPAL_LIVE && {
    slug: 'opal',
    name: 'Opal',
    title: 'Opal – Markdown for Confluence: Documentation | notechdebt',
    description: 'How to use Opal in Confluence Cloud: Markdown blocks with a live editor, Mermaid diagrams, search, attached .md files, PDF and Word export, and migration.',
    one: 'Opal – Markdown for Confluence shows Markdown in Confluence Cloud with callouts, task lists, highlighted code, maths and Mermaid diagrams. Confluence search finds the words inside, PDF and Word exports keep real headings and tables, and blocks can become native Confluence content at any time.',
    meta: 'Documentation for Opal on Confluence Cloud.',
    hero: OPAL_SHOTS.search,
    video: OPAL_VIDEO,
    og: 'opal',
    ogSub: 'Markdown in Confluence Cloud that search can find, with Mermaid diagrams and real PDF and Word exports.',
    sections: [
      { id: 'insert', label: 'GET STARTED', h2: 'Insert a Markdown block', blocks: [
        ['ul', [
          'In the Confluence editor, type /Markdown or /Opal and choose Opal – Markdown',
          'Write Markdown, paste it from any AI chat as-is (an answer wrapped in a ```markdown fence is unwrapped for you), start from a template, or show a .md file attached to the page',
          'Select Save, or press Ctrl+S (Cmd+S on Mac); then publish the page as usual',
        ]],
        ['p', 'To change a block later, select it in the page editor and choose the pencil icon.'],
      ] },
      { id: 'edit', label: 'EDITOR', h2: 'Write with a live preview', blocks: [
        ['p', 'The editor shows your Markdown on one side and the result on the other, updating as you type. Headings, lists, links and code are coloured so the structure stands out. Enter continues lists and quotes, Tab indents, and Ctrl+F (Cmd+F) searches the text. The bar at the top shows the document\'s size.'],
        ['p', 'While a block is empty, Start from a template offers four documents to adapt: README, Runbook, Decision record and Release notes. Between them they show callouts, tables, task lists and diagrams.'],
        figure(OPAL_SHOTS.editor),
      ] },
      { id: 'markdown', label: 'MARKDOWN', h2: 'What Opal shows', blocks: [
        ['p', 'Opal reads GitHub-flavoured Markdown: headings, emphasis, lists, links, quotes, tables, task lists and strikethrough, plus:'],
        ['table', ['You write', 'Opal shows'], [
          ['A code fence with a language, such as ```bash', 'Highlighted code with its language and a Copy button'],
          ['> [!NOTE], [!TIP], [!IMPORTANT], [!WARNING] or [!CAUTION]', 'Coloured callouts, as on GitHub'],
          ['- [ ] and - [x]', 'Task lists with open and ticked boxes'],
          ['Text[^1] and [^1]: the note', 'Footnotes, listed at the end of the block'],
          ['$…$ and $$…$$', 'Maths, typeset with KaTeX; prices like $5 stay text'],
          ['A code fence marked mermaid', 'A diagram (see Diagrams below)'],
        ]],
        ['p', 'Full web addresses and email addresses become links. To keep everything inside Atlassian, images from other websites are shown as links rather than loaded, and HTML in the Markdown is shown as text rather than run.'],
      ] },
      { id: 'diagrams', label: 'DIAGRAMS', h2: 'Mermaid diagrams', blocks: [
        ['p', 'A code fence marked mermaid becomes a diagram, drawn with the same engine and styles as <a href="/apps/pearl/">Pearl</a>, our Mermaid app. Every Mermaid diagram type works.', { html: true }],
        ['p', 'When a block has diagrams, Diagram style appears above the preview: Soft, Bold, Minimal, Sketch or Classic. The style applies to every diagram in the block and has a light and a dark version that follows Confluence\'s theme. Soft, Bold and Sketch colour flowchart nodes by what they are, read from their shape (<a href="/apps/pearl/#styles">the rules</a>), unless the code sets its own colours.', { html: true }],
        ['p', 'On the page, hover a diagram for its toolbar: zoom out, fit, zoom in and full screen. Ctrl or Cmd + scroll and a trackpad pinch zoom too, while plain scrolling keeps scrolling the page. In full screen, scrolling zooms, dragging pans and Esc closes.'],
        figure(OPAL_SHOTS.lightDark),
      ] },
      { id: 'search', label: 'SEARCH', h2: 'Found by Confluence search', blocks: [
        ['p', 'When you save a block, Opal also saves a plain-text copy of it for Confluence\'s search index. Pages then turn up for the words inside their Markdown, including the text of diagrams, and search results show readable excerpts instead of Markdown symbols. New text is usually searchable within a minute of publishing.'],
        ['p', 'Blocks converted from another Markdown app are searchable the same way.'],
        OPAL_SHOTS.search && figure({ ...OPAL_SHOTS.search, caption: 'Confluence search finds the page for a word inside its Markdown.' }),
      ] },
      { id: 'files', label: 'ATTACHED FILES', h2: 'Show a Markdown file attached to the page', blocks: [
        ['p', 'Teams that keep READMEs and runbooks as files can attach them to the page and show them in a block. In the editor, choose Source → Attached file, then pick one of the page\'s Markdown files (.md, .markdown, .mdown or .mkd).'],
        ['ul', [
          'The page always shows the file\'s latest version: upload a new version and the block follows, without editing the page',
          'Search and turning blocks into Confluence content use the copy saved with the block, so open the block and select Save after the file changes',
          'PDF and Word exports read the file too; if the file can\'t be read, Opal uses the copy saved with the block',
          'A block only reads files attached to its own page',
        ]],
        figure(OPAL_SHOTS.file),
      ] },
      { id: 'export', label: 'EXPORT', h2: 'PDF, Word and page history', blocks: [
        ['p', 'Exports turn the Markdown into native Confluence content, so a PDF or Word file has real, selectable text rather than a picture of the page.'],
        ['table', ['In the block', 'In PDF, Word and page history'], [
          ['Headings, lists, links and tables', 'Native headings, lists, links and tables'],
          ['Code', 'Code blocks, highlighted by language'],
          ['Callouts', 'Info, success, note, warning and error panels'],
          ['Task lists', 'Confluence task lists'],
          ['Mermaid diagrams', 'Images: vector graphics in PDF, high resolution in Word'],
          ['Footnotes and maths', 'Footnotes after a line at the end; maths as LaTeX code'],
        ]],
        ['p', 'Diagram images are made when a block is saved in Opal\'s editor. For a block that has never been saved there, such as one just converted from another app, they are made the first time someone who can edit the page opens it; until then its diagrams export as code.'],
        figure(OPAL_SHOTS.export),
      ] },
      { id: 'migrate', label: 'MIGRATE', h2: 'Moving from Render Markdown', blocks: [
        ['p', 'Render Markdown runs on Atlassian Connect, which reaches end of support on 31 January 2027. Opal converts its macros in place and keeps the Markdown exactly as written.'],
        ['p', '<strong>One page:</strong> open ••• → Apps → Convert Markdown macros to Opal.', { html: true }],
        ['p', '<strong>Many pages:</strong> a Confluence admin opens Confluence settings → Opal – Markdown, leaves the space keys empty for the whole site or fills some in, and selects Find and check pages. Opal lists the pages and blog posts it can convert and what it would leave alone, before it changes anything. Then select Convert.', { html: true }],
        ['ul', [
          'Opal lists the Markdown macros it can convert, including ones inside panels, tables and layouts',
          'Opal saves each page as you, with the version note "Opal: converted … Markdown macros", and the page history keeps the old version. People who watch a page may get an email',
          'Macros with settings Opal doesn\'t have, or without Markdown text, are listed and left as they are. Render Markdown\'s code highlighting settings are fine: code gets Opal\'s own colours',
          'Keep the tab open while many pages convert. You can pause, and download a report at the end; if the tab closes, find pages again to go on with the rest',
          'You need permission to edit each page, and an active licence',
          'Converting many pages, and blog posts, came on 24 December 2026. If your site had Opal before that, a site admin has to approve the update first, because it adds three permissions: searching Confluence, and reading and writing blog posts',
          'If someone changes a page in the meantime, Opal never overwrites their work: the page action asks you to open it again, and the settings page checks that page again first',
        ]],
        ['p', 'How to find every page that uses it, and the other ways to move: <a href="/apps/render-markdown-alternative/">Moving off Render Markdown</a>.', { html: true }],
        figure(OPAL_SHOTS.migration),
      ] },
      { id: 'leave', label: 'NO LOCK-IN', h2: 'Turn blocks into Confluence content', blocks: [
        ['p', 'You can leave Opal at any time, with or without a licence. On the page, open ••• → Apps → Turn Opal blocks into Confluence content: each block becomes the same native content its exports get.'],
        ['ul', [
          'Mermaid diagrams at the top level of a block stay as small Opal blocks in the same style, so they keep rendering; diagrams elsewhere become code blocks',
          'Blocks inside tables, panels and expands are listed and left alone, because Confluence allows only certain content there',
          'This can\'t be turned back into Markdown; the page history keeps the previous version, with the version note "Opal: turned … Opal blocks into Confluence content"',
          'You need permission to edit the page',
        ]],
      ] },
      { id: 'licence', label: 'LICENSING', h2: 'Without an active licence', blocks: [
        ['p', 'Blocks stay visible and keep exporting, so no page ever breaks, and turning them into Confluence content always works. Creating or changing blocks and converting Markdown macros need an active Opal subscription; they return as soon as it is active again.'],
      ] },
      { id: 'data', label: 'DATA', h2: 'Data and privacy', blocks: [
        ['p', 'Opal runs on Atlassian\'s Forge platform and sends nothing outside Atlassian. Your Markdown, and the plain-text copy used for search, is saved by Confluence in your page, and attached files stay attachments of your page. Export images of each saved diagram, with the page id and save dates, are kept in Forge storage for your site; these are the data in scope for data residency. Opal reads files only from the page a block is on, and writes to a page only when someone converts it, from its page actions or from Confluence settings, as that person. Details: <a href="/apps/privacy/">privacy policy</a> and <a href="/apps/security/">security policy</a>.', { html: true }],
      ] },
      { id: 'limits', label: 'LIMITS', h2: 'Known limits', blocks: [
        ['ul', [
          'Public links to Confluence pages don\'t show Opal blocks: Confluence hides every app\'s macros there. Guests and anonymous visitors in public spaces do see them',
          'The editor saves blocks of up to 500,000 characters; larger documents converted from other apps, up to 1,000,000 characters, still show and export',
          'Confluence\'s search index takes about 250,000 characters of a block; in longer blocks Opal keeps the first 240,000 characters and each later word once, so the words are still found',
          'Exports include images for up to 20 diagrams per block; diagrams beyond that, or in places such as tables, export as code',
        ]],
        ['p', 'Questions or problems: <a href="/apps/support/">support</a>, answered 24/7.', { html: true }],
      ] },
    ],
  },
  JADE_LIVE && {
    slug: 'jade',
    name: 'Jade',
    title: 'Jade – Markdown notes for Jira dashboards: Documentation | notechdebt',
    description: 'How to use Jade on Jira Cloud dashboards: Markdown notes with a live preview, starter notes, links to work items and Mermaid diagrams. Free.',
    one: 'Jade – Markdown notes for Jira dashboards puts Markdown on the new Jira dashboards: callouts, checklists, tables, highlighted code and Mermaid diagrams, with work item keys turned into links. It is free, stores nothing and asks for no permissions.',
    meta: 'Documentation for Jade on Jira Cloud.',
    hero: JADE_SHOTS.dashboard,
    og: 'jade',
    ogSub: 'Free Markdown notes for Jira dashboards, with Mermaid diagrams and links to work items.',
    sections: [
      { id: 'add', label: 'GET STARTED', h2: 'Add a note to a dashboard', blocks: [
        ['p', 'Jade is a widget for Jira\'s new dashboards.'],
        ['ul', [
          'Open a dashboard and select Edit, then Add widget',
          'Choose Jade – Markdown note; the gallery shows a sample note',
          'Write Markdown in the panel, paste it from any AI chat, or start from a template, then select Add (or Save when changing a note)',
          'Select Done to leave the dashboard\'s edit mode',
        ]],
        ['p', 'To change a note later, edit the dashboard, open the widget\'s ••• menu and choose Edit. Add as many Jade widgets to a dashboard as you like.'],
      ] },
      { id: 'edit', label: 'EDITOR', h2: 'Write with a live preview', blocks: [
        ['p', 'Jira\'s edit panel shows Jade\'s editor, and the widget on the dashboard updates while you type. Headings, lists, links and code are coloured so the structure stands out. The bar at the top shows how much of the note\'s 32 KB you have used.'],
        ['p', 'While a note is empty, Start from a template offers six notes to adapt: Announcements, Useful links, On-call, Sprint goal, Release plan and How we work. An AI answer wrapped in a ```markdown fence is unwrapped when you paste it.'],
        figure(JADE_SHOTS.editor),
      ] },
      { id: 'markdown', label: 'MARKDOWN', h2: 'What Jade shows', blocks: [
        ['p', 'Jade reads GitHub-flavoured Markdown: headings, emphasis, lists, links, quotes, tables, task lists and strikethrough, plus:'],
        ['table', ['You write', 'Jade shows'], [
          ['A work item key such as ABC-123', 'A link to the work item (see Work items below)'],
          ['A code fence with a language, such as ```bash', 'Highlighted code with its language and a Copy button'],
          ['> [!NOTE], [!TIP], [!IMPORTANT], [!WARNING] or [!CAUTION]', 'Coloured callouts, as on GitHub'],
          ['- [ ] and - [x]', 'Checklists with open and ticked boxes'],
          ['Text[^1] and [^1]: the note', 'Footnotes, listed at the end of the note'],
          ['$…$ and $$…$$', 'Maths, typeset with KaTeX; prices like $5 stay text'],
          ['A code fence marked mermaid', 'A diagram (see Diagrams below)'],
        ]],
        ['p', 'Jira gives each widget a fixed height, so a long note scrolls inside it. Images from other websites are shown as links rather than loaded, and HTML in the Markdown is shown as text rather than run.'],
      ] },
      { id: 'links', label: 'WORK ITEMS', h2: 'Links to work items', blocks: [
        ['p', 'Work item keys in the text, such as ABC-123, link to the work item on your Jira site. Keys inside links and code stay as written, and look-alikes such as ISO-9001, UTF-8, SHA-256 or CVE numbers are left alone.'],
        ['p', 'Links to pages of your own Jira site open in the same tab; links to other websites and email addresses open in a new tab.'],
        figure(JADE_SHOTS.diagrams),
      ] },
      { id: 'diagrams', label: 'DIAGRAMS', h2: 'Mermaid diagrams', blocks: [
        ['p', 'A code fence marked mermaid becomes a diagram, drawn with the same engine and styles as <a href="/apps/pearl/">Pearl</a>, our Mermaid app for Confluence. Flowcharts, Gantt charts, pie charts, sequence diagrams and every other Mermaid type work.', { html: true }],
        ['p', 'When a note has diagrams, Diagram style appears in the editor: Soft, Bold, Minimal, Sketch or Classic. The style applies to every diagram in the note and has a light and a dark version that follows Jira\'s theme.'],
        ['p', 'On the dashboard, hover a diagram for its toolbar: zoom out, fit, zoom in and full screen. In full screen, scrolling zooms, dragging pans and Esc closes.'],
        figure(JADE_SHOTS.fullscreen),
        figure(JADE_SHOTS.lightDark),
      ] },
      { id: 'data', label: 'DATA', h2: 'Data and privacy', blocks: [
        ['p', 'Jade has no server and no storage of its own. Each note is saved by Jira as part of its dashboard widget, so it stays on your site with the dashboard, and it is shown in your browser. Jade asks for no permissions: it can\'t read work items, projects or users, and sends nothing outside Atlassian. Details: <a href="/apps/privacy/">privacy policy</a> and <a href="/apps/security/">security policy</a>.', { html: true }],
      ] },
      { id: 'limits', label: 'LIMITS', h2: 'Known limits', blocks: [
        ['ul', [
          'Jade works on Jira\'s new dashboards; classic dashboards don\'t show widgets',
          'A note holds up to 32,000 bytes, about 30,000 characters of English text; split a longer note across two widgets',
          'Work item keys are linked without checking that the work item exists, so a key that doesn\'t exist leads to Jira\'s not-found page',
        ]],
        ['p', 'Questions or problems: <a href="/apps/support/">support</a>, answered 24/7.', { html: true }],
      ] },
    ],
  },
  ONYX_LIVE && {
    slug: 'onyx',
    name: 'Onyx',
    title: 'Onyx – PlantUML Diagrams for Confluence: Documentation | notechdebt',
    description: 'How to use Onyx in Confluence Cloud: PlantUML diagrams drawn inside Atlassian, a live editor, C4 and other libraries, exports, and converting Data Center PlantUML macros.',
    one: 'Onyx – PlantUML Diagrams for Confluence draws PlantUML on Confluence Cloud pages with the official PlantUML engine, running in your browser. Your diagram code never goes to a PlantUML server, and PlantUML macros migrated from Data Center convert in one step.',
    meta: 'Documentation for Onyx on Confluence Cloud.',
    hero: ONYX_SHOTS.diagrams,
    og: 'onyx',
    ogSub: 'PlantUML diagrams in Confluence Cloud, drawn inside Atlassian, with a live editor and one-click migration from Data Center.',
    sections: [
      { id: 'insert', label: 'GET STARTED', h2: 'Insert a PlantUML diagram', blocks: [
        ['ul', [
          'In the Confluence editor, type /PlantUML or /Onyx and choose Onyx – PlantUML diagram',
          'Write PlantUML, paste it from any AI chat as-is (a ```plantuml fence is unwrapped for you), or start from a template',
          'Select Save, or press Ctrl+Enter (Cmd+Enter on Mac); then publish the page as usual',
        ]],
        ['p', 'To change a diagram later, select it in the page editor and choose the pencil icon.'],
      ] },
      { id: 'edit', label: 'EDITOR', h2: 'Write with a live preview', blocks: [
        ['p', 'The editor shows your PlantUML on one side and the diagram on the other, updating as you type. Keywords, arrows, strings and comments are coloured so the structure stands out. @startuml and @enduml are optional: Onyx adds them when they are missing. If the code has an error, the message under the preview names its line.'],
        ['p', 'The template menu offers ten diagrams to adapt: sequence, class, components and services, activity, state machine, use cases, database tables (ER), C4 container, project plan (Gantt) and mind map.'],
        figure(ONYX_SHOTS.editor),
      ] },
      { id: 'diagrams', label: 'DIAGRAMS', h2: 'What Onyx draws', blocks: [
        ['p', 'Onyx runs the official PlantUML engine, compiled to JavaScript, in the reader\'s browser. It draws sequence, class, activity, state, component, deployment, use case, object, ER, timing, Gantt, mind map, work breakdown, JSON, YAML and wireframe (salt) diagrams, with PlantUML\'s themes and skinparams.'],
        ['p', 'These standard libraries ship with Onyx and work with !include, without fetching anything from the internet:'],
        ['table', ['You write', 'Library'], [
          ['!include <C4/C4_Container> (and the other C4 files)', 'The C4 model: context, container, component and deployment diagrams'],
          ['!include <archimate/Archimate>', 'ArchiMate'],
        ]],
        ['p', 'Other libraries, such as the cloud provider icon sets, aren\'t included yet; a diagram that uses one shows a "cannot include" message.'],
        figure(ONYX_SHOTS.c4),
      ] },
      { id: 'view', label: 'ON THE PAGE', h2: 'Zoom, full screen and downloads', blocks: [
        ['p', 'Hover a diagram for its toolbar: download, zoom out, fit, zoom in and full screen. Download offers a PNG, an SVG or a copy of the diagram as an image, named after the diagram\'s title. In full screen, scrolling zooms, dragging pans and Esc closes. Links in the diagram, written as [[https://…]], open in a new tab.'],
        ['p', 'Diagrams follow Confluence\'s light and dark themes.'],
        figure(ONYX_SHOTS.fullscreen),
        figure(ONYX_SHOTS.lightDark),
      ] },
      { id: 'export', label: 'EXPORT AND SEARCH', h2: 'PDF, Word, page history and search', blocks: [
        ['p', 'When you save a diagram in the editor, or convert one, Onyx also saves images of it for exports: PDF gets a vector image, Word and page history a high-resolution PNG. If a diagram has no saved image, for example because its code has an error, Word and page history show its PlantUML code until you open it and save it without the error.'],
        ['p', 'Onyx also saves the diagram\'s words, such as participant names, labels and notes, for Confluence\'s search index, so pages turn up for the text inside their diagrams.'],
      ] },
      { id: 'migrate', label: 'MIGRATE', h2: 'Moving from Data Center', blocks: [
        ['p', 'PlantUML macros from Confluence Server or Data Center have no Cloud version and show an error after migration. Onyx converts them, and PlantUML code blocks, in place. On the page, open ••• → Apps → Convert PlantUML to Onyx.'],
        ['ul', [
          'Onyx lists every PlantUML macro and PlantUML code block on the page with a preview, so you can see how each will look before converting',
          'Untick any you want to keep as they are, then select Convert; Onyx saves the page as you, with the version note "Onyx: converted … PlantUML diagrams", and the page history keeps the old version',
          'Diagrams Onyx can\'t draw are listed and left as they are: ditaa, Graphviz dot and jcckit diagrams, and diagrams that include a file or a web address',
          'Code blocks inside panels, lists or quotes are left too, because Confluence doesn\'t allow apps there; move them out to convert them',
          'You need permission to edit the page, and an active licence. If someone changes the page while the window is open, Onyx changes nothing and asks you to open the action again',
        ]],
        ONYX_LISTED && ['p', 'How to find every page with a PlantUML macro, and the other ways to move: <a href="/apps/plantuml-data-center-to-cloud/">Moving PlantUML to Confluence Cloud</a>.', { html: true }],
        figure(ONYX_SHOTS.migration),
      ] },
      { id: 'licence', label: 'LICENSING', h2: 'Without an active licence', blocks: [
        ['p', 'Diagrams stay visible and keep exporting, so no page ever breaks. Creating or changing diagrams and converting PlantUML macros need an active Onyx subscription; they return as soon as it is active again.'],
      ] },
      { id: 'data', label: 'DATA', h2: 'Data and privacy', blocks: [
        ['p', 'Onyx runs on Atlassian\'s Forge platform and sends nothing outside Atlassian: the PlantUML engine and its libraries are part of the app and run in your browser, so no diagram code goes to a PlantUML server. The code, and the plain-text copy used for search, is saved by Confluence in your page. Export images of each saved diagram, with the page id and save dates, are kept in Forge storage for your site; these are the data in scope for data residency. Onyx writes to a page only when someone runs its page action, as that person. Details: <a href="/apps/privacy/">privacy policy</a> and <a href="/apps/security/">security policy</a>.', { html: true }],
      ] },
      { id: 'limits', label: 'LIMITS', h2: 'Known limits', blocks: [
        ['ul', [
          'Onyx lays out diagrams with PlantUML\'s built-in layout engine rather than Graphviz, so a large class or component diagram can be arranged differently from a server-drawn one',
          'ditaa and raw Graphviz dot diagrams aren\'t supported',
          '!include works for the bundled C4 and ArchiMate libraries; files, web addresses and other libraries can\'t be included',
          'A diagram holds up to 50,000 characters of code',
          'Public links to Confluence pages don\'t show Onyx diagrams: Confluence hides every app\'s macros there. Guests and anonymous visitors in public spaces do see them',
          'The page action works on pages; blog posts aren\'t supported yet',
        ]],
        ['p', 'Questions or problems: <a href="/apps/support/">support</a>, answered 24/7.', { html: true }],
      ] },
    ],
  },
  // ---------- Guides ----------
  // `guide: true` pages answer a question people search for. /apps/ lists them under Guides, and `updated`
  // is their own "Last updated" date (their facts are checked on that day, not with the apps' releases).
  OPAL_LIVE && {
    guide: true,
    published: '2026-12-24',
    updated: '24 December 2026',
    slug: 'render-markdown-alternative',
    name: 'Moving off Render Markdown',
    title: 'Render Markdown Alternative for Confluence Cloud | notechdebt',
    description: 'Render Markdown for Confluence runs on Atlassian Connect, which loses support on 31 January 2027. How to find your pages, compare the options and move them.',
    one: 'Render Markdown runs on Atlassian Connect, which reaches end of support on 31 January 2027. Here is what that means for your Confluence pages, how to find the ones that use it, and three ways forward.',
    meta: 'Render Markdown is made by StreamlineSoft. We are not affiliated with them, and we make Opal, one of the options on this page.',
    og: 'render-markdown-alternative',
    ogShot: OPAL_SHOTS.migration,
    ogSub: 'What Connect\'s end of support means for your pages, how to find them, and three ways forward.',
    sections: [
      { id: 'what-changes', label: 'WHAT CHANGES', h2: 'What happens on 31 January 2027', blocks: [
        ['p', 'Atlassian apps used to be built on a platform called Connect. Atlassian is replacing it with Forge, and support for Connect ends on 31 January 2027. <a href="https://marketplace.atlassian.com/apps/1212654/render-markdown" target="_blank" rel="noopener">Render Markdown</a> is a Connect app, and its latest release on the Marketplace is from October 2021.', { html: true }],
        ['p', 'Your pages don\'t go blank that day. <a href="https://support.atlassian.com/organization-administration/docs/prepare-your-apps-for-connect-end-of-support/" target="_blank" rel="noopener">Atlassian\'s guidance for admins</a> says installed Connect apps stay installed, but are unsupported and may break without notice. It gives no shutdown date. It advises asking the developer for a migration plan, and looking at alternatives if there isn\'t one.', { html: true }],
        ['p', 'So there is no need to rush, but it is better to move while the old macros still show their content and you can compare before and after.'],
      ] },
      { id: 'find', label: 'FIND YOUR PAGES', h2: 'List every page that uses it', blocks: [
        ['p', 'Render Markdown\'s macro is called markdown, and Confluence can search for pages by macro. Open this address, with your own site\'s name in it:'],
        ['p', '<code>https://your-site.atlassian.net/wiki/search?cql=macro%3Dmarkdown</code>', { html: true }],
        ['ul', [
          'The results show only pages you are allowed to see, so ask a Confluence admin to run it for the whole site',
          'Other Markdown apps can use the same macro name; open a page or two to check which app it is',
          'Run the search again at the end: when it finds nothing, the move is done',
        ]],
      ] },
      { id: 'options', label: 'OPTIONS', h2: 'Three ways forward', blocks: [
        ['table', ['Option', 'Good when', 'Keep in mind'], [
          ['Wait', 'You have few pages, or can live with a macro that may stop working', 'In December 2026 its listing and documentation mention no Forge version; ask StreamlineSoft about their plans'],
          ['Native content', 'Nobody needs to edit the text as Markdown again', 'Manual work: copy the text out of each macro and paste it into the page'],
          ['Another app', 'Your team writes in Markdown, or pastes it from Git or AI tools', 'Choose one that runs on Forge, or you will have to move again'],
        ]],
        ['p', 'About native content: <a href="https://community.atlassian.com/forums/Confluence-questions/Import-markdown-into-Confluence/qaa-p/1866270" target="_blank" rel="noopener">Confluence Cloud converts Markdown</a> when you paste it into the editor. Afterwards it is ordinary page content that can\'t be edited as Markdown, and people report that Mermaid diagrams stay as code. Try it on a copy of a page first.', { html: true }],
      ] },
      { id: 'compare', label: 'CHOOSING AN APP', h2: 'What to check in a Markdown app', blocks: [
        ['ul', [
          'It runs on Forge. The Runs on Atlassian badge on its Marketplace listing also means the app is hosted by Atlassian',
          'It can convert the macros you already have, instead of leaving you to copy each one',
          'Confluence search finds the words inside its blocks',
          'PDF and Word exports include the content',
          'You can get your content out again if you stop using it',
          'What it costs for your number of users. Render Markdown is free, and many of the alternatives are not',
        ]],
      ] },
      { id: 'opal', label: 'WITH OPAL', h2: 'Converting your pages with Opal', blocks: [
        ['p', '<a href="/apps/opal/">Opal</a> is our Markdown app. It runs on Forge, has the Runs on Atlassian badge, and was built with this move in mind. It is free for up to 10 users and paid above that, with a free trial.', { html: true }],
        ['p', 'Install Opal. Then, as a Confluence admin, open Confluence settings → Opal – Markdown and select Find and check pages. For a single page, open ••• → Apps → Convert Markdown macros to Opal on that page instead.'],
        ['video', OPAL_SITE_VIDEO],
        ['ul', [
          'Opal lists the pages and blog posts it can convert, including macros inside panels, tables and layouts. Nothing changes until you select Convert',
          'The Markdown stays exactly as written, and the page history keeps the old version. People who watch a page may get an email',
          'Macros with settings Opal doesn\'t have, or without Markdown text, are listed and left as they are. Render Markdown\'s highlighting settings are fine: code gets Opal\'s own colours',
          'To start small, give one space key and convert that space first. A report at the end lists every page',
          'You need permission to edit the pages, and an active licence or trial',
        ]],
        figure(OPAL_SHOTS.migration),
        ['p', 'Afterwards, Confluence search finds the words inside each block, and exports have real headings, tables and code. If a page has Mermaid diagrams, open it once, so exports show them as images. And if you ever leave Opal, it <a href="/apps/opal/#leave">turns its blocks into Confluence content</a>, with or without a licence.', { html: true }],
        ['p', `<a class="btn btn-acc" href="${OPAL_LISTING}" target="_blank" rel="noopener">Opal on the Atlassian Marketplace ↗</a>`, { html: true }],
      ] },
      { id: 'steps', label: 'CHECKLIST', h2: 'The move, step by step', blocks: [
        ['ul', [
          'Run the search and note how many pages you have',
          'Pick an option, and try it on a copy of your most complicated page',
          'Check that page in light and dark mode, in search and in a PDF export',
          'Move the rest, starting with the pages people use most',
          'Run the search again, then uninstall Render Markdown once it finds nothing',
        ]],
        ['p', 'Stuck on a page? <a href="/apps/support/">Write to us</a>, whichever option you choose.', { html: true }],
      ] },
    ],
  },
  ONYX_LISTED && {
    guide: true,
    published: ONYX_LISTED.published,
    updated: ONYX_LISTED.updated,
    slug: 'plantuml-data-center-to-cloud',
    name: 'Moving PlantUML to Confluence Cloud',
    title: 'Migrate PlantUML from Confluence Data Center to Cloud | notechdebt',
    description: 'PlantUML macros show "Error loading the extension!" after a move to Confluence Cloud. How to find the pages, compare the options and get the diagrams back.',
    one: 'After a move from Data Center to Confluence Cloud, PlantUML macros show "Error loading the extension!" instead of a diagram. The code is still in the page. Here is how to find those pages, what to sort out before you move, and how to get the diagrams back.',
    meta: 'PlantUML for Confluence is made by avono AG. We are not affiliated with avono or the PlantUML project, and we make Onyx, one of the options on this page.',
    og: 'plantuml-data-center-to-cloud',
    ogShot: ONYX_SHOTS.migration,
    ogSub: 'Why migrated PlantUML macros show an error, how to find them, and how to get the diagrams back.',
    sections: [
      { id: 'what-happens', label: 'WHAT HAPPENS', h2: 'Why the diagrams disappear', blocks: [
        ['p', 'On Data Center, many teams draw PlantUML with <a href="https://marketplace.atlassian.com/apps/41025/plantuml-for-confluence" target="_blank" rel="noopener">PlantUML for Confluence</a> by avono, a free app. In December 2026 its Marketplace listing offers no Cloud version. Your pages move to Cloud with the macros in them, but nothing there can draw them, so each one shows "Error loading the extension!".', { html: true }],
        ['p', 'The macro keeps its PlantUML code inside the page. To see it, open the page in Cloud and choose ••• → Advanced details → View Storage Format.'],
        ['p', 'Data Center itself <a href="https://www.atlassian.com/licensing/data-center-end-of-life" target="_blank" rel="noopener">becomes read-only on 28 March 2029</a>, so there is time to do this carefully, page by page if you need to.', { html: true }],
      ] },
      { id: 'find', label: 'FIND YOUR PAGES', h2: 'List every page with a PlantUML macro', blocks: [
        ['p', 'avono\'s main macro is called plantuml, and Confluence can search for pages by macro. In Cloud, open this address with your own site\'s name in it:'],
        ['p', '<code>https://your-site.atlassian.net/wiki/search?cql=macro%3Dplantuml</code>', { html: true }],
        ['ul', [
          'The results show only pages you are allowed to see, so ask a Confluence admin to run it for the whole site',
          'The same app has other macros. Run the search again with plantumlrender, flowchart, flowchartrender, linkgraph and spacegraph in place of plantuml',
          'Run it again at the end: what it still finds is what you have left to do',
        ]],
        ['p', 'Still on Data Center? Atlassian\'s <a href="https://support.atlassian.com/migration/docs/assess-apps-with-the-confluence-cloud-migration-assistant/" target="_blank" rel="noopener">migration assistant</a> shows how many pages each app\'s macros appear on, under Assess your apps.', { html: true }],
      ] },
      { id: 'before', label: 'BEFORE YOU MOVE', h2: 'What to sort out while the old site still works', blocks: [
        ['p', 'Most sequence, class, activity, state and component diagrams move without changes. These need a look first, because Cloud apps often can\'t draw them:'],
        ['table', ['On your pages', 'What to do'], [
          ['Shared includes', 'A diagram that uses !include with an attachment or another page, such as !include ^common.iuml: copy the shared text into the diagram'],
          ['ditaa, dot, JCCKit', 'Save the picture from the old page, or redraw it as a PlantUML activity or component diagram. The same goes for the flowchart macro'],
          ['Page graphs', 'linkgraph and spacegraph draw your page structure and have no diagram code to move. Save a picture if you need a record'],
          ['Page links', 'Links such as [[SPACE:Page]] may not work in a Cloud app: replace them with the page\'s full Cloud address after the move'],
          ['Macro titles', 'A title set in the macro\'s settings may not move with the code: add a title line to the code instead'],
        ]],
        ['p', 'Take screenshots of your most complicated diagrams too. Data Center lays them out with Graphviz, and an app that uses another layout engine can place the boxes differently.'],
      ] },
      { id: 'options', label: 'OPTIONS', h2: 'Three ways to get the diagrams back', blocks: [
        ['table', ['Option', 'Good when', 'Keep in mind'], [
          ['Convert first', 'You are still on Data Center and can change pages there', 'You need an app that runs on both sides. Stratus Add-ons\' PlantUML app has a Data Center converter for avono\'s macros and a Cloud version'],
          ['Move first', 'You are on Cloud already, or don\'t want to touch the old site', 'You need a Cloud app that converts the macros. Pages show the error until they are converted, so convert the busiest ones first'],
          ['Keep pictures', 'Nobody will change the diagram again', 'Manual work, and the picture can\'t be edited or searched. Paste the code below it in an expand'],
        ]],
        ['p', 'Stratus describes the first route in its <a href="https://stratus-addons.atlassian.net/wiki/spaces/PDFC/pages/487751713/Converting+third+party+macros" target="_blank" rel="noopener">conversion guide</a>. For the second, <a href="https://marketplace.atlassian.com/search?query=plantuml&amp;product=confluence" target="_blank" rel="noopener">search the Marketplace for PlantUML</a>: several Cloud apps convert these macros, and some of them are free.', { html: true }],
      ] },
      { id: 'compare', label: 'CHOOSING AN APP', h2: 'What to check in a PlantUML app', blocks: [
        ['ul', [
          'How it converts: some apps do the whole site in one run, others, Onyx included, one page at a time. With hundreds of pages, that matters more than anything else here',
          'Where the diagram is drawn. Some apps send your code to a PlantUML server. The Privacy and Security tab of the listing says whether data leaves Atlassian, and the Runs on Atlassian badge is a good sign',
          'Whether it draws what you use: try a C4 diagram, a diagram with !include and your largest class diagram',
          'Whether Confluence search finds the words inside diagrams, and whether PDF and Word exports show the diagrams',
          'What happens to your pages if you stop paying',
          'What it costs for your number of users',
        ]],
      ] },
      { id: 'onyx', label: 'WITH ONYX', h2: 'Converting your pages with Onyx', blocks: [
        ['p', '<a href="/apps/onyx/">Onyx</a> is our PlantUML app. It runs the official PlantUML engine in your browser, so no diagram code leaves Atlassian. It is free for up to 10 users and paid above that, with a free trial.', { html: true }],
        ['p', 'Install Onyx, then on each page your search found, open ••• → Apps → Convert PlantUML to Onyx.'],
        ['ul', [
          'Onyx lists every plantuml macro and PlantUML code block on the page with a preview, including macros inside tables and panels',
          'Untick any you want to leave, then select Convert. The code stays as written, and the page history keeps the old version',
          'It lists but leaves alone ditaa, dot and JCCKit diagrams, and diagrams that include a file, a page or a web address. C4 and ArchiMate includes work',
          'It doesn\'t convert the app\'s other macros, such as flowchart, or settings such as title, border and alignment',
          'It converts one page at a time, and only pages: blog posts aren\'t supported yet',
          'You need permission to edit the page, and an active licence or trial',
        ]],
        figure(ONYX_SHOTS.migration),
        ['p', 'Converted diagrams are ready for PDF and Word exports straight away, and Confluence search finds the words inside them. If your licence ever ends, they stay visible and keep exporting.'],
        ['p', `<a class="btn btn-acc" href="${ONYX_LISTED.url}" target="_blank" rel="noopener">Onyx on the Atlassian Marketplace ↗</a>`, { html: true }],
      ] },
      { id: 'steps', label: 'CHECKLIST', h2: 'The move, step by step', blocks: [
        ['ul', [
          'Count your pages with PlantUML macros, and note which use includes, ditaa, dot or the flowchart macro',
          'Move one test space to Cloud first, and check that the code is still in its macros',
          'Pick an app, and convert a copy of your most complicated page',
          'Compare it with your screenshot, and check it in search and in a PDF export',
          'Convert the rest, starting with the pages people use most',
          'Run the search again, and deal with what is left by hand',
          'Keep the old site readable until the search finds nothing you still need',
        ]],
        ['p', 'Stuck on a diagram? <a href="/apps/support/">Write to us</a>, whichever option you choose.', { html: true }],
      ] },
    ],
  },
  {
    slug: 'support',
    name: 'Support',
    title: 'Support and Service Level Agreement for notechdebt Apps | notechdebt',
    description: 'How to get help with notechdebt\'s Atlassian Marketplace apps: requests accepted 24/7, first response within 4 hours for urgent issues.',
    one: 'Support for every notechdebt app on the Atlassian Marketplace. Requests are accepted 24/7, every day of the year, and answered by the architect who built the app.',
    sections: [
      { id: 'contact', label: 'CONTACT', h2: 'How to reach us', blocks: [
        ['p', `Email ${mail(SUPPORT_EMAIL)}. To get a fix fastest, include:`, { html: true }],
        ['ul', ['Which app, and a link to the page or work item where it happens', 'What you expected and what happened instead', 'Your browser, and whether it happens for other users too']],
        ['p', 'Support is in English. We never ask for your password or API tokens.'],
      ] },
      { id: 'sla', label: 'SERVICE LEVEL AGREEMENT', h2: 'Response times', blocks: [
        ['p', 'These times apply to every notechdebt app and run from when your request arrives, on any day including weekends and holidays.'],
        ['table', ['Priority', 'Meaning', 'First response within'], [
          ['Urgent', 'The app doesn\'t work for everyone on your site', '4 hours'],
          ['High', 'A feature is broken and there is no workaround', '12 hours'],
          ['Normal', 'A bug with a workaround, or a question', '24 hours'],
          ['Low', 'A feature request or a cosmetic issue', '3 days'],
        ]],
        ['p', 'A first response confirms the problem and the next step. Our apps run on Atlassian\'s cloud, so a fix reaches every customer at once.'],
      ] },
      { id: 'apps', label: 'WHAT\'S COVERED', h2: 'Apps covered', blocks: [
        ['p', 'Every app below, in its current release:'],
        ['apps', ['name', 'product', 'unlicensed']],
        ['p', 'Security issues are handled under the <a href="/apps/security/">security policy</a>, not this support process.', { html: true }],
      ] },
    ],
  },
  {
    slug: 'privacy',
    name: 'Privacy',
    title: 'Privacy Policy for notechdebt Apps | notechdebt',
    description: 'What data notechdebt\'s Atlassian Marketplace apps handle, app by app: your content stays in your Atlassian site, with no tracking and no cookies.',
    one: 'Our apps keep your content inside your Atlassian site, set no cookies and track nothing. Here is what each app handles, and the little data we receive ourselves.',
    sections: [
      { id: 'who', label: 'WHO WE ARE', h2: 'Who provides the apps', blocks: [
        ['p', `notechdebt, a company registered in Bulgaria ("we"), makes apps for the Atlassian Marketplace. This policy covers all of them. Contact: ${mail(SUPPORT_EMAIL)}.`, { html: true }],
      ] },
      { id: 'principles', label: 'PRINCIPLES', h2: 'How our apps treat your data', blocks: [
        ['ul', [
          'Your content stays in Atlassian\'s cloud with your site and follows your site\'s data residency settings',
          'No analytics, usage tracking or cookies, and nothing sold or shared',
          'We keep no copy of your content and do not view it; our technical logs hold only operational details such as timings and counts',
          'If an app ever needs to send data outside Atlassian, this page and the app\'s Marketplace listing will say so before it ships',
        ]],
      ] },
      { id: 'apps', label: 'APP BY APP', h2: 'What each app stores', blocks: [
        ['apps', ['name', 'stores', 'where', 'kept', 'outside']],
        ['p', 'If you uninstall an app, Atlassian\'s Forge data lifecycle applies to what it stored.'],
      ] },
      { id: 'receive', label: 'LICENSING AND SUPPORT', h2: 'Data we do receive', blocks: [
        ['p', 'As a Marketplace partner we receive licence information from Atlassian, such as your organization\'s name and the names and email addresses of its technical and billing contacts. If you contact our support, we receive what you send us, such as your name, email address and message. We use this only to manage licences and answer you, keep it for as long as needed for those purposes, and never sell it.'],
        ['p', 'Atlassian hosts its products, the Forge platform and the Marketplace; its own privacy policy covers its processing.'],
      ] },
      { id: 'rights', label: 'YOUR RIGHTS', h2: 'Your rights', blocks: [
        ['p', `Under the GDPR you can ask to access, correct or delete personal data we hold about you, or object to its use. Write to ${mail(SUPPORT_EMAIL)}. You can also complain to the Bulgarian Commission for Personal Data Protection. We will post changes to this policy here with a new date.`, { html: true }],
      ] },
    ],
  },
  {
    slug: 'security',
    name: 'Security',
    title: 'Security Policy for notechdebt Apps | notechdebt',
    description: 'How notechdebt\'s Atlassian Marketplace apps are secured: built on Atlassian Forge, least privilege, vulnerability reporting and fix times.',
    one: 'Our apps are built on Atlassian Forge and, wherever possible, run entirely on Atlassian\'s own infrastructure. Here is how they are protected, and how to report a problem.',
    sections: [
      { id: 'design', label: 'DESIGN', h2: 'How our apps are built', blocks: [
        ['ul', [
          'Built on Atlassian Forge; encryption in transit and at rest, tenant isolation and hosting security come from the platform',
          'Least privilege: each app requests only the permissions it needs, listed below',
          'User interfaces run under Atlassian\'s Content-Security-Policy, which blocks inline and injected scripts',
          'Actions on your content are checked against the current user\'s Confluence or Jira permissions',
        ]],
      ] },
      { id: 'apps', label: 'APP BY APP', h2: 'Platform and permissions', blocks: [
        ['apps', ['name', 'platform', 'permissions', 'outside']],
      ] },
      { id: 'development', label: 'DEVELOPMENT', h2: 'Secure development', blocks: [
        ['p', 'Every release passes unit tests, browser tests and a dependency vulnerability check before deployment. Releases with known critical or high-severity dependency issues are not shipped. Multi-factor authentication protects the source code, Atlassian and email accounts.'],
      ] },
      { id: 'report', label: 'REPORTING', h2: 'Report a vulnerability', blocks: [
        ['p', `Email ${mail(SECURITY_EMAIL)} with the app and the steps to reproduce. We acknowledge reports within 2 business days, and also accept reports that reach us through Atlassian's Marketplace security process.`, { html: true }],
        ['table', ['Severity (CVSS)', 'Fixed within'], [
          ['Critical (9.0 and above)', '10 days'],
          ['High (7.0–8.9)', '4 weeks'],
          ['Medium (4.0–6.9)', '12 weeks'],
          ['Low (below 4.0)', '25 weeks'],
        ]],
        ['p', 'Times run from when a report is confirmed.'],
      ] },
      { id: 'incidents', label: 'INCIDENTS', h2: 'If something goes wrong', blocks: [
        ['p', 'If a security incident affects customer data, we notify Atlassian and affected customers promptly, and publish what happened and what we changed.'],
      ] },
    ],
  },
];

// Drop what from() or OPAL_LIVE left out, then number each page's sections: 01 · GET STARTED, 02 · EDITOR, …
const kept = (xs) => xs.filter((x) => x != null);
export const pages = kept(pagesSource).map((pg) => ({
  ...pg,
  sections: kept(pg.sections).map((sec, i) => ({
    ...sec,
    label: `${String(i + 1).padStart(2, '0')} · ${sec.label}`,
    blocks: kept(sec.blocks).map(([kind, a, b]) =>
      kind === 'ul' ? [kind, kept(a), b] : kind === 'table' ? [kind, a, kept(b)] : b === undefined ? [kind, a] : [kind, a, b]),
  })),
}));
