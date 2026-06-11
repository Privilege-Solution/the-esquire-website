export type ServiceCategory = "Cleaning" | "Technician" | "Living";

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

export interface ServiceCategoryMeta {
  slug: string;
  key: ServiceCategory;
  en: string;
  th: string;
}

export interface ContactInfo {
  address: string[];
  email: string;
  phone: string;
  line: string;
}

export interface NavChild {
  en: string;
  th: string;
  href: string;
}

export interface NavItem {
  en: string;
  th: string;
  href: string;
  children?: NavChild[];
}

export interface Property {
  id: string;
  type: "rental" | "resale";
  title: string;
  titleTh: string;
  phase: string;
  beds: number;
  baths: number;
  size: string;
  price: string;
  tag?: string;
  tagline: string;
  excerpt: string;
  blurb: string;
  image: string;
  gallery?: string[];
  features: string[];
}

export interface InvisewiseProgram {
  id: "70-30" | "80-20";
  ratio: string;
  ownerShare: number;
  esquireShare: number;
  name: string;
  nameTh: string;
  tagline: string;
  blurb: string;
  idealFor: string;
  includes: string[];
  highlight?: boolean;
}

export interface NewsPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  date: string;
}

export interface InvisewiseComparisonRow {
  label: string;
  seventyThirty: string;
  eightyTwenty: string;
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
  { id: "curtains-blinds", category: "Living", name: "Curtains & Blinds", nameTh: "ผ้าม่าน · มู่ลี่", duration: "Consultation", price: "On quote", tagline: "Measured, made, fitted.", blurb: "Made-to-measure curtains, blinds and tracks, chosen with you and installed — including blackout options for bedrooms and the bright Phuket west coast.", image: U("1556228453-efd6c1ff04f6"), includes: ["In-home measure", "Fabric & blackout options", "Track supply & install", "Aftercare"] },
  { id: "decoration", category: "Living", name: "Decoration & Styling", nameTh: "ตกแต่ง · จัดบ้าน", duration: "Project", price: "On quote", tagline: "The finishing touch on a space.", blurb: "Styling and light decoration for owners settling in or preparing a unit to let — art, soft furnishings and the small details that make a room feel finished.", image: U("1505691938895-1758d7feb511"), includes: ["Styling consultation", "Soft furnishings", "Art & accessories", "Let-ready staging"] },
  { id: "home-essentials", category: "Living", name: "Home Essentials", nameTh: "ของใช้จำเป็น", duration: "Made to order", price: "On quote", tagline: "Everything a new home needs, in one delivery.", blurb: "A curated pack of kitchenware, linens and household basics — assembled to your unit and delivered, so a new owner or guest can simply move in.", image: U("1565538810643-b5bdb714032a"), includes: ["Kitchen & dining", "Bed & bath linens", "Cleaning supplies", "Delivered & placed"] },
  { id: "mosquito-net", category: "Living", name: "Mosquito Nets & Screens", nameTh: "มุ้งลวด", duration: "Consultation", price: "On quote", tagline: "Open windows, without the visitors.", blurb: "Fitted insect screens and nets for windows, doors and balconies — letting the sea breeze in and keeping Phuket's mosquitoes firmly out.", image: U("1493809842364-78817add7ffb"), includes: ["In-home measure", "Window & door screens", "Balcony netting", "Discreet fixings"] },
];

export const serviceCategories: ServiceCategoryMeta[] = [
  { slug: "cleaning", key: "Cleaning", en: "Cleaning", th: "ทำความสะอาด" },
  { slug: "technician", key: "Technician", en: "Technician", th: "ช่างเทคนิค" },
  { slug: "living", key: "Living", en: "Living", th: "ผู้ช่วยในบ้าน" },
];

export const phases: Phase[] = [
  { n: "Phase 1", t: "The Lagoon", note: "Studios & 1-bed · fully managed" },
  { n: "Phase 2", t: "The Gardens", note: "1–2 bed residences" },
  { n: "Phase 3", t: "The Terraces", note: "2-bed & duplex units" },
  { n: "Phase 4", t: "The Reserve", note: "Pool-access villas" },
  { n: "Phase 5", t: "The Crest", note: "Hillside villas · sea view" },
];

export const rentalProperties: Property[] = [
  { id: "lagoon-studio-a", type: "rental", title: "Lagoon Studio A", titleTh: "สตูดิโอ Lagoon A", phase: "Phase 1 — The Lagoon", beds: 0, baths: 1, size: "32 sqm", price: "฿9,000/mo", tag: "Available", tagline: "Compact, fully furnished, pool access.", excerpt: "Bright studio with lagoon views, ideal for a single professional or couple.", blurb: "A thoughtfully furnished studio in Phase 1 with lagoon views, built-in storage and access to the community pool. Utilities and Wi-Fi can be bundled — ask about our all-in monthly packages.", image: U("1560448206-e54998b4d781"), gallery: [U("1560448206-e54998b4d781"), U("1600607687939-ce8a6c25118c")], features: ["Fully furnished", "Pool access", "Weekly cleaning available", "Flexible 6–12 month terms"] },
  { id: "gardens-1bed", type: "rental", title: "Gardens 1-Bed Residence", titleTh: "คอนโด 1 ห้องนอน The Gardens", phase: "Phase 2 — The Gardens", beds: 1, baths: 1, size: "48 sqm", price: "฿12,500/mo", tag: "Available", tagline: "Garden-facing 1-bed with balcony.", excerpt: "Quiet garden-facing unit with separate bedroom and open-plan living.", blurb: "A well-proportioned one-bedroom in The Gardens, with a shaded balcony, fitted kitchen and in-unit laundry. Managed turnovers and cleaning available through The Esquire.", image: U("1545324418-cc1a3fa10c00"), features: ["Garden view", "Balcony", "In-unit laundry", "Esquire services on demand"] },
  { id: "terraces-2bed-duplex", type: "rental", title: "Terraces 2-Bed Duplex", titleTh: "ดูเพล็กซ์ 2 ห้องนอน The Terraces", phase: "Phase 3 — The Terraces", beds: 2, baths: 2, size: "72 sqm", price: "฿18,000/mo", tagline: "Two-level living with terrace.", excerpt: "Duplex layout with private terrace — suited to families or long-stay guests.", blurb: "A two-bedroom duplex across two levels, with a private terrace and dual bathrooms. Popular with families and executives on extended stays. Full housekeeping plans available.", image: U("1600585154340-be6161a56a0c"), features: ["Duplex layout", "Private terrace", "2 bathrooms", "Family-friendly"] },
  { id: "reserve-pool-villa", type: "rental", title: "Reserve Pool-Access Villa", titleTh: "วิลล่า The Reserve", phase: "Phase 4 — The Reserve", beds: 2, baths: 2, size: "95 sqm", price: "฿28,000/mo", tag: "Sea view", tagline: "Pool-access villa with resort amenities.", excerpt: "Ground-floor villa with direct pool access and resort-style finishes.", blurb: "A ground-floor villa in The Reserve with direct pool access, two en-suite bedrooms and a generous living area. Ideal for owners who want resort living with full Esquire management.", image: U("1600607687939-ce8a6c25118c"), features: ["Direct pool access", "2 en-suite bedrooms", "Resort amenities", "Managed maintenance"] },
  { id: "crest-hillside-villa", type: "rental", title: "Crest Hillside Villa", titleTh: "วิลล่า The Crest", phase: "Phase 5 — The Crest", beds: 3, baths: 3, size: "140 sqm", price: "฿42,000/mo", tag: "Premium", tagline: "Hillside villa with panoramic sea views.", excerpt: "Top-tier hillside villa with panoramic Andaman views.", blurb: "The Crest's flagship hillside villa — three bedrooms, infinity-edge pool and uninterrupted sea views. Premium furnishing package and dedicated concierge through The Esquire.", image: U("1600566753086-00f18fb6b3ea"), gallery: [U("1600566753086-00f18fb6b3ea"), U("1600585154340-be6161a56a0c")], features: ["Panoramic sea view", "Private pool", "3 bedrooms", "Concierge service"] },
];

export const resaleProperties: Property[] = [
  { id: "lagoon-studio-investor", type: "resale", title: "Lagoon Studio — Investor Unit", titleTh: "สตูดิโอ Lagoon สำหรับนักลงทุน", phase: "Phase 1 — The Lagoon", beds: 0, baths: 1, size: "32 sqm", price: "฿2.4M", tag: "Tenanted", tagline: "Turnkey rental with active tenancy.", excerpt: "Fully tenanted studio with proven rental history.", blurb: "A turnkey investment studio currently tenanted through The Esquire. Includes full rental management history, furniture package and transfer support.", image: U("1560448206-e54998b4d781"), features: ["Active tenancy", "Furniture included", "Proven rental yield", "Transfer support"] },
  { id: "gardens-1bed-resale", type: "resale", title: "Gardens 1-Bed — Corner Unit", titleTh: "คอนโด 1 ห้องนอน มุม The Gardens", phase: "Phase 2 — The Gardens", beds: 1, baths: 1, size: "52 sqm", price: "฿3.8M", tag: "Available", tagline: "Corner unit with extra light and privacy.", excerpt: "Corner 1-bed with enhanced natural light and garden outlook.", blurb: "A corner one-bedroom with dual-aspect windows, upgraded kitchen and garden outlook. Staged and photographed by The Esquire — ready for viewings.", image: U("1545324418-cc1a3fa10c00"), features: ["Corner unit", "Upgraded kitchen", "Staged & photographed", "Managed viewings"] },
  { id: "terraces-2bed-resale", type: "resale", title: "Terraces 2-Bed Duplex", titleTh: "ดูเพล็กซ์ 2 ห้องนอน The Terraces", phase: "Phase 3 — The Terraces", beds: 2, baths: 2, size: "72 sqm", price: "฿5.2M", tagline: "Family-sized duplex in prime phase.", excerpt: "Two-bedroom duplex with terrace — strong family appeal.", blurb: "A well-maintained two-bedroom duplex in The Terraces. Ideal for owner-occupiers or investors targeting the family rental market. Full valuation and listing support available.", image: U("1600585154340-be6161a56a0c"), features: ["Duplex layout", "Private terrace", "Family appeal", "Valuation included"] },
  { id: "reserve-villa-resale", type: "resale", title: "Reserve Pool Villa", titleTh: "วิลล่า The Reserve", phase: "Phase 4 — The Reserve", beds: 2, baths: 2, size: "95 sqm", price: "฿8.5M", tag: "Sea view", tagline: "Pool-access villa with premium finishes.", excerpt: "Resort-style villa with direct pool access and sea glimpses.", blurb: "A premium pool-access villa in The Reserve with resort-style finishes and strong short-stay rental potential. Esquire handles staging, photography and managed viewings.", image: U("1600607687939-ce8a6c25118c"), features: ["Pool access", "Premium finishes", "Short-stay potential", "End-to-end sale support"] },
  { id: "crest-villa-resale", type: "resale", title: "Crest Hillside Villa", titleTh: "วิลล่า The Crest", phase: "Phase 5 — The Crest", beds: 3, baths: 3, size: "140 sqm", price: "฿14.5M", tag: "Premium", tagline: "Flagship hillside villa with sea views.", excerpt: "Top-of-development villa with panoramic views and private pool.", blurb: "The Crest's flagship hillside villa — three bedrooms, private pool and uninterrupted Andaman views. A rare resale in the development's premium tier.", image: U("1600566753086-00f18fb6b3ea"), features: ["Panoramic sea view", "Private pool", "3 bedrooms", "Premium tier"] },
];

export const invisewisePrograms: InvisewiseProgram[] = [
  {
    id: "70-30",
    ratio: "70 / 30",
    ownerShare: 70,
    esquireShare: 30,
    name: "Active Partnership",
    nameTh: "หุ้นส่วนเชิงรุก",
    tagline: "More involvement, stronger returns.",
    blurb: "You retain a larger share of net rental profit while partnering closely with The Esquire on pricing, upgrades and occupancy strategy. Ideal for owners who want visibility and input.",
    idealFor: "Hands-on owners who visit Phuket regularly and want to influence pricing, furnishing and marketing decisions while maximising their share of profit.",
    includes: ["Tenant sourcing & screening", "Marketing on major platforms", "Monthly profit reporting", "Maintenance coordination", "Owner input on pricing", "Quarterly strategy review"],
  },
  {
    id: "80-20",
    ratio: "80 / 20",
    ownerShare: 80,
    esquireShare: 20,
    name: "Passive Income",
    nameTh: "รายได้แบบพาสซีฟ",
    tagline: "Fully managed, minimal involvement.",
    blurb: "The Esquire handles everything — from marketing and tenant relations to maintenance and reporting. You receive 80% of net profit with no day-to-day decisions required.",
    idealFor: "Overseas owners and investors who want reliable passive income without managing bookings, repairs or tenant communications.",
    includes: ["Full property management", "24/7 tenant support", "Automated monthly payouts", "Preventive maintenance", "Legal & compliance support", "Annual performance review"],
    highlight: true,
  },
];

export const invisewiseComparison: InvisewiseComparisonRow[] = [
  { label: "Owner profit share", seventyThirty: "70%", eightyTwenty: "80%" },
  { label: "Esquire management fee", seventyThirty: "30%", eightyTwenty: "20%" },
  { label: "Owner involvement", seventyThirty: "Active — pricing & strategy input", eightyTwenty: "Passive — fully delegated" },
  { label: "Reporting", seventyThirty: "Monthly + quarterly review", eightyTwenty: "Monthly automated report" },
  { label: "Minimum contract", seventyThirty: "12 months", eightyTwenty: "12 months" },
  { label: "Best for", seventyThirty: "Local & visiting owners", eightyTwenty: "Overseas investors" },
];

export const newsPosts: NewsPost[] = [
  { slug: "aircon-maintenance-phuket", category: "Technician", title: "Why aircon maintenance matters more in Phuket", excerpt: "High humidity accelerates coil fouling — here's what a twice-yearly clean actually prevents, and why the cost pays for itself in electricity alone.", body: ["Phuket's tropical climate means air conditioning units work harder and longer than almost anywhere else. Coil fouling from humidity and salt air reduces cooling efficiency by up to 30% within a single season.", "A twice-yearly professional clean restores full cooling capacity, cuts electricity bills and extends the life of your unit. For rental properties, it's also the single most common guest complaint when neglected.", "The Esquire's technician team handles coil cleaning, drainage flushing and gas-level checks as a standard service — bookable in two taps through our platform."], image: U("1558618666-fcd25c85cd64", 800), date: "May 2025" },
  { slug: "preparing-villa-rental", category: "Cleaning", title: "Getting your villa guest-ready: the 48-hour checklist", excerpt: "The six things guests notice in the first five minutes — and the two most owners forget before check-in.", body: ["First impressions matter. Guests form an opinion within five minutes of walking in — and it's rarely about the view. Clean surfaces, fresh linens and a neutral scent set the tone.", "Our 48-hour turnover checklist covers the six essentials: deep clean, linen change, aircon check, amenity restock, outdoor areas and a final walk-through with photos.", "The two things owners most often forget: running taps to clear stagnant water and checking that the Wi-Fi password card is visible. Small details, big reviews."], image: U("1600566753086-00f18fb6b3ea", 800), date: "April 2025" },
  { slug: "inviswise-safety", category: "Living", title: "Invisible protection for high-floor living", excerpt: "How 316-grade stainless cabling keeps children and pets safe on Phuket balconies — without interrupting the Andaman view.", body: ["High-floor living in Phuket comes with stunning views — and real safety considerations for families with young children and pets.", "Near-invisible stainless cabling systems provide robust protection without the visual impact of traditional grilles. 316-grade stainless withstands salt air and humidity for a decade or more.", "The Esquire coordinates safety surveys and installation as part of our living services portfolio."], image: U("1600210492493-0946911123ea", 800), date: "March 2025" },
  { slug: "overseas-owner-guide", category: "Rental", title: "Managing a Phuket rental from abroad: what actually works", excerpt: "Three overseas owners share how they handle maintenance, bookings and turnover without ever being on the island.", body: ["Managing a rental property from another country sounds daunting — but three of our overseas owners have made it work for years without a single emergency flight.", "The common thread: a single management partner, automated reporting and preventive maintenance schedules rather than reactive repairs.", "Our Invisewise programs are designed specifically for this scenario — transparent profit sharing, monthly payouts and zero day-to-day involvement required."], image: U("1545324418-cc1a3fa10c00", 800), date: "February 2025" },
  { slug: "ozone-between-stays", category: "Cleaning", title: "Ozone treatment: the reset button between guest stays", excerpt: "What it does, when to use it, and why it's become standard in Phuket's short-term rental market.", body: ["Ozone treatment neutralises odours, mould spores and bacteria in sealed rooms — a 60-minute process that leaves air genuinely fresh.", "It's become standard practice in Phuket's short-term rental market, especially for units that sit closed between bookings in humid conditions.", "Book ozone treatment as a standalone service or add it to your turnover package."], image: U("1628177142898-93e36e4e3a50", 800), date: "January 2025" },
  { slug: "resale-staging", category: "Resale", title: "Staging a Phuket condo for resale: less is more", excerpt: "Buyers imagine their life in a property, not yours. A stylist and a photographer walk through what actually moves units.", body: ["When selling a Phuket condo, buyers aren't buying your furniture — they're imagining their life in the space. Less clutter, neutral tones and good photography move units faster.", "Our resale service includes professional staging and photography as standard. We know what international buyers look for and how to present it.", "The result: shorter time on market and stronger offers. Contact us for a valuation and staging consultation."], image: U("1560520653-9e0e4c89eb11", 800), date: "December 2024" },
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
];

export const nav: NavItem[] = [
  {
    en: "Services",
    th: "บริการ",
    href: "/services",
    children: [
      { en: "Cleaning", th: "ทำความสะอาด", href: "/services/cleaning" },
      { en: "Technician", th: "ช่างเทคนิค", href: "/services/technician" },
      { en: "Living", th: "ผู้ช่วยในบ้าน", href: "/services/living" },
    ],
  },
  { en: "Invisewise", th: "อินวิสไวส์", href: "/invisewise" },
  { en: "Rental", th: "เช่า", href: "/rental" },
  { en: "Resale", th: "ขายต่อ", href: "/resale" },
  { en: "News & Activities", th: "ข่าวสารและกิจกรรม", href: "/news" },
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

export function getServiceCategoryBySlug(slug: string): ServiceCategoryMeta | undefined {
  return serviceCategories.find(c => c.slug === slug);
}

export function getPropertyBySlug(type: "rental" | "resale", slug: string): Property | undefined {
  const list = type === "rental" ? rentalProperties : resaleProperties;
  return list.find(p => p.id === slug);
}

export function getNewsPostBySlug(slug: string): NewsPost | undefined {
  return newsPosts.find(p => p.slug === slug);
}
