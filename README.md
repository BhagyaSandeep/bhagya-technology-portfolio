# Bhagya Sandeep — Applied AI & Technology Portfolio

A responsive portfolio site highlighting applied AI, cybersecurity, IT infrastructure, networking, cloud project work and a live Shopify e-commerce operation.

## Files
- `index.html` — page structure and portfolio content
- `styles.css` — responsive visual design
- `script.js` — navigation and interactive chat interface
- `api/chat.js` — Vercel serverless function for the AI portfolio assistant

## Run locally
Open `index.html` in a browser to preview the static site. The AI assistant requires deployment to Vercel and a server-side API key; opening the HTML file directly will not run the `/api/chat` function.

## Deploy on Vercel
1. Push the complete folder contents to the root of the GitHub repository.
2. Import or redeploy the repository in Vercel.
3. In Vercel, open **Project → Settings → Environment Variables**.
4. Add `OPENAI_API_KEY` with an API key from the OpenAI API platform. Keep this secret; never put it in `index.html`, `script.js`, or any public repository file.
5. Optionally add `OPENAI_MODEL` (default in code: `gpt-5.5`).
6. Redeploy so the function receives the environment variable.

The assistant uses the OpenAI Responses API from the server-side function. API usage is billed separately from a ChatGPT subscription. Check API billing and usage limits before enabling it.

## Accuracy and privacy
The assistant is instructed to answer only from the portfolio facts in `api/chat.js` and not invent project metrics or achievements. Visitor messages are sent to the configured AI provider to generate replies. The API key stays server-side. Do not submit confidential or sensitive information through the public chat.

## Before sharing with employers
- Add a professional photo if desired.
- Add LinkedIn and GitHub profile links.
- Add genuine screenshots, architecture diagrams and source-code links for projects.
- Publish verified evaluation metrics for the MSc model only after testing and documenting them.
- Check the public contact details you want displayed.
