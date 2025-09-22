export interface Turn { role: "user" | "assistant" | "system"; content: string }

export class SessionMemory {
  state: DurableObjectState;
  env: any;

  constructor(state: DurableObjectState, env: any) {
    this.state = state;
    this.env = env;
  }

  async fetch(req: Request) {
    const url = new URL(req.url);
    if (req.method === "POST" && url.pathname.endsWith("/chat")) {
      const body = await req.json<{ message: string }>();
      return this.handleChat(body.message ?? "");
    }
    return new Response("Not found", { status: 404 });
  }

  async loadHistory(): Promise<Turn[]> {
    return (await this.state.storage.get<Turn[]>("history")) ?? [];
  }

  async saveHistory(history: Turn[]) {
    await this.state.storage.put("history", history.slice(-20));
  }

  async handleChat(userMsg: string) {
    const history = await this.loadHistory();
    const messages: Turn[] = [
      { role: "system", content: this.env.SYSTEM_PROMPT || "" },
      ...history,
      { role: "user", content: userMsg }
    ];
    // @ts-ignore
    const aiResult = await this.env.AI.run(
      this.env.MODEL_ID || "@cf/meta/llama-3.3-8b-instruct",
      { messages }
    );
    const reply = aiResult.response ?? aiResult.output_text ?? "OK";
    await this.saveHistory([...history, { role: "user", content: userMsg }, { role: "assistant", content: reply }]);
    return Response.json({ reply });
  }
}
