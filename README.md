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
Uses [Web3Forms](https://web3forms.com). Messages go to the inbox linked to the access key `formKey` in `site/src/data/lab.ts`.
To send messages to a different inbox, create a new form on Web3Forms with that email and replace the key.
