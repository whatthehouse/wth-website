// ─────────────────────────────────────────────────────────────────────────────
// Shared pricing data — the single source of truth for BOTH the public pricing
// page (/pricing) and the hidden partner page (/partner). Change a rate here and
// it updates on both pages. Keep this file free of page-specific markup/logic.
// ─────────────────────────────────────────────────────────────────────────────

// ── VAT statement ──────────────────────────────────────────────────────────
// Deliberately NOT stated anywhere yet — the owner is still registering the company.
// Planned policy once registered: the quoted prices are the base, and VAT is ADDED
// ON TOP for customers who want a tax invoice (the customer bears it).
// To switch it on later, just fill this in — it then shows on the page, in the
// calculator result and on the PDF quotation automatically:
//   export const VAT_NOTE = { th: 'ราคายังไม่รวมภาษีมูลค่าเพิ่ม 7% (กรณีต้องการใบกำกับภาษี)',
//                             en: 'Prices exclude 7% VAT (added if a tax invoice is required).' };
export const VAT_NOTE: { th: string; en: string } | null = null;
export const QUOTE_VALID_DAYS = 30;

// ── Packages ───────────────────────────────────────────────────────────────
// The rate-card tables are the 2-round price (the main package).
// A single-round package is a FIXED amount cheaper than the 2-round price
// (condo −1,000, house −1,500) for budget / second-hand / one-opinion customers.
// Buying the 2nd round LATER costs a fixed condo 1,500 / house 2,000. Because that fee
// is always larger than the single-round saving, single round + a later 2nd round always
// costs more than the 2-round package, so committing up front is the cheaper choice.
export const ROUND1_DISCOUNT: Record<string, number> = { condo: 1000, house: 1500 };
export const ROUND2_LATER: Record<string, number> = { condo: 1500, house: 2000 };
export const roundUp500 = (n: number) => Math.ceil(n / 500) * 500;
export const onePrice = (p: number | null, typeId: string) => (p === null ? null : p - ROUND1_DISCOUNT[typeId]);

// ── Property types & price tiers (from the company rate card) ───────────────
export const types = [
  {
    id: 'condo',
    th: 'คอนโดมิเนียม', en: 'Condominium',
    icon: `<svg viewBox="0 0 24 24" width="26" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="18" rx="2"/><path d="M8 3v18M16 3v18M2 9h20M2 15h20"/></svg>`,
    tiers: [
      { max: 30,  price: 3000,  th: 'ไม่เกิน 30 ตร.ม.', en: 'Up to 30 sq.m.' },
      { max: 50,  price: 3500,  th: '31–50 ตร.ม.',      en: '31–50 sq.m.' },
      { max: 70,  price: 4500,  th: '51–70 ตร.ม.',      en: '51–70 sq.m.' },
      { max: 100, price: 5500,  th: '71–100 ตร.ม.',     en: '71–100 sq.m.' },
      { max: 150, price: 6500,  th: '101–150 ตร.ม.',    en: '101–150 sq.m.' },
      { max: 200, price: 7500,  th: '151–200 ตร.ม.',    en: '151–200 sq.m.' },
      { max: null, price: null, th: 'มากกว่า 200 ตร.ม.', en: 'Over 200 sq.m.' },
    ],
  },
  {
    id: 'house',
    th: 'บ้าน', en: 'House',
    icon: `<svg viewBox="0 0 24 24" width="26" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 21v-6h6v6"/></svg>`,
    tiers: [
      { max: 120, price: 5000,  th: 'ไม่เกิน 120 ตร.ม.', en: 'Up to 120 sq.m.' },
      { max: 150, price: 5500,  th: '121–150 ตร.ม.',     en: '121–150 sq.m.' },
      { max: 200, price: 6000,  th: '151–200 ตร.ม.',     en: '151–200 sq.m.' },
      { max: 250, price: 6500,  th: '201–250 ตร.ม.',     en: '201–250 sq.m.' },
      { max: 300, price: 7000,  th: '251–300 ตร.ม.',     en: '251–300 sq.m.' },
      { max: 350, price: 7500,  th: '301–350 ตร.ม.',     en: '301–350 sq.m.' },
      { max: 400, price: 8000,  th: '351–400 ตร.ม.',     en: '351–400 sq.m.' },
      { max: 500, price: 9000,  th: '401–500 ตร.ม.',     en: '401–500 sq.m.' },
      { max: null, price: null, th: 'มากกว่า 500 ตร.ม.',  en: 'Over 500 sq.m.' },
    ],
    note: { th: 'ใช้กับบ้านเดี่ยว บ้านแฝด และทาวน์โฮมทุกจำนวนชั้น คิดตามพื้นที่ใช้สอยรวม ตรวจสระว่ายน้ำและระบบโซลาร์เซลล์คิดเพิ่มตามรายการด้านล่าง', en: 'Covers detached, semi-detached and townhomes of any number of storeys, priced by total usable area. Pool and solar inspections are charged as listed below.' },
  },
];

// ── Optional extras. `add` = fixed THB added to the job (same for either package) ──
// Kept to a few fixed-price items so customers can see the cost at a glance.
// Second-hand is split per type (condo +500 / house +1,000) but shows as one label.
export const options = [
  { id: 'pool',  for: ['house'], add: 1500, th: 'ตรวจสระว่ายน้ำ',      en: 'Swimming pool inspection' },
  { id: 'solar', for: ['house'], add: 3000, th: 'ตรวจระบบโซลาร์เซลล์', en: 'Solar panel system inspection' },
  { id: 'used-condo', for: ['condo'], add: 500,  th: 'ทรัพย์มือสอง', en: 'Second-hand property' },
  { id: 'used-house', for: ['house'], add: 1000, th: 'ทรัพย์มือสอง', en: 'Second-hand property' },
];

// ── Included scope / extras / custom-quote conditions / terms ───────────────
export const included = {
  th: [
    'ตรวจครอบคลุมทุกระบบสำคัญ — โครงสร้าง งานสถาปัตยกรรม ระบบไฟฟ้า ประปา สุขาภิบาล หลังคา และจุดรั่วซึม',
    'ตรวจด้วยเครื่องมือระดับมืออาชีพ — กล้องถ่ายภาพความร้อน เครื่องวัดความชื้น และกล้องส่องท่อ เจาะหาปัญหาที่ซ่อนอยู่ซึ่งตาเปล่ามองไม่เห็น',
    'ทีมผู้ตรวจมืออาชีพ ตรวจตามเช็กลิสต์มาตรฐานอย่างเป็นระบบ ครอบคลุมทุกระบบหลัก',
    'รายงาน PDF สองภาษา (ไทย-อังกฤษ) — ภาพถ่ายทุกจุดที่พบ ระดับความรุนแรง และแนวทางแก้ไข ส่งภายใน 24 ชั่วโมง',
    'กลับไปตรวจซ้ำอีก 1 รอบ ยืนยันว่าผู้รับเหมาแก้ไขครบก่อนคุณเซ็นรับมอบ (แพ็กเกจ 2 รอบ)',
    'เป็นกลาง อยู่ข้างคุณ — ไม่มีส่วนได้เสียกับโครงการ ไม่เสนองานก่อสร้างหรืองานซ่อมระหว่างตรวจ ใช้รายงานเป็นหลักฐานเจรจาได้',
    'ปรึกษาทีมงานเพิ่มเติมหลังรับรายงานได้ฟรี ทาง LINE หรือโทรศัพท์',
    'รวมค่าเดินทางในเชียงใหม่แล้ว ไม่มีค่าใช้จ่ายแอบแฝง',
  ],
  en: [
    'Covers every key system — structure, architecture, electrical, plumbing, sanitary, roof and water leakage',
    'Professional-grade tools — thermal camera, moisture meter and pipe endoscope that reveal defects hidden from the naked eye',
    'Professional inspectors working through a standardised, systematic checklist covering every major system',
    'Bilingual (Thai–English) PDF report — photos of every finding, severity ratings and repair guidance, delivered within 24 hours',
    'One follow-up re-inspection to confirm every defect is fixed before you sign off (2-round package)',
    'Independent and on your side — no stake in any developer, and no building or repair work pitched during the inspection; the report stands as evidence in negotiations',
    'Free follow-up consultation with our team by LINE or phone after you receive the report',
    'Travel within Chiang Mai included — no hidden charges',
  ],
};

export const extras = [
  { th: 'ซื้อตรวจรอบที่ 2 ภายหลัง', subTh: '(หลังเลือกแพ็กเกจรอบเดียว)', en: 'Adding round 2 later', subEn: '(after a single-round package)', price: { th: 'คอนโด 1,500 / บ้าน 2,000 บาท', en: 'Condo 1,500 / house 2,000 THB' } },
  { th: 'ตรวจรอบที่ 3 เป็นต้นไป — คอนโด',        en: '3rd round onwards — condo',          price: { th: '1,000 บาท/ครั้ง', en: '1,000 THB/visit' } },
  { th: 'ตรวจรอบที่ 3 เป็นต้นไป — บ้าน',        en: '3rd round onwards — house', price: { th: '2,000 บาท/ครั้ง', en: '2,000 THB/visit' } },
  { th: 'บ้านหรือคอนโดมือสอง',                    en: 'Second-hand property',                price: { th: 'คอนโด 500 / บ้าน 1,000 บาท', en: 'Condo 500 / house 1,000 THB' } },
  { th: 'ตรวจสระว่ายน้ำ',                         en: 'Swimming pool inspection',            price: { th: '1,500 บาท', en: '1,500 THB' } },
  { th: 'ตรวจระบบโซลาร์เซลล์',                    en: 'Solar panel system inspection',       price: { th: '3,000 บาท', en: '3,000 THB' } },
  { th: 'เดินทางนอกเชียงใหม่',                    en: 'Travel outside Chiang Mai',     price: { th: 'คิดตามระยะทาง', en: 'By distance' } },
];

// ── Problem diagnosis (ตรวจหาสาเหตุปัญหาบ้าน) — owner-approved 2026-12-19 ──────
// Priced per problem, same for condo and house, bilingual PDF report included,
// travel follows the normal rule. Each extra problem on the same visit: +DIAG_EXTRA.
export const DIAG_EXTRA = 1500;
export const diagnosis = [
  { id: 'leak',      price: 2500, th: 'น้ำรั่ว / น้ำซึม',          en: 'Water leak / seepage',
    scopeTh: '1 บริเวณ เช่น ห้องน้ำ 1 ห้อง หรือฝ้า 1 จุด', scopeEn: 'One area, e.g. one bathroom or one ceiling spot' },
  { id: 'roof',      price: 3000, th: 'หลังคารั่ว',               en: 'Roof leak',
    scopeTh: 'หลังคาทั้งหลัง ขึ้นสำรวจหลังคาและใต้หลังคา', scopeEn: 'The whole roof, on top and in the roof space' },
  { id: 'structure', price: 3500, th: 'โครงสร้างทรุด / แตกร้าว',   en: 'Settlement / structural cracks',
    scopeTh: 'ทั้งหลัง วัดระดับ แนวดิ่ง และบันทึกรอยร้าว ประเมินโดยวิศวกร', scopeEn: 'Whole property: levels, plumb and crack mapping, assessed by an engineer' },
  { id: 'electrical',price: 2500, th: 'ระบบไฟฟ้า',                en: 'Electrical system',
    scopeTh: 'ไฟตก ไฟรั่ว เบรกเกอร์ตัดบ่อย ตรวจตู้ไฟ กันดูด สายดิน เต้ารับ', scopeEn: 'Voltage drops, leakage, tripping breakers: panel, RCD, earthing, outlets' },
  { id: 'plumbing',  price: 2500, th: 'ระบบประปา',                en: 'Plumbing system',
    scopeTh: 'แรงดันน้ำ ทดสอบท่อรั่ว และมิเตอร์น้ำ', scopeEn: 'Water pressure, pipe leak test and water meter' },
  { id: 'damp',      price: 2500, th: 'ความชื้น / เชื้อรา',        en: 'Damp / mould',
    scopeTh: 'ทั้งห้องหรือทั้งชั้นที่มีปัญหา', scopeEn: 'The whole affected room or floor' },
];
export const diagnosisNotes = {
  th: [
    'ราคาเดียวกันทั้งคอนโดและบ้าน รวมรายงาน PDF พร้อมแนวทางแก้ไข',
    `ตรวจหลายปัญหาในครั้งเดียวกัน เรื่องถัดไป +${DIAG_EXTRA.toLocaleString('en-US')} บาทต่อเรื่อง`,
    'ค่าเดินทางใช้เกณฑ์เดียวกับงานตรวจบ้าน',
    'ไม่รวมงานรื้อ เจาะ หรือเปิดผิว หากจำเป็นจะแจ้งราคาก่อนทุกครั้ง',
    'งานโครงสร้างประเมินโดยวิศวกร หากต้องการเอกสารรับรองโครงสร้าง แจ้งราคาแยก',
    'มีปัญหา 3 เรื่องขึ้นไป แนะนำให้ตรวจทั้งหลังซึ่งคุ้มกว่า',
    'ทรัพย์เกิน 300 ตร.ม. หรืออาคารพาณิชย์ ประเมินราคาเป็นรายกรณี',
  ],
  en: [
    'Same price for condos and houses; includes the PDF report with repair guidance',
    `Several problems on one visit: each additional problem +${DIAG_EXTRA.toLocaleString('en-US')} THB`,
    'Travel charges follow the same rule as our inspections',
    'Excludes opening up, drilling or removing finishes; we quote before any of that',
    'Structural problems are assessed by an engineer; a signed structural certificate is quoted separately',
    'With three or more problems, a full inspection is usually better value',
    'Properties over 300 sq.m. or commercial buildings are quoted individually',
  ],
};

export const customQuote = {
  th: [
    'พื้นที่เกินช่วงราคาที่กำหนดในตาราง',
    'บ้านหรู คฤหาสน์ Penthouse หรืออาคารที่มีงานระบบซับซ้อน',
    'บ้านที่มีลิฟต์ หรือระบบบ้านอัจฉริยะจำนวนมาก',
    'บ้านตัวอย่างหรือทรัพย์ที่มีเฟอร์นิเจอร์บิวต์อินเต็มพื้นที่',
    'บ้านมือสองที่มีอายุ สภาพ หรือประวัติการต่อเติมซับซ้อน',
    'หน้างานต่างจังหวัดหรือพื้นที่ที่มีข้อจำกัดในการเดินทาง',
  ],
  en: [
    'Areas beyond the tiers listed in the tables',
    'Luxury homes, mansions, penthouses or complex building systems',
    'Homes with a lift or extensive smart-home systems',
    'Show homes or properties fully fitted with built-in furniture',
    'Older second-hand homes or complex renovation history',
    'Sites in other provinces or with access limitations',
  ],
};

export const terms = {
  th: [
    `ใบเสนอราคานี้มีอายุ ${QUOTE_VALID_DAYS} วันนับจากวันที่ออกเอกสาร`,
    'ราคาคำนวณจากพื้นที่ใช้สอยตามแบบบ้าน สัญญาซื้อขาย หรือข้อมูลจากโครงการ',
    'ลูกค้าแจ้งประเภททรัพย์ พื้นที่ใช้สอย จำนวนชั้น จำนวนห้องน้ำ และระบบพิเศษก่อนเสนอราคา',
    'หากข้อมูลหน้างานไม่ตรงกับที่แจ้ง บริษัทขอสงวนสิทธิ์ปรับราคาให้เหมาะสมก่อนเริ่มงาน',
    'การตรวจรอบที่ 2 ต้องนัดภายใน 60 วันหลังการตรวจครั้งแรก',
    'การตรวจรอบที่ 2 ครอบคลุมเฉพาะรายการแก้ไขจากรายงานครั้งแรก',
    'การทดสอบเป็นแบบไม่ทำลาย ตรวจเฉพาะพื้นที่หรืออุปกรณ์ที่เข้าถึงได้อย่างปลอดภัย',
    'ราคาไม่รวมการรื้อ เปิดฝ้า เจาะผนัง ทดสอบโครงสร้างเชิงลึก หรือออกใบรับรองทางวิศวกรรม',
    'การเลื่อนนัดกรุณาแจ้งล่วงหน้าไม่น้อยกว่า 24–48 ชั่วโมง',
  ],
  en: [
    `This quotation is valid for ${QUOTE_VALID_DAYS} days from the date of issue`,
    'Pricing is based on usable area from the drawings, sale contract or project data',
    'Please tell us the property type, area, storeys, bathrooms and special systems before we quote',
    'If the site differs from the information given, we may adjust the price before starting',
    'The re-inspection must be booked within 60 days of the first inspection',
    'The re-inspection covers only the defects listed in the first report',
    'Testing is non-destructive and limited to safely accessible areas and equipment',
    'Excludes demolition, opening ceilings, drilling walls, deep structural testing or engineering certification',
    'Please reschedule at least 24–48 hours in advance',
  ],
};
