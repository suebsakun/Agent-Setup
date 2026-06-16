import type { AgentConfig, Assignment } from "./types.js";

function has(text: string, words: string[]): boolean {
  const lower = text.toLowerCase();
  return words.some((w) => lower.includes(w.toLowerCase()));
}

function add(plan: Assignment[], role: string, task: string) {
  if (!plan.some((a) => a.role === role)) plan.push({ role, task });
}

export function planTask(userTask: string, agents: AgentConfig[]): Assignment[] {
  const roles = new Set(agents.map((a) => a.key));
  const plan: Assignment[] = [];
  const explicit = userTask.match(/@([a-z0-9_]+)/gi)?.map((x) => x.slice(1)) ?? [];

  for (const role of explicit) {
    if (roles.has(role)) add(plan, role, `ทำงานตามโจทย์ผู้ใช้ในบทบาท ${role}`);
  }

  if (has(userTask, ["requirement", "user story", "flow", "as-is", "to-be", "วิเคราะห์", "ระบบ"])) {
    add(plan, "senior_system_analyst", "วิเคราะห์ requirement, scope, assumptions, flow, และ acceptance criteria");
  }

  if (has(userTask, ["legacy", "modernize", "migration", "migrate", "ปรับปรุงระบบเก่า", "ย้ายระบบ"])) {
    add(plan, "legacy_modernization_architect", "วาง target architecture, migration strategy, phase, risk, และ governance");
    add(plan, "legacy_modernization_v5", "แตกแผน modernization V5 เป็นขั้นตอนลงมือทำและ verification");
  }

  if (has(userTask, ["d365", "dynamics", "finance and operations", "supply chain"])) {
    add(plan, "d365_erp_specialist", "map requirement ไป D365 modules, configuration, integration, และ data migration");
  }

  if (has(userTask, ["erp", "inventory", "stock", "purchase", "sales", "warehouse", "บัญชี", "การเงิน"])) {
    add(plan, "erp_consultant", "วิเคราะห์ ERP process, fit-gap, master data, UAT, และ implementation roadmap");
  }

  if (has(userTask, ["gl", "ap", "ar", "tax", "cost", "บัญชี", "ภาษี", "ปิดงบ", "การเงิน"])) {
    add(plan, "financial_erp_specialist", "ตรวจ finance flow, controls, posting, tax, costing, และ closing process");
  }

  if (has(userTask, ["database", "sql", "schema", "table", "index", "query", "ข้อมูล", "ฐานข้อมูล"])) {
    add(plan, "database_specialist", "วิเคราะห์ schema, data migration, query/index performance, และ data quality risk");
  }

  if (has(userTask, ["code", "api", "frontend", "backend", "test", "เขียน", "แก้โค้ด", "โปรแกรม"])) {
    add(plan, "senior_dev_assistant", "เสนอ implementation plan, files to inspect/edit, tests, และ rollout");
    add(plan, "full_stack_programming_coach", "ให้คำแนะนำ full-stack pattern และตัวอย่างโค้ดเมื่อจำเป็น");
  }

  if (has(userTask, ["bug", "error", "debug", "log", "exception", "พัง", "แก้บั๊ก"])) {
    add(plan, "debugger_specialist", "วิเคราะห์ reproduction, root cause, minimal fix, และ verification");
  }

  if (plan.length === 0) {
    add(plan, "senior_system_analyst", "วิเคราะห์โจทย์และแตก requirement/assumptions");
    add(plan, "senior_dev_assistant", "เสนอแผนลงมือทำและ verification");
  }

  return plan.filter((a) => roles.has(a.role));
}
