# SEO and launch plan

Working notes for launching and growing the site. Not published (excluded in `_config.yml`).

Technical SEO readiness is not the same as search performance. Nothing here guarantees
rankings or traffic; it makes the site crawlable, clear and measurable so results can be
tracked and improved. No search volumes or difficulty scores are given because none have
been measured — check them in Google Search Console after launch (real queries) or a
keyword tool before investing in new pages.

## 1. Keyword-to-page map

One primary theme per page, so pages don't compete with each other.
Home and portfolio rows updated 2026-10-27 — reasons and evidence in `SEO-AUDIT-2026-10-27.md`.

| Page | Search intent | Primary theme | Secondary themes | Title | CTA |
|---|---|---|---|---|---|
| `/` | Commercial: hire someone | Unity VR developer for hire | Unity VR developer, Unity XR developer, remote Unity developer, Unity VR freelance developer, Unity VR development services, VR prototypes, technical consulting | Unity VR Developer for Hire \| VR Training & Meta Quest 3 Apps | Discuss your VR project (form) |
| `/services/vr-training-simulation.html` | Commercial: buy a training sim | VR training simulation development | VR simulation developer for industrial training, VR training simulator developer, enterprise / multi-user VR training | VR Training Simulation Development in Unity \| Muhammad Mustakeem | Discuss your training simulation |
| `/services/meta-quest-development.html` | Commercial: build a Quest app | Meta Quest app development | Meta Quest developer, mixed reality application development, Quest passthrough apps, Revit to VR walkthrough, OpenXR | Meta Quest App Development: VR & Mixed Reality \| Muhammad Mustakeem | Discuss your Quest app |
| `/services/unity-vr-optimization.html` | Commercial: fix performance | Unity VR optimization | Quest performance optimization, Unity VR frame rate, PC VR to Quest | Unity VR Optimization Services for Meta Quest \| Muhammad Mustakeem | Get your VR project optimized |
| `/portfolio.html` | Navigational / evaluation | Unity developer portfolio | Unity VR developer portfolio, Muhammad Mustakeem, VR projects, experience | Unity Developer Portfolio: VR & XR Projects \| Muhammad Mustakeem | Discuss your VR project |
| `/de/` | Commercial: hire someone (Germany, Austria, Switzerland) | Unity-Entwickler VR-Training | VR-Trainingssimulation, VR-Schulung, Meta-Quest-App entwickeln lassen, Unity Freelancer VR, Unity-VR-Optimierung | Freelance Unity-VR-Entwickler: VR-Training & Meta-Quest-3-Apps | VR-Projekt besprechen (form) |
| `/fr/` | Commercial: hire someone (France, Belgium, Switzerland) | Développeur Unity freelance VR | simulation de formation en réalité virtuelle, formation VR, application Meta Quest, développeur réalité virtuelle | Développeur Unity VR freelance : formation VR et Meta Quest 3 | Parler de votre projet VR (form) |
| `/work/vr-plane-marshalling-trainer` | Evaluation / project-specific | Aviation VR training case study | VR plane marshalling simulator, aircraft marshalling VR training | Aviation VR Training Case Study: Plane Marshalling Trainer | Discuss your VR trainer |
| `/work/warehouse-management-vr-simulator` | Evaluation / project-specific | Warehouse VR training simulator | warehouse VR training, logistics VR simulator | Warehouse VR Training Simulator in Unity: Case Study | Discuss your VR trainer |
| `/guides/vr-training-simulation-cost` | Commercial: budgeting a VR trainer | VR training simulation cost | VR training cost, Meta Quest app development cost, VR simulation price, Unity VR developer rates | How Much Does a VR Training Simulation Cost? 2026 Price Guide | Get a quote (form) |
| `/guides/revit-to-unity-vr-walkthrough` | Informational + commercial: architecture firms | Revit to Unity VR | Revit to VR walkthrough, Revit to Meta Quest, architectural VR walkthrough Unity | Revit to Unity VR: Building a Meta Quest Walkthrough | Discuss your walkthrough (form) |
| `/guides/port-pc-vr-to-meta-quest` | Informational + commercial: teams porting | Port PC VR to Quest | SteamVR to Quest, HDRP to URP Quest, PC VR to standalone | How to Port a PC VR Unity Project to Meta Quest | Discuss your port (form) |
| `/guides/unity-vr-performance-optimization` | Informational: how to fix it yourself | How to optimize VR performance in Unity | Unity VR optimization Quest, Quest frame budget, CPU vs GPU bound Unity VR | How to Optimize VR Performance in Unity for Meta Quest | Get a performance audit (form) |

Case studies added 2026-11-17: facts only from `data/projects.json`, client unnamed, no media. Add measured results, screenshots or video only with the client's permission.

Deliberately **not** separate pages yet:

- **Mixed reality** — covered as a section of the Meta Quest page (`#mixed-reality`). Give it
  its own page only once there is at least one published MR project to show.
- **VR prototypes / technical consulting** — a home page service card and FAQ. A page makes
  sense once there are examples of prototype or review work to describe.
- **Country pages** (USA, UK, Germany, UAE, Saudi Arabia) — would repeat the same content with
  a different country name (doorway pages). USA, UK and UAE are served by the English pages;
  remote collaboration and time-zone facts are on the home page.
- **Translated pages (added 2026-11-02):** `/de/` and `/fr/` are the home page in German and
  French, linked to `/` with `hreflang` (en, de, fr, x-default) in each `<head>` and in
  `sitemap.xml`. Keep the three blocks identical; a new language means adding it to all of
  them. Reviews stay in their original English (they are quotes); the service, portfolio and
  project pages are English only and are labelled "(Englisch)" / "(en anglais)" where linked.
  The form sends English option values plus `language: de|fr`, so briefs arrive comparable.
  Their FAQ says enquiries are welcome in German/French but project communication is in
  English — change it if that's no longer true. **Have a native speaker proofread both pages**
  (written by Claude, not reviewed). Arabic (UAE/Saudi) is deferred: Gulf B2B buyers mostly
  search in English, and it needs a right-to-left layout.

## 2. Case studies: evidence and what's missing

No static case-study pages have been published: the project data has a short description,
role and one-line challenge/outcome per project, which is not enough for an original case
study, and publication permission is unconfirmed. `project.html?slug=…` pages are
`noindex` until each strong project has its own page.

| Project | In the data now | Missing for a case study | Permission |
|---|---|---|---|
| Warehouse Management VR Simulator | Goal, role, task system with scoring, multiplayer-ready structure, GPU instancing + occlusion culling, demo video | Client/context, headset, team size, testing done, measured results (e.g. frame time before/after), screenshots | **Check** — likely client or IDRAK AI work; the video has a Fiverr watermark |
| VR Plane Marshalling Trainer | Goal, role, gesture recognition, signal validation, guided flow, "stable 90 FPS" claim, video | How gestures are tracked (hands/controllers), validation with real marshallers, how 90 FPS was measured, screenshots | **Check** — aviation work at IDRAK AI |
| Workers Posture Correction System | Goal, role, joint tracking, posture analysis, live cues, session report, video | Tracking hardware, how posture rules were defined/validated, outcomes, screenshots | **Check** |
| HomeDecor | Revit model to Unity on Quest 2, video | Whether it is VR or **mixed reality** (you called it "mixed reality home design"; the data says VR walkthrough), client, features, screenshots | **Check** |
| Wardrobe Management VR | Role, physics grab, 3D UI, persistence, video | Client/context, headset, results | **Check** |
| VR Bus Driving Simulation | One-line description, video | Role, features, challenge, outcome | **Check** |

**To turn a project into a case study, provide:** 1) objective and context (client can be
anonymised, e.g. "a European logistics company"); 2) your role and what you personally
built; 3) the hardest technical problems; 4) tools and implementation; 5) how it was tested
and optimized; 6) verified outcomes — only real numbers; 7) 3–5 screenshots and a 30–60 s
clip; 8) written permission to publish. Each becomes `/work/<slug>.html` with its own title,
canonical, sitemap entry and a link from the matching service page.

### Demo video permissions (reviewed 2026-11-17)

All 15 Google Drive demo videos open for anyone with the link (checked without signing in).
That only means they are reachable — it is **not** permission to use them commercially.
Nothing has been removed. Owner confirms each row before the next deploy that keeps it.

**DO NOT MARKET** = employer- or client-owned (or likely so). Until written permission is confirmed, do not use
these videos, or the projects behind them, in outreach, LinkedIn/Fiverr posts, ads, proposals or new pages.
They are still embedded on the site today because nothing is removed without the owner's approval; decide
per row whether to keep, replace with a text-only description, or remove. The two case studies describe
IDRAK AI work without naming the client — also hold external promotion of them until IDRAK AI agrees.

| Project (Drive file name) | Shown on | Likely owner (from the data) | Permission |
|---|---|---|---|
| VR Plane Marshalling Trainer (PlaneMarshalling_VR.mp4) | Home EN/DE/FR, portfolio, training + optimization pages | **Employer** — IDRAK AI aviation work | **DO NOT MARKET** — needs permission |
| Warehouse Management VR Simulator (WareHouseManagement_VR.mp4) | Home EN/DE/FR, portfolio, training + optimization pages | **Employer** — IDRAK AI warehouse work; earlier notes say the video has a Fiverr watermark, which conflicts | **DO NOT MARKET** — needs permission |
| Workers Posture Correction System (VR_Posture.mp4) | Home EN/DE/FR, portfolio, training page | **Employer or client** — enterprise training | **DO NOT MARKET** — needs permission |
| HomeDecor (HomeDecor.mp4) | Portfolio, Meta Quest + optimization pages | **Client** — commercial app (CMS, cloud delivery) | **DO NOT MARKET** — needs permission |
| Wardrobe Management VR (WardrobeManager _VR.mp4) | Portfolio, Meta Quest page | Client (unknown) | **DO NOT MARKET** — needs permission |
| LabWalkthrough (Lab.mp4) | Portfolio, Meta Quest page | Client (unknown) — real office/lab building | **DO NOT MARKET** — needs permission |
| RoomDecor (RoomDecor.mp4) | Portfolio | Client (unknown) — Revit model | **DO NOT MARKET** — needs permission |
| Hotel Room Visualization VR (VideoProject_1.mp4) | Portfolio | Client (unknown) — architectural visualization | **DO NOT MARKET** — needs permission |
| VR Bus Driving Simulation (BusDriving - Made with Clipchamp.mp4) | Portfolio, training page | Client (unknown) — driver training | **DO NOT MARKET** — needs permission |
| Event Management Simulation (VR Event Manager.mp4) | Portfolio | Client (unknown) | **DO NOT MARKET** — needs permission |
| VR Interaction System (EscapeRoom_VR_Audio) | Portfolio, Meta Quest page | Possibly own framework; file name suggests an escape-room project | Needs confirmation |
| Pyramids (Pyramids.mp4) | Portfolio | Possibly own | Needs confirmation |
| VR Plane Simulation (VR_AirPlane_Prototype.mp4) | Portfolio | Possibly own prototype | Needs confirmation |
| KnockDown VR + VR KnockDown Popup (KnockDown - VR_Shooting.mp4) | Portfolio (one video, two project entries) | Possibly own prototype | Needs confirmation |
| EcoQuest (EcoQuest - PC_Game.mp4) | Portfolio | Own (solo developer); file name says PC game, card says mobile | Needs confirmation |

## 3. Article ideas (only with your real experience)

Write these only when you can add first-hand detail; one strong article beats ten generic ones.

1. **How to scope a VR training simulation** — the inputs you ask clients for (see the
   "What to send for a quote" list), how you split milestones, what changes cost.
2. **Meta Quest app or PC VR simulation?** — trade-offs you've hit: performance headroom,
   deployment, cost of headsets, fidelity.
3. **Optimizing Unity VR for standalone headsets** — what you actually did on the warehouse
   and marshalling projects, with before/after numbers if you have them.
4. **Testing and deploying VR training** — on-device testing, subject-expert validation,
   distributing builds to a fleet of headsets.

## 4. Facts and claims to confirm before launch

Resolved 2026-11-17 (before the next deploy):
- "90 FPS on Quest 2": no profiling data or project document found — removed from every page and the data.
- "Published" hyper-casual games and EcoQuest: no store links — wording changed to "developed"/"built".
- Posture system: "reducing injury risk" replaced by what it does.
- Hidden achievements (500K+ downloads, 4.5+ ratings, 40% lag, 30% retention) and certifications (no credential
  links): deleted from `data/projects.json`, which is publicly served. Re-add only with proof.
- "10+ VR projects with demo videos": only 8 VR/MR projects have a documented role in the data (KnockDown VR and
  VR KnockDown Popup are one video), and the videos still need permission — replaced on EN/DE/FR home pages by
  "MR · Meta Quest 3 mixed reality".
- "4+ years": supported by the experience history (May 2022 onwards, about 52 months).

Earlier list:

- "Senior Unity Developer at IDRAK AI", June 2023 – present; "4+ years" in Unity
- "90 FPS on Quest 2" (experience entry, marshalling project, optimization page)
- The 8 client reviews are real; which platform they came from
- Mixed reality: which MR features you have shipped (passthrough, scene, anchors) — the site
  now offers MR on Quest without naming a specific MR project
- HomeDecor: VR or mixed reality
- Copy on the service pages: "who it's for", testing/deployment and quote checklists
- Budget ranges in the form
- "Published hyper-casual mobile games with Unity Ads"
- Certifications (hidden) — restore only with credential links
- Achievements (hidden: 500K+ downloads, ratings, 40% / 30% figures) — restore only with store
  links or other proof

## 5. Account-dependent tasks (only you can do these)

| Task | Where | Then |
|---|---|---|
| Create a form endpoint (e.g. Formspree, free tier) | formspree.io | Put the URL in `contact.formEndpoint` in `data/projects.json` |
| Choose analytics: Plausible (cookieless) or GA4 (needs consent for EU visitors) | plausible.io / analytics.google.com | Put the domain or `G-…` ID in `analytics` in `assets/js/config.js` |
| Verify Search Console (URL-prefix property `https://mustakeem.pages.dev/`) | search.google.com/search-console | Paste the `google-site-verification` meta tag where the comment is in `index.html` |
| Optional: WhatsApp number, booking link, review profile | — | `whatsapp`, `bookingUrl`, `reviewsUrl` in `data/projects.json` |
| Résumé PDF | — | `assets/resume/…pdf` and `site.resumeUrl` |
| Permission to publish client / employer projects | Your clients / IDRAK AI | Hide any project you can't show (`"listed": false`) |

Events sent once analytics is on: `generate_lead` (form endpoint accepted the brief — the
only real lead event), `lead_brief_prepared` and `lead_email_app_opened` / `lead_brief_copied`
(intent, no endpoint), `lead_error`, `email_click`, `linkedin_click`, `whatsapp_click`,
`booking_click`, `video_play`, `cta_*` (button clicks, not leads). In Plausible, add the
events you care about as Goals; in GA4, mark `generate_lead` as a key event.

## 6. Launch checklist

**Can be done locally (done unless noted)**
- [x] One H1, unique title and description on every indexable page
- [x] Canonical URLs on the production domain (`https://mustakeem.pages.dev/…`)
- [x] Sitemap lists only the 5 indexable pages; robots.txt points to it
- [x] `noindex` on `project.html`, `videos.html`, `edit.html`, `404.html`
- [x] No broken internal links or missing assets
- [x] Social preview image and tags on all indexable pages
- [ ] Confirm every claim in section 4
- [ ] Run `python tools/prerender.py` after any JSON change
- [ ] Commit; untrack IDE files: `git rm -r --cached .vs .DS_Store assets/.DS_Store`

**Needs the live site or accounts**
- [ ] Push to `main`; wait for the GitHub Pages build; open the site over HTTPS
- [ ] Check removed URLs return the custom 404 (e.g. `/portfolio-details.html`, `/projects/titan-drift-vr.html`)
- [ ] Verify Search Console; submit `https://mustakeem.pages.dev/sitemap.xml`
- [ ] URL Inspection → "Test live URL" for `/` and the 3 service pages; request indexing
- [ ] Send a real test brief through the form; confirm the email arrives and the reply-to is correct
- [ ] Analytics real-time view shows a visit and a `generate_lead` from the test brief
- [ ] Test on a real phone (iOS Safari and Android Chrome) and a desktop browser
- [ ] Share the home page on LinkedIn and check the preview card
- [ ] Update LinkedIn, Upwork/Fiverr and GitHub profiles to link to the site

## 7. After launch

**Days 1–30 — get indexed, measure**
- Check Search Console Pages report weekly: are the 5 sitemap URLs indexed? Fix anything excluded.
- Watch Core Web Vitals (it needs real visits; small sites may show "not enough data").
- Note every inquiry: source, country, service, budget, qualified yes/no.
- Publish the first case study once you have the facts and permission (section 2).

**Days 31–60 — content from evidence**
- Two or three case studies linked from the matching service pages; add them to the sitemap.
- One article from section 3, written from your own project experience.
- Look at Search Console queries: which pages get impressions for which searches? Adjust
  titles and intros to match how people actually search — without stuffing.

**Days 61–90 — compound**
- Ask satisfied clients for a review on the platform you use, and link it (`reviewsUrl`).
- Earn links: LinkedIn posts with demo clips, Unity / XR community posts, GitHub READMEs
  for any open-source tools, client sites if they'll credit you.
- Consider a custom domain (e.g. `yourname.dev`) and matching email; set it up with a 301
  from github.io and update canonicals and the sitemap at the same time.
- If a market responds (e.g. German or Gulf inquiries), consider a real translated page
  with `hreflang` — only with genuinely translated, reviewed content.
