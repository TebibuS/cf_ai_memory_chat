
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

wrangler login
npm run dev
npm run deploy
├── src/               # Worker source (TypeScript)
│   └── index.ts       # Main Worker + Durable Object binding
├── public/            # Static assets (if needed)
├── wrangler.toml      # Cloudflare configuration
├── PROMPTS.md         # AI prompts used during development
└── README.md

Live Demo

Deployed on Cloudflare Workers at:
https://cf_ai_memory_chat.tebibueren7.workers.dev/

Requirements

Node.js 18+

Cloudflare account with Workers and Workers AI enabled

Wrangler CLI (v4.38.0 or newer)
