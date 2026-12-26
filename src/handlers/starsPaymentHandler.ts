import { GrammyError, type Context } from "grammy";
import { isAdmin } from "../admin.js";
import { CONFIG } from "../config.js";
import {
  getSubscriptionExpiry,
  getUserPreferences,
  logProductEvent,
  recordSubscriptionPayment,
  recordSubscriptionRefund,
  recordSupportPayment,
  reserveSubscriptionCheckout,
  type SubscriptionPaymentDetails,
} from "../db/database.js";
import { tr } from "../i18n.js";
import { logInfo, logWarn } from "../logger.js";
import { parseStarSupportPayload } from "../logic/starsSupport.js";
import {
  currentUnixTime,
  formatSubscriptionPayment,
  freeAdminAccessText,
  parseSubscriptionPayload,
  subscriptionExpiryText,
} from "../logic/subscription.js";

async function notifySubscriptionAdmins(
  ctx: Context,
  payment: SubscriptionPaymentDetails,
) {
  await Promise.all(
    Array.from(new Set(CONFIG.adminUserIds), async (adminId) => {
      try {
        const locale = getUserPreferences(adminId).preferredLanguage ?? "en";
        await ctx.api.sendMessage(
          adminId,
          formatSubscriptionPayment(payment, locale),
        );
      } catch (error) {
        logWarn("subscription.admin_notification_failed", {
          admin_user_id: adminId,
          payer_user_id: payment.telegram_user_id,
          telegram_error_code:
            error instanceof GrammyError ? error.error_code : undefined,
        });
      }
    }),
  );
}

export async function starsPreCheckoutHandler(ctx: Context) {
  const query = ctx.preCheckoutQuery;
  if (!query) return;

  const subscription = parseSubscriptionPayload(query.invoice_payload);
  const matchesInvoice =
    query.currency === "XTR" &&
    subscription?.userId === query.from.id &&
    subscription.amount === query.total_amount &&
    subscription.amount === CONFIG.subscriptionPriceStars;

  if (!matchesInvoice) {
    await ctx.answerPreCheckoutQuery(
      false,
      tr(
        ctx,
        "Open /subscribe to get a new invoice for your account.",
        "Откройте /subscribe, чтобы получить новый счёт для своего аккаунта.",
      ),
    );
    return;
  }

  if (isAdmin(query.from.id)) {
    await ctx.answerPreCheckoutQuery(false, freeAdminAccessText(ctx));
    return;
  }

  if (
    !reserveSubscriptionCheckout(query.from.id, query.id, currentUnixTime())
  ) {
    await ctx.answerPreCheckoutQuery(
      false,
      tr(
        ctx,
        "You already have an active subscription or a payment is in progress. Check /subscribe.",
        "Подписка уже активна или платёж обрабатывается. Проверьте /subscribe.",
      ),
    );
    return;
  }

  await ctx.answerPreCheckoutQuery(true);
}

export async function starsSuccessfulPaymentHandler(ctx: Context) {
  const message = ctx.message;
  const payment = message?.successful_payment;
  if (!message || !payment) return;

  const subscription = parseSubscriptionPayload(payment.invoice_payload);
  if (subscription) {
    const expiresAt = payment.subscription_expiration_date;
    if (
      message.chat.type !== "private" ||
      subscription.userId !== message.chat.id ||
      payment.currency !== "XTR" ||
      payment.total_amount !== subscription.amount ||
      (!payment.is_recurring && !payment.is_first_recurring) ||
      expiresAt === undefined ||
      !Number.isSafeInteger(expiresAt) ||
      expiresAt <= 0
    ) {
      logWarn("subscription.payment_unrecognized", {
        chat_id: message.chat.id,
      });
      return;
    }

    const recorded = recordSubscriptionPayment({
      telegramUserId: subscription.userId,
      telegramPaymentChargeId: payment.telegram_payment_charge_id,
      invoicePayload: payment.invoice_payload,
      amount: payment.total_amount,
      expiresAt,
      paymentKind: payment.is_first_recurring ? "purchase" : "renewal",
    });
    if (!recorded) return;

    const notifyBuyer =
      expiresAt > currentUnixTime() &&
      getSubscriptionExpiry(subscription.userId) === expiresAt;
    await Promise.all([
      notifySubscriptionAdmins(ctx, recorded),
      notifyBuyer
        ? ctx.reply(subscriptionExpiryText(ctx, expiresAt))
        : undefined,
    ]);
    return;
  }

  // Telegram may still confirm a donation that was approved before checkout closed.
  const userId = ctx.from?.id;
  if (!userId) return;

  const payload = parseStarSupportPayload(payment.invoice_payload);
  const valid =
    payment.currency === "XTR" &&
    payload !== null &&
    payload.telegramUserId === userId &&
    payload.amount === payment.total_amount;

  if (!valid) {
    logWarn("stars.successful_payment_unrecognized", {
      user_id: userId,
      currency: payment.currency,
      amount: payment.total_amount,
      payload_valid: payload !== null,
    });
    return;
  }

  const inserted = recordSupportPayment({
    telegramUserId: userId,
    currency: "XTR",
    amount: payment.total_amount,
    invoicePayload: payment.invoice_payload,
    telegramPaymentChargeId: payment.telegram_payment_charge_id,
    providerPaymentChargeId: payment.provider_payment_charge_id,
  });

  if (!inserted) {
    logInfo("stars.payment_duplicate", {
      user_id: userId,
      amount: payment.total_amount,
    });
    return;
  }

  logProductEvent(userId, "stars_payment_completed", {
    currency: "XTR",
    amount: payment.total_amount,
  });
  logInfo("stars.payment_completed", {
    user_id: userId,
    currency: "XTR",
    amount: payment.total_amount,
  });
}

export function starsRefundedPaymentHandler(ctx: Context) {
  const message = ctx.message;
  const payment = message?.refunded_payment;
  if (!payment || message.chat.type !== "private" || payment.currency !== "XTR")
    return;

  const subscription = parseSubscriptionPayload(payment.invoice_payload);
  if (
    subscription?.userId === message.chat.id &&
    subscription.amount === payment.total_amount
  ) {
    recordSubscriptionRefund(
      payment.telegram_payment_charge_id,
      payment.invoice_payload,
    );
  }
}
