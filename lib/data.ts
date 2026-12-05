// ─────────────────────────────────────────────────────────────
// Prototype data — a single project: a ceramic shower wall.
// Content and materials from the analysis of the user's photo.
// Indicative prices (EUR, €) — not supplier quotes.
// ─────────────────────────────────────────────────────────────

export type StoreId = "leroy" | "brico" | "maxmat" | "bricomarche" | "tecnomat";

export interface Store {
  id: StoreId;
  name: string;
  short: string;
  color: string; // brand colour (badge background)
}

export const STORES: Record<StoreId, Store> = {
  leroy: { id: "leroy", name: "Leroy Merlin", short: "LM", color: "#78BE20" },
  brico: { id: "brico", name: "Brico Depôt", short: "BD", color: "#C8102E" },
  maxmat: { id: "maxmat", name: "Maxmat", short: "MX", color: "#F39200" },
  bricomarche: { id: "bricomarche", name: "Bricomarché", short: "BM", color: "#E8521E" },
  tecnomat: { id: "tecnomat", name: "Tecnomat", short: "TM", color: "#0E63C4" },
};

export interface Address {
  nome: string;
  morada: string;
  postal: string;
  local: string;
  tel: string;
}

export type Tier = "economico" | "recomendado" | "premium";

export const TIERS: { id: Tier; label: string; hint: string }[] = [
  { id: "economico", label: "Economy", hint: "Own brands, great value" },
  { id: "recomendado", label: "Recommended", hint: "Best value for money" },
  { id: "premium", label: "Premium", hint: "Trusted brands (Mapei)" },
];

export interface Material {
  id: string;
  name: string;
  spec: string; // quantity / specification
  prices: Record<Tier, number>;
  store: StoreId; // suggested (cheapest) store
  image: string; // product photo (empty = fallback)
}

export const MATERIALS: Material[] = [
  {
    id: "ceramica",
    name: "Ceramic tile 5×30 cm",
    spec: "Glossy taupe · ~8 m² (incl. 15% waste)",
    prices: { economico: 200, recomendado: 260, premium: 320 },
    store: "leroy",
    image: "/images/materiais/ceramica.jpg",
  },
  {
    id: "cola",
    name: "Flexible white tile adhesive",
    spec: "Class C2TE S1 · 2× 25 kg bags (Keraflex-type)",
    prices: { economico: 40, recomendado: 50, premium: 60 },
    store: "brico",
    image: "/images/materiais/cola.jpg",
  },
  {
    id: "imper",
    name: "Liquid waterproofing",
    spec: "10 kg · 2 coats (Mapegum WPS-type)",
    prices: { economico: 65, recomendado: 82, premium: 100 },
    store: "leroy",
    image: "/images/materiais/imper.jpg",
  },
  {
    id: "banda",
    name: "Waterproofing band + accessories",
    spec: "10 m · sealing corners and collars",
    prices: { economico: 25, recomendado: 35, premium: 45 },
    store: "maxmat",
    image: "/images/materiais/banda.jpg",
  },
  {
    id: "betume",
    name: "Joint grout",
    spec: "5 kg · colour close to the tile (Ultracolor-type)",
    prices: { economico: 15, recomendado: 20, premium: 25 },
    store: "brico",
    image: "/images/materiais/betume.jpg",
  },
  {
    id: "primario",
    name: "Bonding primer",
    spec: "~2 L · depending on the existing surface",
    prices: { economico: 10, recomendado: 15, premium: 20 },
    store: "bricomarche",
    image: "/images/materiais/primario.jpg",
  },
  {
    id: "silicone",
    name: "Anti-mould sanitary silicone",
    spec: "3 tubes · in the grout colour",
    prices: { economico: 16, recomendado: 23, premium: 30 },
    store: "leroy",
    image: "/images/materiais/silicone.jpg",
  },
  {
    id: "cruzetas",
    name: "Spacer crosses 2 mm",
    spec: "500 units · even joints",
    prices: { economico: 5, recomendado: 7, premium: 10 },
    store: "brico",
    image: "",
  },
  {
    id: "perfis",
    name: "Finishing profiles (bronze)",
    spec: "2 × 2.5 m · vertical trims",
    prices: { economico: 20, recomendado: 30, premium: 40 },
    store: "maxmat",
    image: "/images/materiais/perfis.jpg",
  },
];

export function tierTotal(tier: Tier) {
  return MATERIALS.reduce((sum, m) => sum + m.prices[tier], 0);
}

// Tools: power tools can be rented OR bought; hand tools /
// consumables are bought; and there's always a "I already have it" option.
export interface Tool {
  id: string;
  name: string;
  image?: string;
  rentable: boolean; // can be rented (power tool)
  rentPrice?: number; // €/day (indicative) — rental at Leroy Merlin
  buyPrice: number; // € (indicative)
  buyStore: StoreId;
  mustBuy?: boolean; // consumable/protection that can't be rented
}

export const RENT_STORE: StoreId = "leroy"; // tool rental service

export const TOOLS: Tool[] = [
  { id: "berbequim", name: "Drill with mixer", image: "/images/ferramentas/berbequim.jpg", rentable: true, rentPrice: 9, buyPrice: 59, buyStore: "leroy" },
  { id: "rebarbadora", name: "Angle grinder w/ diamond disc", image: "/images/ferramentas/rebarbadora.jpg", rentable: true, rentPrice: 9, buyPrice: 55, buyStore: "leroy" },
  { id: "laser", name: "Laser level", image: "/images/ferramentas/laser.jpg", rentable: true, rentPrice: 10, buyPrice: 79, buyStore: "leroy" },
  { id: "cortador", name: "Tile cutter", image: "/images/ferramentas/cortador.jpg", rentable: true, rentPrice: 10, buyPrice: 39, buyStore: "leroy" },
  { id: "talocha-d", name: "Notched trowel 6 mm", image: "/images/ferramentas/talocha-dentada.jpg", rentable: false, buyPrice: 12, buyStore: "brico" },
  { id: "talocha-b", name: "Rubber float", image: "/images/ferramentas/talocha-borracha.jpg", rentable: false, buyPrice: 9, buyStore: "brico" },
  { id: "espatula", name: "Spatula / mason's trowel", image: "/images/ferramentas/espatula.jpg", rentable: false, buyPrice: 8, buyStore: "maxmat" },
  { id: "brocas", name: "Diamond core bits", image: "/images/ferramentas/brocas.jpg", rentable: false, buyPrice: 25, buyStore: "leroy" },
  { id: "esponja", name: "Cleaning sponge", image: "/images/ferramentas/esponja.jpg", rentable: false, buyPrice: 5, buyStore: "bricomarche" },
  { id: "pistola", name: "Silicone gun", image: "/images/ferramentas/pistola.jpg", rentable: false, buyPrice: 9, buyStore: "brico" },
  { id: "rolo", name: "Roller and brush", rentable: false, buyPrice: 12, buyStore: "maxmat" },
  { id: "medicao", name: "Tape measure, square & pencil", rentable: false, buyPrice: 15, buyStore: "tecnomat", mustBuy: true },
  { id: "protecao", name: "Buckets, gloves, goggles & FFP3 mask", rentable: false, buyPrice: 20, buyStore: "leroy", mustBuy: true },
];

export interface StepVideo {
  title: string;
  src?: string; // local video file; if absent → "coming soon" placeholder
}

export interface BuildStep {
  n: number;
  title: string;
  desc: string;
  time: string;
  video?: StepVideo; // undefined → no "Watch video" button (step 1)
}

export const STEPS: BuildStep[] = [
  {
    n: 1,
    title: "Prepare the wall",
    desc: "Make sure it's flat, clean, dry and free of loose material.",
    time: "1–2 h",
    // No video for this step.
  },
  {
    n: 2,
    title: "Apply primer",
    desc: "If needed, depending on the existing surface. Let it dry.",
    time: "30 min + drying",
    video: { title: "Apply primer", src: "/videos/step2.mp4" },
  },
  {
    n: 3,
    title: "Waterproof",
    desc: "Corners, pipe outlets and walls — 2 coats + sealing band.",
    time: "2–3 h + 24 h drying",
    video: { title: "Waterproof" },
  },
  {
    n: 4,
    title: "Mark with laser level",
    desc: "Lay out the tiles avoiding narrow cuts at the ends.",
    time: "45 min",
    video: { title: "Mark with laser level" },
  },
  {
    n: 5,
    title: "Tile vertically",
    desc: "Adhesive with a 6 mm trowel; stacked-bond pattern, aligned joints.",
    time: "1 day",
    video: { title: "Tile vertically" },
  },
  {
    n: 6,
    title: "Grout the joints",
    desc: "After the adhesive cures, with a rubber float.",
    time: "2–3 h",
    video: { title: "Grout the joints" },
  },
  {
    n: 7,
    title: "Clean and seal",
    desc: "Remove excess grout and apply silicone at plane changes.",
    time: "1 h",
    video: { title: "Clean and seal" },
  },
  {
    n: 8,
    title: "Cure and first clean",
    desc: "Let it cure before using the shower.",
    time: "24 h",
    video: { title: "Cure and first clean" },
  },
];

// Paid expert services — shared model for the decorator (Design step) and the
// consultants (Consulting step). Both are shown with the same ExpertCard and
// paid with the same PaySheet. Prices live here; `surface` says where each one
// is offered, `lineLabel` is how it reads in the Budget / Done summaries.
export interface ExpertService {
  id: string;
  name: string;          // service / person name
  role: string;          // specialty
  price: number;         // € (mock)
  minutes: number;       // session length
  response: string;      // response time / how it runs
  includes: string[];    // 3 "what's included" points
  lineLabel: string;     // label used in Budget & Done summary lines
  surface: "design" | "consulting"; // where it's offered
  initials: string;      // avatar initials
  recommended?: boolean;
}

export const CONSULTANTS: ExpertService[] = [
  {
    id: "decorador",
    name: "Decorator session",
    role: "Styling, palette & finishes for your space",
    price: 39,
    minutes: 30,
    response: "Video call · within 48 h",
    includes: ["Room styling review", "Colour & material pairing", "Shopping-list tweaks"],
    lineLabel: "Decorator session",
    surface: "design",
    initials: "DS",
  },
  {
    id: "tecnico",
    name: "Technical consultant",
    role: "Waterproofing, feasibility and execution",
    price: 69,
    minutes: 45,
    response: "Video call · same-day booking",
    includes: ["1:1 video call", "Waterproofing & feasibility check", "Materials and cost review"],
    lineLabel: "Technical consultant",
    surface: "consulting",
    initials: "TC",
    recommended: true,
  },
  {
    id: "deco",
    name: "Design consultant",
    role: "Style, colours and finishes",
    price: 49,
    minutes: 45,
    response: "Video call · within 48 h",
    includes: ["Style & colour guidance", "Finishes & trims advice", "Mood board with picks"],
    lineLabel: "Design consultant",
    surface: "consulting",
    initials: "DC",
  },
];

/** The expert with the given id (or undefined). */
export function expertById(id: string): ExpertService | undefined {
  return CONSULTANTS.find((e) => e.id === id);
}

/** The experts offered on a given surface (design / consulting). */
export function expertsFor(surface: ExpertService["surface"]): ExpertService[] {
  return CONSULTANTS.filter((e) => e.surface === surface);
}

/** Booked experts, in the order they appear in CONSULTANTS. */
export function bookedExperts(ids: string[]): ExpertService[] {
  return CONSULTANTS.filter((e) => ids.includes(e.id));
}

export const PROJECT = {
  title: "Ceramic shower wall",
  subtitle: "Bathroom · spa style",
  photo: "/images/projeto.jpg",
  category: "Bathroom",
  difficulty: "Hard",
  duration: "2–3 days",
  area: "6.4 m²",
  dimensions: "1.20 × 2 m  +  2 × 2 m",
  tile: "5 × 30 cm · glossy taupe",
  pattern: "Vertical stacked bond (aligned joints)",
  description:
    "Clad the shower area with narrow ceramic tiles in a glossy taupe tone, laid vertically with aligned joints and bronze trims — for a spa feel.",
  verdict: {
    level: "With expert support",
    note: "Waterproofing is critical in a shower area. You can do it yourself, but it's worth validating this step with an expert.",
  },
  location: "Moreira da Maia, Portugal",
  materialsRange: { min: 396, max: 650 },
  toolsRange: { min: 150, max: 300 },
  proCost: 1600, // estimated professional installation cost (labour + materials)
};

// Simulated camera roll shown when the user taps "Upload photo" — a few recent
// photos of the space (plus DIY shots). The bathroom photo is the one to pick.
export const CAMERA_ROLL: string[] = [
  "/images/camera/1.jpeg",
  "/images/camera/2.jpeg",
  "/images/camera/3.jpeg",
  "/images/camera/4.jpeg",
  "/images/camera/5.jpeg",
  "/images/camera/6.jpeg",
  "/images/camera/7.jpeg",
  "/images/camera/8.jpeg",
  "/images/camera/9.jpeg",
];

export const NEARBY_STORES = [
  { id: "leroy" as StoreId, place: "Maia", distance: "3.2 km", open: "open until 21:00" },
  { id: "brico" as StoreId, place: "Maia", distance: "4.1 km", open: "open until 20:00" },
  { id: "maxmat" as StoreId, place: "Matosinhos", distance: "6.3 km", open: "open until 19:30" },
  { id: "bricomarche" as StoreId, place: "Gondomar", distance: "8.1 km", open: "open until 20:00" },
];
