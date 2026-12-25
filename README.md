# Usama Rabi — Portfolio

A responsive React + Vite portfolio highlighting frontend development, Web3 community work, and selected projects.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

On Windows PowerShell, if the `npm.ps1` script is blocked, use:

```powershell
npm.cmd install
npm.cmd run dev
```

You can also double-click `START-PORTFOLIO.bat` on Windows.

## Production build

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` folder to Vercel, Netlify, or another static hosting provider.

## Main navigation and routes

- `/#/` — Home
- `/#/about` — About
- `/#/experience` — Work experience timeline
- `/#/projects` — Dedicated selected-projects page
- `/#/projects/pinme` — PinMe project detail page
- `/#/projects/hackx` — HackX project detail page
- `/#/projects/labcare` — LabCare project detail page
- `/#/contact` — Contact

Projects is now a standalone top-level page in the navbar, separate from Experience. Each project card opens its own detail route rather than a modal.

## Live website previews

Project detail pages support an embedded live website preview. Add the real deployed URL to the relevant `liveUrl` property in `src/data/projectsData.js`:

```js
liveUrl: "https://your-deployed-site.example"
```

The supplied project archive contained screenshots and source repositories but no deployed preview URLs. Until real URLs are added, the project detail page displays its screenshot preview. Some hosts block iframe embedding; the external live-site link is also provided when a URL is configured.

## Tech stack

- React
- Vite
- React Router with HashRouter
- Bootstrap and Bootstrap Icons
- Custom responsive CSS

## Folder structure

```text
public/
  assets/        Profile photo and organization logos
  images/        Project preview screenshots
src/
  components/    Navbar, footer, and project cards
  data/          Project descriptions, stack, and links
  pages/         Home, About, Experience, Projects, ProjectPreview, Contact
  App.jsx        Application route definitions
  index.css      Global and responsive styles
```
