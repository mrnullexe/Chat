# CHAT — Think. Talk. Connect.

A dark-first AI + social messaging workspace built with React, TypeScript, Vite and Supabase.

## Current build
- Responsive CHAT AI workspace with conversation UI and secure Edge Function integration hook.
- Messaging interface with local demo conversations and composer interactions.
- Friends and Discover entry screens.
- Light/dark theme toggle.
- Supabase client bootstrap and initial PostgreSQL schema with Row Level Security.
- Secure OpenAI proxy Edge Function scaffold; provider keys stay server-side.

> The repository starts in demo mode. The interface is real, but authentication, persisted user-to-user messaging, realtime presence, file uploads and production AI require the Supabase setup below. Demo messages are local UI state and are not delivered to another person.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local` to connect a Supabase project. Never put service-role or AI provider keys in Vite variables.

## Supabase setup
1. Create a Supabase project.
2. Apply `supabase/migrations/0001_chat_schema.sql` using Supabase CLI or SQL Editor.
3. Set frontend URL and anon key in your local environment and hosting provider.
4. Deploy the Edge Function: `supabase functions deploy chat`.
5. Set the secret: `supabase secrets set OPENAI_API_KEY=your_key`.
6. Enable Supabase Auth providers and configure redirect URLs.

## Security notes
- RLS is enabled for user data tables. Review and test all policies before launch.
- Assign admin roles only through trusted server-side tooling.
- Do not expose service-role or AI provider secrets in client code.
- Realtime channels, upload buckets, rate limits, moderation, and full friend/conversation workflows still need implementation and security testing before production.

## Build
```bash
npm run typecheck
npm run build
```

## Roadmap
1. Supabase Auth, profile creation and protected routes.
2. Persisted direct/group conversations, friend requests and Realtime messaging/presence.
3. AI provider/model selector, streaming, usage accounting and file/image analysis.
4. Notifications, moderation, admin tooling and production QA.
