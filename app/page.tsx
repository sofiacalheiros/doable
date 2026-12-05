"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft, ArrowRight, Share2, RotateCcw, Sparkles, Check, X,
  LifeBuoy, Phone, MessageCircle, Clock, Film, Send,
} from "lucide-react";
import { Logo, LogoFull, StatusBar, PhaseBar, Button, Thinking, PaySheet, SmartImg } from "@/components/ui";
import {
  CaptureScreen, OverviewScreen, DesignScreen, BudgetScreen, MaterialsScreen,
  DeliveryScreen, BuildScreen, ConsultingScreen, DoneScreen, ExecutionScreen,
} from "@/components/Screens";
import { expertById, CAMERA_ROLL, type Tier, type StoreId, type Address, type StepVideo, type ExpertService } from "@/lib/data";
import { eur, asset } from "@/lib/utils";

// Example address, pre-filled (editable on the delivery screen).
const DEFAULT_ADDRESS: Address = {
  nome: "Sofia Abecasis",
  morada: "Rua das Oliveiras, 24, 2.º Dto",
  postal: "4475-045",
  local: "Moreira da Maia",
  tel: "912 345 678",
};

const STEPS = [
  { key: "capture", phase: 0, cta: "Create my project" },
  { key: "overview", phase: 0, cta: "See my design" },
  { key: "design", phase: 1, cta: "Set budget" },
  { key: "budget", phase: 2, cta: "See materials" },
  { key: "materials", phase: 2, cta: "Choose supply" },
  { key: "delivery", phase: 2, cta: "See instructions" },
  { key: "build", phase: 2, cta: "Expert support" },
  { key: "consulting", phase: 2, cta: "" },
  { key: "done", phase: 2, cta: "" },
  { key: "execution", phase: 3, cta: "" },
] as const;

function suggestedTier(budget: number): Tier {
  if (budget < 460) return "economico";
  if (budget <= 590) return "recomendado";
  return "premium";
}

const FEATURES = [
  "AI-generated design",
  "Materials at Leroy Merlin, Brico Depôt…",
  "Beginner-friendly step by step",
];

/* ── AI assistant (mock) ─────────────────────────────────── */
type ChatMsg = { from: "ai" | "me"; text: string };
const CHAT_GREETING: ChatMsg = {
  from: "ai",
  text: "Hi! I'm your Doable assistant 👋 Ask me anything about your project — materials, tools, steps or budget.",
};
function assistantReply(q: string): string {
  const s = q.toLowerCase();
  if (/budget|cost|price|cheap|expensive|money/.test(s))
    return "Your materials come to about €396–650 depending on the tier. Switch between Economy, Recommended and Premium on the Materials screen to compare.";
  if (/tool|drill|grinder|rent/.test(s))
    return "Power tools (drill, grinder, laser) can be rented from ~€9–10/day or bought. Hand tools and consumables are buy-only — and you can mark what you already have.";
  if (/waterproof|water|leak|seal/.test(s))
    return "Waterproofing is the critical step in a shower: 2 coats plus the sealing band on corners and pipe outlets, then 24 h to cure. The technical consultant can validate it for you.";
  if (/deliver|address|ship|pickup|store/.test(s))
    return "You can have everything delivered home in 2–3 working days, or pick it up free at a nearby store. Choose on the Supply & delivery screen.";
  if (/step|how|build|install|tile/.test(s))
    return "The build is 8 steps, from preparing the wall to the final clean. Each step shows the time and, in your project, a short video — mark each one done as you go.";
  return "I can help with your materials, tools, budget, delivery and the build steps. What would you like to know?";
}

export default function App() {
  const [step, setStep] = useState(0);
  const [budget, setBudget] = useState(560);
  const [tier, setTier] = useState<Tier>("recomendado");
  const [delivery, setDelivery] = useState<"entrega" | "recolha">("recolha");
  const [address, setAddress] = useState<Address>(DEFAULT_ADDRESS);
  const [pickupStore, setPickupStore] = useState<StoreId>("leroy");
  // Paid expert services (decorator + consultants) — booked ids persist across steps.
  const [booked, setBooked] = useState<string[]>([]);
  const [payExpert, setPayExpert] = useState<ExpertService | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  // Photo upload (simulated camera roll)
  const [photoChosen, setPhotoChosen] = useState(false);
  const [chosenPhoto, setChosenPhoto] = useState<string>("");
  const [rollOpen, setRollOpen] = useState(false);
  // Build execution
  const [materialReceived, setMaterialReceived] = useState(false);
  const [doneSteps, setDoneSteps] = useState<Record<number, boolean>>({});
  const [videoOpen, setVideoOpen] = useState<StepVideo | null>(null);
  const [supportOpen, setSupportOpen] = useState(false);
  // AI assistant
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMsgs, setChatMsgs] = useState<ChatMsg[]>([CHAT_GREETING]);
  const [chatInput, setChatInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const current = STEPS[step];
  const anyOverlay = analyzing || !!videoOpen || supportOpen || !!payExpert || rollOpen;
  // The uploaded photo is the project photo everywhere; before a pick, use the
  // first camera-roll photo (so the default photo is always one from the roll).
  const projectPhoto = photoChosen ? chosenPhoto : CAMERA_ROLL[0];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [step]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMsgs, chatOpen]);

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }

  function next() {
    if (current.key === "budget") setTier(suggestedTier(budget)); // budget → materials
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }
  function analyze() {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setStep((s) => s + 1);
    }, 1800);
  }
  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }
  function restart() {
    setStep(0);
    setBudget(560);
    setTier("recomendado");
    setDelivery("recolha");
    setAddress(DEFAULT_ADDRESS);
    setPickupStore("leroy");
    setBooked([]);
    setPayExpert(null);
    setPhotoChosen(false);
    setChosenPhoto("");
    setRollOpen(false);
    setMaterialReceived(false);
    setDoneSteps({});
    setVideoOpen(null);
    setSupportOpen(false);
    setChatOpen(false);
    setChatMsgs([CHAT_GREETING]);
  }
  function toggleStep(n: number) {
    setDoneSteps((s) => ({ ...s, [n]: !s[n] }));
  }
  function receiveMaterial() {
    setMaterialReceived(true);
    flash("Receipt confirmed ✓");
  }
  function bookExpert(id: string) {
    setBooked((b) => (b.includes(id) ? b : [...b, id]));
  }
  function pickPhoto(src: string) {
    setChosenPhoto(src);
    setPhotoChosen(true);
    setRollOpen(false);
    flash("Photo added ✓");
  }
  function sendChat() {
    const q = chatInput.trim();
    if (!q) return;
    setChatMsgs((m) => [...m, { from: "me", text: q }]);
    setChatInput("");
    setTimeout(() => setChatMsgs((m) => [...m, { from: "ai", text: assistantReply(q) }]), 550);
  }

  return (
    <div className="phone-stage">
      {/* Brand panel — visible on wide screens (desktop browser) */}
      <aside className="hidden lg:flex lg:w-[340px] lg:flex-col lg:gap-6 lg:pr-2 text-white">
        <div className="inline-flex w-fit rounded-3xl bg-white px-6 py-5 shadow-lift">
          <LogoFull size={54} />
        </div>
        <p className="text-[15px] leading-relaxed text-white/60">
          Turn an idea into a finished project: AI design, materials from your stores and
          step-by-step instructions.
        </p>
        <div className="space-y-3 pt-1">
          {FEATURES.map((f) => (
            <div key={f} className="flex items-center gap-2.5 text-[14px] text-white/80">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/10">
                <Check className="h-3.5 w-3.5" />
              </span>
              {f}
            </div>
          ))}
        </div>
      </aside>

      {/* Phone / app */}
      <div className="phone">
        <StatusBar />

        <div className="flex items-center justify-between px-4 py-2">
          {step > 0 ? (
            <button onClick={back} className="grid h-9 w-9 place-items-center rounded-full bg-surface shadow-soft">
              <ChevronLeft className="h-5 w-5 text-ink" />
            </button>
          ) : (
            <Logo size={30} />
          )}
          {step > 0 && <Logo size={28} />}
          <span className="text-[12px] font-bold text-ink-faint">{step + 1}/{STEPS.length}</span>
        </div>

        <PhaseBar phase={current.phase} />

        <div ref={scrollRef} className="no-scrollbar flex-1 overflow-y-auto px-5 pb-4 pt-1">
          {current.key === "capture" && (
            <CaptureScreen photoChosen={photoChosen} chosenPhoto={chosenPhoto} onOpenRoll={() => setRollOpen(true)} />
          )}
          {current.key === "overview" && <OverviewScreen onSeeExperts={() => setStep(7)} photo={projectPhoto} />}
          {current.key === "design" && <DesignScreen booked={booked} onBook={setPayExpert} photo={projectPhoto} />}
          {current.key === "budget" && <BudgetScreen budget={budget} setBudget={setBudget} booked={booked} />}
          {current.key === "materials" && <MaterialsScreen tier={tier} setTier={setTier} />}
          {current.key === "delivery" && (
            <DeliveryScreen
              mode={delivery}
              setMode={setDelivery}
              address={address}
              setAddress={setAddress}
              pickupStore={pickupStore}
              setPickupStore={setPickupStore}
            />
          )}
          {current.key === "build" && <BuildScreen />}
          {current.key === "consulting" && (
            <ConsultingScreen booked={booked} onBook={setPayExpert} onContinue={next} />
          )}
          {current.key === "done" && (
            <DoneScreen tier={tier} delivery={delivery} address={address} pickupStore={pickupStore} booked={booked} photo={projectPhoto} />
          )}
          {current.key === "execution" && (
            <ExecutionScreen
              received={materialReceived}
              onReceive={receiveMaterial}
              done={doneSteps}
              onToggle={toggleStep}
              onVideo={(v) => setVideoOpen(v)}
              onSupport={() => setSupportOpen(true)}
              photo={projectPhoto}
            />
          )}
        </div>

        <div className="border-t border-line bg-surface/80 px-5 py-3.5 backdrop-blur">
          {current.key === "capture" ? (
            <Button onClick={analyze}>
              {current.cta} <ArrowRight className="h-4 w-4" />
            </Button>
          ) : current.key === "consulting" ? (
            <Button onClick={next}>
              Place order <ArrowRight className="h-4 w-4" />
            </Button>
          ) : current.key === "delivery" ? (
            <Button onClick={() => {
              if (delivery === "entrega" && !(address.morada && address.postal && address.local)) {
                flash("Fill in the delivery address");
                return;
              }
              next();
            }}>
              {current.cta} <ArrowRight className="h-4 w-4" />
            </Button>
          ) : current.key === "done" ? (
            <Button onClick={next}>
              Open my project <ArrowRight className="h-4 w-4" />
            </Button>
          ) : current.key === "execution" ? (
            <div className="flex gap-2.5">
              <Button variant="secondary" onClick={() => flash("Link copied ✓")}>
                <Share2 className="h-4 w-4" /> Share
              </Button>
              <Button onClick={restart}>
                <RotateCcw className="h-4 w-4" /> New project
              </Button>
            </div>
          ) : (
            <Button onClick={next}>
              {current.cta} <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* "AI is analysing" */}
        {analyzing && (
          <div className="absolute inset-0 z-40 grid place-items-center bg-bg/95 backdrop-blur-sm animate-fade-in-fast">
            <div className="flex flex-col items-center gap-4 px-8 text-center">
              <div className="grid h-16 w-16 animate-pop place-items-center rounded-2xl bg-brand-gradient shadow-glow">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <Thinking label="Analysing your idea…" />
              <p className="text-[13px] text-ink-soft">Creating the design, materials list and step by step.</p>
            </div>
          </div>
        )}

        {toast && (
          <div className="pointer-events-none absolute inset-x-0 bottom-24 z-50 flex justify-center animate-fade-in-fast">
            <div className="rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-white shadow-lift">{toast}</div>
          </div>
        )}

        {/* AI assistant — floating button (persistent across the whole app) */}
        {!anyOverlay && (
          <button
            onClick={() => setChatOpen((o) => !o)}
            aria-label="AI assistant"
            className="absolute bottom-[90px] right-4 z-30 grid place-items-center rounded-full bg-brand-gradient text-white shadow-glow transition-transform active:scale-95"
            style={{ height: 52, width: 52 }}
          >
            {chatOpen ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
            {!chatOpen && <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-surface bg-success" />}
          </button>
        )}

        {/* AI assistant — chat panel */}
        {chatOpen && !anyOverlay && (
          <div className="absolute inset-x-3 bottom-[86px] z-30 flex max-h-[66%] flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-lift animate-slide-up">
            <div className="flex items-center gap-2.5 bg-brand-gradient px-4 py-3 text-white">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-[14px] font-extrabold leading-none">Doable Assistant</p>
                <p className="mt-1 flex items-center gap-1 text-[11px] text-white/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" /> AI · online
                </p>
              </div>
              <button onClick={() => setChatOpen(false)} className="grid h-8 w-8 place-items-center rounded-full bg-white/15">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="no-scrollbar flex-1 space-y-2.5 overflow-y-auto p-3.5">
              {chatMsgs.map((m, i) => (
                <div key={i} className={cn2(m.from === "me" ? "ml-auto bg-brand-gradient text-white" : "mr-auto bg-surface2 text-ink", "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug shadow-soft")}>
                  {m.text}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <div className="flex items-center gap-2 border-t border-line p-2.5">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") sendChat(); }}
                placeholder="Ask the assistant…"
                className="min-w-0 flex-1 rounded-full border border-line bg-surface2 px-4 py-2.5 text-[13px] text-ink outline-none placeholder:text-ink-faint/70 focus:border-brand"
              />
              <button onClick={sendChat} aria-label="Send" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-gradient text-white shadow-glow active:scale-95">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tutorial video modal */}
        {videoOpen && (
          <div className="absolute inset-0 z-40 flex flex-col justify-end bg-ink/70 backdrop-blur-sm animate-fade-in-fast" onClick={() => setVideoOpen(null)}>
            <div className="rounded-t-3xl bg-surface p-4 pb-6 shadow-lift animate-slide-up" onClick={(e) => e.stopPropagation()}>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[15px] font-extrabold text-ink">{videoOpen.title}</p>
                <button onClick={() => setVideoOpen(null)} className="grid h-8 w-8 place-items-center rounded-full bg-surface2 text-ink-soft">
                  <X className="h-4 w-4" />
                </button>
              </div>
              {videoOpen.src ? (
                <>
                  <div className="overflow-hidden rounded-2xl bg-black">
                    <video
                      key={videoOpen.src}
                      className="aspect-video w-full"
                      src={asset(videoOpen.src)}
                      controls
                      autoPlay
                      muted
                      playsInline
                    />
                  </div>
                  <p className="mt-3 text-center text-[12px] text-ink-faint">Tutorial video</p>
                </>
              ) : (
                <div className="grid aspect-video w-full place-items-center rounded-2xl bg-brand-gradient-soft text-center">
                  <div className="px-6">
                    <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                      <Film className="h-6 w-6" />
                    </div>
                    <p className="mt-3 text-[14px] font-bold text-ink">Video coming soon</p>
                    <p className="mt-1 text-[12px] leading-snug text-ink-soft">We're filming this step. Follow the written instructions for now.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Technical support sheet */}
        {supportOpen && (
          <div className="absolute inset-0 z-40 flex flex-col justify-end bg-ink/70 backdrop-blur-sm animate-fade-in-fast" onClick={() => setSupportOpen(false)}>
            <div className="rounded-t-3xl bg-surface p-5 pb-6 shadow-lift animate-slide-up" onClick={(e) => e.stopPropagation()}>
              <div className="mb-1 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-white">
                    <LifeBuoy className="h-5 w-5" />
                  </div>
                  <p className="text-[17px] font-extrabold text-ink">Technical support</p>
                </div>
                <button onClick={() => setSupportOpen(false)} className="grid h-8 w-8 place-items-center rounded-full bg-surface2 text-ink-soft">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mb-4 text-[13px] leading-snug text-ink-soft">
                Have questions during the build? Talk to an expert — by call, video or message.
              </p>

              {(() => {
                const c = expertById("tecnico");
                if (!c) return null;
                return (
                  <div className="card mb-3 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[14px] font-bold text-ink">{c.name}</p>
                      <span className="text-[14px] font-extrabold text-brand-gradient">{eur(c.price)}</span>
                    </div>
                    <p className="mt-0.5 text-[12px] leading-snug text-ink-soft">{c.role}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-ink-faint">
                      <Clock className="h-3 w-3" /> {c.minutes} min
                    </span>
                  </div>
                );
              })()}

              <div className="grid grid-cols-2 gap-2.5">
                <Button variant="secondary" onClick={() => { setSupportOpen(false); flash("Calling the technician…"); }}>
                  <Phone className="h-4 w-4" /> Call
                </Button>
                <Button onClick={() => { setSupportOpen(false); flash("Request sent ✓"); }}>
                  <MessageCircle className="h-4 w-4" /> Message
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Simulated payment sheet — shared by the decorator and the consultants */}
        {payExpert && (
          <PaySheet
            expert={payExpert}
            onClose={() => setPayExpert(null)}
            onPaid={(id) => { bookExpert(id); flash("Booking confirmed ✓"); }}
          />
        )}

        {/* Camera roll — simulated photo picker for the "Upload photo" tab */}
        {rollOpen && (
          <div
            className="absolute inset-0 z-40 flex flex-col justify-end bg-ink/70 backdrop-blur-sm animate-fade-in-fast"
            onClick={() => setRollOpen(false)}
          >
            <div className="flex max-h-[82%] flex-col overflow-hidden rounded-t-3xl bg-surface shadow-lift animate-slide-up" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between px-5 pb-3 pt-4">
                <div>
                  <p className="text-[16px] font-extrabold text-ink">Camera roll</p>
                  <p className="text-[12px] text-ink-faint">Recents · tap a photo of your space</p>
                </div>
                <button onClick={() => setRollOpen(false)} className="grid h-8 w-8 place-items-center rounded-full bg-surface2 text-ink-soft">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="no-scrollbar grid grid-cols-3 gap-1 overflow-y-auto px-2 pb-6">
                {CAMERA_ROLL.map((src, i) => (
                  <button
                    key={`${src}-${i}`}
                    onClick={() => pickPhoto(src)}
                    className="relative aspect-square overflow-hidden rounded-md active:scale-[0.97]"
                    aria-label={`Photo ${i + 1}`}
                  >
                    <SmartImg src={src} alt={`Photo ${i + 1}`} className="h-full w-full" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// tiny local classnames helper (avoids extra import churn)
function cn2(...parts: string[]) {
  return parts.filter(Boolean).join(" ");
}
