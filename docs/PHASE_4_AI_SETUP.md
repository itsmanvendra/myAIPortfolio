# Phase 4 — Portfolio AI setup

The portfolio assistant is ready to run in two modes:

- **Keyless mode:** works immediately using deterministic answers grounded in the verified portfolio data.
- **OpenAI mode:** starts automatically after a server-side API key is configured and streams a generated answer.

## Add the API key later

Create a `.env.local` file in the project root:

```bash
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-5.6-terra
```

Restart the development server after changing environment variables. For a deployed site, add the same values through the hosting provider's secret or environment-variable settings.

Never put the key in frontend code, a `NEXT_PUBLIC_` variable, Git, screenshots, or chat messages. The browser calls the protected Next.js route; only that server route contacts OpenAI.

## How an answer is produced

1. The visitor sends a question to `/api/portfolio-assistant`.
2. The route validates the question and rejects unrelated or prompt-injection requests locally, before any OpenAI call.
3. Relevant verified sources are selected from the static profile, experience, projects, education, and skill data.
4. Private case-study notes are excluded before context is built.
5. Suggested questions are answered locally and do not consume the AI allowance.
6. A visitor can receive up to five successful AI-generated answers per UTC day. A short-term IP throttle also protects the endpoint from bursts.
7. With a key and remaining allowance, OpenAI receives only the selected context and streams a concise answer.
8. Without a key—or if the provider is unavailable—the route returns a grounded local answer without consuming the allowance.
9. Unsupported questions receive a clear portfolio-only response and do not consume the allowance.

This project does not need a database or vector database yet: the public portfolio dataset is small and changes infrequently. Edit the existing files in `data/` to update what the assistant knows. A database or embeddings layer can be introduced later if the content grows substantially.

## Important files

- `app/api/portfolio-assistant/route.ts` — protected server endpoint and streaming
- `lib/portfolio-context.ts` — verified source preparation and lightweight retrieval
- `lib/portfolio-assistant-server.ts` — grounding rules and keyless responses
- `lib/assistant.ts` — browser streaming client
- `components/portfolio-assistant/` — assistant interface
- `.env.example` — safe environment-variable template

## Production quota storage

The assistant works immediately with signed, HTTP-only visitor and quota cookies. For deployment, configure a durable Upstash Redis store so the daily count is shared across all serverless instances:

```bash
PORTFOLIO_COOKIE_SECRET=a-long-random-secret
UPSTASH_REDIS_REST_URL=https://your-database.upstash.io
UPSTASH_REDIS_REST_TOKEN=your_rest_token
```

Keep all three values in the hosting provider's secret store. The signed-cookie fallback is intentionally retained so a temporary store outage does not disable the assistant. As with any anonymous browser limit, a determined visitor can reset their browser identity; provider-side budgets remain the final spending safeguard.

## Before launch

- Review every public fact and metric in the `data/` files.
- Replace or remove the phone number in the public resume when ready.
- Add the API key through the hosting provider, not the repository.
- Add a strong `PORTFOLIO_COOKIE_SECRET` and, for durable enforcement, the two Upstash REST values.
- Test supported, unsupported, prompt-injection, long-input, and rapid-request cases.
- Review API usage and set a project budget or usage alert in the provider dashboard.
