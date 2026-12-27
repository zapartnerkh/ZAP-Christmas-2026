# ZAP Christmas Celebration 2026

A bilingual English/Japanese Christmas greeting website for ZAP.

## Requirements
- Node.js 20.9 or newer
- npm
- VS Code

## Run locally
```powershell
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```powershell
npm run build
npm start
```

## Features
- Responsive Christmas-themed homepage
- English/Japanese language switch
- Animated falling snow
- Interactive gift reveal
- Funny Christmas message for the boss
- Greeting wall with form validation and browser-local persistence

## Important demo limitation
The greeting wall in this starter version uses `localStorage`. Messages are saved only in the browser/device where they were posted. They are NOT shared with other employees. Before publishing this as a company-wide greeting wall, connect a backend (for example, a Cloudflare Worker + D1 database), add server-side validation, rate limiting, and moderation/approval.

## Company branding
The ZAP wordmark in the header is a text placeholder. Replace it with the approved official logo before publication. No company logo or employee data is bundled.

## Deployment
Deploy to Vercel or Cloudflare after testing. For a company subdomain such as `christmas.zapartner.com`, configure DNS only after the domain owner approves it.
# ZAP-Christmas-2026
