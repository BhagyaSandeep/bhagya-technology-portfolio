# B Sandeep — Technology Portfolio

A responsive portfolio focused on applied AI, cybersecurity, infrastructure and digital commerce.

## Project files
- `index.html` — page structure and content
- `styles.css` — visual design, responsive layout and animations
- `script.js` — navigation, Cyber Lab simulation and portfolio assistant interface
- `api/chat.js` — Vercel serverless endpoint for AI-generated assistant responses

## Portfolio assistant: how it works
The assistant has two modes:
1. **AI mode:** sends the recent conversation to the Vercel `/api/chat` function, which calls the OpenAI Responses API. It can answer natural-language questions and follow-ups using the verified portfolio profile in the server-side instructions.
2. **Built-in fallback:** if the API is not configured or temporarily unavailable, the browser answers common questions from a local portfolio knowledge base. The visitor is not shown setup instructions.

The browser never receives the OpenAI API key. Conversation history is kept in page memory for the current visit only and is limited to the latest 12 messages. API requests set `store: false`.

## Enable AI mode on Vercel
A working OpenAI API key is required for generated AI answers. The built-in fallback works without one.

1. Create an API key in the [OpenAI API dashboard](https://platform.openai.com/api-keys). API usage may incur separate charges; a ChatGPT subscription does not include API credit.
2. Open the existing project in [Vercel](https://vercel.com/dashboard).
3. Open **Settings → Environment Variables**.
4. Add `OPENAI_API_KEY` with the API key as its value. Do not put the key in `index.html`, `script.js`, GitHub, or this ZIP.
5. Optionally add `OPENAI_MODEL` with a supported model name. If omitted, the function uses `gpt-4.1-mini`.
6. Redeploy the existing Vercel project so the function receives the environment variable.
7. Test the assistant on the live website with a question about education, the MSc project, MAS Holdings, and a follow-up question.

## Deploy / update
1. Upload the contents of this folder to the root of the existing GitHub repository (not the containing folder).
2. Commit the changes to the existing repository.
3. Vercel should redeploy automatically if the existing GitHub integration is active.

## Important limitations and safety
- This is a portfolio Q&A assistant, not an autonomous agent that can browse private accounts, send messages, execute code or take actions on behalf of visitors.
- It answers using the verified profile embedded in `api/chat.js`; update that profile when portfolio facts change.
- Do not claim production deployment, model accuracy, certifications or achievements that are not verified.
- The Cyber Lab is an educational simulation; it is not live security monitoring and does not execute the MSc model.
- The assistant is not a recruiter decision tool and should not be used to collect sensitive visitor information.
- Keep API spending limits and usage alerts configured in the API provider dashboard.
