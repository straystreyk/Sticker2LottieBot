import { randomUUID } from "node:crypto";
import type { Context } from "grammy";
import { isAdmin } from "../admin.js";
import {
  getSubscriptionExpiry,
  type SubscriptionPaymentDetails,
} from "../db/database.js";
import { getLocale, tr, type Locale } from "../i18n.js";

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

function formatSubscriptionDate(expiresAt: number, locale: Locale) {
  const date = new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : "en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(expiresAt * 1000);
  return `${date} UTC`;
}

export function subscriptionExpiryText(ctx: Context, expiresAt: number) {
  const locale = getLocale(ctx);
  const date = formatSubscriptionDate(expiresAt, locale);
  return locale === "ru" ? `Доступ до ${date}.` : `Access until ${date}.`;
}

export function formatSubscriptionPayment(
  payment: SubscriptionPaymentDetails,
  locale: Locale,
) {
  const ru = locale === "ru";
  const titles = {
    purchase: ru ? "Покупка подписки" : "Subscription purchased",
    renewal: ru ? "Продление подписки" : "Subscription renewed",
    payment: ru ? "Оплата подписки" : "Subscription payment",
  };
  const title = titles[payment.payment_kind ?? "payment"];
  const name = [payment.first_name, payment.last_name]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  const payer = [
    name,
    payment.username ? `@${payment.username}` : "",
    `ID ${payment.telegram_user_id}`,
  ]
    .filter(Boolean)
    .join(" · ");
  const deadline = formatSubscriptionDate(payment.expires_at, locale);
  const accessLabel = ru ? "Доступ до" : "Access until";
  const paidPeriodLabel = ru ? "Оплаченный период до" : "Paid period until";
  const periodLabel = payment.refunded ? paidPeriodLabel : accessLabel;

  return [
    payment.refunded ? `${title} · ${ru ? "возврат" : "refunded"}` : title,
    payer,
    `${payment.amount} Stars`,
    `${periodLabel} ${deadline}`,
  ].join("\n");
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
