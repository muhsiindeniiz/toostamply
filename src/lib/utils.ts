import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Strips a phone number to digits-only (preserving leading +) for use in tel: links.
 * e.g. "+1 (555) 123-4567" -> "+15551234567"
 */
export function phoneToTel(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return cleaned;
}

/**
 * Wraps a phone number in a tel: link for email signatures.
 */
export function phoneLinkHtml(
  phone: string,
  styles: string
): string {
  const tel = phoneToTel(phone);
  return `<a href="tel:${tel}" style="${styles};text-decoration:none;">${phone}</a>`;
}
