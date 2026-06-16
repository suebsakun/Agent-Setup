import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { AgentConfig, Mode, Provider } from "./types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, "..");
export const CONFIG_PATH = path.join(ROOT_DIR, "config", "agents.json");

export function mode(): Mode {
  return process.env.AGENT_OFFICE_MODE === "cli" ? "cli" : "mock";
}

export function workspace(): string {
  return path.resolve(process.env.AGENT_OFFICE_WORKSPACE ?? path.dirname(ROOT_DIR));
}

export function forcedProvider(): Provider | undefined {
  const value = process.env.AGENT_OFFICE_FORCE_PROVIDER;
  if (value === "codex" || value === "claude") return value;
  return undefined;
}

export function loadAgents(): AgentConfig[] {
  const raw = fs.readFileSync(CONFIG_PATH, "utf8");
  return JSON.parse(raw) as AgentConfig[];
}

export function resolveFromRoot(filePath: string): string {
  return path.resolve(ROOT_DIR, filePath);
}
