export type Provider = "codex" | "claude";
export type Mode = "mock" | "cli";
export type AgentStatus = "idle" | "thinking" | "working" | "done" | "error";

export interface AgentConfig {
  key: string;
  title: string;
  provider: Provider;
  badge: string;
  skill?: string;
  instructions: string[];
  summary: string;
}

export interface Assignment {
  role: string;
  task: string;
}

export type OfficeEvent =
  | {
      type: "roster";
      agents: Array<{
        key: string;
        title: string;
        provider: Provider;
        badge: string;
        summary: string;
      }>;
    }
  | { type: "status"; key: string; status: AgentStatus }
  | { type: "plan"; assignments: Assignment[] }
  | { type: "output"; key: string; title: string; provider: Provider; task: string; output: string }
  | { type: "summary"; text: string }
  | { type: "done" }
  | { type: "error"; key?: string; text: string };

export type Emit = (event: OfficeEvent) => void;
