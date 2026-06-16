import "dotenv/config";
import { loadAgents, mode, workspace } from "./config.js";
import { Orchestrator } from "./orchestrator.js";
import type { OfficeEvent } from "./types.js";

function printEvent(event: OfficeEvent) {
  switch (event.type) {
    case "roster":
      console.log(`Agent Office Hub mode=${mode()} workspace=${workspace()}`);
      console.log(`Loaded ${event.agents.length} agents`);
      break;
    case "plan":
      console.log("\nPlan:");
      event.assignments.forEach((a, i) => console.log(`${i + 1}. ${a.role}: ${a.task}`));
      break;
    case "status":
      console.log(`- ${event.key}: ${event.status}`);
      break;
    case "output":
      console.log(`\n[${event.title} / ${event.provider}]\n${event.output}\n`);
      break;
    case "summary":
      console.log(`\n[Supervisor Summary]\n${event.text}\n`);
      break;
    case "error":
      console.error(`\n[Error${event.key ? `: ${event.key}` : ""}]\n${event.text}\n`);
      break;
    case "done":
      console.log("Done");
      break;
  }
}

async function main() {
  const task = process.argv.slice(2).join(" ").trim();
  if (!task) {
    console.error('Usage: npm run dev -- "your task"');
    process.exit(1);
  }

  const orchestrator = new Orchestrator(loadAgents(), printEvent);
  await orchestrator.handle(task);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
