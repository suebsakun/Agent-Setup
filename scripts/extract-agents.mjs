import sharp from "sharp";

const source = "public/assets/agenthubchar.png";
const outDir = "public/assets/agents";

const roles = [
  "supervisor",
  "database_specialist",
  "financial_erp_specialist",
  "legacy_modernization_v5",
  "full_stack_programming_coach",
  "legacy_modernization_architect",
  "legacy_modernization_v3",
  "legacy_modernization_v4",
  "erp_consultant",
  "d365_erp_specialist",
  "senior_dev_assistant",
  "senior_system_analyst",
  "debugger_specialist",
];

const columns = 5;
const rows = 3;

const meta = await sharp(source).metadata();
if (!meta.width || !meta.height) throw new Error("Cannot read source image size");

for (const [index, role] of roles.entries()) {
  const col = index % columns;
  const row = Math.floor(index / columns);
  const x0 = Math.floor((meta.width * col) / columns);
  const x1 = Math.floor((meta.width * (col + 1)) / columns);
  const y0 = Math.floor((meta.height * row) / rows);
  const y1 = Math.floor((meta.height * (row + 1)) / rows);

  await sharp(source)
    .extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 })
    .extend({
      top: 12,
      right: 12,
      bottom: 12,
      left: 12,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .resize({ height: 320, withoutEnlargement: true })
    .png()
    .toFile(`${outDir}/${role}.png`);
}

console.log(`Extracted ${roles.length} role sprites to ${outDir}`);
