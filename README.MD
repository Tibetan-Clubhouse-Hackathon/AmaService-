# AmaService (ཨ་མ་)

Help close to home. AmaService is a community marketplace for finding local services and products, rooted in Tibetan and Himalayan culture and open to everyone.

> **Status:** planning. The app is not built yet. This README describes what it is meant to do.

## Features (planned)

- Sign up as a customer, a seller or service provider, or both.
- List services: cleaning, housekeeping, catering, DJ, babysitting, tutoring, online teaching and more.
- Sell products.
- Search by keyword, category, country, city and distance.
- Save favourite services and products.
- Text chat and audio calls between customers and providers.
- Reviews, reporting and blocking.
- Sponsored ads from businesses, approved by an admin.
- Online payments are not included in the first version.

## Where it works

United States, Canada, Switzerland, France, Belgium, India, Bhutan and Nepal. New York and Toronto are among the first cities.

## Tech stack

| Part | Tool |
| --- | --- |
| Web app | Next.js, TypeScript, Tailwind CSS |
| Database, sign-in, storage | Supabase (Postgres, PostGIS) |
| Text chat | Supabase Realtime |
| Audio calls | LiveKit (WebRTC) |
| Hosting | Vercel and Supabase |

## Getting started

1. Put `claude-code-prompt.md` in the project folder.
2. In that file, change the working name "Neighbour" to "AmaService".
3. Open Claude Code in the folder and type: `Read claude-code-prompt.md and follow it.`
4. Review `PLAN.md` before approving the build.

Once the first phase is built, Claude Code should add the exact install and run commands here. You will need Node.js, a Supabase project and a LiveKit server or cloud account. Keys go in `.env.local`, which must never be committed. See `.env.example` once it exists.

## Design

- **Colours:** maroon `#7A1F2B`, saffron `#E8A020`, blue `#1F5F8B`, juniper `#3F6B4F`, snow `#F7F9FA`, charcoal `#242A30`.
- **Style:** mountain ridgeline, striped woven bands and arch-shaped category buttons.
- **Please avoid:** the Tibetan flag, snow lions and sacred imagery as decoration.
- **Languages:** English and Tibetan first, then Nepali, Hindi, Dzongkha, French, German and Dutch.

## Safety and privacy

Users must be 18 or older. Phone numbers and exact addresses stay private unless a user shares them. A "verified" badge states only what was actually checked. Privacy terms need legal review before launch.

## Licence

Not chosen yet.