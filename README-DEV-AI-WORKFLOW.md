# Dev AI Workflow Guide

เอกสารนี้ใช้สำหรับจำวิธีใช้งาน **Senior Dev Assistant + Codex + AGENTS.md** เพื่อช่วยงาน Dev ตั้งแต่รับ Issue / Requirement → วิเคราะห์ → ใช้ Codex ช่วยแก้โค้ด → QA / Test Case / PR / Deploy / Knowledge Base

---

## 1. ไฟล์ที่ใช้

```text
senior-dev-assistant-reference.md
create-agents-md-multistack.md
create-agents-md-aspnet-legacy.md
```

### 1.1 `senior-dev-assistant-reference.md`

ใช้กับ **ChatGPT Project: Senior Dev Assistant**

หน้าที่หลัก:

```text
- กำหนด workflow กลาง
- วิเคราะห์ issue / requirement
- สร้าง Codex Prompt
- ทำ QA + Code Review
- ทำ Test Case / UAT Script
- ทำ PR Draft
- ทำ Deploy Checklist
- ทำ Knowledge Base
- ทำ Document Update Checklist
```

บทบาท:

```text
ChatGPT = Senior Analyst / QA Lead / Reviewer / Documentation Assistant / Knowledge Manager
Codex = Coding Agent
Developer = Final Reviewer / PR Owner / Deployment Owner
```

---

### 1.2 `create-agents-md-multistack.md`

ใช้สร้าง `AGENTS.md` สำหรับ repo modern / multi-stack เช่น:

```text
- Angular + .NET Core
- Next.js + Go
- Next.js + Node.js
- Go API
- .NET Core API
- Frontend / Backend แยกกัน
- Modern Web App / API / Dashboard / Internal Tool
```

หน้าที่:

```text
- ให้ Codex inspect repo
- สร้าง AGENTS.md ที่เหมาะกับ stack นั้น
- ใส่กฎ root cause / minimal safe change
- ใส่กฎห้ามแก้ API contract / database migration ถ้าไม่จำเป็น
- ใส่กฎให้ Codex ทำ QA/KB Handoff Package หลังแก้โค้ด
```

---

### 1.3 `create-agents-md-aspnet-legacy.md`

ใช้สร้าง `AGENTS.md` สำหรับ repo legacy เช่น:

```text
- ASP.NET WebForms
- ASP.NET MVC Legacy
- .NET Framework 4.7.2
- Code-behind
- GridView / UpdatePanel / ViewState
- LINQ to SQL / DataTable / DataSet / Stored Procedure
```

หน้าที่เพิ่มจาก multistack:

```text
- กัน Codex เปลี่ยน Page Lifecycle
- ระวัง Page_Load / IsPostBack / ViewState / Session
- ระวัง GridView / UpdatePanel / MasterPage / User Controls
- ห้าม modernize โครงสร้าง project เอง
- ห้ามเปลี่ยน .aspx control IDs / JavaScript hooks ถ้าไม่จำเป็น
- ระวัง web.config / auth / connection strings / app settings
- ระวัง Stored Procedures / DataSet / ReportViewer / SQL query
```

---

## 2. Setup ครั้งแรกใน ChatGPT Project

### Step 1: สร้าง Project

ใน ChatGPT:

```text
Projects
↓
New Project
↓
Senior Dev Assistant
```

### Step 2: ใส่ Project Instructions แบบสั้น

ใช้ Project Instructions แบบสั้นที่เตรียมไว้ก่อนหน้า

### Step 3: Upload reference file

อัปโหลดไฟล์นี้เข้า Project:

```text
senior-dev-assistant-reference.md
```

ถ้ามี repo ที่ใช้งานบ่อย สามารถอัปโหลด `AGENTS.md` ของ repo นั้นเข้า Project เพิ่มได้ เพื่อให้ ChatGPT รู้ context repo นั้นด้วย

---

## 3. Setup ครั้งแรกกับ Repo ใหม่

### Step 1: เลือก prompt ให้ถูกประเภท repo

```text
Modern / Multi-stack repo
→ ใช้ create-agents-md-multistack.md

ASP.NET Legacy repo
→ ใช้ create-agents-md-aspnet-legacy.md
```

### Step 2: เปิด Codex ใน repo

```bash
cd path/to/your-repo
codex
```

### Step 3: Copy prompt ไปวางใน Codex

ตัวอย่าง modern repo:

```text
เปิดไฟล์ create-agents-md-multistack.md
copy ทั้งไฟล์
paste เข้า Codex
```

ตัวอย่าง ASP.NET legacy repo:

```text
เปิดไฟล์ create-agents-md-aspnet-legacy.md
copy ทั้งไฟล์
paste เข้า Codex
```

Codex จะ inspect repo แล้วสร้างไฟล์:

```text
AGENTS.md
```

ที่ root repo

### Step 4: ตรวจไฟล์ AGENTS.md

```bash
git diff AGENTS.md
```

ถ้าโอเค ให้ commit:

```bash
git add AGENTS.md
git commit -m "Add AGENTS.md for Codex guidance"
```

---

## 4. วิธีใช้งานประจำวัน

### Step 1: รับ Issue / Requirement

เปิด ChatGPT:

```text
Project: Senior Dev Assistant
```

แล้วแปะ issue หรือ requirement เช่น:

```text
Stack: Next.js + Go
Issue:
User แจ้งว่า submit order แล้วขึ้น success แต่ status ไม่เปลี่ยน
```

ChatGPT จะช่วย:

```text
- วิเคราะห์ issue
- แยก Known Facts / Assumptions
- หา Possible Root Cause
- ระบุ Missing Information
- สร้าง Codex Prompt
- สร้าง Initial Test Ideas
```

---

### Step 2: ส่งงานให้ Codex

เปิด Codex ใน repo:

```bash
cd path/to/your-repo
codex
```

แล้ว paste prompt ที่ ChatGPT สร้างให้

ควรย้ำเสมอ:

```text
Please follow AGENTS.md.
Analyze first before editing.
```

---

### Step 3: ให้ Codex วิเคราะห์ก่อนแก้

หลักการสำคัญ:

```text
Analyze first before editing
```

ให้ Codex หา:

```text
- Related files
- Current behavior
- Root cause evidence
- Minimal safe fix
- Risks
- Tests to run
```

ถ้า Codex ต้องเปลี่ยน business logic, API contract, database schema, migration, architecture หรือ workflow ต้องให้ Codex ถามเป็นภาษาไทยก่อน พร้อม:

```text
- Option A
- Option B
- ข้อดี
- ข้อเสีย
- ความเสี่ยง
- คำแนะนำ
```

---

### Step 4: ให้ Codex แก้โค้ด

ถ้าผลวิเคราะห์โอเค ค่อยให้ Codex แก้ โดยยึดกฎใน `AGENTS.md`:

```text
- แก้ root cause
- minimal safe change
- preserve existing logic
- ไม่ refactor กว้าง
- ไม่แก้ API contract ถ้าไม่จำเป็น
- ไม่แก้ database / migration ถ้าไม่จำเป็น
- code ต้อง clean / readable / maintainable
```

---

### Step 5: หลัง Codex แก้เสร็จ

ให้ Codex สร้าง:

```text
ChatGPT QA/KB Handoff Package
```

ต้องมีข้อมูลประมาณนี้:

```text
1. Issue / Requirement Summary
2. Confirmed Root Cause or Business Reason
3. Fix / Implementation Summary
4. Changed Files
5. What Changed
6. What Was Not Changed
7. Existing Logic Preservation Notes
8. Tests Run
9. Tests Not Run
10. Suggested QA Test Cases
11. Regression Risks
12. Manual Verification Steps
13. Diff Summary
14. Recommended PR Title
15. Recommended PR Description
16. Notes for Knowledge Base
17. Questions / Open Points
```

---

### Step 6: ส่งกลับ ChatGPT เพื่อ QA / KB

Copy Handoff Package จาก Codex แล้วแปะใน ChatGPT Project:

```text
นี่คือ ChatGPT QA/KB Handoff Package จาก Codex

ช่วยทำต่อ:
1. QA + Code Review
2. Test Case Document
3. QA Checklist
4. UAT Script
5. Regression Checklist
6. PR Description Draft
7. Deploy Checklist
8. Knowledge Base
9. Document Update Checklist

[วาง Handoff Package]
```

ChatGPT จะช่วยทำ:

```text
- QA + Code Review
- Test Case Document
- QA Checklist
- UAT Script
- Regression Checklist
- PR Description Draft
- Deploy Checklist
- Knowledge Base
- Document Update Checklist
```

---

## 5. เปิด PR และ Deploy

คุณเป็นคนทำเอง:

```text
- Review final เอง
- เปิด PR เอง
- Deploy เอง
```

ChatGPT ช่วยได้เฉพาะ:

```text
- PR Description
- Deploy Checklist
- Smoke Test
- Rollback Plan
- KB
- Document Update Checklist
```

---

## 6. สรุป Flow สั้นที่สุด

```text
1. เลือก prompt สร้าง AGENTS.md ตาม stack
2. เปิด Codex ใน repo
3. ให้ Codex สร้าง AGENTS.md
4. commit AGENTS.md เข้า repo
5. เปิด ChatGPT Project: Senior Dev Assistant
6. แปะ issue / requirement
7. ChatGPT วิเคราะห์ + สร้าง Codex Prompt
8. เปิด Codex ใน repo
9. Codex analyze + แก้ code ตาม AGENTS.md
10. Codex สร้าง QA/KB Handoff Package
11. เอา Handoff กลับไป ChatGPT
12. ChatGPT ทำ QA / Test Case / PR Draft / Deploy Checklist / KB
13. คุณเปิด PR และ Deploy เอง
```

---

## 7. เลือกไฟล์ไหนดี

```text
Modern / Multi-stack repo
→ ใช้ create-agents-md-multistack.md

ASP.NET Legacy repo
→ ใช้ create-agents-md-aspnet-legacy.md

ChatGPT Project reference
→ ใช้ senior-dev-assistant-reference.md
```

---

## 8. คำจำง่าย

```text
AGENTS.md
= คู่มือเฉพาะ repo ให้ Codex

senior-dev-assistant-reference.md
= คู่มือ workflow กลางให้ ChatGPT

Handoff Package
= ใบส่งงานจาก Codex กลับ ChatGPT

คุณ
= คน review / เปิด PR / deploy เอง
```

---

## 9. คำสั่งที่ใช้บ่อย

### เปิด Codex ใน repo

```bash
cd path/to/your-repo
codex
```

### ตรวจ AGENTS.md หลังสร้าง

```bash
git diff AGENTS.md
```

### Commit AGENTS.md

```bash
git add AGENTS.md
git commit -m "Add AGENTS.md for Codex guidance"
```

### ย้ำให้ Codex ทำตาม AGENTS.md

```text
Please follow AGENTS.md.
Analyze first before editing.
```

### ขอ Handoff Package จาก Codex

```text
Create a final ChatGPT QA/KB Handoff Package.
```

---

## 10. Guardrails สำคัญ

ทุกครั้งที่ใช้ Codex ต้องจำไว้ว่า:

```text
- ห้าม auto-merge
- ห้าม auto-deploy
- ห้ามแก้ production data เอง
- ห้ามเปลี่ยน API contract ถ้าไม่ approve
- ห้ามสร้าง/แก้ migration ถ้า requirement ไม่ได้ขอ
- bug fix ต้องแก้ root cause ไม่ใช่ symptom
- ต้อง preserve existing logic
- ถ้าจะเปลี่ยน logic ใหญ่ ต้องถามก่อน
```

---

## 11. ตัวอย่างการเริ่มงาน Bug

```text
Stack: Angular + .NET Core 8
Issue:
User แจ้งว่า approve แล้วขึ้น success แต่ status ไม่เปลี่ยน
```

ChatGPT จะสร้าง Codex Prompt

จากนั้นเปิด Codex:

```bash
cd path/to/repo
codex
```

แล้ววาง:

```text
Please follow AGENTS.md.
Analyze first before editing.

[Codex Prompt จาก ChatGPT]
```

หลัง Codex แก้เสร็จ ให้เอา Handoff Package กลับมาให้ ChatGPT ทำ QA / KB ต่อ

---

## 12. ตัวอย่างการเริ่มงาน Requirement

```text
Stack: Next.js + Go
Requirement:
User อยากให้ export Excel ได้ โดยเลือกช่วงวันที่และสถานะได้
```

ChatGPT จะช่วยแตก:

```text
- Business Goal
- MVP Scope
- Out of Scope
- Functional Requirements
- API / UI / Database / Permission Impact
- Edge Cases
- Codex Implementation Prompt
- Test Ideas
```

จากนั้นส่ง Codex ไป analyze project ก่อน implement

---

## 13. สำหรับ ASP.NET Legacy

เวลาทำ repo ASP.NET / .NET Framework / WebForms / MVC legacy ให้ใช้:

```text
create-agents-md-aspnet-legacy.md
```

Codex ต้องระวังเป็นพิเศษเรื่อง:

```text
- Page_Load
- IsPostBack
- ViewState
- Session
- GridView
- UpdatePanel
- MasterPage
- User Controls
- .aspx control IDs
- JavaScript hooks
- web.config
- Authentication / Authorization
- LINQ to SQL / DataTable / DataSet
- Stored Procedures
- ReportViewer / Report Dataset
```

---

## 14. สำหรับ Modern / Multi-stack

เวลาทำ repo Angular / .NET Core / Next.js / Go ให้ใช้:

```text
create-agents-md-multistack.md
```

Codex ต้องระวังเป็นพิเศษเรื่อง:

```text
- API response contract
- Frontend/backend type alignment
- Auth / Permission
- Database migration
- Transactions
- Environment variables
- Deployment config
- Existing uncommitted changes
```
