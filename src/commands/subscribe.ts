import { InlineKeyboard, type Context, type MiddlewareFn } from "grammy";
import { isAdmin } from "../admin.js";
import { CONFIG } from "../config.js";
import { getSubscriptionExpiry } from "../db/database.js";
import { tr } from "../i18n.js";
import {
  createSubscriptionPayload,
  currentUnixTime,
  freeAdminAccessText,
  hasBotAccess,
  SUBSCRIPTION_PERIOD_SECONDS,
  subscriptionExpiryText,
} from "../logic/subscription.js";

export async function sendSubscriptionPrompt(ctx: Context) {
  const price = CONFIG.subscriptionPriceStars;
  const label = tr(ctx, "Subscription", "Подписка");
  const keyboard = new InlineKeyboard();
  if (ctx.chat?.type === "private") {
    keyboard.text(label, "subscription:open");
  } else {
    keyboard.url(label, `https://t.me/${ctx.me.username}?start=subscribe`);
  }
  return ctx.reply(
    tr(
      ctx,
      `Conversion and sticker tools require a subscription · ${price} ⭐ every 30 days.`,
      `Для конвертации и работы со стикерами нужна подписка · ${price} ⭐ каждые 30 дней.`,
    ),
    { reply_markup: keyboard },
  );
}

export async function subscribeCommand(ctx: Context) {
  const userId = ctx.from?.id;
  if (!userId) return;
  if (isAdmin(userId)) return ctx.reply(freeAdminAccessText(ctx));
  if (ctx.chat?.type !== "private") return sendSubscriptionPrompt(ctx);

  const expiresAt = getSubscriptionExpiry(userId);
  const manageText = tr(
    ctx,
    "Manage auto-renewal in Telegram → Settings → My Stars.",
    "Управлять автопродлением можно в Telegram → Настройки → Мои звёзды.",
  );
  if (expiresAt > currentUnixTime()) {
    return ctx.reply(
      `${subscriptionExpiryText(ctx, expiresAt)}\n\n${manageText}`,
    );
  }

  const amount = CONFIG.subscriptionPriceStars;
  const title = tr(
    ctx,
    "Sticker2Lottie subscription",
    "Подписка Sticker2Lottie",
  );
  const description = tr(
    ctx,
    "Access to file conversion, My Studio, Sticker Doctor and sticker pack tools for 30 days. Renews automatically.",
    "Доступ к конвертации, Моей студии, Sticker Doctor и инструментам стикерпаков на 30 дней. Подписка продлевается автоматически.",
  );
  const link = await ctx.api.createInvoiceLink(
    title,
    description,
    createSubscriptionPayload(userId, amount),
    "",
    "XTR",
    [{ label: title, amount }],
    { subscription_period: SUBSCRIPTION_PERIOD_SECONDS },
  );
  const keyboard = new InlineKeyboard().url(
    tr(ctx, `Subscribe · ${amount} ⭐`, `Подписаться · ${amount} ⭐`),
    link,
  );
  return ctx.reply(
    tr(
      ctx,
      `${amount} ⭐ every 30 days, with auto-renewal.`,
      `${amount} ⭐ каждые 30 дней с автопродлением.`,
    ) + `\n\n${manageText}`,
    { reply_markup: keyboard },
  );
}

export async function subscriptionOpenCBQ(ctx: Context) {
  await ctx.answerCallbackQuery();
  return subscribeCommand(ctx);
}

export const requireBotAccess: MiddlewareFn<Context> = async (
  ctx,
  next,
) => {
  if (!ctx.from) return;
  if (hasBotAccess(ctx.from.id)) return next();

  if (ctx.inlineQuery) {
    await ctx.answerInlineQuery([], {
      cache_time: 0,
      is_personal: true,
      button: {
        text: tr(ctx, "Subscription", "Подписка"),
        start_parameter: "subscribe",
      },
    });
    return;
  }

  if (ctx.callbackQuery) {
    if (ctx.chat?.type !== "private") {
      await ctx.answerCallbackQuery({
        text: tr(
          ctx,
          "Open the bot and use /subscribe.",
          "Откройте бота и введите /subscribe.",
        ),
        show_alert: true,
      });
      return;
    }
    await ctx.answerCallbackQuery();
    await sendSubscriptionPrompt(ctx);
    return;
  }

  const message = ctx.message;
  if (
    message?.entities?.some(
      (entity) => entity.type === "bot_command" && entity.offset === 0,
    ) ||
    (ctx.chat?.type === "private" &&
      (message?.text || message?.sticker || message?.document))
  ) {
    await sendSubscriptionPrompt(ctx);
  }
};
