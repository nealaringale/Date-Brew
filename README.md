# DateBrew ☕💚

**Meet cute, meet local.**

DateBrew is a thoughtful, city-first dating discovery experience. This first web MVP is designed around Pune and Nashik, with a warm, welcoming interface and simple discovery-to-conversation flow.

## What's in this MVP

- Responsive desktop, tablet, and mobile layout
- City switcher for Pune and Nashik
- Discover feed with "For you", "Nearby", and "New here" filters
- Search profiles by name, role, and interests
- Profile detail modal with interests and bio
- Like / pass interactions and a likes collection
- Simulated mutual likes to demonstrate the match flow
- Match list and an in-memory messaging screen
- 21+ community messaging and safety-first product framing

## Tech stack

- Next.js 16.5
- React 19
- TypeScript
- Tailwind CSS 4 (PostCSS integration) with custom responsive CSS

## Run locally

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Current MVP limitations

This repository currently contains a **front-end prototype**. Profile data, likes, simulated mutual likes, and messages are local demo state. They reset when the page is reloaded. There is no real user authentication, database, image upload, moderation service, location verification, push notification, or production matching algorithm yet.

Before a public launch, add:
1. Secure authentication and an age-gate / 21+ policy decision.
2. A database and API for profiles, preferences, likes, matches, and messages.
3. Consent-aware location handling and profile visibility controls.
4. Block, report, moderation, and account deletion flows.
5. Privacy policy, terms, community guidelines, and abuse-response process.
6. Rate limits, security review, monitoring, and production deployment configuration.

## Project structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
public/
  datebrew-mark.svg
```

## Product direction

Start local. Make meeting people feel human. Encourage meaningful conversations over endless swiping.
