import { buildAgentPrompt, buildSummaryPrompt } from "./prompts.js";
import { runAgent } from "./runner.js";
import { planTask } from "./planner.js";
import type { AgentConfig, Emit } from "./types.js";

export class Orchestrator {
  constructor(
    private readonly agents: AgentConfig[],
    private readonly emit: Emit,
  ) {}

  private agentMap(): Map<string, AgentConfig> {
    return new Map(this.agents.map((agent) => [agent.key, agent]));
  }

  async handle(userTask: string): Promise<void> {
    const byKey = this.agentMap();
    this.emit({
      type: "roster",
      agents: this.agents.map(({ key, title, provider, badge, summary }) => ({
        key,
        title,
        provider,
        badge,
        summary,
      })),
    });

    const assignments = planTask(userTask, this.agents);
    this.emit({ type: "plan", assignments });

    let context = "";
    for (const assignment of assignments) {
      const agent = byKey.get(assignment.role);
      if (!agent) continue;

      try {
        this.emit({ type: "status", key: agent.key, status: "thinking" });
        const prompt = buildAgentPrompt(agent, `${assignment.task}\n\nโจทย์หลัก: ${userTask}`, context);
        this.emit({ type: "status", key: agent.key, status: "working" });
        const output = await runAgent(agent, prompt);
        this.emit({ type: "status", key: agent.key, status: "done" });
        this.emit({
          type: "output",
          key: agent.key,
          title: agent.title,
          provider: agent.provider,
          task: assignment.task,
          output,
        });
        context += `\n\n[${agent.title}]\n${output}`;
      } catch (err: any) {
        this.emit({ type: "status", key: agent.key, status: "error" });
        this.emit({ type: "error", key: agent.key, text: err.message });
        context += `\n\n[${agent.title} ERROR]\n${err.message}`;
      }
    }

    const supervisor = byKey.get("supervisor");
    if (supervisor) {
      try {
        this.emit({ type: "status", key: supervisor.key, status: "working" });
        const summary = await runAgent(supervisor, buildSummaryPrompt(userTask, assignments, context));
        this.emit({ type: "status", key: supervisor.key, status: "done" });
        this.emit({ type: "summary", text: summary });
      } catch {
        this.emit({ type: "summary", text: context.trim() || "ไม่มีผลลัพธ์จากทีม" });
      }
    }

    this.emit({ type: "done" });
  }
}
