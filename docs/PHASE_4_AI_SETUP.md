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
2. The route validates the question and applies a small per-visitor rate limit.
3. Relevant verified sources are selected from the static profile, experience, projects, education, and skill data.
4. Private case-study notes are excluded before context is built.
5. With a key, OpenAI receives only the selected context and streams a concise answer.
6. Without a key—or if the provider is unavailable—the route returns a grounded local answer instead.
7. Unsupported questions receive an explicit “I don't have verified information” response.

This project does not need a database or vector database yet: the public portfolio dataset is small and changes infrequently. Edit the existing files in `data/` to update what the assistant knows. A database or embeddings layer can be introduced later if the content grows substantially.

## Important files

- `app/api/portfolio-assistant/route.ts` — protected server endpoint and streaming
- `lib/portfolio-context.ts` — verified source preparation and lightweight retrieval
- `lib/portfolio-assistant-server.ts` — grounding rules and keyless responses
- `lib/assistant.ts` — browser streaming client
- `components/portfolio-assistant/` — assistant interface
- `.env.example` — safe environment-variable template

## Before launch

- Review every public fact and metric in the `data/` files.
- Replace or remove the phone number in the public resume when ready.
- Add the API key through the hosting provider, not the repository.
- Test supported, unsupported, prompt-injection, long-input, and rapid-request cases.
- Review API usage and set a project budget or usage alert in the provider dashboard.
