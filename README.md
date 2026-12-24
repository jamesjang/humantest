See SETUP.md for v2.0 accounts. Earlier version notes below describe guest mode.

# HumanTest Labs

A responsive React 18 / Vite website for seven recreational human performance challenges. No backend, account, or API key required.

## Run locally

Install Node.js 20 or 22, then from this directory:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build:

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static web host. Prerendered clean routes avoid catch-all server rewrites. HTTPS is recommended. Use a normal browser for audio playback; audio starts after a user gesture.

## Project structure

- `src/main.js` — React 18 application entry point
- `src/App.js` — React components, game rules, routes, audio generation, scoring and local history
- `src/styles.css` — responsive visual design and game layouts
- `index.html` — minimal Vite mount point

All interactive views are React components. The source uses `React.createElement` rather than JSX. The browser's Web Audio API produces sine tones; no prerecorded sounds or external assets are required.

## Challenges

| Test | Mechanics | Score |
|---|---|---|
| Color Vision | 15 rounds; grids 3×3 through 7×7, shrinking hue offsets | Correct / 15 |
| Hearing Age | 14 pitches from 1 to 20 kHz; selectable audio channels | Consecutive audible levels / 14 |
| Sound Sensitivity | 8 levels, −24 to −66 dBFS at 1 kHz; selectable audio channels | Consecutive audible levels / 8 |
| Reaction Time | Five valid reaction attempts; false starts retried | Clamp(100 − (median ms − 150)/5) |
| Visual Memory | Ten patterns; 3 to 12 highlighted tiles | Perfect rounds / 10 |
| Time Perception | Five targets: 3, 5, 7, 10 and 12 seconds | Clamp(100 × (1 − mean relative absolute error)) |
| Peripheral Vision | 12 rounds, 2–5 simultaneous dots across 16 positions; 650–180 ms | Clamp(100 × (correct dots − false selections) / 42) |

Percentages above are scaled to 0–100 and rounded. The dashboard overall score averages the seven best game scores only after every test is complete. It is not a statistical population benchmark. Up to 500 attempts are retained in localStorage; audio-channel results are recorded but the overall best for a test can come from any channel. There is no cross-device synchronization or leaderboard.

## New in v1.1: personalized lab notes

Every results page includes a game-defined performance band, raw-measurement interpretation, a science fact, tailored next step, practical advice, limits and expandable source links. These bands are not population norms. Tested all seven result types with high, medium and low sample inputs at mobile viewport width, and completed a full 15-round color game to verify results integration.

## New in v1.2: multi-dot peripheral challenge

42 targets across 12 rounds, with 16 possible positions. Users can toggle selections, skip uncertain targets, and submit. Results include misses, false selections, perfect rounds, and per-round breakdowns. Earlier single-dot results remain in history but are excluded from current personal bests and the overall score.

## Safety and interpretation

Color Vision measures shade discrimination, not clinical color blindness. Hearing Age reports the highest consecutive detected pitch without assigning a numerical biological age; hearing depends on hardware and other factors. Sound Sensitivity uses digital signal levels (dBFS), not calibrated sound pressure or clinical hearing thresholds. Do not increase headphone volume to chase quiet/high-frequency tones. Peripheral Vision does not measure visual fields or enforce fixation. Use these games recreationally, not to make health decisions.

## Verification notes

The environment used to prepare this source could not reach the npm registry. The normal React 18/Vite dependency installation and production build must be run locally. A separate offline preview was generated with a locally available React 16 runtime for browser smoke testing; the npm project uses React 18. Physical-device audio, absolute timing precision, and real-world clinical validity have not been verified.

## SEO launch (v1.3)

The production build runs Vite and then React server rendering to write static HTML for each clean URL. Each test includes its visible instructions, scoring method, science, limitations, references and related links in the HTML before JavaScript runs. React takes over on load. Personal dashboard is noindex and excluded from sitemap. Legacy hash links are converted to clean paths on load.

`SITE_URL` defaults to the proposed, unverified `https://humantest.io`. Set it to the actual registered canonical HTTPS origin before building. On Vercel add SITE_URL as a production environment variable, use build command `npm run build`, output directory `dist` and Vite framework preset. Do NOT add a catch-all SPA rewrite: each route has its own index.html and unknown URLs should return 404. Verify trailing slash handling and canonical redirects at the host. Submit /sitemap.xml via Google Search Console only after domain verification. Disable indexing of preview deployments using host protection or X-Robots-Tag: noindex.

Before launch verify npm install/build, all direct URLs and browser back/forward, page source with JS disabled, canonical host and redirects, sitemap/robots, actual iPhone audio and storage, Lighthouse mobile performance, and Search Console URL Inspection. No domain purchased or hosting configured by this package. Source references and health-related claims should be reviewed before release. No fabricated percentiles or medical claims. Existing browser storage is origin-specific and will not transfer to a new domain.

## v1.4: Human Profile and sharing

After completing seven current tests, visit /human-profile/ via the dashboard or navigation. The profile uses equal-weight personal best game scores, a playful title, a seven-axis radar chart, and highest/lowest game scores. Save the exported PNG (1080×1350 feed or 1080×1920 story), use Web Share on supported devices or copy a read-only link. A versioned URL fragment contains only seven integer game scores; links are unverified, revocable only by not sharing them further, and not clinical assessments. Other people's scores are not saved to your personal history. Profile and dashboard are noindex.

## Vercel deployment

Import a Git repository containing this source project into Vercel (Vite preset, npm ci, npm run build, dist). vercel.json sets these fields and trailingSlash:true; do not add a catch-all rewrite. Or extract the source project on a computer with Node and run npx vercel from its root. No backend or API key is necessary. Vercel test deployments are noindex until SITE_URL is configured explicitly for production. When you have connected an owned canonical HTTPS domain in Vercel, set SITE_URL to that origin in production environment variables and redeploy. Preview deployments remain noindex and do not publish sitemap entries. Vercel system environment variables supply the trial origin when exposed. The compiled static test package is intentionally noindex and must be rebuilt from source before a public SEO launch. The Hero/profile sharing uses the live browser origin.

The Pressable adapter is not included in this Vercel release.

## v1.5: Individual test sharing and automatic hearing progression

Each completed test offers Share result, Copy link, and a 1080×1350 PNG scorecard. The dashboard also exposes Share for recent attempts using current scoring. Opening /shared-result/#v1.… displays a read-only score snapshot and a challenge link to the matching test; it never adds the shared result to the recipient's history. The link encodes only the game identity, score, main measurement and (where applicable) channel or false selection count. Links are not authenticated; they can be copied or edited by anyone and should not be treated as verified results. No server or account is required. Social platforms may display a generic HumanTest link preview rather than the individual score; share the PNG for an image containing the score.

Hearing Age now starts its tone sequence with a single user gesture. Tap "I can hear it" during the tone or within three seconds after it ends; the next pitch plays automatically. Two missed responses at the same pitch end the run, scoring the consecutive confirmed pitches out of 14. Later pitches are marked not tested. Pausing, hiding the page or an audio interruption cancels the current tone and response timer; the user must resume. A missed response is not proof of inaudibility, and the game does not estimate biological hearing age. Sound Sensitivity retains its existing manual controls.

The v1.5 production build uses React 18 and Vite and includes the prerendered, noindex shared-result route. Existing test URLs, local score storage and Human Profile links remain compatible.
