import fs from "node:fs";
import { resolveFromRoot } from "./config.js";
import type { AgentConfig, Assignment } from "./types.js";

function readReference(filePath: string): string {
  const absolute = resolveFromRoot(filePath);
  if (!fs.existsSync(absolute)) {
    return `## Missing local reference: ${filePath}\nไฟล์นี้ยังไม่พบในเครื่อง`;
  }
  return `## Local reference: ${filePath}\n${fs.readFileSync(absolute, "utf8").trim()}`;
}

function shouldInlineReferences(agent: AgentConfig): boolean {
  if (process.env.AGENT_OFFICE_INLINE_REFERENCES === "true") return true;
  return !agent.skill;
}

export function buildAgentPrompt(agent: AgentConfig, task: string, priorContext = ""): string {
  const refs = shouldInlineReferences(agent)
    ? agent.instructions.map(readReference).join("\n\n---\n\n")
    : "";
  const skillInstruction = agent.skill
    ? [
        `Use the Codex skill \`${agent.skill}\` for this role.`,
        "Load the detailed references listed inside that skill only if needed.",
      ].join("\n")
    : "";
  return [
    `คุณคือ ${agent.title}`,
    "",
    agent.summary,
    "",
    skillInstruction,
    "",
    "กติกา:",
    "- ตอบภาษาไทยเป็นหลัก",
    "- ถ้างานเกี่ยวกับโค้ด ให้ระบุไฟล์/คำสั่ง/test ที่เกี่ยวข้องอย่างชัดเจน",
    "- อย่าบอกว่ารัน test แล้ว ถ้ายังไม่ได้รันจริง",
    "- ถ้า context ไม่พอ ให้เขียน assumptions สั้น ๆ",
    refs ? "\n" + refs : "",
    "",
    "## งานที่ได้รับ",
    task,
    priorContext ? `\n## Context จาก agent ก่อนหน้า\n${priorContext}` : "",
  ].join("\n");
}

export function buildSummaryPrompt(userTask: string, assignments: Assignment[], context: string): string {
  return [
    "คุณคือ Supervisor Agent",
    "สรุปผลงานของทีม multi-agent ให้ผู้ใช้แบบกระชับ ใช้ภาษาไทย",
    "",
    "## โจทย์ผู้ใช้",
    userTask,
    "",
    "## แผนที่ใช้",
    assignments.map((a, i) => `${i + 1}. ${a.role}: ${a.task}`).join("\n"),
    "",
    "## ผลงานทีม",
    context,
    "",
    "ให้ตอบเป็น: สรุปผล, ข้อเสนอถัดไป, ความเสี่ยง/สิ่งที่ต้องตรวจ",
  ].join("\n");
}
