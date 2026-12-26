# Abis portfolio
## Run
Install Node.js 20+, then `npm install` and `npm run dev` (opens at http://localhost:5173).
## Personalise
- Edit `src/data.js`: links, projects, skills, timeline, text.
- Resume: add `public/resume.pdf`, set `resume:'/resume.pdf'`.
- Screenshots: put them in `public/`, set `image:'/shot.png'`.
- Contact form: copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to a URL that accepts a JSON POST (e.g. a Formspree form or your Express route). Without it, the form opens the visitor's email app if `email` is set.
## Deploy
Vercel or Netlify: import the GitHub repo, build command `npm run build`, output folder `dist`, add the env variable.
After deploying, change `og:image` in `index.html` to the full URL.
