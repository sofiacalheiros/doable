"use client";

import { useEffect, useRef, useState } from "react";
import {
  ImageIcon, Wifi, BatteryFull, SignalHigh,
  Check, Clock, Star, Zap, CreditCard, Lock, Loader2, X,
} from "lucide-react";
import { cn, eur, asset } from "@/lib/utils";
import { STORES, type StoreId, type ExpertService } from "@/lib/data";

/* ── Logótipo ────────────────────────────────────────────── */

export function LogoMark({ size = 34 }: { size?: number }) {
  // Ícone oficial (recortado do logótipo).
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset("/images/logo-icon.png")}
      alt="Doable"
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  );
}

/** Logótipo oficial (ícone + "Doable"). `size` é a altura em px. */
export function Logo({ size = 26 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset("/images/logo-wordmark.png")}
      alt="Doable — Imagine it, do it"
      className="block w-auto"
      style={{ height: size }}
    />
  );
}

/** Logótipo completo (com o lema). `size` é a altura em px. */
export function LogoFull({ size = 48 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset("/images/logo-full.png")}
      alt="Doable — Imagine it, do it"
      className="block w-auto"
      style={{ height: size }}
    />
  );
}

/* ── Status bar (estilo telemóvel) ───────────────────────── */

export function StatusBar({ dark = false }: { dark?: boolean }) {
  const tone = dark ? "text-white" : "text-ink";
  return (
    <div className={cn("flex items-center justify-between px-6 pt-3 pb-1 text-[13px] font-semibold", tone)}>
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <SignalHigh className="h-3.5 w-3.5" />
        <Wifi className="h-3.5 w-3.5" />
        <BatteryFull className="h-4 w-4" />
      </div>
    </div>
  );
}

/* ── Botão ───────────────────────────────────────────────── */

export function Button({
  children,
  onClick,
  variant = "primary",
  className,
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        "inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-[15px] font-bold transition-all active:scale-[0.98]",
        variant === "primary" && "bg-brand-gradient text-white shadow-glow",
        variant === "secondary" && "bg-surface text-ink border border-line shadow-soft",
        variant === "ghost" && "text-brand",
        className
      )}
    >
      {children}
    </button>
  );
}

/* ── Chip ────────────────────────────────────────────────── */

export function Chip({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "brand" | "warn" | "success";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "chip",
        tone === "neutral" && "bg-brand-tint text-ink-soft",
        tone === "brand" && "bg-brand-soft text-brand",
        tone === "warn" && "bg-warn-soft text-[#9A6B00]",
        tone === "success" && "bg-success-soft text-[#0B7357]",
        className
      )}
    >
      {children}
    </span>
  );
}

/* ── Badge de loja ───────────────────────────────────────── */

export function StoreBadge({ id, withName = true }: { id: StoreId; withName?: boolean }) {
  const s = STORES[id];
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="grid h-6 min-w-6 place-items-center rounded-md px-1.5 text-[10px] font-extrabold text-white"
        style={{ background: s.color }}
      >
        {s.short}
      </span>
      {withName && <span className="text-[13px] font-semibold text-ink-soft">{s.name}</span>}
    </span>
  );
}

/* ── Imagem com fallback ─────────────────────────────────── */

export function SmartImg({
  src,
  alt,
  className,
  style,
  contain = false,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  contain?: boolean; // produtos (fundo branco) ficam melhor em "contain"
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(!src);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!src) { setError(true); return; }
    const el = ref.current;
    if (el?.complete) {
      if (el.naturalWidth > 0) setLoaded(true);
      else setError(true);
    }
  }, [src]);

  return (
    <div className={cn("relative overflow-hidden", contain ? "bg-white" : "bg-brand-gradient-soft", className)}>
      {!error && src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={ref}
          src={asset(src)}
          alt={alt}
          style={style}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={cn(
            "h-full w-full transition-opacity duration-700",
            contain ? "object-contain p-1.5" : "object-cover",
            loaded ? "opacity-100" : "opacity-0"
          )}
        />
      )}
      {(!loaded || error) && (
        <div className="absolute inset-0 grid place-items-center text-ink-faint/50">
          <ImageIcon className="h-7 w-7" />
        </div>
      )}
    </div>
  );
}

/* ── Progresso por fases ─────────────────────────────────── */

export const PHASES = ["Inspire", "Design", "Plan", "Build"] as const;

export function PhaseBar({ phase }: { phase: number }) {
  return (
    <div className="flex items-center gap-2 px-5 py-3">
      {PHASES.map((label, i) => (
        <div key={label} className="flex flex-1 flex-col items-center gap-1.5">
          <div className="flex w-full items-center">
            <div
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                i <= phase ? "bg-brand-gradient" : "bg-line"
              )}
            />
          </div>
          <span
            className={cn(
              "text-[10px] font-bold tracking-wide",
              i === phase ? "text-brand" : i < phase ? "text-ink-soft" : "text-ink-faint"
            )}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ── "A IA está a pensar" ────────────────────────────────── */

export function Thinking({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-brand-soft px-4 py-3">
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2 w-2 rounded-full bg-brand"
            style={{ animation: "thinking-bounce 1.4s ease-in-out infinite", animationDelay: `${i * 0.16}s` }}
          />
        ))}
      </div>
      <span className="text-[13px] font-semibold text-brand">{label}</span>
    </div>
  );
}

/* ── Especialista pago (card partilhado) ─────────────────── */

/**
 * Card reutilizável para qualquer serviço de especialista pago (decorador no
 * passo Design, consultores no passo Consulting). Mostra foto (avatar com
 * iniciais), nome, especialidade, tempo de resposta, 3 pontos do que inclui,
 * preço em euros e botão "Book · €XX" (ou "Already booked" se já pago).
 */
export function ExpertCard({
  expert, booked, onBook,
}: {
  expert: ExpertService;
  booked: boolean;
  onBook: () => void;
}) {
  return (
    <div className={cn("card p-4 transition-colors", booked && "border-success/40 bg-success-soft/25")}>
      <div className="flex items-start gap-3">
        <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-[14px] font-extrabold text-white shadow-glow">
          {expert.initials}
          {expert.recommended && (
            <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-surface bg-success text-white">
              <Star className="h-2.5 w-2.5" />
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[15px] font-bold text-ink">{expert.name}</p>
            {expert.recommended && (
              <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-bold text-[#0B7357]">
                <Star className="h-2.5 w-2.5" /> Suggested
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[12px] leading-snug text-ink-soft">{expert.role}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] font-semibold text-ink-faint">
            <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{expert.minutes} min</span>
            <span className="inline-flex items-center gap-1"><Zap className="h-3 w-3" />{expert.response}</span>
          </div>
        </div>
      </div>

      <ul className="mt-3 space-y-1.5">
        {expert.includes.map((p) => (
          <li key={p} className="flex items-center gap-2 text-[12.5px] text-ink-soft">
            <Check className="h-3.5 w-3.5 shrink-0 text-success" /> {p}
          </li>
        ))}
      </ul>

      <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-line pt-3">
        <div>
          <span className="text-[20px] font-extrabold text-ink">{eur(expert.price)}</span>
          <span className="ml-1 text-[11px] font-semibold text-ink-faint">one-off</span>
        </div>
        {booked ? (
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-success-soft px-3.5 py-2.5 text-[13px] font-bold text-[#0B7357]">
            <Check className="h-4 w-4" /> Already booked
          </span>
        ) : (
          <button
            onClick={onBook}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gradient px-4 py-2.5 text-[13px] font-bold text-white shadow-glow active:scale-[0.97]"
          >
            Book · {eur(expert.price)}
          </button>
        )}
      </div>
    </div>
  );
}

/* ── Folha de pagamento simulado (partilhada) ────────────── */

/**
 * Bottom-sheet de pagamento simulado, igual para todos os especialistas:
 * resumo com o preço, método de pagamento fictício pré-selecionado, botão
 * "Pay €XX", loading curto e ecrã de confirmação "Booking confirmed".
 * Nenhum dado de cartão real é pedido ou cobrado.
 */
export function PaySheet({
  expert, onClose, onPaid,
}: {
  expert: ExpertService;
  onClose: () => void;
  onPaid: (id: string) => void;
}) {
  const [stage, setStage] = useState<"summary" | "loading" | "done">("summary");

  function pay() {
    setStage("loading");
    setTimeout(() => {
      onPaid(expert.id);
      setStage("done");
    }, 1400);
  }

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end bg-ink/70 backdrop-blur-sm animate-fade-in-fast"
      onClick={stage === "loading" ? undefined : onClose}
    >
      <div className="rounded-t-3xl bg-surface p-5 pb-6 shadow-lift animate-slide-up" onClick={(e) => e.stopPropagation()}>
        {stage !== "done" ? (
          <>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[17px] font-extrabold text-ink">Book · {expert.name}</p>
              <button
                onClick={onClose}
                disabled={stage === "loading"}
                className="grid h-8 w-8 place-items-center rounded-full bg-surface2 text-ink-soft disabled:opacity-40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Order summary */}
            <div className="card p-4">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-ink-soft">{expert.lineLabel} · {expert.minutes} min</span>
                <span className="text-[14px] font-bold text-ink">{eur(expert.price)}</span>
              </div>
              <div className="my-2.5 h-px bg-line" />
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold text-ink">Total</span>
                <span className="text-[18px] font-extrabold text-brand-gradient">{eur(expert.price)}</span>
              </div>
            </div>

            {/* Fictional payment method, pre-selected */}
            <p className="mb-2 mt-4 text-[11px] font-bold uppercase tracking-wide text-ink-faint">Payment method</p>
            <div className="flex items-center gap-3 rounded-2xl border-2 border-brand bg-brand-soft p-3.5">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient text-white">
                <CreditCard className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-[13px] font-bold text-ink">Visa •••• 4242</p>
                <p className="text-[11px] text-ink-soft">Expires 06/29 · default card</p>
              </div>
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand text-white"><Check className="h-3 w-3" /></span>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-[11px] leading-snug text-ink-faint">
              <Lock className="h-3 w-3 shrink-0" /> Simulated payment — no real card is asked for or charged.
            </p>

            <button
              onClick={pay}
              disabled={stage === "loading"}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-gradient px-5 py-3.5 text-[15px] font-bold text-white shadow-glow active:scale-[0.98] disabled:opacity-80"
            >
              {stage === "loading" ? (
                <><Loader2 className="h-5 w-5 animate-spin" /> Processing…</>
              ) : (
                <>Pay {eur(expert.price)}</>
              )}
            </button>
          </>
        ) : (
          <div className="py-3 text-center">
            <div className="mx-auto grid h-16 w-16 animate-pop place-items-center rounded-full bg-brand-gradient shadow-glow">
              <Check className="h-8 w-8 text-white" strokeWidth={3} />
            </div>
            <p className="mt-3 text-[20px] font-extrabold text-ink">Booking confirmed</p>
            <p className="mt-1 text-[13px] leading-snug text-ink-soft">
              {expert.name} · {expert.minutes} min. We&apos;ll send the call link and a reminder by email.
            </p>
            <div className="card mt-4 p-3 text-left">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-ink-soft">{expert.lineLabel}</span>
                <span className="text-[14px] font-bold text-ink">{eur(expert.price)}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-gradient px-5 py-3.5 text-[15px] font-bold text-white shadow-glow active:scale-[0.98]"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
