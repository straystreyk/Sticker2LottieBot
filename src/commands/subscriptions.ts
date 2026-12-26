import {
  InlineKeyboard,
  type CallbackQueryMiddleware,
  type Context,
} from "grammy";
import { isAdmin } from "../admin.js";
import { getSubscriptionPaymentsPage } from "../db/database.js";
import { getLocale, tr } from "../i18n.js";
import { formatSubscriptionPayment } from "../logic/subscription.js";

function renderPaymentsPage(ctx: Context, requestedPage: number) {
  const { payments, page, totalPages } =
    getSubscriptionPaymentsPage(requestedPage);
  if (payments.length === 0) {
    return {
      text: tr(
        ctx,
        "No subscription payments yet.",
        "Оплат подписок пока нет.",
      ),
    };
  }

  const keyboard = new InlineKeyboard();
  if (page > 1) {
    keyboard.text(tr(ctx, "Back", "Назад"), `subscriptions:page:${page - 1}`);
  }
  if (page < totalPages) {
    keyboard.text(tr(ctx, "Next", "Далее"), `subscriptions:page:${page + 1}`);
  }

  const locale = getLocale(ctx);
  const title = tr(
    ctx,
    `Subscription payments · ${page}/${totalPages}`,
    `Оплаты подписок · ${page}/${totalPages}`,
  );
  const entries = payments.map((payment) =>
    formatSubscriptionPayment(payment, locale),
  );
  return { text: [title, ...entries].join("\n\n"), reply_markup: keyboard };
}

function canViewPayments(ctx: Context) {
  return ctx.chat?.type === "private" && isAdmin(ctx.from?.id);
}

function privateAdminChatText(ctx: Context) {
  return tr(
    ctx,
    "Subscription payment history is available to admins in a private chat with the bot.",
    "История оплат доступна администраторам в личном чате с ботом.",
  );
}

export async function subscriptionsCommand(ctx: Context) {
  if (!canViewPayments(ctx)) return ctx.reply(privateAdminChatText(ctx));

  const page = typeof ctx.match === "string" ? Number(ctx.match.trim()) : 1;
  const { text, reply_markup } = renderPaymentsPage(ctx, page);
  return ctx.reply(text, { reply_markup });
}

export const subscriptionsPageCBQ: CallbackQueryMiddleware<Context> = async (
  ctx,
) => {
  if (!canViewPayments(ctx)) {
    await ctx.answerCallbackQuery({
      text: privateAdminChatText(ctx),
      show_alert: true,
    });
    return;
  }

  const { text, reply_markup } = renderPaymentsPage(ctx, Number(ctx.match[1]));
  await ctx.answerCallbackQuery();
  await ctx.editMessageText(text, { reply_markup });
};
