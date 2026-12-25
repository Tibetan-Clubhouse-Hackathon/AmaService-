# Updated PLAN.md

## Overview
Neighbour is a community marketplace for Tibetan and Himalayan communities.

## Architecture
- **Framework**: Next.js (App Router), TypeScript, Tailwind CSS
- **Database/Auth**: Supabase (Postgres, RLS, Auth, Storage)
- **Real-time**: Supabase Realtime
- **Calls**: LiveKit
- **Internationalization**: `next-intl` (recommended for App Router)

## Database Schema Highlights
- `profiles`: id, username, bio, role, country, city, language preferences, avatar_url
- `listings`: id, provider_id, title, description, price, type (service/product), location/radius
- `conversations/messages`: participants and chat history
- `reviews`: target, author, rating, content

## Phases
1. **Setup & Foundation**: Config, Design System (Monastery Maroon/Saffron/High-altitude Blue/Juniper/Snow/Charcoal), Auth, Role-based Profiles, i18n
2. **Listings**: Service/Product CRUD, Image Storage
3. **Search & Discovery**: Location-based search, Filters, Map integration
4. **Communication**: Real-time Chat, Reporting/Blocking
5. **Calls**: WebRTC Audio Calls
6. **Community Features**: Reviews, Ads, Admin Dashboard
7. **Security & Launch**: Security audit, accessibility, deployment

---
## Strategy
- **Infrastructure**: Managed Supabase Project.
- **Priority Region**: Europe (Switzerland, France, Belgium).
