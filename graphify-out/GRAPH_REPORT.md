# Graph Report - Sticker2LottieBot  (2026-12-26)

## Corpus Check
- 73 files · ~25,835 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 5, .example 1, .tgs 1)

## Summary
- 516 nodes · 1367 edges · 22 communities (21 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ebe97409`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- database.ts
- Q: Analyze unusually high failed conversion count in bot statistics
- downloadStickerSet.ts
- index.ts
- starsPaymentHandler.ts
- Q: Как исправить неравномерное движение заливки пальца при конвертации Jitter Lottie в Telegram TGS?
- bot.ts
- Q: Какие новые продуктовые функции лучше всего повысят конверсию, вовлечённость и удержание Sticker2LottieBot?
- svgFileToTgsSticker.ts
- subscription.test.mjs
- lottieAutoFix.ts
- Q: Какие фичи добавить в Sticker2LottieBot и как лучше продвигать бот с учетом текущей статистики?
- logProductEvent
- package.json
- stickerPackBuilderCBQ.ts
- 🚀 How to Use
- compilerOptions
- tgs-bot
- AGENTS.md
- Q: Как Моя студия хранит стикеры: файлами на сервере или ссылками Telegram?
- broadcast.ts
- Q: Почему SVG с CSS-классами становится чёрным при конвертации в TGS?

## God Nodes (most connected - your core abstractions)
1. `tr()` - 83 edges
2. `startServer()` - 59 edges
3. `logProductEvent()` - 56 edges
4. `grammy` - 45 edges
5. `svgToLottie()` - 22 edges
6. `lottieFileToTgsSticker()` - 16 edges
7. `downloadStickerSet()` - 15 edges
8. `isAdmin()` - 15 edges
9. `svgFileToTgsSticker()` - 15 edges
10. `subscribeCommand()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `startServer()` --indirect_call--> `startCommand()`  [INFERRED]
  src/index.ts → src/commands/start.ts
- `startServer()` --indirect_call--> `subscribeCommand()`  [INFERRED]
  src/index.ts → src/commands/subscribe.ts
- `startServer()` --indirect_call--> `subscriptionOpenCBQ()`  [INFERRED]
  src/index.ts → src/commands/subscribe.ts
- `startServer()` --indirect_call--> `requireBotAccess()`  [INFERRED]
  src/index.ts → src/commands/subscribe.ts
- `startServer()` --indirect_call--> `starsPreCheckoutHandler()`  [INFERRED]
  src/index.ts → src/handlers/starsPaymentHandler.ts

## Import Cycles
- None detected.

## Communities (22 total, 1 thin omitted)

### Community 0 - "database.ts"
Cohesion: 0.04
Nodes (46): addBuilderItemStmt, allUserIdsStmt, builderItemsStmt, builderItemStmt, clearBuilderStmt, ConversionLogInput, ConversionResultInput, conversionResultsCountStmt (+38 more)

### Community 1 - "Q: Analyze unusually high failed conversion count in bot statistics"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Analyze unusually high failed conversion count in bot statistics, Source Nodes

### Community 2 - "downloadStickerSet.ts"
Cohesion: 0.25
Nodes (12): downloadStickerSet(), extractSetName(), getStickerExtension(), jsonToLottieBuffer(), shouldReportProgress(), downloadTelegramFile(), getTelegramFileBuffer(), sanitizeFileName() (+4 more)

### Community 3 - "index.ts"
Cohesion: 0.07
Nodes (68): grammy, doctorCancelCBQ(), doctorStartCBQ(), downloadPackChooseCBQ(), downloadPackFormatCBQ(), formatCBQ(), modeCBQ(), onboardingCBQ() (+60 more)

### Community 4 - "starsPaymentHandler.ts"
Cohesion: 0.10
Nodes (41): isAdmin(), usersCBQ(), startCommand(), statsCommand(), requireBotAccess(), sendSubscriptionPrompt(), subscribeCommand(), subscriptionOpenCBQ() (+33 more)

### Community 5 - "Q: Как исправить неравномерное движение заливки пальца при конвертации Jitter Lottie в Telegram TGS?"
Cohesion: 0.50
Nodes (3): Answer, Q: Как исправить неравномерное движение заливки пальца при конвертации Jitter Lottie в Telegram TGS?, Source Nodes

### Community 6 - "bot.ts"
Cohesion: 0.36
Nodes (9): bot, botToken, setBotCommands(), LogDetails, logError(), logInfo(), logWarn(), normalizeError() (+1 more)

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
Nodes (28): autoFixCBQ(), demoLottie, logConversion(), recordConversionResult(), recordSentResult(), SentResultDetails, buildCaption(), CompatibilityCheck (+20 more)

### Community 13 - "package.json"
Cohesion: 0.07
Nodes (34): author, dependencies, abort-controller@^3.0.0, axios@^1.10.0, dotenv@^17.2.0, file-type@^21.0.0, grammy@1.37.0, jszip@^3.10.1 (+26 more)

### Community 14 - "stickerPackBuilderCBQ.ts"
Cohesion: 0.14
Nodes (21): refreshBuilder(), stickerPackBuilderAddCBQ(), stickerPackBuilderClearCBQ(), stickerPackBuilderMoveCBQ(), stickerPackBuilderOpenCBQ(), stickerPackBuilderPublishCBQ(), stickerPackBuilderRemoveCBQ(), buildStickerPackBuilderView() (+13 more)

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

### Community 20 - "broadcast.ts"
Cohesion: 0.83
Nodes (3): broadcastCommand(), sleep(), getAllTelegramUserIds()

### Community 21 - "Q: Почему SVG с CSS-классами становится чёрным при конвертации в TGS?"
Cohesion: 0.50
Nodes (3): Answer, Q: Почему SVG с CSS-классами становится чёрным при конвертации в TGS?, Source Nodes

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `grammy` connect `index.ts` to `downloadStickerSet.ts`, `starsPaymentHandler.ts`, `bot.ts`, `svgFileToTgsSticker.ts`, `logProductEvent`, `package.json`, `stickerPackBuilderCBQ.ts`, `broadcast.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Are the 49 inferred relationships involving `startServer()` (e.g. with `autoFixCBQ()` and `doctorCancelCBQ()`) actually correct?**
  _`startServer()` has 49 INFERRED edges - model-reasoned connections that need verification._
- **Should `database.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04081632653061224 - nodes in this community are weakly interconnected._
- **Why does `tr()` connect `index.ts` to `downloadStickerSet.ts`, `starsPaymentHandler.ts`, `svgFileToTgsSticker.ts`, `logProductEvent`, `stickerPackBuilderCBQ.ts`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07049504950495049 - nodes in this community are weakly interconnected._
- **Why does `logProductEvent()` connect `index.ts` to `database.ts`, `downloadStickerSet.ts`, `starsPaymentHandler.ts`, `svgFileToTgsSticker.ts`, `logProductEvent`, `stickerPackBuilderCBQ.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `starsPaymentHandler.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09502262443438914 - nodes in this community are weakly interconnected._