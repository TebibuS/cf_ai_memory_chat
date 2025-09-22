import { SessionMemory } from "./objects/SessionMemory";

export default {
  async fetch(req: Request, env: any) {
    const url = new URL(req.url);
    if (url.pathname === "/api/chat" && req.method === "POST") {
      const id = env.SESSION_MEMORY.idFromName(getSessionId(req));
      const stub = env.SESSION_MEMORY.get(id);
      return stub.fetch(new Request(new URL("/chat", req.url).toString(), req));
    }
    if (url.pathname === "/") {
      return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    return new Response("Not found", { status: 404 });
  },
};

const HTML = <!doctype html>
<html><body>
<h1>cf_ai_memory_chat</h1>
<form id="f">
  <input id="m" placeholder="Type message"/>
  <button>Send</button>
</form>
<pre id="log"></pre>
<script>
const f=document.getElementById('f'), m=document.getElementById('m'), log=document.getElementById('log');
f.onsubmit=async e=>{
  e.preventDefault();
  const r=await fetch('/api/chat',{method:'POST',body:JSON.stringify({message:m.value})});
  const j=await r.json();
  log.textContent += \\nYou: \\nBot: ;
  m.value='';
};
</script>
</body></html>;

function getSessionId(req: Request){
  const c = req.headers.get("Cookie");
  const m = c?.match(/sid=([^;]+)/);
  return m ? m[1] : cryptoRandomId();
}
function cryptoRandomId(){
  const a = new Uint8Array(16); crypto.getRandomValues(a);
  return [...a].map(x=>x.toString(16).padStart(2,"0")).join("");
}
