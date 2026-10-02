# CreditAgent

A credit-based AI agent platform (Perplexity-style) built with Next.js, Firebase, and Genkit — users spend credits on AI search, deep research, and image generation, with tiered plans and Stripe top-ups.

## Features

- **AI Search & Deep Research** — Genkit-powered flows (`googleai/gemini-2.5-flash`) with web-search grounding
- **Credit system** — per-action credit consumption (search, deep research, image generation) with role-based top-up eligibility
- **Tiered roles** — Free, Starter, Pro, Business user tiers
- **Subscriptions & payments** — Stripe integration for plan subscriptions and credit top-ups (webhooks update balances)
- **Auth** — email/password + Google sign-in
- **User dashboard** — credit balance, usage history, plan upgrades, top-up purchases
- **Notifications** — email/SMS alerts for low balances and payment confirmations
- **Dark sophisticated UI** — teal/cyan accents, Space Grotesk + Inter, sidebar navigation

## Tech Stack

- Next.js 15 + TypeScript + Tailwind CSS
- Genkit AI (Google AI / Gemini 2.5 Flash)
- Firebase (auth, hosting config in `apphosting.yaml`)
- Stripe payments
- shadcn/ui components

## Quick Start

```bash
npm install
npm run dev      # http://localhost:9002
```

Required environment variables (not committed):

```
GOOGLEAI_API_KEY=...     # Google AI key for Genkit
STRIPE_SECRET_KEY=...    # Stripe payments
# + Firebase auth config
```

## Project Structure

```
CreditAgent/
├── src/
│   ├── app/            # Next.js app router (page, pricing, login, signup, dashboard)
│   ├── ai/
│   │   ├── genkit.ts   # Genkit config (gemini-2.5-flash)
│   │   └── flows/      # AI search / answering flows ("use server")
│   └── components/     # shadcn/ui components
├── docs/blueprint.md   # Full product spec
└── apphosting.yaml     # Firebase App Hosting config
```

## Deploy

Needs API keys before a public deploy (Google AI, Stripe, Firebase auth). See [docs/blueprint.md](docs/blueprint.md) for the full spec.

---

**Built by Girish Lade** — [ladestack.in](https://ladestack.in)
