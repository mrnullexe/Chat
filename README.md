# CHAT — Think. Talk. Connect.

A dark-first AI + social messaging workspace built with React, TypeScript, Vite and Supabase.

## Implemented
- Responsive CHAT AI workspace and messenger UI.
- Sign up, sign in, sign out through Supabase Auth (when configured), and password reset.
- Automatic profile creation from Supabase Auth signup metadata.
- PostgreSQL schema and initial Row Level Security policies.
- Secure direct-conversation creation RPC with block checks.
- Secure OpenAI Edge Function starter; provider keys remain server-side.
- Demo mode when Supabase environment variables are absent.
- Supabase-backed inbox, user lookup, direct conversation creation, persisted messages and Realtime message subscriptions.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

Set these variables in `.env.local` using your Supabase Project URL and publishable (or legacy anon/public) key:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

The client also accepts the legacy `VITE_SUPABASE_ANON_KEY` variable as a fallback. Restart Vite after editing environment variables.

**Framework note:** CHAT is React + Vite, not Next.js. Therefore it does not use `page.tsx`, Next.js `cookies()`, or Next.js middleware. Vite uses `VITE_*` variable names, not `NEXT_PUBLIC_*`. The existing `@supabase/supabase-js` browser client already persists sessions and automatically refreshes tokens. The `@supabase/ssr` package and server/middleware helpers from the supplied guide are only needed if the project is migrated to a supported SSR framework such as Next.js.

Never use the Supabase `service_role` key in a browser variable or commit real credentials to Git.

## Connect your existing Supabase project
1. Open Supabase → Project Settings → API. Copy the Project URL and publishable key (or anon/public key) into your local `.env.local` using the Vite variable names above.
2. Open SQL Editor and run `supabase/migrations/0001_chat_schema.sql`.
3. Run `supabase/migrations/0002_auth_and_direct_messages.sql`.
4. Run `supabase/migrations/0003_realtime_messages.sql`.
5. In Authentication → URL Configuration, set your local Site URL to `http://localhost:5173` and add your deployed app URL to Redirect URLs.
6. In Authentication → Providers, enable Email. Decide whether to require email confirmation.
7. Deploy the AI function when ready: `supabase functions deploy chat`.
8. Set the provider secret only on Supabase: `supabase secrets set OPENAI_API_KEY=your_key`.

## Optional Supabase Agent Skills
These are instructions for compatible AI coding tools, not runtime dependencies for CHAT. From the project folder, you can optionally run:

```bash
npx skills add supabase/agent-skills
```

## Security
- RLS is enabled on the app's user data tables. Review policies and test with separate user accounts before production.
- Admin roles must be assigned through trusted server-side tooling only.
- Never expose service-role or AI provider secrets in Vite variables or Git.
- The inbox, direct conversation lookup, message persistence and Realtime message inserts are implemented when Supabase is configured. Online presence, read receipts, group conversation creation, friend requests, file uploads and moderation still need implementation and security testing.
- Do not advertise end-to-end encryption until a reviewed E2E protocol is actually implemented.

## Commands
```bash
npm run typecheck
npm run build
```

## Roadmap
1. Complete persisted direct/group messaging and realtime presence/read receipts.
2. Friend requests, discovery, blocking and notifications.
3. AI provider/model selection, streaming responses and usage accounting.
4. File/image analysis, moderation, admin tooling and production QA.
