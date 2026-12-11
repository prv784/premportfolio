# Run and deploy your portfolio

## 1. Run it on your computer

Install [Node.js](https://nodejs.org) 20.9 or newer, unzip the project, then:

```bash
cd prem-portfolio
npm install
npm run dev          # open http://localhost:3000
```

Before publishing, check the production build: `npm run build && npm start`.

## 2. Put the code on GitHub

Your repository `prv784/PremPortfolio` is empty, so you can use it:

```bash
cd prem-portfolio
git init
git add .
git commit -m "Portfolio website"
git branch -M main
git remote add origin https://github.com/prv784/PremPortfolio.git
git push -u origin main
```

`.gitignore` already keeps `node_modules` and your secret `.env` files out of GitHub.

## 3. Deploy on Vercel

1. Sign in at <https://vercel.com> with GitHub.
2. **Add New → Project**, then import `PremPortfolio`.
3. The framework is detected as **Next.js**. Keep the default build settings.
4. Add the environment variables below (optional on the first deploy).
5. Click **Deploy**. You get a `https://….vercel.app` address.

Every later `git push` to `main` redeploys automatically.

| Variable | Needed for | Value |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | SEO and link previews | your final site address |
| `RESEND_API_KEY` | contact form sends email by itself | key from Resend |
| `CONTACT_TO_EMAIL` | where messages arrive | `premranjanv784@gmail.com` |
| `CONTACT_FROM_EMAIL` | only with your own verified domain | `Portfolio <hello@yourdomain.com>` |
| `GITHUB_TOKEN` | optional, avoids GitHub rate limits | a token with no scopes |

**After changing any variable, redeploy** (Deployments → ⋯ → Redeploy).

## 4. Turn on the contact form

1. Create a free account at <https://resend.com> **using premranjanv784@gmail.com**.
   The test sender `onboarding@resend.dev` can only deliver to your own account email.
2. **API Keys → Create API Key**, copy it.
3. In Vercel: **Settings → Environment Variables**, add `RESEND_API_KEY`, redeploy.
4. Send yourself a test message from the live site and check spam too.

Locally, copy `.env.example` to `.env.local` and paste the key there.

Without a key the form still works: it opens the visitor's email app or WhatsApp with the
message filled in. It never claims a message was sent when it was not.

WhatsApp buttons need no setup. The visitor presses **Send** inside WhatsApp.

## 5. Check after deploying

- [ ] WhatsApp button opens a chat with your number
- [ ] Contact form delivers an email to you
- [ ] Resume downloads
- [ ] Every Live Demo link loads
- [ ] LeetCode, HackerRank and GitHub cards say **Live data**.
      These services can block or change their public endpoints (HackerRank and
      LeetCode have no official API). A card then shows "Saved summary" instead.
- [ ] Test on your phone

## 6. Update content

| Change | Where |
|---|---|
| Phone, email, links, CGPA, intro roles | `src/config/site.ts` |
| Projects | `src/data/projects.ts` (screenshots in `public/projects`) |
| Certificates | `src/data/certificates.ts` |
| Achievement cards | `src/components/achievements.tsx` |
| Education and experience | `src/components/education.tsx` |
| Skills | `src/components/skills.tsx` |
| **Your photo** | replace `public/profile.jpg` (portrait works best) |
| **A certificate file** | add `public/certificates/<id>.pdf`, plus `<id>.png` for a preview |
| **Resume** | replace `public/resume/Prem-latest-CV.pdf` and `preview.png` |

`<id>` is the `id` value in `certificates.ts`, for example `coursera-bits-and-bytes.pdf`.
Rebuild or push to GitHub after adding files.

## 7. Custom domain (optional)

Vercel → **Settings → Domains** → add your domain, follow the DNS instructions, then set
`NEXT_PUBLIC_SITE_URL` to it and redeploy.
