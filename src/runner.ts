import { spawn } from "node:child_process";
import { forcedProvider, mode, workspace } from "./config.js";
import type { AgentConfig, Provider } from "./types.js";

const TIMEOUT_MS = Number(process.env.AGENT_OFFICE_TIMEOUT_MS ?? 600000);

function commandFor(provider: Provider): { command: string; args: string[] } {
  if (provider === "codex") {
    const args = ["exec", "--cd", workspace()];
    const model = process.env.AGENT_OFFICE_CODEX_MODEL;
    if (model) args.push("--model", model);
    return { command: process.env.AGENT_OFFICE_CODEX_BIN ?? "codex", args };
  }

  const args = ["-p"];
  const model = process.env.AGENT_OFFICE_CLAUDE_MODEL;
  if (model) args.push("--model", model);
  args.push("--output-format", "text");
  return { command: process.env.AGENT_OFFICE_CLAUDE_BIN ?? "claude", args };
}

function runProcess(command: string, args: string[], prompt: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const finalArgs = command.includes("claude") ? [...args.slice(0, 1), prompt, ...args.slice(1)] : [...args, prompt];
    const child = spawn(command, finalArgs, {
      cwd: workspace(),
      env: process.env,
      stdio: ["ignore", "pipe", "pipe"],
    });

    let stdout = "";
    let stderr = "";
    const timer = setTimeout(() => {
      child.kill("SIGTERM");
      reject(new Error(`${command} timeout after ${TIMEOUT_MS}ms`));
    }, TIMEOUT_MS);

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code === 0) {
        resolve((stdout || stderr).trim());
      } else {
        reject(new Error(`${command} exited ${code}\n${(stderr || stdout).trim()}`));
      }
    });
  });
}

export async function runAgent(agent: AgentConfig, prompt: string): Promise<string> {
  const provider = forcedProvider() ?? agent.provider;
  if (mode() === "mock") {
    return [
      `[mock:${provider}] ${agent.title}`,
      "",
      "รับงานแล้ว:",
      prompt.slice(0, 1000),
      "",
      "เปลี่ยน AGENT_OFFICE_MODE=cli ใน .env เพื่อเรียก Codex/Claude Code จริงผ่าน subscription CLI",
    ].join("\n");
  }

  const { command, args } = commandFor(provider);
  return runProcess(command, args, prompt);
}
