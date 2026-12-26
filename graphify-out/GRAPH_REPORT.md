# Graph Report - Sticker2LottieBot  (2026-12-26)

## Corpus Check
- 73 files · ~25,671 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 5, .example 1, .tgs 1)

## Summary
- 514 nodes · 1352 edges · 22 communities (21 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a576b17b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- database.ts
- Q: Analyze unusually high failed conversion count in bot statistics
- grammy
- index.ts
- starsPaymentHandler.ts
- Q: Как исправить неравномерное движение заливки пальца при конвертации Jitter Lottie в Telegram TGS?
- users.ts
- Q: Какие новые продуктовые функции лучше всего повысят конверсию, вовлечённость и удержание Sticker2LottieBot?
- svgFileToTgsSticker.ts
- subscription.test.mjs
- lottieAutoFix.ts
- Q: Какие фичи добавить в Sticker2LottieBot и как лучше продвигать бот с учетом текущей статистики?
- logProductEvent
- package.json
- publishStickerPack.ts
- 🚀 How to Use
- compilerOptions
- tgs-bot
- AGENTS.md
- Q: Как Моя студия хранит стикеры: файлами на сервере или ссылками Telegram?
- isAdmin
- Q: Почему SVG с CSS-классами становится чёрным при конвертации в TGS?

## God Nodes (most connected - your core abstractions)
1. `tr()` - 82 edges
2. `startServer()` - 59 edges
3. `logProductEvent()` - 56 edges
4. `grammy` - 45 edges
5. `svgToLottie()` - 22 edges
6. `lottieFileToTgsSticker()` - 16 edges
7. `downloadStickerSet()` - 15 edges
8. `svgFileToTgsSticker()` - 15 edges
9. `stickerToFile()` - 14 edges
10. `starsSuccessfulPaymentHandler()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `startServer()` --indirect_call--> `autoFixCBQ()`  [INFERRED]
  src/index.ts → src/cbq/autoFixCBQ.ts
- `startServer()` --indirect_call--> `starsPreCheckoutHandler()`  [INFERRED]
  src/index.ts → src/handlers/starsPaymentHandler.ts
- `startServer()` --indirect_call--> `starsSuccessfulPaymentHandler()`  [INFERRED]
  src/index.ts → src/handlers/starsPaymentHandler.ts
- `startServer()` --indirect_call--> `starsRefundedPaymentHandler()`  [INFERRED]
  src/index.ts → src/handlers/starsPaymentHandler.ts
- `startServer()` --indirect_call--> `doctorStartCBQ()`  [INFERRED]
  src/index.ts → src/cbq/doctorCBQ.ts

## Import Cycles
- None detected.

## Communities (22 total, 1 thin omitted)

### Community 0 - "database.ts"
Cohesion: 0.04
Nodes (45): addBuilderItemStmt, allUserIdsStmt, builderItemsStmt, builderItemStmt, clearBuilderStmt, ConversionLogInput, ConversionResultInput, conversionResultsCountStmt (+37 more)

### Community 1 - "Q: Analyze unusually high failed conversion count in bot statistics"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Analyze unusually high failed conversion count in bot statistics, Source Nodes

### Community 2 - "grammy"
Cohesion: 0.08
Nodes (32): grammy, doctorStartCBQ(), formatCBQ(), doctorCommand(), startDoctor(), logConversion(), recordConversionResult(), setUserDefaultOutputFormat() (+24 more)

### Community 3 - "index.ts"
Cohesion: 0.08
Nodes (62): doctorCancelCBQ(), downloadPackChooseCBQ(), downloadPackFormatCBQ(), modeCBQ(), onboardingCBQ(), settingsFormatCBQ(), settingsLanguageCBQ(), settingsNotificationsCBQ() (+54 more)

### Community 4 - "starsPaymentHandler.ts"
Cohesion: 0.10
Nodes (37): bot, botToken, setBotCommands(), startCommand(), requireActiveSubscription(), sendSubscriptionPrompt(), subscribeCommand(), subscriptionOpenCBQ() (+29 more)

### Community 5 - "Q: Как исправить неравномерное движение заливки пальца при конвертации Jitter Lottie в Telegram TGS?"
Cohesion: 0.50
Nodes (3): Answer, Q: Как исправить неравномерное движение заливки пальца при конвертации Jitter Lottie в Telegram TGS?, Source Nodes

### Community 6 - "users.ts"
Cohesion: 0.48
Nodes (6): buildUsersKeyboard(), buildUsersPageText(), formatUserLabel(), usersCommand(), getUsersPage(), StoredUser

### Community 7 - "Q: Какие новые продуктовые функции лучше всего повысят конверсию, вовлечённость и удержание Sticker2LottieBot?"
Cohesion: 0.50
Nodes (3): Answer, Q: Какие новые продуктовые функции лучше всего повысят конверсию, вовлечённость и удержание Sticker2LottieBot?, Source Nodes

### Community 8 - "svgFileToTgsSticker.ts"
Cohesion: 0.07
Nodes (51): addCubic(), addLine(), applyMatrix(), arcToCubics(), attrsWithClasses(), buildBinaryCaption(), buildCaption(), collectShapeDefinitions() (+43 more)

### Community 9 - "subscription.test.mjs"
Cohesion: 0.09
Nodes (4): callback(), command(), message(), send()

### Community 10 - "lottieAutoFix.ts"
Cohesion: 0.24
Nodes (16): autoFixLottieJson(), componentAt(), handleHasDifferentAxisCurves(), isSplitDimensionProperty(), normalizeTelegramPositionEasing(), scalarEasingHandle(), scalarPositionKeyframe(), scaleAnimationTimeline() (+8 more)

### Community 11 - "Q: Какие фичи добавить в Sticker2LottieBot и как лучше продвигать бот с учетом текущей статистики?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Какие фичи добавить в Sticker2LottieBot и как лучше продвигать бот с учетом текущей статистики?, Source Nodes

### Community 12 - "logProductEvent"
Cohesion: 0.10
Nodes (30): autoFixCBQ(), demoLottie, logProductEvent(), getTelegramFileBuffer(), buildCaption(), CompatibilityCheck, downloadAsBuffer(), extractLottieJson() (+22 more)

### Community 13 - "package.json"
Cohesion: 0.07
Nodes (34): author, dependencies, abort-controller@^3.0.0, axios@^1.10.0, dotenv@^17.2.0, file-type@^21.0.0, grammy@1.37.0, jszip@^3.10.1 (+26 more)

### Community 14 - "publishStickerPack.ts"
Cohesion: 0.23
Nodes (8): clearStickerPackBuilder(), updateStickerPackBuilderEmoji(), buildStickerSetName(), firstEmoji(), handleStickerPackBuilderText(), StickerPackBuilderPendingInput, StickerPackBuilderStore, stickerPackBuilderStore

### Community 15 - "🚀 How to Use"
Cohesion: 0.08
Nodes (23): 1. Clone the repository, 1. Create a `.compose.env` file, 2. Install dependencies, 2. Run container, 3. Create a `.env` file, 4. Run the bot, 📫 Author, 🐳 Docker Setup (+15 more)

### Community 16 - "compilerOptions"
Cohesion: 0.15
Nodes (12): compilerOptions, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, module, moduleResolution, outDir, skipLibCheck (+4 more)

### Community 17 - "tgs-bot"
Cohesion: 0.29
Nodes (6): services, tgs-bot, env_file, image, restart, volumes

### Community 19 - "Q: Как Моя студия хранит стикеры: файлами на сервере или ссылками Telegram?"
Cohesion: 0.50
Nodes (3): Answer, Q: Как Моя студия хранит стикеры: файлами на сервере или ссылками Telegram?, Source Nodes

### Community 20 - "isAdmin"
Cohesion: 0.35
Nodes (7): isAdmin(), usersCBQ(), broadcastCommand(), sleep(), statsCommand(), getAdminStats(), getAllTelegramUserIds()

### Community 21 - "Q: Почему SVG с CSS-классами становится чёрным при конвертации в TGS?"
Cohesion: 0.50
Nodes (3): Answer, Q: Почему SVG с CSS-классами становится чёрным при конвертации в TGS?, Source Nodes

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `grammy` connect `grammy` to `index.ts`, `starsPaymentHandler.ts`, `users.ts`, `svgFileToTgsSticker.ts`, `logProductEvent`, `package.json`, `publishStickerPack.ts`, `isAdmin`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Are the 49 inferred relationships involving `startServer()` (e.g. with `autoFixCBQ()` and `doctorCancelCBQ()`) actually correct?**
  _`startServer()` has 49 INFERRED edges - model-reasoned connections that need verification._
- **Should `database.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.041666666666666664 - nodes in this community are weakly interconnected._
- **Why does `tr()` connect `index.ts` to `grammy`, `starsPaymentHandler.ts`, `svgFileToTgsSticker.ts`, `logProductEvent`, `publishStickerPack.ts`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `grammy` be split into smaller, more focused modules?**
  _Cohesion score 0.07957393483709273 - nodes in this community are weakly interconnected._
- **Why does `logProductEvent()` connect `logProductEvent` to `database.ts`, `grammy`, `index.ts`, `starsPaymentHandler.ts`, `svgFileToTgsSticker.ts`, `publishStickerPack.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08280701754385965 - nodes in this community are weakly interconnected._