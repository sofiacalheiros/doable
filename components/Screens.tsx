"use client";

import { useState } from "react";
import {
  Sparkles, ShieldCheck, Ruler, Grid3x3, LayoutGrid, MapPin, ChevronRight,
  Wand2, Maximize2, Move, Layers, Check, Truck, Store as StoreIcon, Clock,
  FileText, Wrench, AlertTriangle, Upload, Camera, Pencil,
  Package, Lock, LifeBuoy, Play, ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { eur, eurRange } from "@/lib/utils";
import {
  PROJECT, MATERIALS, TIERS, STORES, NEARBY_STORES, STEPS, TOOLS,
  RENT_STORE, tierTotal, expertsFor, expertById, bookedExperts,
  type Tier, type StoreId, type Address, type StepVideo, type ExpertService,
} from "@/lib/data";
import { Button, Chip, StoreBadge, SmartImg, Thinking, ExpertCard } from "@/components/ui";

/* Reusable screen title */
function Head({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <div className="mb-4">
      {eyebrow && (
        <div className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-brand">
          <Sparkles className="h-3.5 w-3.5" /> {eyebrow}
        </div>
      )}
      <h1 className="text-[26px] font-extrabold leading-tight text-ink">{title}</h1>
      {sub && <p className="mt-1 text-[14px] text-ink-soft">{sub}</p>}
    </div>
  );
}

function suggestedTier(budget: number): Tier {
  if (budget < 460) return "economico";
  if (budget <= 590) return "recomendado";
  return "premium";
}

/* ═══════════════ 0. CAPTURE (your idea) ═══════════════ */
const CAPTURE_TABS = [
  { label: "Describe", icon: Pencil },
  { label: "Upload photo", icon: Camera },
];
const IDEA_EXAMPLES = [
  "Vertical ceramic shower wall, glossy taupe tone. Size: 1.20×2 m + 2×2 m.",
  "Wood-slat TV panel with shelves and indirect lighting.",
  "Floating oak shelf in the living room.",
];

export function CaptureScreen({
  photoChosen, chosenPhoto, onOpenRoll,
}: {
  photoChosen: boolean;
  chosenPhoto: string;
  onOpenRoll: () => void;
}) {
  const [tab, setTab] = useState(0);
  const [desc, setDesc] = useState(IDEA_EXAMPLES[0]);
  return (
    <div className="animate-fade-in space-y-4">
      <Head eyebrow="Inspire" title="What's your idea?" sub="Describe it or upload a photo — Doable handles the rest." />

      <div className="flex gap-1.5 rounded-2xl bg-surface2 p-1.5">
        {CAPTURE_TABS.map((t, i) => (
          <button key={t.label} onClick={() => setTab(i)} className={cn("tab inline-flex items-center justify-center gap-1.5", tab === i ? "bg-surface text-brand shadow-soft" : "text-ink-soft")}>
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 0 ? (
        <>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            rows={5}
            placeholder="e.g. I want to clad the shower area with ceramic tiles…"
            className="w-full resize-none rounded-2xl border border-line bg-surface p-4 text-[15px] leading-relaxed text-ink shadow-soft outline-none transition-colors focus:border-brand"
          />
          <div>
            <p className="mb-2 text-[12px] font-bold uppercase tracking-wide text-ink-faint">Examples</p>
            <div className="flex flex-col gap-2">
              {IDEA_EXAMPLES.map((ex) => (
                <button key={ex} onClick={() => setDesc(ex)} className={cn("rounded-xl border px-3 py-2 text-left text-[13px] shadow-soft transition-colors", desc === ex ? "border-brand bg-brand-soft text-brand" : "border-line bg-surface text-ink-soft")}>
                  {ex}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="space-y-3">
          {photoChosen ? (
            <>
              <div className="overflow-hidden rounded-2xl border border-line shadow-soft">
                <SmartImg src={chosenPhoto} alt="Uploaded photo" className="aspect-[4/3] w-full" />
              </div>
              <button
                onClick={onOpenRoll}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-brand/50 bg-brand-soft px-3 py-3 text-[13px] font-semibold text-brand active:scale-[0.99]"
              >
                <Upload className="h-4 w-4" /> Change photo
              </button>
              <p className="text-[13px] leading-snug text-ink-soft">Photo added. The AI uses the image and measurements to create your project.</p>
            </>
          ) : (
            <>
              <button
                onClick={onOpenRoll}
                className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-brand/40 bg-brand-soft/50 text-brand active:scale-[0.99]"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                  <Camera className="h-6 w-6" />
                </div>
                <span className="text-[14px] font-bold">Open camera roll</span>
                <span className="text-[12px] font-medium text-ink-soft">Pick a photo of your space</span>
              </button>
              <button
                onClick={onOpenRoll}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-3 py-3 text-[13px] font-bold text-white shadow-glow active:scale-[0.98]"
              >
                <Camera className="h-4 w-4" /> Open camera roll
              </button>
            </>
          )}
        </div>
      )}

      <div className="flex items-start gap-2.5 rounded-2xl bg-brand-soft p-3.5">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
        <p className="text-[13px] leading-snug text-ink">
          The AI analyses your idea and creates the project: <b>design, materials and step by step</b>.
        </p>
      </div>
    </div>
  );
}

/* ═══════════════ 1. OVERVIEW ═══════════════ */
export function OverviewScreen({ onSeeExperts, photo }: { onSeeExperts: () => void; photo: string }) {
  const tech = expertById("tecnico");
  return (
    <div className="animate-fade-in space-y-5">
      <div className="relative overflow-hidden rounded-3xl shadow-card">
        <SmartImg src={photo} alt={PROJECT.title} className="aspect-[4/5] w-full" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5 pt-14">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
            <Sparkles className="h-3 w-3" /> Your idea
          </div>
          <h1 className="text-[24px] font-extrabold leading-tight text-white">{PROJECT.title}</h1>
          <p className="text-[13px] text-white/80">{PROJECT.subtitle}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Chip tone="neutral">{PROJECT.category}</Chip>
        <Chip tone="warn">Difficulty: {PROJECT.difficulty}</Chip>
        <Chip tone="neutral">{PROJECT.duration}</Chip>
        <Chip tone="brand">{PROJECT.area}</Chip>
      </div>

      <p className="text-[15px] leading-relaxed text-ink-soft">{PROJECT.description}</p>

      <div className="card p-4">
        <div className="flex gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-warn-soft">
            <ShieldCheck className="h-5 w-5 text-[#9A6B00]" />
          </div>
          <div>
            <p className="text-[14px] font-bold text-ink">
              Verdict: <span className="text-[#9A6B00]">{PROJECT.verdict.level}</span>
            </p>
            <p className="mt-0.5 text-[13px] leading-snug text-ink-soft">{PROJECT.verdict.note}</p>
          </div>
        </div>
        {tech && (
          <button
            onClick={onSeeExperts}
            className="mt-3 flex w-full items-center gap-3 rounded-2xl border border-brand/20 bg-brand-soft p-3 text-left active:scale-[0.99]"
          >
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-gradient text-[12px] font-extrabold text-white">{tech.initials}</div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-bold text-ink">Recommended: {tech.name}</p>
              <p className="text-[12px] leading-snug text-ink-soft">{tech.role} · from {eur(tech.price)}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 text-[12px] font-bold text-brand">
              See expert options <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: Ruler, label: "Dimensions", value: PROJECT.dimensions },
          { icon: Grid3x3, label: "Tile", value: PROJECT.tile },
          { icon: LayoutGrid, label: "Pattern", value: PROJECT.pattern },
          { icon: MapPin, label: "Location", value: PROJECT.location },
        ].map((s) => (
          <div key={s.label} className="card p-3.5">
            <s.icon className="h-4 w-4 text-brand" />
            <p className="mt-2 text-[11px] font-bold uppercase tracking-wide text-ink-faint">{s.label}</p>
            <p className="text-[13px] font-semibold leading-snug text-ink">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════ 2. DESIGN ═══════════════ */
const DESIGN_TABS = ["AI design", "2D / 3D", "Edit"];
const VARIATIONS = [
  { label: "Taupe", filter: "none" },
  { label: "Earthy", filter: "saturate(1.25) hue-rotate(-12deg) brightness(0.96)" },
  { label: "Grey", filter: "saturate(0.55) brightness(1.05)" },
];

export function DesignScreen({
  booked, onBook, photo,
}: {
  booked: string[];
  onBook: (e: ExpertService) => void;
  photo: string;
}) {
  const [tab, setTab] = useState(0);
  const [v, setV] = useState(0);
  const decorator = expertsFor("design")[0];
  return (
    <div className="animate-fade-in space-y-4">
      <Head eyebrow="Design" title="Your design" sub="The AI prepared a proposal from your idea and measurements." />

      <div className="flex gap-1.5 rounded-2xl bg-surface2 p-1.5">
        {DESIGN_TABS.map((t, i) => (
          <button key={t} onClick={() => setTab(i)} className={cn("tab", tab === i ? "bg-surface text-brand shadow-soft" : "text-ink-soft")}>
            {t}
          </button>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-3xl shadow-card">
        <SmartImg src={photo} alt="Generated design" className="aspect-[4/5] w-full" style={{ filter: VARIATIONS[v].filter }} />
        <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-2.5 py-1 text-[11px] font-bold text-white shadow-glow">
          <Sparkles className="h-3 w-3" /> AI generated
        </div>
      </div>

      <div className="flex gap-2.5">
        {VARIATIONS.map((variation, i) => (
          <button key={variation.label} onClick={() => setV(i)} className="flex-1 text-center">
            <div className={cn("overflow-hidden rounded-xl border-2 transition-colors", v === i ? "border-brand" : "border-transparent")}>
              <SmartImg src={photo} alt={variation.label} className="aspect-square w-full" style={{ filter: variation.filter }} />
            </div>
            <span className={cn("mt-1 block text-[12px] font-semibold", v === i ? "text-brand" : "text-ink-soft")}>{variation.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {[
          { icon: Wand2, label: "Edit style" },
          { icon: Maximize2, label: "Resize" },
          { icon: Move, label: "Move" },
          { icon: Layers, label: "Swap materials" },
        ].map((a) => (
          <button key={a.label} className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5 text-[13px] font-semibold text-ink-soft shadow-soft">
            <a.icon className="h-4 w-4 text-brand" /> {a.label}
          </button>
        ))}
      </div>

      {/* Paid decorator service — same ExpertCard / PaySheet pattern as Consulting */}
      {decorator && (
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center gap-2">
            <Wand2 className="h-4 w-4 text-brand" />
            <p className="text-[13px] font-bold text-ink">Want a hand with the look?</p>
          </div>
          <ExpertCard
            expert={decorator}
            booked={booked.includes(decorator.id)}
            onBook={() => onBook(decorator)}
          />
        </div>
      )}
    </div>
  );
}

/* ═══════════════ 3. BUDGET ═══════════════ */
export function BudgetScreen({
  budget, setBudget, booked,
}: {
  budget: number;
  setBudget: (n: number) => void;
  booked: string[];
}) {
  const tier = suggestedTier(budget);
  const total = tierTotal(tier);
  const pct = ((budget - 396) / (700 - 396)) * 100;
  const experts = bookedExperts(booked);
  const expertsTotal = experts.reduce((s, e) => s + e.price, 0);
  return (
    <div className="animate-fade-in space-y-5">
      <Head eyebrow="Plan" title="Budget and location" sub="We match the materials to your budget." />

      <div className="card p-5">
        <p className="text-[13px] font-semibold text-ink-soft">Your budget (materials)</p>
        <p className="my-2 text-[34px] font-extrabold text-brand-gradient">{eur(budget)}</p>
        <input
          type="range" min={396} max={700} step={10} value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="range-brand"
          style={{ background: `linear-gradient(90deg,#4f5bf0 ${pct}%,#e6ebf5 ${pct}%)` }}
        />
        <div className="mt-1.5 flex justify-between text-[12px] font-semibold text-ink-faint">
          <span>{eur(396)}</span><span>{eur(700)}</span>
        </div>
      </div>

      <div className="flex gap-2">
        {TIERS.map((t) => (
          <div key={t.id} className={cn("flex-1 rounded-xl border p-2.5 text-center", t.id === tier ? "border-brand bg-brand-soft" : "border-line bg-surface")}>
            <p className={cn("text-[12px] font-bold", t.id === tier ? "text-brand" : "text-ink-soft")}>{t.label}</p>
            <p className="text-[13px] font-extrabold text-ink">{eur(tierTotal(t.id))}</p>
          </div>
        ))}
      </div>

      <button className="card flex w-full items-center gap-3 p-4 text-left">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft">
          <MapPin className="h-5 w-5 text-brand" />
        </div>
        <div className="flex-1">
          <p className="text-[12px] font-semibold text-ink-faint">Where are you?</p>
          <p className="text-[14px] font-bold text-ink">{PROJECT.location}</p>
        </div>
        <ChevronRight className="h-5 w-5 text-ink-faint" />
      </button>

      <div className="rounded-2xl bg-brand-gradient p-5 text-white shadow-glow">
        <p className="text-[13px] font-semibold text-white/80">Estimated total (materials)</p>
        <p className="mt-1 text-[28px] font-extrabold">
          {eurRange(PROJECT.materialsRange.min, PROJECT.materialsRange.max)}
        </p>
        <p className="mt-1 text-[13px] text-white/80">
          For {PROJECT.area} · {TIERS.find((t) => t.id === tier)?.label.toLowerCase()} option ≈ {eur(total)}
        </p>
      </div>

      {/* Booked expert services — separate from the material tiers & slider */}
      {experts.length > 0 && (
        <div className="card p-4">
          <div className="mb-2.5 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-brand" />
            <p className="text-[12px] font-bold uppercase tracking-wide text-ink-faint">Expert support</p>
          </div>
          <div className="space-y-2">
            {experts.map((e) => (
              <div key={e.id} className="flex items-center justify-between">
                <span className="text-[13px] font-semibold text-ink">{e.lineLabel}</span>
                <span className="text-[13px] font-extrabold text-ink">{eur(e.price)}</span>
              </div>
            ))}
          </div>
          <div className="my-2.5 h-px bg-line" />
          <div className="flex items-center justify-between">
            <span className="text-[12px] leading-snug text-ink-soft">Not included in the material tiers</span>
            <span className="text-[14px] font-extrabold text-brand-gradient">{eur(expertsTotal)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════ 4. MATERIALS ═══════════════ */
export function MaterialsScreen({ tier, setTier }: { tier: Tier; setTier: (t: Tier) => void }) {
  return (
    <div className="animate-fade-in space-y-4">
      <Head eyebrow="Plan" title="Materials" sub="A ready-to-buy list, with the cheapest store per item." />

      <div className="flex gap-1.5 rounded-2xl bg-surface2 p-1.5">
        {TIERS.map((t) => (
          <button key={t.id} onClick={() => setTier(t.id)} className={cn("tab", tier === t.id ? "bg-surface text-brand shadow-soft" : "text-ink-soft")}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        {MATERIALS.map((m) => (
          <div key={m.id} className="card flex items-center gap-3 p-3">
            <SmartImg src={m.image} alt={m.name} contain className="h-16 w-16 shrink-0 rounded-xl border border-line" />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-bold leading-snug text-ink">{m.name}</p>
              <p className="truncate text-[12px] text-ink-soft">{m.spec}</p>
              <div className="mt-1.5"><StoreBadge id={m.store} /></div>
            </div>
            <p className="shrink-0 text-[15px] font-extrabold text-ink">{eur(m.prices[tier])}</p>
          </div>
        ))}
      </div>

      <div className="card p-4">
        <p className="mb-2 text-[12px] font-bold uppercase tracking-wide text-ink-faint">Where to buy?</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {(Object.keys(STORES) as StoreId[]).map((id) => <StoreBadge key={id} id={id} />)}
        </div>
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl bg-warn-soft p-3.5">
        <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6B00]" />
        <p className="text-[13px] leading-snug text-[#7A5600]">
          Tools are separate: you can <b>rent</b> the power tools or <b>buy</b> them — and mark the ones you already have. See the <b>Resources</b> tab in the step by step.
        </p>
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-brand-gradient px-5 py-4 text-white shadow-glow">
        <span className="text-[14px] font-semibold text-white/85">Total · {TIERS.find((t) => t.id === tier)?.label}</span>
        <span className="text-[24px] font-extrabold">{eur(tierTotal(tier))}</span>
      </div>
    </div>
  );
}

/* ═══════════════ 5. DELIVERY ═══════════════ */
function Field({
  label, value, onChange, placeholder, type = "text", className, inputMode,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
  inputMode?: "text" | "tel" | "numeric";
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-ink-faint">{label}</span>
      <input
        type={type}
        value={value}
        inputMode={inputMode}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-ink-faint/60 focus:border-brand"
      />
    </label>
  );
}

export function DeliveryScreen({
  mode, setMode, address, setAddress, pickupStore, setPickupStore,
}: {
  mode: "entrega" | "recolha";
  setMode: (m: "entrega" | "recolha") => void;
  address: Address;
  setAddress: (a: Address) => void;
  pickupStore: StoreId;
  setPickupStore: (s: StoreId) => void;
}) {
  const opts = [
    { id: "entrega" as const, icon: Truck, title: "Home delivery", desc: "Receive everything at home · 2–3 working days", extra: "+ €25–40" },
    { id: "recolha" as const, icon: StoreIcon, title: "Store pickup", desc: "Pick up at the nearest store", extra: "Free · 2 h–1 day" },
  ];
  const set = (k: keyof Address, v: string) => setAddress({ ...address, [k]: v });
  return (
    <div className="animate-fade-in space-y-4">
      <Head eyebrow="Plan" title="Supply and delivery" sub="How do you want to receive the materials?" />

      <div className="space-y-3">
        {opts.map((o) => (
          <button key={o.id} onClick={() => setMode(o.id)} className={cn("card flex w-full items-center gap-3.5 p-4 text-left transition-all", mode === o.id && "ring-brand border-brand")}>
            <div className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-xl", mode === o.id ? "bg-brand-gradient text-white" : "bg-brand-soft text-brand")}>
              <o.icon className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="text-[15px] font-bold text-ink">{o.title}</p>
              <p className="text-[12px] text-ink-soft">{o.desc}</p>
              <p className="mt-0.5 text-[12px] font-bold text-brand">{o.extra}</p>
            </div>
            <div className={cn("grid h-5 w-5 place-items-center rounded-full border-2", mode === o.id ? "border-brand bg-brand text-white" : "border-line")}>
              {mode === o.id && <Check className="h-3 w-3" />}
            </div>
          </button>
        ))}
      </div>

      {mode === "entrega" ? (
        /* Address form */
        <div className="card space-y-3 p-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-brand" />
            <p className="text-[13px] font-bold text-ink">Delivery address</p>
          </div>
          <Field label="Full name" value={address.nome} onChange={(v) => set("nome", v)} placeholder="e.g. Sofia Silva" />
          <Field label="Address" value={address.morada} onChange={(v) => set("morada", v)} placeholder="Street, number and floor" />
          <div className="grid grid-cols-5 gap-2.5">
            <Field className="col-span-2" label="Postcode" value={address.postal} onChange={(v) => set("postal", v)} placeholder="0000-000" inputMode="numeric" />
            <Field className="col-span-3" label="Town/City" value={address.local} onChange={(v) => set("local", v)} placeholder="e.g. Maia" />
          </div>
          <Field label="Mobile" value={address.tel} onChange={(v) => set("tel", v)} placeholder="For delivery updates" type="tel" inputMode="tel" />
          <p className="flex items-start gap-1.5 text-[11px] leading-snug text-ink-faint">
            <Truck className="mt-0.5 h-3 w-3 shrink-0" /> Estimated delivery in 2–3 working days after confirmation.
          </p>
        </div>
      ) : (
        /* Pickup store choice */
        <div>
          <p className="mb-2 mt-2 text-[12px] font-bold uppercase tracking-wide text-ink-faint">Choose the pickup store</p>
          <div className="space-y-2.5">
            {NEARBY_STORES.map((s) => {
              const active = pickupStore === s.id;
              return (
                <button key={s.id} onClick={() => setPickupStore(s.id)} className={cn("card flex w-full items-center gap-3 p-3.5 text-left transition-all", active && "ring-brand border-brand")}>
                  <StoreBadge id={s.id} withName={false} />
                  <div className="flex-1">
                    <p className="text-[14px] font-bold text-ink">{STORES[s.id].name} · {s.place}</p>
                    <p className="text-[12px] text-ink-soft">{s.distance} · {s.open}</p>
                  </div>
                  <div className={cn("grid h-5 w-5 place-items-center rounded-full border-2", active ? "border-brand bg-brand text-white" : "border-line")}>
                    {active && <Check className="h-3 w-3" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════ 6. BUILD (instructions preview) ═══════════════ */
const BUILD_TABS = [
  { label: "Steps", icon: FileText },
  { label: "Resources", icon: Wrench },
];

function ChoiceChip({ active, onClick, tone = "brand", children }: { active: boolean; onClick: () => void; tone?: "brand" | "green"; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors",
        active
          ? tone === "green" ? "bg-success text-white" : "bg-brand text-white"
          : "border border-line bg-surface text-ink-soft"
      )}
    >
      {children}
    </button>
  );
}

type ToolPick = "alugar" | "comprar" | "tenho";

export function BuildScreen() {
  const [tab, setTab] = useState(0);
  const [toolChoice, setToolChoice] = useState<Record<string, ToolPick>>(() =>
    Object.fromEntries(TOOLS.map((t) => [t.id, t.rentable ? "alugar" : "comprar"]))
  );
  const rentSum = TOOLS.filter((t) => toolChoice[t.id] === "alugar").reduce((s, t) => s + (t.rentPrice || 0), 0);
  const buySum = TOOLS.filter((t) => toolChoice[t.id] === "comprar").reduce((s, t) => s + t.buyPrice, 0);
  const owned = TOOLS.filter((t) => toolChoice[t.id] === "tenho").length;
  const setPick = (id: string, p: ToolPick) => setToolChoice((s) => ({ ...s, [id]: p }));

  return (
    <div className="animate-fade-in space-y-4">
      <Head eyebrow="Plan" title="How it will go" sub="See the instructions and sort out the tools before you start." />

      <div className="flex gap-1.5 rounded-2xl bg-surface2 p-1.5">
        {BUILD_TABS.map((t, i) => (
          <button key={t.label} onClick={() => setTab(i)} className={cn("tab inline-flex items-center justify-center gap-1.5", tab === i ? "bg-surface text-brand shadow-soft" : "text-ink-soft")}>
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 0 && (
        <>
          <div className="flex items-start gap-2.5 rounded-2xl bg-brand-soft p-3.5">
            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <p className="text-[13px] leading-snug text-ink">
              Preview of the instructions. The step by step with <b>videos</b> and the <b>done</b> marking become available in your project, after you receive the material.
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl bg-surface2 p-3.5">
            <LayoutGrid className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <p className="text-[13px] leading-snug text-ink"><b>Pattern:</b> {PROJECT.pattern}.</p>
          </div>

          {/* Instructions — read only */}
          <div className="relative space-y-2.5">
            {STEPS.map((s) => (
              <div key={s.n} className="card flex gap-3 p-3.5">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-gradient text-[14px] font-extrabold text-white">{s.n}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[14px] font-bold text-ink">{s.title}</p>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-ink-faint"><Clock className="h-3 w-3" />{s.time}</span>
                  </div>
                  <p className="mt-0.5 text-[13px] leading-snug text-ink-soft">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl bg-danger-soft p-3.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
            <p className="text-[13px] leading-snug text-[#9A2B2B]">Wear goggles, gloves and an FFP3 mask. Prefer wet cutting to reduce dust.</p>
          </div>
        </>
      )}

      {tab === 1 && (
        <div className="space-y-3">
          <div className="flex items-start gap-2.5 rounded-2xl bg-brand-soft p-3.5">
            <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <p className="text-[13px] leading-snug text-ink">
              Rent the power tools (or buy them), and mark the ones you already have. <b>Rental at the Leroy Merlin service.</b>
            </p>
          </div>

          <div className="space-y-2.5">
            {TOOLS.map((t) => {
              const ch = toolChoice[t.id];
              return (
                <div key={t.id} className="card flex gap-3 p-3">
                  <SmartImg src={t.image || ""} alt={t.name} contain className="h-16 w-16 shrink-0 rounded-xl border border-line" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-bold leading-snug text-ink">{t.name}</p>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <StoreBadge id={ch === "alugar" ? RENT_STORE : t.buyStore} withName={false} />
                      <span className="text-[11px] text-ink-faint">
                        {t.mustBuy ? "must buy" : t.rentable ? "rent or buy" : "buy"}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {t.rentable && (
                        <ChoiceChip active={ch === "alugar"} onClick={() => setPick(t.id, "alugar")}>
                          Rent {eur(t.rentPrice!)}/day
                        </ChoiceChip>
                      )}
                      <ChoiceChip active={ch === "comprar"} onClick={() => setPick(t.id, "comprar")}>
                        Buy {eur(t.buyPrice)}
                      </ChoiceChip>
                      <ChoiceChip active={ch === "tenho"} tone="green" onClick={() => setPick(t.id, "tenho")}>
                        I have it
                      </ChoiceChip>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="card p-3 text-center">
              <p className="text-[16px] font-extrabold text-brand-gradient">{eur(rentSum)}<span className="text-[11px] font-bold">/day</span></p>
              <p className="mt-0.5 text-[11px] font-semibold text-ink-soft">Renting</p>
            </div>
            <div className="card p-3 text-center">
              <p className="text-[16px] font-extrabold text-brand-gradient">{eur(buySum)}</p>
              <p className="mt-0.5 text-[11px] font-semibold text-ink-soft">Buying</p>
            </div>
            <div className="card p-3 text-center">
              <p className="text-[16px] font-extrabold text-brand-gradient">{owned}</p>
              <p className="mt-0.5 text-[11px] font-semibold text-ink-soft">You have</p>
            </div>
          </div>
          <p className="text-[11px] leading-snug text-ink-faint">
            Indicative values. Rental at the Leroy Merlin rental service; consumables and protection are bought.
          </p>
        </div>
      )}
    </div>
  );
}

/* ═══════════════ 7. CONSULTING ═══════════════ */
export function ConsultingScreen({
  booked, onBook, onContinue,
}: {
  booked: string[];
  onBook: (e: ExpertService) => void;
  onContinue: () => void;
}) {
  const experts = expertsFor("consulting");
  return (
    <div className="animate-fade-in space-y-4">
      <Head eyebrow="Build" title="Expert support" sub="A professional's validation — if you want extra peace of mind." />

      <div className="rounded-3xl bg-brand-gradient p-5 text-white shadow-glow">
        <Sparkles className="h-6 w-6" />
        <p className="mt-2 text-[17px] font-extrabold leading-snug">Ask questions before you start</p>
        <p className="mt-1 text-[13px] text-white/85">A 1:1 video call to validate your idea, materials and execution.</p>
      </div>

      <div className="space-y-3">
        {experts.map((e) => (
          <ExpertCard key={e.id} expert={e} booked={booked.includes(e.id)} onBook={() => onBook(e)} />
        ))}
      </div>

      {/* No-cost option — always visible so the user can decline expert support */}
      <button
        onClick={onContinue}
        className="card flex w-full items-center gap-3 p-4 text-left active:scale-[0.99]"
      >
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface2 text-ink-soft">
          <ArrowRight className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="text-[14px] font-bold text-ink">Continue on my own</p>
          <p className="text-[12px] leading-snug text-ink-soft">No expert, no cost — place the order and start the project.</p>
        </div>
        <span className="shrink-0 rounded-full bg-success-soft px-2.5 py-1 text-[11px] font-bold text-[#0B7357]">Free</span>
      </button>
    </div>
  );
}

/* ═══════════════ 8. DONE ═══════════════ */
export function DoneScreen({
  tier, delivery, address, pickupStore, booked, photo,
}: {
  tier: Tier;
  delivery: "entrega" | "recolha";
  address: Address;
  pickupStore: StoreId;
  booked: string[];
  photo: string;
}) {
  const total = tierTotal(tier);
  const experts = bookedExperts(booked);
  const saving = Math.round((1 - total / PROJECT.proCost) * 100);
  const confetti = ["#2E7CF6", "#5B5BF0", "#7C3AED", "#10B981", "#F59E0B"];
  return (
    <div className="relative animate-fade-in space-y-5 text-center">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="absolute top-0 h-2 w-2 rounded-[2px]"
            style={{
              left: `${(i * 7 + 5) % 100}%`,
              background: confetti[i % confetti.length],
              animation: `confetti-fall ${1.8 + (i % 4) * 0.4}s ease-in ${(i % 5) * 0.15}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto mt-4 grid h-20 w-20 animate-pop place-items-center rounded-full bg-brand-gradient shadow-glow">
        <Check className="h-10 w-10 text-white" strokeWidth={3} />
      </div>

      <div>
        <h1 className="text-[27px] font-extrabold text-ink">Order placed! 🎉</h1>
        <p className="mt-1 text-[14px] text-ink-soft">Your project stays pending until you receive the material.</p>
      </div>

      <div className="overflow-hidden rounded-3xl shadow-card">
        <SmartImg src={photo} alt={PROJECT.title} className="aspect-video w-full" />
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {[
          { value: eur(total), label: "Materials cost" },
          { value: PROJECT.duration, label: "Build time" },
          { value: `-${saving}%`, label: "vs professional" },
        ].map((s) => (
          <div key={s.label} className="card p-3">
            <p className="text-[17px] font-extrabold text-brand-gradient">{s.value}</p>
            <p className="mt-0.5 text-[11px] font-semibold leading-tight text-ink-soft">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Delivery summary */}
      <div className="card flex items-start gap-3 p-3.5 text-left">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
          {delivery === "entrega" ? <Truck className="h-4 w-4" /> : <StoreIcon className="h-4 w-4" />}
        </div>
        <div className="min-w-0 flex-1">
          {delivery === "entrega" ? (
            <>
              <p className="text-[13px] font-bold text-ink">Home delivery</p>
              <p className="text-[12px] leading-snug text-ink-soft">
                {address.morada || "Address to be filled"}{address.postal || address.local ? `, ${[address.postal, address.local].filter(Boolean).join(" ")}` : ""}
              </p>
            </>
          ) : (
            <>
              <p className="text-[13px] font-bold text-ink">Store pickup</p>
              <p className="text-[12px] leading-snug text-ink-soft">{STORES[pickupStore].name}</p>
            </>
          )}
        </div>
        <span className="shrink-0 text-[11px] font-bold text-brand">{delivery === "entrega" ? "2–3 days" : "2 h–1 day"}</span>
      </div>

      {/* Booked expert services — same summary as on the Budget screen */}
      {experts.length > 0 && (
        <div className="card p-3.5 text-left">
          <div className="mb-2 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-brand" />
            <p className="text-[12px] font-bold uppercase tracking-wide text-ink-faint">Expert support booked</p>
          </div>
          <div className="space-y-1.5">
            {experts.map((e) => (
              <div key={e.id} className="flex items-center justify-between">
                <span className="text-[13px] font-semibold text-ink">{e.lineLabel}</span>
                <span className="text-[13px] font-extrabold text-ink">{eur(e.price)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-start gap-2.5 rounded-2xl bg-brand-soft p-3.5 text-left">
        <Package className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
        <p className="text-[13px] leading-snug text-ink">
          When the material arrives, open your project and confirm receipt — the step-by-step instructions with videos become available.
        </p>
      </div>
    </div>
  );
}

/* ═══════════════ 9. EXECUTION (pending / in-progress project) ═══════════════ */
export function ExecutionScreen({
  received, onReceive, done, onToggle, onVideo, onSupport, photo,
}: {
  received: boolean;
  onReceive: () => void;
  done: Record<number, boolean>;
  onToggle: (n: number) => void;
  onVideo: (v: StepVideo) => void;
  onSupport: () => void;
  photo: string;
}) {
  const doneCount = STEPS.filter((s) => done[s.n]).length;
  const allDone = doneCount === STEPS.length;
  const status = !received ? "Pending" : allDone ? "Completed" : "In progress";
  const statusTone = !received ? "warn" : allDone ? "success" : "brand";

  return (
    <div className="animate-fade-in space-y-4">
      <Head eyebrow="Build" title="My project" sub="Your DIY project, from start to finish." />

      {/* Project card + status */}
      <div className="card overflow-hidden p-0">
        <SmartImg src={photo} alt={PROJECT.title} className="aspect-[16/7] w-full" />
        <div className="flex items-center justify-between gap-2 p-3.5">
          <div className="min-w-0">
            <p className="truncate text-[14px] font-bold text-ink">{PROJECT.title}</p>
            <p className="text-[12px] text-ink-soft">{PROJECT.duration} · {PROJECT.area}</p>
          </div>
          <Chip tone={statusTone}>{status}</Chip>
        </div>
      </div>

      {!received && (
        <>
          {/* Material receipt gate */}
          <div className="overflow-hidden rounded-3xl bg-brand-gradient p-5 text-white shadow-glow">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
              <Package className="h-6 w-6" />
            </div>
            <p className="mt-3 text-[18px] font-extrabold leading-tight">Have you received the material?</p>
            <p className="mt-1 text-[13px] leading-snug text-white/80">
              Confirm receipt to unlock the step-by-step build, with a video on each instruction where available.
            </p>
            <button
              onClick={onReceive}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-[15px] font-bold text-brand active:scale-[0.98]"
            >
              <Check className="h-4 w-4" /> I received the material
            </button>
          </div>

          {/* Locked preview */}
          <div className="space-y-2.5">
            {STEPS.slice(0, 4).map((s) => (
              <div key={s.n} className="card flex items-center gap-3 p-3.5 opacity-60">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface2 text-ink-faint">
                  <Lock className="h-3.5 w-3.5" />
                </div>
                <p className="flex-1 text-[14px] font-bold text-ink-soft">{s.title}</p>
                <span className="text-[11px] font-semibold text-ink-faint">{s.time}</span>
              </div>
            ))}
            <p className="pt-0.5 text-center text-[12px] font-semibold text-ink-faint">
              +{STEPS.length - 4} steps · unlock after receipt
            </p>
          </div>
        </>
      )}

      {received && (
        <>
          {/* Technical support banner — project in progress */}
          <button
            onClick={onSupport}
            className="flex w-full items-center gap-3 rounded-2xl border border-brand/20 bg-brand-soft p-3.5 text-left active:scale-[0.99]"
          >
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white">
              <LifeBuoy className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-bold text-ink">Need help?</p>
              <p className="text-[12px] leading-snug text-ink-soft">Talk to a technician during the build.</p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-brand" />
          </button>

          {/* Progress */}
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-bold text-ink">{allDone ? "Build complete 🎉" : "Your build"}</p>
              <span className="text-[13px] font-extrabold text-brand-gradient">{doneCount}/{STEPS.length}</span>
            </div>
            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-brand-gradient transition-all duration-500" style={{ width: `${(doneCount / STEPS.length) * 100}%` }} />
            </div>
          </div>

          {/* Interactive steps */}
          <div className="space-y-2.5">
            {STEPS.map((s) => {
              const isDone = !!done[s.n];
              return (
                <div key={s.n} className={cn("card p-3.5 transition-colors", isDone && "bg-success-soft/40")}>
                  <div className="flex gap-3">
                    <button
                      onClick={() => onToggle(s.n)}
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full text-[14px] font-extrabold transition-colors",
                        isDone ? "bg-success text-white" : "bg-brand-gradient text-white"
                      )}
                      aria-label={isDone ? "Mark as to-do" : "Mark as done"}
                    >
                      {isDone ? <Check className="h-4 w-4" /> : s.n}
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className={cn("text-[14px] font-bold text-ink", isDone && "text-ink-soft line-through")}>{s.title}</p>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-ink-faint"><Clock className="h-3 w-3" />{s.time}</span>
                      </div>
                      <p className="mt-0.5 text-[13px] leading-snug text-ink-soft">{s.desc}</p>
                    </div>
                  </div>
                  <div className="mt-2.5 flex gap-2 pl-11">
                    {s.video && (
                      <button
                        onClick={() => onVideo(s.video!)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[11px] font-bold text-ink-soft active:scale-[0.97]"
                      >
                        <Play className="h-3.5 w-3.5 text-brand" /> Watch video
                      </button>
                    )}
                    <button
                      onClick={() => onToggle(s.n)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold active:scale-[0.97]",
                        isDone ? "bg-success text-white" : "bg-brand text-white"
                      )}
                    >
                      <Check className="h-3.5 w-3.5" /> {isDone ? "Done" : "Mark done"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl bg-danger-soft p-3.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
            <p className="text-[13px] leading-snug text-[#9A2B2B]">Wear goggles, gloves and an FFP3 mask. Prefer wet cutting to reduce dust.</p>
          </div>
        </>
      )}
    </div>
  );
}
