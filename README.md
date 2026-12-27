# CaterPro Client

CaterPro is a responsive catering service management platform that connects customers with catering managers and administrators.

## Technologies

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Better Auth
- React Hot Toast
- React Icons

## Main Features

- Responsive homepage and catering package browsing.
- Package search, filtering, sorting, and pagination.
- Package details and manager information.
- Customer registration and login.
- Google OAuth authentication.
- Customer dashboard and booking management.
- Booking cancellation and payment.
- Manager dashboard and package management.
- Manager booking and event management.
- Admin dashboard and platform management.
- AI Catering Assistant.
- Toast notifications and loading states.

## Installation

```bash
git clone [YOUR_CLIENT_REPOSITORY_URL]
cd caterpro-client
npm install
```

## Environment Variables

Create `.env.local` in the project root.

```env
NEXT_PUBLIC_SERVER_URL=http://localhost:5000
```

For production, replace the URL with your deployed backend URL.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production application |
| `npm start` | Start production application |
| `npm run lint` | Run ESLint |

## Run Locally

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Deployment

The frontend is designed for deployment on Vercel.

Set `NEXT_PUBLIC_SERVER_URL` in Vercel Environment Variables to the deployed backend URL.

## Project

**Project Name:** CaterPro

**Purpose:** Catering Service Management Platform

**Frontend:** [YOUR_FRONTEND_LIVE_URL]

**Backend:** [YOUR_BACKEND_LIVE_URL]
