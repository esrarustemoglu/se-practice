import type { Dictionary } from "@/i18n/types";

export interface ContactValues { name: string; email: string; message: string }
export type ContactErrors = Partial<Record<keyof ContactValues, keyof Dictionary["contact"]["errors"]>>;

export function validateContact(v: ContactValues): ContactErrors {
  const e: ContactErrors = {};
  const name = v.name.trim();
  const email = v.email.trim();
  const message = v.message.trim();
  if (!name) e.name = "nameRequired";
  else if (name.length > 100) e.name = "nameLong";
  if (!email) e.email = "emailRequired";
  else if (email.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "emailInvalid";
  if (message.length < 10) e.message = "messageShort";
  else if (message.length > 1000) e.message = "messageLong";
  return e;
}
