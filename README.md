# cf_ai_memory_chat

Cloudflare Workers AI demo with:
* **LLM**: Llama 3.3 (@cf/meta/llama-3.3-8b-instruct)
* **Workflow**: Durable Object for per-session state
* **User input**: Chat UI with fetch-based streaming feel
* **Memory**: Conversation history stored in the Durable Object

## Quick start
npm install
wrangler login
npm run dev      # local dev
npm run deploy   # deploy to Cloudflare
