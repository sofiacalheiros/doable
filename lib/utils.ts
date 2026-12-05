import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Junta classes condicionais e resolve conflitos de Tailwind. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formata um valor em euros (pt-PT), sem casas decimais por omissão. */
export function eur(value: number, decimals = 0) {
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/** Intervalo em euros: "396 – 650 €". */
export function eurRange(min: number, max: number) {
  return `${min} – ${max} €`;
}
