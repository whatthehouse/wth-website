// Shared facts about how WTH inspects — used by /how-we-inspect, the service
// pages and the report showcase. Everything here is taken from the actual
// reports (Building Engineering & Systems pages, "How to Read This Report")
// or confirmed by the owner (equipment, 2026-12-07). Do not add claims that
// the reports or the owner have not confirmed.

export type TH_EN = { th: string; en: string };

export const protocol: { id: string; th: string; en: string; desc: TH_EN }[] = [
  { id: 'inspect', th: 'ตรวจ', en: 'Inspect', desc: { th: 'ตรวจทุกระบบที่เข้าถึงได้อย่างปลอดภัยตามเช็กลิสต์ ถ่ายรูปทุกจุดที่พบ', en: 'Systematically check every safely accessible system and photograph every finding.' } },
  { id: 'measure', th: 'วัด', en: 'Measure', desc: { th: 'ใช้เครื่องมือวัดเมื่อจำเป็น เช่น กล้องความร้อน เครื่องวัดความชื้น และเครื่องทดสอบเต้ารับ', en: 'Measure where needed — thermal imaging, moisture readings and socket testing.' } },
  { id: 'analyze', th: 'วิเคราะห์', en: 'Analyze', desc: { th: 'ประเมินความเสี่ยงและผลกระทบ แล้วจัดระดับ Critical / Major / Minor', en: 'Assess risk and impact, and rate each finding Critical, Major or Minor.' } },
  { id: 'recommend', th: 'แนะนำ', en: 'Recommend', desc: { th: 'สรุปสิ่งที่ต้องแก้และรายการที่ควรเร่งดำเนินการ ในรายงาน PDF ภายใน 24 ชั่วโมง', en: 'Set out what to fix and a priority action list, in a PDF report within 24 hours.' } },
  { id: 'verify', th: 'ตรวจซ้ำ', en: 'Verify', desc: { th: 'กลับไปตรวจรายการที่แก้ แสดงรูปก่อน–หลัง และสถานะของแต่ละจุด (แพ็กเกจ 2 รอบ)', en: 'Re-inspect the repairs with before/after photos and a status for each item (2-round package).' } },
];

// Building Engineering & Systems checklist, as printed in the reports.
export const systems: { id: string; title: TH_EN; items: TH_EN[] }[] = [
  { id: 'structure', title: { th: 'งานโครงสร้าง', en: 'Structure' }, items: [
    { th: 'เสา / คาน / พื้น — ไม่มีการแตกร้าวหรือเอียงผิดปกติ', en: 'Columns / beams / slab — no cracking or abnormal tilting' },
    { th: 'ผนังรับน้ำหนัก — ไม่มีรอยร้าวแนวลึกหรือการโก่งตัว', en: 'Load-bearing walls — no deep cracks or bowing' },
    { th: 'รอยร้าวที่อาจกระทบโครงสร้าง เช่น รอยร้าวเฉียง 45 องศา', en: 'Cracks that may affect the structure, e.g. 45° diagonal cracks' },
    { th: 'การทรุดตัวของอาคาร พื้น และความลาดเอียงผิดปกติ', en: 'Building and floor settlement, abnormal slope' },
  ] },
  { id: 'roof', title: { th: 'งานหลังคา', en: 'Roof' }, items: [
    { th: 'วัสดุมุงหลังคา การยึดติด การแตกหักหรือหลุดร่อน', en: 'Roof covering — fastening, cracked or dislodged pieces' },
    { th: 'โครงหลังคา (ไม้/เหล็ก) การผุกร่อน สนิม และความมั่นคง', en: 'Roof frame (wood/steel) — decay, rust and stability' },
    { th: 'คราบน้ำหรือร่องรอยการรั่วซึมที่ฝ้าและใต้หลังคา', en: 'Water stains or signs of leaking at ceilings and under the roof' },
    { th: 'รางน้ำ เชิงชาย และการระบายน้ำฝน', en: 'Gutters, fascia and rainwater drainage' },
  ] },
  { id: 'electrical', title: { th: 'งานระบบไฟฟ้า', en: 'Electrical' }, items: [
    { th: 'ตู้ควบคุมไฟ เบรกเกอร์ตรงขนาดวงจร และมีกันดูด (RCD/RCBO)', en: 'Panel board, breaker sizing per circuit, RCD/RCBO protection' },
    { th: 'เต้ารับ–สวิตช์ การเดินสายถูกขั้ว มีสายดิน และทำงานปกติ', en: 'Outlets/switches — correct polarity, grounding, normal operation' },
    { th: 'การต่อลงดินครบทุกจุดที่ต้องมีสายดิน', en: 'Grounding at every point that requires it' },
    { th: 'ดวงโคมและจุดแสงสว่าง', en: 'Light fixtures' },
  ] },
  { id: 'plumbing', title: { th: 'งานระบบประปา', en: 'Water supply' }, items: [
    { th: 'แรงดันและการไหลของน้ำตามจุดใช้งาน', en: 'Water pressure and flow at each fixture' },
    { th: 'ท่อเมนประปาและข้อต่อ การรั่วซึมหรือคราบน้ำ', en: 'Main water line and fittings — leaks or stains' },
    { th: 'ปั๊มน้ำและถังเก็บน้ำ การทำงาน การตัด–ต่อ และการรั่วซึม', en: 'Pump and tank — operation, cut-in/cut-out, leaks' },
    { th: 'ก๊อกน้ำและวาล์ว การเปิด–ปิด และการรั่วซึม', en: 'Faucets and valves — operation and leaks' },
  ] },
  { id: 'sanitary', title: { th: 'งานระบบสุขาภิบาล', en: 'Sanitary' }, items: [
    { th: 'สุขภัณฑ์ การกดชำระ และการรั่วซึม', en: 'Toilets — flushing and leaks' },
    { th: 'การระบายน้ำทิ้ง ความเร็วการไหล และการอุดตัน', en: 'Wastewater drainage — flow speed and blockages' },
    { th: 'ระบบดักกลิ่นจากท่อระบายน้ำ', en: 'Odour traps on drain lines' },
    { th: 'ถังบำบัดน้ำเสีย ท่อเข้า–ออก และท่อระบายอากาศ', en: 'Septic/treatment tank, inlet–outlet and vent piping' },
  ] },
  { id: 'leak-test', title: { th: 'การทดสอบการรั่วซึมน้ำ', en: 'Water leakage test' }, items: [
    { th: 'ฉีดน้ำทดสอบประตู–หน้าต่างภายนอก แล้วตรวจน้ำซึมเข้าภายใน', en: 'Water spray test on exterior doors and windows, checking for water getting inside' },
    { th: 'ขังน้ำบนพื้นห้องน้ำและระเบียง ตรวจการรั่วลงชั้นล่าง', en: 'Ponding test on bathroom and balcony floors, checking for leaks to the floor below' },
  ] },
  { id: 'hvac', title: { th: 'งานระบบปรับอากาศและระบายอากาศ', en: 'Air conditioning & ventilation' }, items: [
    { th: 'แอร์ ความเย็น ท่อน้ำทิ้ง และการรั่วซึม (ถ้ามี)', en: 'A/C — cooling, condensate drain and leaks (if installed)' },
    { th: 'พัดลมระบายอากาศห้องน้ำ/ครัว (ถ้ามี)', en: 'Bathroom/kitchen exhaust fans (if installed)' },
  ] },
  { id: 'appliances', title: { th: 'เครื่องใช้ไฟฟ้า', en: 'Appliances' }, items: [
    { th: 'เครื่องทำน้ำอุ่น การติดตั้ง สายดิน และการทำงาน (ถ้ามี)', en: 'Water heater — installation, grounding and operation (if installed)' },
    { th: 'เตาและเครื่องดูดควัน การติดตั้งและการใช้งาน (ถ้ามี)', en: 'Stove and range hood — installation and operation (if installed)' },
  ] },
];

// Same wording as "How to Read This Report" in the actual reports.
export const severity: { id: string; en: string; th: string; desc: TH_EN }[] = [
  { id: 'critical', en: 'Critical', th: 'วิกฤต', desc: { th: 'กระทบความปลอดภัย โครงสร้าง หรือระบบหลักของบ้าน ควรแก้ทันทีก่อนรับมอบหรือเข้าอยู่', en: 'Affects safety, structure or a main system of the home. Fix immediately, before handover or move-in.' } },
  { id: 'major', en: 'Major', th: 'สำคัญ', desc: { th: 'กระทบการใช้งานจริง หรืออาจลุกลามเป็นความเสียหายใหญ่ขึ้นหากปล่อยไว้ ควรแก้ก่อนรับมอบ', en: 'Affects everyday use, or may grow into bigger damage if left. Fix before handover.' } },
  { id: 'minor', en: 'Minor', th: 'เล็กน้อย', desc: { th: 'งานเก็บความเรียบร้อยของผิวงานและความสวยงาม ไม่กระทบการใช้งาน ทยอยแก้ได้', en: "Surface finish and cosmetic touch-ups that don't affect use. Can be fixed over time." } },
];

export const statuses: { th: string; en: string; desc: TH_EN }[] = [
  { th: 'ยังไม่แก้ไข', en: 'Not fixed', desc: { th: 'ตรวจพบและยังไม่ได้รับการแก้ไข', en: 'Found and not yet repaired' } },
  { th: 'แก้ไขบางส่วน', en: 'Partly fixed', desc: { th: 'แก้แล้วแต่ยังไม่เรียบร้อย ต้องตรวจซ้ำอีกครั้ง', en: 'Repaired but not complete — needs another check' } },
  { th: 'ตรวจผ่านแล้ว', en: 'Passed', desc: { th: 'แก้เรียบร้อยและผ่านการตรวจซ้ำแล้ว', en: 'Repaired and passed re-inspection' } },
];

// Owner-confirmed 2026-12-07 (thermal, moisture, socket tester, laser level) + drone (confirmed earlier).
export const equipment: { id: string; img: string; title: TH_EN; use: TH_EN }[] = [
  { id: 'thermal', img: '/assets/img/equipment/thermal-camera.webp', title: { th: 'กล้องถ่ายภาพความร้อน', en: 'Thermal camera' }, use: { th: 'หาจุดที่อุณหภูมิผิดปกติ เช่น ความชื้นในผนัง น้ำรั่วใต้ฝ้า หรือจุดร้อนในระบบไฟฟ้า', en: 'Spots temperature anomalies — damp in walls, leaks above ceilings, hot spots in electrical parts.' } },
  { id: 'moisture', img: '/assets/img/equipment/moisture-meter.webp', title: { th: 'เครื่องวัดความชื้น', en: 'Moisture meter' }, use: { th: 'วัดค่าความชื้นในผนังและพื้น ยืนยันจุดที่สงสัยว่ามีน้ำซึม', en: 'Measures moisture in walls and floors to confirm suspected seepage.' } },
  { id: 'socket', img: '/assets/img/equipment/socket-tester.webp', title: { th: 'เครื่องทดสอบเต้ารับ', en: 'Socket tester' }, use: { th: 'ตรวจขั้วสายและสายดินของเต้ารับ', en: 'Checks outlet wiring polarity and grounding.' } },
  { id: 'laser', img: '/assets/img/equipment/laser-level.webp', title: { th: 'เลเซอร์วัดระดับ', en: 'Laser level' }, use: { th: 'ตรวจระดับพื้น แนวผนัง และแนวฝ้า', en: 'Checks floor level, wall and ceiling alignment.' } },
  { id: 'drone', img: '/assets/img/equipment/roof-drone.webp', title: { th: 'โดรนตรวจหลังคา', en: 'Roof drone' }, use: { th: 'ถ่ายภาพหลังคาจากมุมสูงในจุดที่ขึ้นไปไม่ได้อย่างปลอดภัย', en: 'Photographs roofs from above where it is not safe to climb.' } },
];

// From "Limitations & Disclaimer" in the actual reports.
export const limitations: TH_EN[] = [
  { th: 'เป็นการตรวจด้วยสายตาและเครื่องมือแบบไม่ทำลาย (Visual Inspection) ณ วันที่ตรวจ ครอบคลุมเฉพาะส่วนที่มองเห็นและเข้าถึงได้', en: 'A visual, non-destructive inspection on the inspection date, covering visible and accessible areas only.' },
  { th: 'เราไม่รื้อ ถอด เจาะ หรือย้ายส่วนใดของอาคาร เฟอร์นิเจอร์ หรือสิ่งปกคลุม จึงยืนยันสภาพส่วนที่ถูกปิดไม่ได้', en: "We don't dismantle, drill or move any part of the building, furniture or coverings, so concealed areas can't be confirmed." },
  { th: 'การตรวจงานโครงสร้างเป็นการสังเกตเบื้องต้น ไม่ใช่การคำนวณรับน้ำหนักหรือการรับรองความมั่นคงทางวิศวกรรม', en: 'Structural items are observed preliminarily — not a load analysis or an engineering certification.' },
  { th: 'รายงานไม่ใช่การรับประกันสภาพทรัพย์สิน', en: "The report is not a warranty of the property's condition." },
];
