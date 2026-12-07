// Case studies — kept outside the portfolio collection so Decap CMS edits of a
// portfolio entry can't drop these fields. Keyed by the portfolio entry id.
// Rules: real reports only, owner-approved, no project / unit / client names,
// numbers exactly as in the report. Never add an outcome the report doesn't show.
import type { TH_EN } from './inspection';

export type CaseStudy = {
  slug: string;
  portfolioId: string;
  date: TH_EN;
  title: TH_EN;
  summary: TH_EN;
  property: TH_EN;
  concern: TH_EN;
  totals: { total: number; critical: number; major: number; minor: number };
  categories: { th: string; en: string; count: number }[];
  highlights: { severity: 'Critical' | 'Major' | 'Minor'; th: string; en: string }[];
  systems: { th: string; en: string; result: string; note?: TH_EN }[];
  photos: { src: string; caption: TH_EN }[];
  takeaway: TH_EN;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'new-house-2storey-84-findings',
    portfolioId: '10-case-new-house-2storey',
    date: { th: 'ธันวาคม 2569', en: 'December 2026' },
    title: { th: 'บ้านเดี่ยว 2 ชั้นใหม่ พบ 84 จุดก่อนรับมอบ', en: 'New 2-storey house: 84 findings before handover' },
    summary: {
      th: 'บ้านใหม่จากโครงการที่ดูเรียบร้อยจากภายนอก โครงสร้างและหลังคาผ่านทุกหัวข้อ แต่พบ 84 จุดที่ควรให้โครงการแก้ก่อนรับมอบ 23 จุดเป็นระดับ Major เช่น พื้นไม้ยวบ น้ำรั่วที่ข้อต่อวาล์ว และแอร์ห้องนั่งเล่นไม่ทำงาน',
      en: "A new house that looked finished from outside. Structure and roof passed every item, yet we recorded 84 findings for the developer to fix before handover — 23 of them Major, including springy wooden floors, a leaking valve joint and a living-room A/C that didn't work.",
    },
    property: { th: 'บ้านเดี่ยว 2 ชั้น บ้านใหม่ เชียงใหม่', en: 'Detached 2-storey house, new build, Chiang Mai' },
    concern: {
      th: 'เจ้าของต้องการรู้ว่ามีอะไรต้องให้โครงการแก้บ้าง ก่อนเซ็นรับมอบบ้าน',
      en: 'The owner wanted to know everything the developer should fix before signing for the house.',
    },
    totals: { total: 84, critical: 0, major: 23, minor: 61 },
    categories: [
      { th: 'งานสถาปัตยกรรม (ประตู หน้าต่าง ผนัง กระเบื้อง ฝ้า พื้นไม้ ฯลฯ)', en: 'Architectural (doors, windows, walls, tiles, ceilings, wooden floors, etc.)', count: 45 },
      { th: 'พื้นที่ภายนอกอาคาร', en: 'Outdoor areas', count: 15 },
      { th: 'งานระบบไฟฟ้า (อุปกรณ์ไฟฟ้า)', en: 'Electrical (fittings)', count: 7 },
      { th: 'ก๊อกน้ำ สุขภัณฑ์ และอุปกรณ์', en: 'Taps, sanitaryware and fittings', count: 7 },
      { th: 'งานทำความสะอาด', en: 'Cleaning', count: 2 },
      { th: 'อื่น ๆ', en: 'Other', count: 8 },
    ],
    highlights: [
      { severity: 'Major', th: 'พื้นไม้เหยียบยวบ บวม และมีร่องห่าง ในโถงบันไดและห้องนอนชั้น 2', en: 'Springy, swollen and gapped wooden flooring in the stair hall and 2nd-floor bedrooms' },
      { severity: 'Major', th: 'ไม้บันไดเหยียบมีเสียงหลายขั้น และไม้ชานพักบันไดมีรอยแตกร้าว', en: 'Several stair treads creak and the stair landing board is cracked' },
      { severity: 'Major', th: 'น้ำรั่วที่ข้อต่อสต๊อปวาล์ว และท่อระบายน้ำรั่วใต้อ่างล้างหน้า', en: 'Leaking stop-valve joint and a leaking drain under the basin' },
      { severity: 'Major', th: 'กระเบื้องห้องน้ำแตกร้าว และฝารองนั่งชักโครกแตกร้าว', en: 'Cracked bathroom tiles and a cracked toilet seat' },
      { severity: 'Major', th: 'คราบดำในห้องเก็บของ อาจเกิดจากความชื้นสะสม การระบายอากาศไม่เพียงพอ และสารเคมีที่เก็บไว้ แนะนำให้แก้ต้นเหตุ ปรับการระบายอากาศ แล้วทาสีใหม่', en: 'Black staining in the storage room — possibly from trapped moisture, poor ventilation and stored chemicals. Recommended fixing the cause, improving ventilation, then repainting' },
      { severity: 'Major', th: 'ประตูรั้วชนปีกเสารับ', en: 'Fence gate strikes the post wing' },
    ],
    systems: [
      { th: 'งานโครงสร้าง', en: 'Structure', result: '4/4' },
      { th: 'งานหลังคา', en: 'Roof', result: '4/4' },
      { th: 'งานระบบไฟฟ้า', en: 'Electrical', result: '3/3' },
      { th: 'งานระบบสุขาภิบาล', en: 'Sanitary', result: '3/3' },
      { th: 'งานระบบประปา', en: 'Water supply', result: 'fail', note: { th: 'ต้องย้ายเต้ารับไปไว้หลังปั๊มน้ำ สายไฟเสียบไม่ถึง', en: "The outlet behind the water pump needs moving — the cord doesn't reach" } },
      { th: 'ระบบปรับอากาศและระบายอากาศ', en: 'A/C & ventilation', result: 'fail', note: { th: 'แอร์ห้องนั่งเล่นไม่ทำงาน', en: 'Living-room A/C not working' } },
      { th: 'เครื่องใช้ไฟฟ้า', en: 'Appliances', result: 'fail', note: { th: 'เครื่องดูดควันยังไม่ได้ต่อท่อลม', en: 'Range hood duct not connected' } },
    ],
    photos: [
      { src: '/assets/img/cases/new-house-2storey-stairs.webp', caption: { th: 'ไม้บันไดเหยียบมีเสียงหลายขั้น (Major)', en: 'Stair treads creak on several steps (Major)' } },
      { src: '/assets/img/cases/new-house-2storey-valve.webp', caption: { th: 'น้ำรั่วที่ข้อต่อสต๊อปวาล์ว (Major)', en: 'Leaking stop-valve joint (Major)' } },
    ],
    takeaway: {
      th: 'โครงสร้างผ่านไม่ได้แปลว่าบ้านพร้อมอยู่ ปัญหาส่วนใหญ่ในบ้านใหม่เป็นงานเก็บรายละเอียดและงานระบบที่ต้องลองใช้จริงถึงจะเจอ รายการที่ควรเร่งดำเนินการในรายงานช่วยให้เจ้าของแจ้งโครงการแก้ได้ครบในครั้งเดียว',
      en: "A sound structure doesn't mean a house is ready to live in. Most problems in new homes are finishing work and systems that only show up when you actually test them. The report's priority action list gives the owner one complete list to hand to the developer.",
    },
  },
];
