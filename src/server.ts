import "dotenv/config";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { WebSocket, WebSocketServer } from "ws";
import { loadAgents, mode, workspace } from "./config.js";
import { Orchestrator } from "./orchestrator.js";
import type { OfficeEvent } from "./types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, "..", "public");
const PORT = Number(process.env.PORT ?? 3123);

function contentType(filePath: string): string {
  if (filePath.endsWith(".html")) return "text/html; charset=utf-8";
  if (filePath.endsWith(".css")) return "text/css; charset=utf-8";
  if (filePath.endsWith(".js")) return "text/javascript; charset=utf-8";
  return "text/plain; charset=utf-8";
}

const server = http.createServer((req, res) => {
  const urlPath = req.url === "/" ? "/index.html" : req.url ?? "/index.html";
  const filePath = path.resolve(PUBLIC_DIR, `.${urlPath}`);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403).end("Forbidden");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404).end("Not found");
      return;
    }
    res.writeHead(200, { "content-type": contentType(filePath) });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server });

wss.on("connection", (ws: WebSocket) => {
  const agents = loadAgents();
  const emit = (event: OfficeEvent) => {
    if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(event));
  };

  emit({
    type: "roster",
    agents: agents.map(({ key, title, provider, badge, summary }) => ({
      key,
      title,
      provider,
      badge,
      summary,
    })),
  });

  ws.on("message", async (raw) => {
    try {
      const message = JSON.parse(raw.toString()) as { type: string; task?: string };
      if (message.type !== "task" || !message.task?.trim()) return;
      await new Orchestrator(agents, emit).handle(message.task.trim());
    } catch (err: any) {
      emit({ type: "error", text: err.message });
    }
  });
});

server.listen(PORT, () => {
  console.log(`Agent Office Hub: http://localhost:${PORT}`);
  console.log(`mode=${mode()} workspace=${workspace()}`);
});
