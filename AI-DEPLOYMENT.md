# PATHEEL AI Concierge — deployment checklist

## What is prepared in this repository
- `ai-assistant.js`: floating multilingual chat interface.
- `worker/ai-worker.js`: Cloudflare Worker backend calling the OpenAI Responses API.
- The browser never receives the OpenAI secret key. The Worker checks the PATHEEL GitHub Pages origin, limits message size/history, and does not persist requests (`store: false`).

## What is not yet live
GitHub Pages is static hosting and cannot run this backend. The AI chat interface will show a clear not-connected message until a Worker is deployed, the OpenAI key is stored as a Worker secret, and its URL is added to the website's `patheel-ai-endpoint` meta tag. No Cloudflare or OpenAI account credentials were available to perform those account-side steps.

## Activate the AI backend
1. Create/sign in to a Cloudflare account and open Workers & Pages: https://dash.cloudflare.com/
2. Create a Worker named `patheel-ai`.
3. Copy the complete contents of `worker/ai-worker.js` into the Worker editor and deploy.
4. In the Worker settings, add a secret named `OPENAI_API_KEY` containing an API key created at https://platform.openai.com/api-keys. Never put this key in this repository, website HTML, or chat messages.
5. Optionally set a Worker variable `OPENAI_MODEL` to a model enabled for your API account. The default in this Worker is `gpt-5.5`.
6. Copy the deployed Worker URL, for example `https://patheel-ai.<your-subdomain>.workers.dev`.
7. Replace the empty content of the `<meta name="patheel-ai-endpoint" content="">` tag in `index.html` with that exact Worker URL, then commit the change. The Worker currently allows only the PATHEEL GitHub Pages origin `https://mapariajit.github.io`.
8. Test in the website: ask for a 3-day itinerary, then test Hindi and Marathi. Confirm invalid requests are rejected and that no secret appears in browser source or network responses.

## API and operating safeguards
- OpenAI API usage is billed separately from a ChatGPT subscription. Set usage limits/budget alerts in the OpenAI Platform.
- Never present generated itinerary prices or supplier availability as confirmed. PATHEEL's human approval and quote process remains mandatory.
- This initial release is a travel-planning concierge, not a booking agent. It does not connect live supplier inventory, Google Sheets, Cashfree or Viator.
- Add production rate limiting (Cloudflare rate limiting/WAF) before promoting publicly. CORS origin checks are not authentication and do not prevent all automated abuse.
- Provide a privacy notice describing that chat messages are sent to the AI provider for processing. Review provider data controls and applicable privacy obligations before collecting personal information.

## Official API reference
The Worker uses OpenAI's Responses API: https://developers.openai.com/api/docs/quickstart
