# Siddiki Lab website

Website of the Genomics Research Group (Prof. AMAM Zonaed Siddiki), CVASU, Chattogram. Live at https://www.siddikilab.com

Built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Edit content
All text lives in `site/src/data/`:
- `lab.ts`: about text, team members, PI profile, highlights, news, acknowledgements
- `projects.json`: the 12 research projects
- `publications.json`: publications
- `cv.json`: alumni, current students, workshops

Photos are in `site/public/images/`. Push to `main` and the site rebuilds automatically (about 1–2 minutes).

## Run locally
```
cd site
npm install
npm run dev
```
Open http://localhost:4321

## Contact form
Uses [Web3Forms](https://web3forms.com). Put the access key in `site/.env` as `PUBLIC_WEB3FORMS_KEY=...` for local use,
and in the GitHub repo under Settings → Secrets and variables → Actions as `PUBLIC_WEB3FORMS_KEY`.
