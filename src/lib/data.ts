export type ServiceCategory = "Cleaning" | "Technician" | "Living" | "Rental" | "Resale";

export interface Service {
  id: string;
  category: ServiceCategory;
  name: string;
  nameTh: string;
  duration: string;
  price: string;
  featured?: boolean;
  tag?: string;
  tagline: string;
  blurb: string;
  image: string;
  includes: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface Phase {
  n: string;
  t: string;
  note: string;
}

export interface Category {
  key: ServiceCategory | "All";
  th: string;
  icon: string;
}

export interface ContactInfo {
  address: string[];
  email: string;
  phone: string;
  line: string;
}

export interface NavItem {
  en: string;
  th: string;
  href: string;
}

const U = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const services: Service[] = [
  { id: "standard-cleaning", category: "Cleaning", name: "Standard Cleaning", nameTh: "ทำความสะอาดมาตรฐาน", duration: "2 hrs", price: "฿800", featured: true, tagline: "The weekly reset your home deserves.", blurb: "A thorough clean of living spaces, kitchen and bathrooms — surfaces, floors and fittings — by a vetted, uniformed team. Ideal as a recurring service for owners and tenants alike.", image: U("1581578731548-c64695cc6952"), includes: ["Living areas & bedrooms", "Kitchen & bathrooms", "Floors, surfaces & fittings", "Eco-friendly products"] },
  { id: "premium-cleaning", category: "Cleaning", name: "Premium Cleaning", nameTh: "ทำความสะอาดพรีเมียม", duration: "3 hrs", price: "฿1,500", featured: true, tagline: "Deep, detailed, move-in ready.", blurb: "Everything in Standard, plus interiors of cabinets and appliances, skirting, glass and detail work. The clean we recommend before guests arrive or a tenancy begins.", image: U("1600566753086-00f18fb6b3ea"), includes: ["Full Standard clean", "Inside cabinets & appliances", "Glass, tracks & skirting", "Detail finishing"] },
  { id: "ozone-service", category: "Cleaning", name: "Ozone Service", nameTh: "บริการอบโอโซน", duration: "60 min", price: "฿1,200", tagline: "Air that feels new again.", blurb: "Ozone treatment neutralises odours, mould spores and bacteria left behind in closed rooms — a Phuket essential for villas and units between stays.", image: U("1628177142898-93e36e4e3a50"), includes: ["Odour & smoke neutralising", "Mould & bacteria treatment", "Sealed-room process", "Safe re-entry guidance"] },
  { id: "carpet-cleaning", category: "Cleaning", name: "Carpet Cleaning", nameTh: "ซักพรม", duration: "90 min", price: "฿1,100", tagline: "Lifted, not just vacuumed.", blurb: "Hot-water extraction for rugs and fitted carpets that draws out the dirt a vacuum leaves behind, with controlled drying suited to the humidity here.", image: U("1527515637462-cff94eecc1ac"), includes: ["Pre-treatment of stains", "Hot-water extraction", "Deodorise", "Controlled drying"] },
  { id: "mattress-care", category: "Cleaning", name: "Mattress & Dust-Mite Care", nameTh: "ซักที่นอน · กำจัดไรฝุ่น", duration: "75 min", price: "฿1,400", tagline: "A cleaner night's sleep.", blurb: "Deep extraction and dust-mite treatment for mattresses and upholstery — measurably better air for anyone who shares a room with allergies.", image: U("1615874959474-d609969a20ed"), includes: ["Mattress deep-clean", "Dust-mite treatment", "Upholstery option", "Hypoallergenic finish"] },
  { id: "laundry-service", category: "Cleaning", name: "Laundry Service", nameTh: "บริการซักรีด", duration: "Next-day", price: "From ฿300", tagline: "Collected, cleaned, returned folded.", blurb: "Wash, dry, fold and press with collection and return to your unit. Linens for short-stay turnovers handled on a schedule that fits your bookings.", image: U("1604335399105-a0c585fd81a1"), includes: ["Collection & return", "Wash, dry & fold", "Press & hang", "Short-stay linen plans"] },
  { id: "vacant-room-care", category: "Cleaning", name: "Vacant Room Care", nameTh: "ดูแลห้องว่าง", duration: "Per visit", price: "฿1,000", tagline: "Kept ready, while it waits.", blurb: "Scheduled visits that keep an empty unit aired, dust-free and showing-ready — so it's never a scramble when a viewing or a guest is booked.", image: U("1560185007-c5ca9d2c014d"), includes: ["Air & ventilate", "Dust & surface clean", "Run taps & checks", "Showing-ready finish"] },
  { id: "aircon-cleaning", category: "Technician", name: "Aircon Cleaning", nameTh: "ล้างแอร์", duration: "45 min / unit", price: "฿600", featured: true, tagline: "Cooler, cheaper, healthier air.", blurb: "Coil and filter cleaning that restores cooling and cuts the running cost of every unit. The single most worthwhile maintenance a Phuket home can have.", image: U("1558618666-fcd25c85cd64"), includes: ["Filter & coil clean", "Drainage flush", "Gas-level check", "Per-unit pricing"] },
  { id: "maintenance", category: "Technician", name: "Maintenance & Repairs", nameTh: "งานซ่อมบำรุง", duration: "On quote", price: "On quote", tagline: "One number for every small fix.", blurb: "Plumbing, electrical, carpentry and the long list of small repairs a property accumulates — handled by trusted technicians on a single work order.", image: U("1632759145351-1d592919f522"), includes: ["Plumbing & electrical", "Carpentry & fittings", "Leak & damp repair", "Scheduled or on-call"] },
  { id: "inviswise", category: "Technician", name: "Inviswise Program", nameTh: "โครงการ Inviswise", tag: "NEW", duration: "Survey", price: "On quote", featured: true, tagline: "Invisible safety, uninterrupted view.", blurb: "Near-invisible stainless grilles for windows and balconies — child- and pet-safe protection for high-floor units that keeps the Andaman view entirely intact.", image: U("1600210492493-0946911123ea"), includes: ["On-site safety survey", "316 stainless cabling", "Child & pet safe", "10-year warranty"] },
  { id: "curtains-blinds", category: "Living", name: "Curtains & Blinds", nameTh: "ผ้าม่าน · มู่ลี่", duration: "Consultation", price: "On quote", tagline: "Measured, made, fitted.", blurb: "Made-to-measure curtains, blinds and tracks, chosen with you and installed — including blackout options for bedrooms and the bright Phuket west coast.", image: U("1556228453-efd6c1ff04f6"), includes: ["In-home measure", "Fabric & blackout options", "Track supply & install", "Aftercare"] },
  { id: "decoration", category: "Living", name: "Decoration & Styling", nameTh: "ตกแต่ง · จัดบ้าน", duration: "Project", price: "On quote", tagline: "The finishing touch on a space.", blurb: "Styling and light decoration for owners settling in or preparing a unit to let — art, soft furnishings and the small details that make a room feel finished.", image: U("1505691938895-1758d7feb511"), includes: ["Styling consultation", "Soft furnishings", "Art & accessories", "Let-ready staging"] },
  { id: "home-essentials", category: "Living", name: "Home Essentials", nameTh: "ของใช้จำเป็น", duration: "Made to order", price: "On quote", tagline: "Everything a new home needs, in one delivery.", blurb: "A curated pack of kitchenware, linens and household basics — assembled to your unit and delivered, so a new owner or guest can simply move in.", image: U("1565538810643-b5bdb714032a"), includes: ["Kitchen & dining", "Bed & bath linens", "Cleaning supplies", "Delivered & placed"] },
  { id: "mosquito-net", category: "Living", name: "Mosquito Nets & Screens", nameTh: "มุ้งลวด", duration: "Consultation", price: "On quote", tagline: "Open windows, without the visitors.", blurb: "Fitted insect screens and nets for windows, doors and balconies — letting the sea breeze in and keeping Phuket's mosquitoes firmly out.", image: U("1493809842364-78817add7ffb"), includes: ["In-home measure", "Window & door screens", "Balcony netting", "Discreet fixings"] },
  { id: "room-for-rent", category: "Rental", name: "Room for Rent — 5 Phases", nameTh: "ห้องเช่า · 5 เฟส", duration: "Monthly", price: "From ฿9,000/mo", tagline: "Live within the development.", blurb: "Furnished rooms and units across the five phases of our managed community — with the full suite of cleaning, technician and living services a tap away.", image: U("1545324418-cc1a3fa10c00"), includes: ["Furnished units", "Across Phases 1–5", "Services on demand", "Flexible terms"] },
  { id: "resale-service", category: "Resale", name: "Resale Service", nameTh: "บริการขายต่อ", tag: "NEW", duration: "End to end", price: "Commission", tagline: "List, show and sell — handled.", blurb: "We list your property, stage and photograph it, manage viewings and carry the sale through to handover. Owners get one point of contact, start to finish.", image: U("1560520653-9e0e4c89eb11"), includes: ["Valuation & listing", "Staging & photography", "Managed viewings", "Sale & handover"] },
];

export const phases: Phase[] = [
  { n: "Phase 1", t: "The Lagoon", note: "Studios & 1-bed · fully managed" },
  { n: "Phase 2", t: "The Gardens", note: "1–2 bed residences" },
  { n: "Phase 3", t: "The Terraces", note: "2-bed & duplex units" },
  { n: "Phase 4", t: "The Reserve", note: "Pool-access villas" },
  { n: "Phase 5", t: "The Crest", note: "Hillside villas · sea view" },
];

export const testimonials: Testimonial[] = [
  { quote: "They look after three of our rental units. One call and it's handled — cleaning, aircon, the lot.", name: "Khun Anan P.", role: "Owner · Phase 2", avatar: U("1500648767791-00dcc994a43e", 200) },
  { quote: "We manage our condo from Singapore. The Esquire is the only reason it runs without us.", name: "Marcus T.", role: "Overseas owner", avatar: U("1507003211169-0a1dd7228f2d", 200) },
  { quote: "Booked an aircon clean in two taps and they confirmed within the hour. Exactly as promised.", name: "Khun Suda R.", role: "Tenant · Phase 4", avatar: U("1492562080023-ab3db95bfbce", 200) },
];

export const categories: Category[] = [
  { key: "All", th: "ทั้งหมด", icon: "grid-2x2" },
  { key: "Cleaning", th: "ทำความสะอาด", icon: "sparkles" },
  { key: "Technician", th: "ช่างเทคนิค", icon: "wrench" },
  { key: "Living", th: "ผู้ช่วยในบ้าน", icon: "armchair" },
  { key: "Rental", th: "เช่า", icon: "key-round" },
  { key: "Resale", th: "ขายต่อ", icon: "home" },
];

export const nav: NavItem[] = [
  { en: "Services", th: "บริการ", href: "/services" },
  { en: "Projects", th: "โครงการ", href: "/projects" },
  { en: "About", th: "เกี่ยวกับเรา", href: "/about" },
  { en: "Journal", th: "บทความ", href: "/journal" },
  { en: "Contact", th: "ติดต่อ", href: "/contact" },
];

export const contact: ContactInfo = {
  address: ["The Esquire Residences", "88 Lagoon Road, Choeng Thale", "Thalang, Phuket 83110, Thailand"],
  email: "hello@theesquire.co.th",
  phone: "+66 76 000 000",
  line: "@theesquire",
};

export const hours = [
  { d: "Monday – Friday", h: "08:30 — 18:00" },
  { d: "Saturday", h: "09:00 — 17:00" },
  { d: "Sunday & holidays", h: "On call" },
];

export const bookingTimes = ["09:00", "10:30", "11:30", "13:00", "14:30", "16:00", "17:30", "18:30"];

export const heroImage = U("1600585154340-be6161a56a0c", 1600);
export const interiorImage = U("1600607687939-ce8a6c25118c", 1400);
export const projectsImage = U("1545324418-cc1a3fa10c00", 1400);
