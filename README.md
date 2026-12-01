# Landry Portfolio

Welcome to my personal portfolio project. This website showcases my background, projects, technical skills, professional experience, certificates, and interests in Azure support, Microsoft 365, cloud technologies, identity management, and cybersecurity.

Built with **Next.js**, **TypeScript**, and **Tailwind CSS**, the portfolio includes responsive UI, theme switching, interactive skills, sliding experience and certificate sections, certificate image previews, and a working contact form that delivers visitor messages straight to my inbox through a built-in Next.js API route.

## Live Portfolio

- **Website:** [portfolio.ruglan.tech](https://portfolio.ruglan.tech)
- **Repository:** [rulandry/my-portfolio](https://github.com/rulandry/my-portfolio)

---

## Features

The portfolio combines a responsive frontend with interactive sections and direct contact options.

- **Responsive Design**: Optimized for desktop, tablet, mobile, and touch-enabled devices
- **Light and Dark Mode**: Theme selection persists across navigation and refreshes; dialogs, previews, notices, and other interactive surfaces use the active theme
- **Interactive Skills Section**: Skills displayed in a horizontal carousel with clickable modal explanations
- **Sliding Experience Section**: Experience cards displayed in a single-row carousel with touch, mouse drag, and arrow navigation
- **Certificates and Badges**: Certificate carousel with local images, modal previews, keyboard close support, and mobile-friendly interaction
- **Project Showcase**: Personal Vault App and LoanLux remain featured with detailed previews and migration notices while their live applications may be unavailable
- **Working Contact Form**: Messages are validated and emailed to me, with Reply-To set to the visitor, a hidden honeypot field against bots, and basic rate limiting
- **Contact Options**: Email link, CV download, phone QR modal, GitHub, and LinkedIn links
- **Accessible Tooltips**: Hover and keyboard-focus labels for icon-based navigation and footer actions
- **Theme-Aware UI**: Shared theme variables keep cards, forms, tooltips, and overlays consistent with the selected appearance

---

## Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- next-themes
- qrcode.react
- Vercel Analytics

### Backend

- Next.js Route Handler (`app/api/contact`) running on Vercel
- Nodemailer with Gmail SMTP for email delivery

### Hosting and DNS

- Vercel (hosting and deployments)
- Cloudflare (DNS for `ruglan.tech`)

## Deployment

- **Production URL:** [portfolio.ruglan.tech](https://portfolio.ruglan.tech), hosted on Vercel
- **DNS:** Cloudflare `CNAME` record for `portfolio` pointing to Vercel, set to **DNS only** so Vercel manages the SSL certificate
- **Redirects:** `ruglan.vercel.app` and `my-portfolio-opal-ten-76.vercel.app` permanently redirect (308) to `portfolio.ruglan.tech`
- **Source repository:** `rulandry/my-portfolio`, production branch `main`
- **Deploying:** push to `main`, then deploy with the Vercel CLI (`vercel deploy --prod`), since automatic GitHub-to-Vercel deployments have not been reliable

### Environment Variables

The contact form needs these variables in Vercel (**Settings → Environment Variables**, Production). Add them to `.env.local` to send real emails from a local run.

| Variable | Purpose |
|---|---|
| `GMAIL_USER` | Gmail account that sends the messages |
| `GMAIL_APP_PASSWORD` | Gmail app password for that account (not the normal password) |
| `MAIL_TO` | Address that receives contact messages |

Changes to environment variables apply only after the next deployment. Without them, the form shows a "Messaging is not configured yet" message.

---

## Main Sections

The portfolio currently includes:

- **Hero Section**: Introduction, animated typing effect, and profile image
- **About Me**: Overview of my background, focus areas, and career direction
- **Skills**: Interactive skill carousel with detailed modal explanations
- **Experience**: Technical experience cards in a horizontal carousel
- **Certificates and Badges**: Certificate carousel with clickable image previews
- **Projects**: Featured projects including Personal Vault App and LoanLux
- **Contact**: Working contact form, email link, CV download, phone QR, GitHub, and LinkedIn

---

## Run Locally

Install dependencies:

```powershell
npm.cmd install
```

Start the development server:

```powershell
npm.cmd run dev
```

Open the app locally:

```text
http://localhost:3000
```

Run the available checks from the repository root:

```powershell
npm.cmd run lint
npx.cmd tsc --noEmit
npm.cmd test
npm.cmd run build
```

TypeScript checking uses the installed compiler directly; there is no separate `type-check` script. The `npm.cmd` form works in Windows PowerShell if PowerShell blocks the `npm` script shim.

## Project Structure

- `app/`: Next.js homepage, layout, global styles, and UI components
- `app/api/contact/`: Contact form API route that validates messages and sends them by email
- `public/`: Images, project screenshots, logo, and CV PDF
- `backend/`: Legacy FastAPI contact API, no longer used by the live site
- `tests/`: Automated theme contrast checks

---

## Featured Projects

### Personal Vault App

Personal Vault App is a tenant-aware secure workspace built to give each user group its own isolated environment for managing sensitive files and records. It includes secure authentication, MFA, encrypted text and file storage, folder organization, role-based admin controls, audit logging, and recycle-bin retention to support stronger privacy, visibility, and control.

### LoanLux

LoanLux is a secure loan management application built to help users track loans, record payments, monitor upcoming due dates, and keep a clearer view of repayment progress in one place. It includes private account access, optional MFA, exportable loan and payment records, activity history, deleted-item recovery, and admin oversight features for more organized and auditable financial tracking.

Both projects are undergoing migration and their live applications may temporarily be unavailable. Visitors can select **View Project** to read each project's details. Selecting **Open Live Project** displays a **Project Under Migration** notice with only a **Cancel** button; navigation to the unavailable deployments is disabled.

---

## Contact Form Notes

The form in the Contact section posts to `/api/contact`, a Next.js route handler that runs on Vercel alongside the site. It:

- Validates name (2-100 characters), email, subject (3-200 characters), and message (10-2000 characters)
- Silently drops submissions that fill the hidden `website` honeypot field
- Allows up to 3 messages per minute from the same IP address (best effort, per server instance)
- Sends the message through Gmail SMTP to `MAIL_TO`, with Reply-To set to the visitor's email

If sending fails, the visitor sees an error and can still use the email and phone options. The older FastAPI backend in `backend/` is kept for reference only.

---

## Disclaimer

This project is part of my **professional portfolio** and reflects practical work in frontend development, backend integration, UI design, cloud support, identity, and security-conscious application building.

It is suitable for showcasing real skills and project experience, but any production use involving sensitive workloads should include additional security hardening, testing, monitoring, and infrastructure review.
