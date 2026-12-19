// Dedicated service pages (/services/<slug>). Owner confirmed 2026-12-07 that
// all four are services WTH actually sells. Prices come from pricing-data.ts;
// services without a published rate say "quote" — never invent a price.
import { types, options, diagnosis, DIAG_EXTRA } from './pricing-data';
import type { TH_EN } from './inspection';

const fmt = (n: number) => n.toLocaleString('en-US');
const from = (id: string) => types.find((t) => t.id === id)!.tiers[0].price as number;
const addOn = (id: string) => options.find((o) => o.id === id)!.add;
const diag = (id: string) => diagnosis.find((d) => d.id === id)!.price;

export type ServicePage = {
  slug: string;
  title: TH_EN;
  metaTitle: string;
  metaDesc: string;
  lead: TH_EN;
  forWho: TH_EN[];
  focus: { title: TH_EN; items: TH_EN[] };
  systems: string[];             // ids from inspection.systems shown on the page
  deliverables: TH_EN[];
  showcase: boolean;
  note?: TH_EN;                  // scope / honesty note specific to this service
  price: { headline: TH_EN; detail: TH_EN; cta: 'pricing' | 'quote' };
  related: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: 'handover',
    title: { th: 'ตรวจรับบ้านและคอนโดก่อนรับมอบ', en: 'Home & Condo Handover Inspection' },
    metaTitle: 'ตรวจรับบ้าน ตรวจรับคอนโดก่อนรับมอบ เชียงใหม่ | WHAT THE HOUSE',
    metaDesc: `ตรวจรับบ้านและคอนโดใหม่จากโครงการก่อนเซ็นรับมอบ เลือกตรวจได้ 1 หรือ 2 รอบ รายงาน PDF ไทยและอังกฤษใน 24 ชม. แพ็กเกจ 2 รอบ คอนโดเริ่ม ${fmt(from('condo'))} บาท บ้านเริ่ม ${fmt(from('house'))} บาท | Handover inspection Chiang Mai`,
    lead: {
      th: 'ตรวจบ้านหรือคอนโดใหม่ก่อนเซ็นรับมอบจากโครงการ ทุกจุดที่พบมีรูป ตำแหน่ง และระดับความรุนแรง ใช้แจ้งโครงการให้แก้ได้ทันที เลือกตรวจได้ 1 หรือ 2 รอบ แพ็กเกจ 2 รอบรวมตรวจซ้ำหลังแก้ไข รอบแรกหาจุดบกพร่อง รอบสองกลับไปตรวจหลังโครงการแก้',
      en: "We inspect your new house or condo before you sign for it. Every finding has photos, a location and a severity rating, ready to hand to the developer. Choose one or two visits. The two-visit package includes a re-inspection after repairs: the first visit finds the defects, the second checks the developer's repairs.",
    },
    forWho: [
      { th: 'ผู้ซื้อบ้านเดี่ยว บ้านแฝด ทาวน์โฮม หรือคอนโดใหม่จากโครงการ', en: 'Buyers of a new detached house, semi-detached, townhome or condo from a developer' },
      { th: 'ผู้ที่ได้รับนัดตรวจรับหรือโอนจากโครงการแล้ว', en: 'Anyone with a handover or transfer appointment already set' },
      { th: 'ผู้ซื้อชาวต่างชาติที่ต้องการรายงานภาษาอังกฤษ', en: 'Foreign buyers who need the report in English' },
    ],
    focus: {
      title: { th: 'สิ่งที่ตรวจในแต่ละห้อง', en: 'What we check in every room' },
      items: [
        { th: 'ผนัง ฝ้าเพดาน พื้น งานกระเบื้อง และงานสี', en: 'Walls, ceilings, floors, tiling and paint' },
        { th: 'ประตู หน้าต่าง วงกบ อุปกรณ์ล็อก และซิลิโคน', en: 'Doors, windows, frames, locks and sealant' },
        { th: 'บิวท์อิน เฟอร์นิเจอร์ และอุปกรณ์ที่ติดตั้งมากับบ้าน', en: 'Built-ins, furniture and fitted equipment' },
        { th: 'สุขภัณฑ์ ก๊อกน้ำ และอุปกรณ์ห้องน้ำ', en: 'Sanitaryware, taps and bathroom fittings' },
        { th: 'เต้ารับ สวิตช์ และดวงโคม', en: 'Outlets, switches and light fixtures' },
        { th: 'พื้นที่ภายนอก รั้ว ประตูรั้ว และรอบตัวบ้าน', en: 'Outdoor areas, fence, gate and around the house' },
      ],
    },
    systems: ['structure', 'roof', 'electrical', 'plumbing', 'sanitary', 'leak-test', 'hvac', 'appliances'],
    deliverables: [
      { th: 'การ์ดของทุกจุดที่พบ แยกตามห้อง พร้อมรูปและระดับ Critical / Major / Minor', en: 'A card for every finding, room by room, with photos and a Critical / Major / Minor rating' },
      { th: 'รายการที่ควรเร่งดำเนินการ (Critical และ Major) เรียงตามความรุนแรง', en: 'A priority action list of Critical and Major items, ordered by severity' },
      { th: 'สรุปงานวิศวกรรมและระบบอาคาร ผ่าน / ไม่ผ่าน ทุกหัวข้อ', en: 'An engineering & systems summary, pass / fail for every item' },
      { th: 'เช็กลิสต์เอกสารและสิ่งที่ควรขอจากโครงการก่อนรับบ้าน', en: 'A checklist of documents and items to request from the developer before handover' },
      { th: 'รอบ 2: รูปก่อน–หลังแก้ และสถานะของแต่ละจุด', en: 'Round 2: before/after photos and a status for every item' },
    ],
    showcase: true,
    price: {
      headline: { th: `แพ็กเกจ 2 รอบ: คอนโดเริ่ม ${fmt(from('condo'))} บาท · บ้านเริ่ม ${fmt(from('house'))} บาท`, en: `Two-visit package: condos from ${fmt(from('condo'))} THB · houses from ${fmt(from('house'))} THB` },
      detail: { th: 'เลือกตรวจได้ 1 หรือ 2 รอบ แพ็กเกจ 2 รอบรวมตรวจซ้ำหลังแก้ไข ราคาคิดตามพื้นที่ใช้สอย คำนวณใบเสนอราคาเองได้ทันที', en: 'Choose one or two visits. The two-visit package includes a re-inspection after repairs. Priced by usable area. Get an instant quote online.' },
      cta: 'pricing',
    },
    related: ['existing-home', 'leak-moisture', 'electrical'],
  },
  {
    slug: 'existing-home',
    title: { th: 'ตรวจบ้านมือสองก่อนซื้อ', en: 'Second-Hand Home Inspection' },
    metaTitle: 'ตรวจบ้านมือสอง ตรวจคอนโดมือสองก่อนซื้อ เชียงใหม่ | WHAT THE HOUSE',
    metaDesc: 'ตรวจสภาพบ้านและคอนโดมือสองก่อนซื้อ รู้ปัญหาจริงก่อนตัดสินใจหรือต่อรองราคา ตรวจ 8 ระบบ รายงาน PDF ไทยและอังกฤษใน 24 ชม. | Second-hand home inspection Chiang Mai',
    lead: {
      th: 'ตรวจบ้านหรือคอนโดมือสองก่อนตัดสินใจซื้อ ให้คุณรู้สภาพจริงของบ้าน รู้ว่าอะไรต้องซ่อมก่อนเข้าอยู่ และมีข้อมูลไว้ประกอบการต่อรองราคา',
      en: "We inspect a second-hand house or condo before you commit — so you know its real condition, what needs repairing before you move in, and have facts to support your price negotiation.",
    },
    forWho: [
      { th: 'ผู้ที่กำลังจะซื้อบ้านหรือคอนโดมือสอง', en: 'Anyone about to buy a second-hand house or condo' },
      { th: 'ผู้ที่ต้องการข้อมูลไว้ต่อรองราคาหรือวางงบซ่อม', en: 'Buyers who want facts for negotiation or a repair budget' },
      { th: 'นักลงทุนที่ซื้อบ้านมาปรับปรุงหรือปล่อยเช่า', en: 'Investors buying to renovate or rent out' },
    ],
    focus: {
      title: { th: 'จุดที่ควรดูเป็นพิเศษในบ้านมือสอง', en: 'What matters most in a second-hand home' },
      items: [
        { th: 'ร่องรอยน้ำรั่วซึมที่ฝ้า ผนัง และหลังคา', en: 'Signs of leaks at ceilings, walls and roof' },
        { th: 'ความชื้นในผนังและพื้น', en: 'Damp in walls and floors' },
        { th: 'ตู้ไฟ เบรกเกอร์ กันดูด และสายดิน', en: 'Panel, breakers, RCD and grounding' },
        { th: 'ระบบประปา ปั๊มน้ำ และถังเก็บน้ำ', en: 'Plumbing, water pump and tank' },
        { th: 'รอยร้าวและการทรุดตัว', en: 'Cracks and settlement' },
        { th: 'สภาพประตู หน้าต่าง และงานระบบที่ใช้งานมานาน', en: 'Condition of doors, windows and ageing systems' },
      ],
    },
    systems: ['structure', 'roof', 'electrical', 'plumbing', 'sanitary', 'hvac', 'appliances'],
    deliverables: [
      { th: 'การ์ดของทุกจุดที่พบ พร้อมรูปและระดับ Critical / Major / Minor', en: 'A card for every finding, with photos and a Critical / Major / Minor rating' },
      { th: 'รายการที่ควรเร่งดำเนินการ ใช้วางลำดับการซ่อม', en: 'A priority action list to plan repairs' },
      { th: 'สรุปงานวิศวกรรมและระบบอาคาร ผ่าน / ไม่ผ่าน ทุกหัวข้อ', en: 'An engineering & systems summary, pass / fail for every item' },
      { th: 'รายงาน PDF ภายใน 24 ชั่วโมง ฉบับไทยและฉบับอังกฤษ', en: 'PDF report within 24 hours, Thai and English editions' },
    ],
    showcase: true,
    note: {
      th: 'บ้านที่มีผู้อยู่อาศัยหรือมีเฟอร์นิเจอร์ เราไม่ย้ายของหรือรื้อสิ่งปกคลุม ส่วนที่ถูกบังจึงตรวจได้เท่าที่มองเห็น',
      en: "In an occupied or furnished home we don't move belongings or remove coverings, so hidden areas are checked only as far as they're visible.",
    },
    price: {
      headline: { th: `ราคาตามตารางตรวจบ้าน + ทรัพย์มือสอง (คอนโด +${fmt(addOn('used-condo'))} / บ้าน +${fmt(addOn('used-house'))} บาท)`, en: `Standard rate + second-hand surcharge (condo +${fmt(addOn('used-condo'))} / house +${fmt(addOn('used-house'))} THB)` },
      detail: { th: 'เลือกตรวจได้ 1 หรือ 2 รอบ แพ็กเกจ 2 รอบรวมตรวจซ้ำหลังแก้ไข คำนวณใบเสนอราคาเองได้ทันที', en: 'Choose one or two visits. The two-visit package includes a re-inspection after repairs. Get an instant quote online.' },
      cta: 'pricing',
    },
    related: ['handover', 'leak-moisture', 'electrical'],
  },
  {
    slug: 'leak-moisture',
    title: { th: 'ตรวจหาน้ำรั่วและความชื้น', en: 'Leak & Moisture Inspection' },
    metaTitle: 'ตรวจหาน้ำรั่ว ตรวจความชื้น ด้วยกล้องความร้อน เชียงใหม่ | WHAT THE HOUSE',
    metaDesc: 'ตรวจหาจุดน้ำรั่วซึมและความชื้นในบ้านและคอนโด ด้วยกล้องถ่ายภาพความร้อน เครื่องวัดความชื้น และการทดสอบฉีดน้ำ ตรวจแบบไม่รื้อไม่เจาะ | Leak detection Chiang Mai',
    lead: {
      th: 'มีคราบน้ำ ฝ้าบวม สีพอง หรือกลิ่นอับ แต่ยังไม่รู้ว่าน้ำมาจากไหน เราใช้กล้องถ่ายภาพความร้อน เครื่องวัดความชื้น และการทดสอบฉีดน้ำหรือขังน้ำ เพื่อหาขอบเขตของความชื้นและจุดที่น่าจะเป็นต้นทาง ก่อนเรียกช่างมารื้อซ่อม',
      en: "Water stains, a sagging ceiling, blistering paint or a musty smell — but no idea where the water comes from? We use a thermal camera, a moisture meter and water spray or ponding tests to map the damp area and the likely source, before anyone starts opening things up.",
    },
    forWho: [
      { th: 'บ้านหรือคอนโดที่มีน้ำรั่วซึมหรือคราบน้ำซ้ำ ๆ', en: 'Homes or condos with recurring leaks or water stains' },
      { th: 'ผู้ที่ต้องการข้อมูลก่อนให้ช่างหรือนิติบุคคลเข้าซ่อม', en: 'Owners who want facts before a contractor or building management starts repairs' },
      { th: 'คอนโดที่น้ำซึมจากห้องข้างบนหรือข้างเคียง', en: 'Condos with water coming from the unit above or next door' },
    ],
    focus: {
      title: { th: 'จุดที่เราตรวจ', en: 'Where we look' },
      items: [
        { th: 'ฝ้าเพดานและใต้หลังคา', en: 'Ceilings and under the roof' },
        { th: 'ผนังภายในและภายนอก', en: 'Interior and exterior walls' },
        { th: 'ขอบประตู หน้าต่าง และวงกบ (ทดสอบฉีดน้ำ)', en: 'Door and window frames (water spray test)' },
        { th: 'พื้นห้องน้ำและระเบียง (ทดสอบขังน้ำ)', en: 'Bathroom and balcony floors (ponding test)' },
        { th: 'ท่อประปา ข้อต่อ และท่อน้ำทิ้ง', en: 'Water pipes, fittings and drains' },
        { th: 'ท่อน้ำทิ้งแอร์', en: 'A/C condensate drains' },
      ],
    },
    systems: ['leak-test', 'roof', 'plumbing', 'sanitary'],
    deliverables: [
      { th: 'ตำแหน่งและขอบเขตของความชื้นที่พบ พร้อมรูปถ่าย', en: 'The location and extent of the damp found, with photos' },
      { th: 'จุดที่น่าจะเป็นต้นทางของน้ำ เมื่อประเมินได้จากหลักฐานที่ตรวจพบ', en: 'The likely source of the water, where the evidence allows' },
      { th: 'ระดับความรุนแรงและสิ่งที่ควรทำต่อ', en: 'A severity rating and recommended next steps' },
      { th: 'รายงาน PDF ฉบับไทยและฉบับอังกฤษ', en: 'PDF report, Thai and English editions' },
    ],
    showcase: false,
    note: {
      th: 'เป็นการตรวจแบบไม่รื้อไม่เจาะ ต้นทางของน้ำบางกรณีอยู่ในส่วนที่ถูกปิด เราจะบอกตรง ๆ ว่ายืนยันได้แค่ไหน และจุดใดที่ช่างต้องเปิดตรวจเพิ่ม',
      en: "This is a non-destructive inspection. Sometimes the source is inside a closed-up area — we'll tell you plainly how far it can be confirmed and where a contractor would need to open up.",
    },
    price: {
      headline: { th: `น้ำรั่ว/ซึม ${fmt(diag('leak'))} บาท · หลังคารั่ว ${fmt(diag('roof'))} บาท · ความชื้น/เชื้อรา ${fmt(diag('damp'))} บาท`, en: `Leak/seepage ${fmt(diag('leak'))} THB · roof leak ${fmt(diag('roof'))} THB · damp/mould ${fmt(diag('damp'))} THB` },
      detail: { th: `ราคาเดียวกันทั้งคอนโดและบ้าน รวมรายงาน PDF ตรวจหลายปัญหาในครั้งเดียว +${fmt(DIAG_EXTRA)} บาทต่อเรื่อง ส่งรูปจุดที่มีปัญหามาทาง LINE เพื่อจองคิวได้`, en: `Same price for condos and houses, PDF report included. Each extra problem on the same visit +${fmt(DIAG_EXTRA)} THB. Send photos on LINE to book.` },
      cta: 'quote',
    },
    related: ['electrical', 'existing-home', 'handover'],
  },
  {
    slug: 'electrical',
    title: { th: 'ตรวจระบบไฟฟ้า', en: 'Electrical System Inspection' },
    metaTitle: 'ตรวจระบบไฟฟ้าในบ้าน ตรวจสายดิน ตู้ไฟ กันดูด เชียงใหม่ | WHAT THE HOUSE',
    metaDesc: 'ตรวจระบบไฟฟ้าในบ้านและคอนโด ตู้ควบคุม เบรกเกอร์ กันดูด RCD/RCBO สายดิน ขั้วเต้ารับ และจุดร้อนด้วยกล้องความร้อน รายงาน PDF ไทยและอังกฤษ | Electrical inspection Chiang Mai',
    lead: {
      th: 'ตรวจความปลอดภัยของระบบไฟฟ้าในบ้านหรือคอนโด ตั้งแต่ตู้ควบคุม เบรกเกอร์ และกันดูด ไปจนถึงขั้วสายและสายดินของเต้ารับทุกจุด ใช้กล้องถ่ายภาพความร้อนหาจุดร้อนผิดปกติ แล้วสรุปเป็นรายงานที่ส่งต่อให้ช่างไฟฟ้าแก้ไขได้',
      en: 'A safety check of the electrical system in your house or condo — from the panel, breakers and RCD protection to the polarity and grounding of every outlet — with a thermal camera to spot abnormal hot spots, summed up in a report you can hand to an electrician.',
    },
    forWho: [
      { th: 'บ้านเก่าหรือบ้านมือสองที่ไม่รู้ประวัติการเดินสายไฟ', en: 'Older or second-hand homes with unknown wiring history' },
      { th: 'บ้านที่ไฟตก เบรกเกอร์ตัดบ่อย หรือเคยโดนไฟดูด', en: 'Homes with frequent tripping, voltage drops or shocks' },
      { th: 'ก่อนติดตั้งเครื่องทำน้ำอุ่น แอร์ หรืออุปกรณ์กินไฟเพิ่ม', en: 'Before adding a water heater, A/C or other heavy loads' },
    ],
    focus: {
      title: { th: 'สิ่งที่ตรวจ', en: 'What we check' },
      items: [
        { th: 'ตู้ควบคุมไฟและขนาดเบรกเกอร์ตามวงจร', en: 'Panel board and breaker sizing per circuit' },
        { th: 'กันดูด (RCD/RCBO) มีและทำงาน', en: 'RCD/RCBO protection present and working' },
        { th: 'ขั้วสายและสายดินของเต้ารับ ด้วยเครื่องทดสอบเต้ารับ', en: 'Outlet polarity and grounding, with a socket tester' },
        { th: 'การต่อลงดินของจุดที่ต้องมีสายดิน', en: 'Grounding at every point that needs it' },
        { th: 'จุดร้อนผิดปกติ ด้วยกล้องถ่ายภาพความร้อน', en: 'Abnormal hot spots, with a thermal camera' },
        { th: 'เครื่องทำน้ำอุ่นและดวงโคม', en: 'Water heaters and light fixtures' },
      ],
    },
    systems: ['electrical', 'appliances'],
    deliverables: [
      { th: 'ผลตรวจทุกหัวข้อแบบ ผ่าน / ไม่ผ่าน พร้อมหมายเหตุ', en: 'Pass / fail for every item, with remarks' },
      { th: 'ตำแหน่งของจุดที่พบ พร้อมรูปและระดับความรุนแรง', en: 'Location of each finding, with photos and a severity rating' },
      { th: 'รายการที่ควรเร่งแก้ เพื่อส่งต่อให้ช่างไฟฟ้า', en: 'A priority list to hand to your electrician' },
      { th: 'รายงาน PDF ฉบับไทยและฉบับอังกฤษ', en: 'PDF report, Thai and English editions' },
    ],
    showcase: false,
    note: {
      th: 'เราตรวจและรายงานผล ไม่ได้รับซ่อม การแก้ไขควรทำโดยช่างไฟฟ้า ตรวจโดยไม่เปิดรื้อสายที่ฝังในผนัง',
      en: "We inspect and report; we don't carry out repairs — those should be done by an electrician. Wiring concealed in walls is not opened up.",
    },
    price: {
      headline: { th: `ตรวจระบบไฟฟ้า ${fmt(diag('electrical'))} บาท`, en: `Electrical check ${fmt(diag('electrical'))} THB` },
      detail: { th: `ราคาเดียวกันทั้งคอนโดและบ้าน รวมรายงาน PDF ตรวจปัญหาอื่นเพิ่มในครั้งเดียว +${fmt(DIAG_EXTRA)} บาทต่อเรื่อง ทักมาทาง LINE เพื่อจองคิวได้`, en: `Same price for condos and houses, PDF report included. Each extra problem on the same visit +${fmt(DIAG_EXTRA)} THB. Message us on LINE to book.` },
      cta: 'quote',
    },
    related: ['leak-moisture', 'existing-home', 'handover'],
  },
];
