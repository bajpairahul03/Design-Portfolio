# Rahul Bajpai: Design Portfolio

A cinematic, scroll-led product-design portfolio. Built with React 19, Vite, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText), Lenis smooth scrolling, a ThreeUI Community canvas, Lucide icons, and a self-hosted Mona Sans variable font.

## Run

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

## Check And Export

```sh
npm run check
npm run build
```

`check` type-checks the React app, syntax-checks the legacy scripts, and runs the route and journey tests. The build produces a self-contained [dist/index.html](dist/index.html) that embeds its JavaScript, CSS, fonts, and images and opens directly from disk. The CV ships beside it as `dist/Rahul_Bajpai_Resume.pdf` and `dist/Rahul_Bajpai_Resume.docx`.

## Resume (CV)

The CV is a one-page, ATS-friendly document in PDF and Word. Its words live in one place, [scripts/resume-content.mjs](scripts/resume-content.mjs): name, title, location and availability, contact links, summary, skills, experience and education.

1. Edit `scripts/resume-content.mjs`.
2. Run `npm run resume`. [scripts/build-resume.mjs](scripts/build-resume.mjs) writes [scripts/resume.html](scripts/resume.html), prints it to `public/Rahul_Bajpai_Resume.pdf` with headless Chrome or Edge (set `CHROME_PATH` if neither is in its usual place), and writes `public/Rahul_Bajpai_Resume.docx` with the `docx` package.
3. Check that both files still fit on one page, then commit them.

`scripts/resume.html` is generated, so edit the content file rather than the HTML. The site's Resume page and the homepage Experience section read the same experience and skills through `src/surfaces.js`, so the page and the downloads always match; only the Resume page's summary paragraph in [src/app/pages/resume.tsx](src/app/pages/resume.tsx) is kept in step by hand.

To keep the CV readable by applicant tracking systems: one column, standard section names (Summary, Skills, Experience, Education), plain text with no icons, tables or text boxes, and contact details in the body rather than a header.

### Job profiles

The LinkedIn profile (linkedin.com/in/rahulbajpai-uxdesigner) mirrors the CV and the case studies: the headline, the About section, experience titles, dates and bullets, projects (DesignO, DesignO Admin, BlockBolt) with case study links, the Featured portfolio link, and skills. When the CV or a case study changes, update the profile to match, in these places:

- Experience and projects: the same titles, dates and bullets as `scripts/resume-content.mjs`, with each project's `#work/<id>` link.
- Easy Apply CV: upload the new `public/Rahul_Bajpai_Resume.pdf` in LinkedIn Jobs > Application settings.
- Open to work: job titles, locations, notice period and expected salary (visible to recruiters only).

Keep "Notify network" off when editing roles, so changes don't create a post. Naukri is still to be updated the same way.

### Job applications

Everything used to fill application forms lives in `job-search.local.md`, which is git-ignored and stays on this machine because it holds the address, date of birth and salary. It has the personal details, preferences (CTC, notice period, locations), education with marks, work history, Workday field values, answers to common questions, the portal accounts in use and a tracker of every application sent. Add each new application and any new answer to it after submitting.

## Case Studies

Each case study is an entry in [src/app/lib/projects.ts](src/app/lib/projects.ts), with its screens in `src/assets/work/` as WebP. The featured order on the homepage, the Work page and each study's Next project link follows the order of that array; entries marked `earlier: true` appear only on the Work page. The current order is DesignO (editor), DesignO Admin, BlockBolt Merchant Dashboard and BlockBolt Wallet, followed by the earlier Blockbolt & PocketPay social work and Linq50.

To add one, add its id to `projectIds` in [src/app/lib/routes.js](src/app/lib/routes.js) and to `ProjectId` in `routes.d.ts`, then add the entry to `projects.ts`. A decision with `compare: true` and exactly two shots (before, then after, at the same size) renders as a draggable before/after slider; two or three other shots sit side by side.

## Password-Protected Case Study

A case study can ship encrypted. Its readable source is `src/protected/<id>/` (`case-study.json` plus its screens). That folder and `.env.local` are git-ignored and stay on this machine.

1. Add the password to `.env.local`: `CASE_STUDY_PASSWORD=your-long-passphrase`. Use 12+ characters; a few random words work well.
2. Run `npm run seal`. It encrypts the case studies with AES-256-GCM, using a key derived from the password with PBKDF2-SHA256 (600,000 iterations), into `src/app/lib/sealed-case-studies.json`.
3. Commit that sealed file. Run `npm run seal` again after editing `src/protected/` or changing the password. The production build stops if the seal is missing.

## Deploy

The site deploys to Vercel ([vercel.json](vercel.json)): each push to `main` runs `npm ci` and `npm run build:pages` and publishes `dist`.

### GitHub Pages

`npm run build:pages` is the hosted build. It keeps JavaScript, CSS, fonts and images as separate hashed files, so images load as they near the viewport. Routes use the hash and asset URLs are relative, so the site works at `https://bajpairahul03.github.io/Design-Portfolio/`.

1. In Settings > Pages, set Source to GitHub Actions.
2. Push to `main`. [The workflow](.github/workflows/deploy-pages.yml) runs `npm run build:pages` and publishes `dist`. To redeploy without a new commit, use Actions > Deploy to GitHub Pages > Run workflow.

The site is open to search engines: `index.html` sets `robots` to `index, follow` and carries structured data and link-preview tags.

## Edit

- [index.html](index.html) and [src/app/main.tsx](src/app/main.tsx): entry point, theme bootstrap, fonts, and styles.
- [src/app/App.tsx](src/app/App.tsx): hash routes, history and scroll restoration, Lenis, curtain transitions, focus, and Escape handling.
- [src/app/sections](src/app/sections): homepage sections (hero, approach, selected work, experience, interests).
- [src/app/pages](src/app/pages): Work, project, About, and Resume pages.
- [src/app/components](src/app/components): header, contact footer, curtain, magnetic control, and page title.
- [src/app/lib/content.ts](src/app/lib/content.ts): contact details, photos, and the shared project, resume, and story data.
- [src/app/lib/projects.ts](src/app/lib/projects.ts): case studies (see Case Studies above).
- [src/app/lib/routes.js](src/app/lib/routes.js) and [routes.test.js](src/app/lib/routes.test.js): allowlisted route parsing.
- [src/app/styles.css](src/app/styles.css): Tailwind v4 theme tokens, light and dark palettes, and section CSS.
- [src/stories.js](src/stories.js): About page story, approach steps and career text.
- [src/surfaces.js](src/surfaces.js): resume sections and skills for the site, read from `scripts/resume-content.mjs`.
- [scripts/resume-content.mjs](scripts/resume-content.mjs): the CV's content (see Resume above).
