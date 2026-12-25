# CLAUDE.md

## Repository Instructions & Rules

- **Code Style**: TypeScript strict mode, Next.js App Router conventions.
- **Design System**: Use defined colors (`maroon`, `saffron`, `highland-blue`, `juniper`, `snow`, `charcoal`).
- **Internationalization**: `next-intl` must be used for all user-facing strings.
- **Security**: Never commit secrets. Use `.env.example` as a template for environment variables. Ensure RLS is active on all Supabase tables.
- **Testing**: Write unit tests for core functionality and database utility functions.
