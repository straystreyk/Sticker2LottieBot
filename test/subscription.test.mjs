import assert from "node:assert/strict";
import test from "node:test";

test("Stars subscriptions control access through the production bot handlers", async (t) => {
  process.env.BOT_TOKEN = "123456:test-token";
  process.env.DB_PATH = ":memory:";
  process.env.SUBSCRIPTION_PRICE_STARS = "300";
  process.env.ADMIN_USER_IDS = "99";
  t.mock.method(console, "log", () => {});

  const { default: bot } = await import("../dist/bot.js");
  const { getSubscriptionExpiry, recordConversionResult } = await import(
    "../dist/db/database.js"
  );
  const { createSubscriptionPayload } = await import(
    "../dist/logic/subscription.js"
  );
  bot.botInfo = {
    id: 123456,
    is_bot: true,
    first_name: "Bot",
    username: "sticker_testbot",
  };

  const calls = [];
  bot.api.config.use(async (_previous, method, payload) => {
    calls.push({ method, payload });
    const results = {
      createInvoiceLink: "https://t.me/$test-invoice",
      getWebhookInfo: { url: "", pending_update_count: 0 },
      sendMessage: { message_id: 1 },
      sendSticker: { message_id: 2, sticker: { file_id: "demo-sticker" } },
    };
    return { ok: true, result: results[method] ?? true };
  });
  const started = new Promise((resolve) => {
    bot.start = async () => {
      resolve();
    };
  });
  await import("../dist/index.js");
  await started;
  const registeredCommands = calls
    .filter(({ method }) => method === "setMyCommands")
    .flatMap(({ payload }) => payload.commands.map(({ command }) => command));
  assert.ok(registeredCommands.includes("paysupport"));
  assert.ok(!registeredCommands.includes("support"));

  const user = {
    id: 42,
    is_bot: false,
    first_name: "Test",
    language_code: "en",
  };
  const chat = { id: user.id, type: "private" };
  let now = Math.floor(Date.now() / 1000);
  t.mock.method(Date, "now", () => now * 1000);
  let updateId = 0;

  async function send(update) {
    calls.length = 0;
    await bot.handleUpdate({ update_id: ++updateId, ...update });
  }

  function message(content, sender = user) {
    return send({
      message: {
        message_id: updateId + 1,
        date: now,
        chat: { id: sender.id, type: "private" },
        from: sender,
        ...content,
      },
    });
  }

  function command(text, sender = user) {
    return message(
      {
        text,
        entities: [
          { type: "bot_command", offset: 0, length: text.split(" ")[0].length },
        ],
      },
      sender,
    );
  }

  function callback(data) {
    return send({
      callback_query: {
        id: `button-${updateId + 1}`,
        from: user,
        data,
        chat_instance: "private",
        message: { message_id: 1, chat, date: now },
      },
    });
  }

  function payloadFor(method) {
    const call = calls.find((entry) => entry.method === method);
    assert.ok(call, `Expected ${method}`);
    return call.payload;
  }

  await command("/start studio");
  assert.match(payloadFor("sendMessage").text, /require a subscription/);
  await command("/subscribe");
  const invoice = payloadFor("createInvoiceLink");
  assert.equal(invoice.currency, "XTR");
  assert.equal(invoice.subscription_period, 2_592_000);
  assert.equal(invoice.prices[0].amount, 300);

  const checkout = {
    id: "checkout",
    from: user,
    currency: invoice.currency,
    total_amount: 300,
    invoice_payload: invoice.payload,
  };
  await send({
    pre_checkout_query: {
      ...checkout,
      total_amount: 50,
      invoice_payload: `support:stars:${user.id}:50:${now * 1000}`,
    },
  });
  assert.equal(payloadFor("answerPreCheckoutQuery").ok, false);

  await send({
    pre_checkout_query: { ...checkout, from: { ...user, id: 43 } },
  });
  assert.equal(payloadFor("answerPreCheckoutQuery").ok, false);
  await send({ pre_checkout_query: checkout });
  assert.equal(payloadFor("answerPreCheckoutQuery").ok, true);
  assert.equal(getSubscriptionExpiry(user.id), 0);
  await send({ pre_checkout_query: { ...checkout, id: "second-checkout" } });
  assert.equal(payloadFor("answerPreCheckoutQuery").ok, false);

  const firstPayment = {
    currency: "XTR",
    total_amount: 300,
    invoice_payload: invoice.payload,
    is_recurring: true,
    is_first_recurring: true,
    telegram_payment_charge_id: "charge-first",
    provider_payment_charge_id: "",
    subscription_expiration_date: now + invoice.subscription_period,
  };
  await message({ successful_payment: firstPayment });
  assert.equal(
    getSubscriptionExpiry(user.id),
    firstPayment.subscription_expiration_date,
  );
  await command("/subscribe");
  assert.deepEqual(
    calls.map(({ method }) => method),
    ["sendMessage"],
  );
  assert.match(payloadFor("sendMessage").text, /Access until/);

  await callback("support:stars:50");
  assert.deepEqual(
    calls.map(({ method }) => method),
    ["answerCallbackQuery"],
  );
  assert.match(payloadFor("answerCallbackQuery").text, /\/subscribe/);

  await callback("onboard:demo");
  assert.deepEqual(
    calls.map(({ method }) => method),
    ["answerCallbackQuery", "sendSticker", "sendDocument", "sendMessage"],
  );
  assert.match(
    payloadFor("sendMessage").text,
    /What would you like to do next/,
  );

  recordConversionResult({
    telegramUserId: user.id,
    telegramFileId: "saved-sticker",
    outputKind: "sticker",
    sourceType: "json",
    targetType: "tgs",
  });
  const inlineQuery = { id: "inline", from: user, query: "", offset: "" };
  await send({ inline_query: inlineQuery });
  assert.equal(
    payloadFor("answerInlineQuery").results[0].sticker_file_id,
    "saved-sticker",
  );

  now = firstPayment.subscription_expiration_date;
  await command("/my");
  assert.match(payloadFor("sendMessage").text, /require a subscription/);
  await send({ inline_query: inlineQuery });
  assert.deepEqual(payloadFor("answerInlineQuery").results, []);
  await callback("autofix:latest");
  assert.match(payloadFor("sendMessage").text, /require a subscription/);

  const renewal = {
    ...firstPayment,
    is_first_recurring: undefined,
    telegram_payment_charge_id: "charge-renewal",
    subscription_expiration_date: now + invoice.subscription_period,
  };
  await message({ successful_payment: renewal });
  await message({ successful_payment: firstPayment });
  assert.equal(
    getSubscriptionExpiry(user.id),
    renewal.subscription_expiration_date,
  );
  assert.deepEqual(calls, []);

  const {
    currency,
    total_amount,
    invoice_payload,
    telegram_payment_charge_id,
  } = renewal;
  await message({
    refunded_payment: {
      currency,
      total_amount,
      invoice_payload,
      telegram_payment_charge_id,
    },
  });
  await message({ successful_payment: renewal });
  await command("/my");
  assert.match(payloadFor("sendMessage").text, /require a subscription/);
  await command("/paysupport");
  assert.match(payloadFor("sendMessage").text, /@MasterSaya/);

  const admin = { ...user, id: 99 };
  assert.equal(getSubscriptionExpiry(admin.id), 0);
  await command("/start", admin);
  assert.match(payloadFor("sendMessage").text, /I convert Telegram stickers/);
  await command("/start studio", admin);
  assert.match(payloadFor("sendMessage").text, /My Studio/);
  await command("/doctor", admin);
  assert.match(payloadFor("sendMessage").text, /Sticker Doctor/);
  await command("/subscribe", admin);
  assert.deepEqual(
    calls.map(({ method }) => method),
    ["sendMessage"],
  );
  assert.match(payloadFor("sendMessage").text, /free access/);

  await send({
    pre_checkout_query: {
      ...checkout,
      id: "admin-checkout",
      from: admin,
      invoice_payload: createSubscriptionPayload(admin.id, 300),
    },
  });
  assert.equal(payloadFor("answerPreCheckoutQuery").ok, false);
  assert.match(
    payloadFor("answerPreCheckoutQuery").error_message,
    /free access/,
  );
});
