import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPriceToman(amount: number): string {
  return new Intl.NumberFormat("fa-IR").format(amount);
}

export function whatsappLink(number: string, text?: string): string {
  const base = `https://wa.me/${number.replace(/\D/g, "")}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function telegramLink(username: string): string {
  const clean = username.replace(/^@/, "").replace(/^https?:\/\/t\.me\//, "");
  return `https://t.me/${clean}`;
}

export function telLink(phone: string): string {
  return `tel:${phone.replace(/\s/g, "")}`;
}