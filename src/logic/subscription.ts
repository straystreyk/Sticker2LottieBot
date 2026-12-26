import { randomUUID } from "node:crypto";
import type { Context } from "grammy";
import { isAdmin } from "../admin.js";
import { getSubscriptionExpiry } from "../db/database.js";
import { getLocale, tr } from "../i18n.js";

export const SUBSCRIPTION_PERIOD_SECONDS = 30 * 24 * 60 * 60;

export function isSubscriptionPrice(amount: number) {
  return Number.isInteger(amount) && amount >= 1 && amount <= 10_000;
}

export function currentUnixTime() {
  return Math.floor(Date.now() / 1000);
}

export function hasBotAccess(userId: number) {
  return isAdmin(userId) || getSubscriptionExpiry(userId) > currentUnixTime();
}

export function freeAdminAccessText(ctx: Context) {
  return tr(
    ctx,
    "Your account has free access to the bot.",
    "Для вашего аккаунта доступ к боту бесплатный.",
  );
}

export function subscriptionExpiryText(ctx: Context, expiresAt: number) {
  const locale = getLocale(ctx) === "ru" ? "ru-RU" : "en-GB";
  const date = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(expiresAt * 1000);
  return tr(ctx, `Access until ${date} UTC.`, `Доступ до ${date} UTC.`);
}

export function createSubscriptionPayload(userId: number, amount: number) {
  return `subscription:v1:${userId}:${amount}:${randomUUID()}`;
}

export function parseSubscriptionPayload(payload: string) {
  const match = /^subscription:v1:(\d+):(\d+):[0-9a-f-]{36}$/.exec(payload);
  if (!match) return null;

  const userId = Number(match[1]);
  const amount = Number(match[2]);
  if (
    !Number.isSafeInteger(userId) ||
    userId <= 0 ||
    !isSubscriptionPrice(amount)
  ) {
    return null;
  }
  return { userId, amount };
}
