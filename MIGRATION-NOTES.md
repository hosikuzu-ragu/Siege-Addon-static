# Siege-Addon-static TS 移行ノート

Siege-Addon-static（scripts 配下 全34ファイル・約1,420行の JS）を TypeScript 化した
際の判断と注意点。元の挙動は変えていない（ロジックの改善・リネームなし、
型付けと共通部品の shared 化のための最小限の書き換えのみ）。

## 構成の判断
- repo ルート = パックルート。`scripts/` の階層をそのまま `src/` に写した
  （`src/main.ts`、`src/globalConfig/…`、`src/utils/…`、`src/modules/…`）。
  ビルド成果物は従来どおり `scripts/main.js`（esbuild バンドル、manifest の entry と一致）。
- manifest.json は内容を変更していない。repo には既存のものがあるため、
  このステージングには含めていない（push 時にそのまま使われる想定）。
- package.json の version は manifest の 4.0.1 に合わせた。
- `@minecraft/vanilla-data` を参照するコードは存在しないため、
  dependencies には `@hosikuzu/shared` のみを入れた（spectating / general-timer と同じ判断）。
- import の拡張子は元の混在（`.js` 付き / 拡張子なし）から `.ts` 付きに統一した。
  バンドル時に解決されるため成果物への影響はない。
- 型だけの import（`Player`、`Block`、`Vector3` 等）は `import type` に分けた。
  実行時に必要なもの（`instanceof Player` を使う commands 等）は通常 import のまま。
- tsconfig / build.mjs はテンプレートどおり（target ES2022、逸脱なし）。

## 共通部品は shared import 化した（突き合わせ結果）
### EventManager → `@hosikuzu/shared/core/EventManager/stable`
- 本体（main / signals / types）は他パックと同一であることが確認済みのため、
  自前コピーは移植せず shared の stable エントリから `eventManager` を import する
  形に置き換えた。生成スクリプト `util-generate-types-n-signals.js` も持ち込んでいない
  （shared 側の責務）。
- 利用箇所は元のとおり9ファイル13イベント:
  startup（systemBefore）/ worldLoad / playerInteractWithBlock /
  playerInteractWithEntity / entitySpawn / playerHotbarSelectedSlotChange /
  playerInventoryItemChange / itemUse / playerDimensionChange / explosion /
  playerBreakBlock / playerPlaceBlock / playerLeave。
  全て shared の stable 生成層（実 2.10.0 の d.ts から再生成されたもの）に
  存在することを確認した。

### Scheduler → `@hosikuzu/shared/core/Scheduler`
- pack 内コピーは、shared の出どころである hosikuzu-utilities-v2 の Scheduler と
  ロジックが完全一致（差分なし）だったため、shared import 化した。
- 利用箇所は元のとおり3箇所: adminTools/nya-others（コメント内）、
  Restrictions/effectByArea、Team/nameTagUpdate。いずれも `TaskScheduler.register`
  のみ使用。

### CustomCommandManager → `@hosikuzu/shared/core/CustomCommandManager`
- pack 内コピーは CustomCommandBuilder **v1.1.0**（last modified 20260131）で、
  general-timer の pack 内コピーと同系統。shared v2.10.0-2 は utilities 由来の
  **v1.2.0**。general-timer 移行時の突き合わせで「Builder 本体は実質同一、
  実質的な差は名前空間の出どころだけ」と確認済みの組み合わせであり、
  本パックでも同じ判断で shared import 化した。
  - pack 内: `config.js` に `NameSpace: 'siege-s'` を直書き。
  - shared: pack 側が `setCustomCommandNameSpace()` で渡す。
  - 移行後は、コマンドを組み立てる2モジュール
    （`src/modules/adminTools/commands.ts` と `src/modules/Team/commands.ts`）
    の冒頭でそれぞれ `setCustomCommandNameSpace('siege-s')` を呼ぶ形にした。
    ESM では import がモジュール本体より先に評価されるため、設定は
    「コマンドを組み立てるモジュール自身の本体冒頭」に置く必要がある
    （general-timer と同じ判断。2モジュールあるため両方に置いた）。
- 本パックが使う CCM の API は `details` / `enum` / `string` / `handler` /
  `register` のみで、全て shared 側に同一実装があることを確認した。
- pack 内 main.js は `CustomCommandNameSpace` も export していたが、
  パック内のどこからも使われていなかった（grep で確認）。shared には
  この再 export は無いが影響なし。

### globalConfig / logger はパック内移植のまま
- `src/globalConfig/globalConfig.ts`（logPrefix / PACK_CONFIG /
  COMMAND_DIMENSION_ID / exclusionTagList）と `src/utils/logger.ts` は
  パック固有のため元のまま移植した（general-timer と同じ扱い）。

## 未実装・WIP 部分の扱い（本人の指示により、動作可能な状態までは仕上げていない）
- **`src/modules/Team/commands.ts`（チームチャットコマンド）は二重に未稼働**:
  - `Team/main.ts` から import されていない（元の JS でも同様）。
  - builder チェーンの最後に **`.register()` が無い**（元の JS でも同様。
    v2 の CustomCommandManager が防ごうとしている、まさにその書き忘れパターン）。
  忠実移植として、import の追加も `.register()` の補完もしていない。
  稼働させる時は、この2点を直すこと。
- **`src/modules/adminTools/nya-others.ts` は全体がコメントアウトされた WIP**
  （元の JS でも同様で、adminTools/main.ts の import もコメントアウト）。
  コメントのまま移植した。コメント内の Scheduler の import 先だけは、
  再開時にそのまま使えるよう shared のパスに書き換えてある。
  adminTools/main.ts 側のコメントアウトされた import 行も、拡張子を `.ts` に
  合わせた以外は元のまま。

## 型付けで判断した箇所
- CustomCommandManager のハンドラ引数（`siteType`, `message` 等）は、
  shared の `CustomCommandHandler` の設計どおり `...args: any[]` 経由で `any` になる。
  元の JS と同じ緩さで、移行に際して変えていない（spectating / general-timer と同じ判断）。
- `Area` クラスの `dimension` は、コンストラクタ内の `system.run` で非同期に
  設定される（元の挙動）。TS では definite assignment（`dimension!: Dimension`）で
  表現した。設定前は元の JS と同様 `undefined` で、`in()` の比較結果も同じ。
- Team の `getTeam` の戻り値は元の JSDoc どおり `keyof typeof Teams | undefined`
  とした（`Teams` は `Record<string, TeamData>` として定義）。
- 上記以外で型が合わず逃げた箇所はない（`any` の新規導入なし）。

## 挙動に関する注意（元のコードの癖・移行でもそのまま保持）
- `banItemSuffixList` に `'wind_charge'` が2回入っている（元のまま）。
- `Restrictions/helper.js` の `isAllowedEntity` は try/catch で例外時に
  `undefined` を返す（`entityRestriction` 側は falsy として扱う。元のまま）。
- `entityRestriction` の `playerInteractWithEntity` ハンドラは、
  許可リストを見ずに（除外タグ持ちを除き）一律キャンセルする（元のまま）。
- `restrictionByArea` は `ev.block.location` の返すオブジェクトを直接
  書き換えて判定位置をずらす（元のまま）。
- `Area` の生成直後は `dimension` が未設定のため、`system.run` が実行される
  までは `in()` が常に false を返す（元のまま）。

## 検証結果（ステージングで実施）
- `npm install` 成功（`@hosikuzu/shared` は GitHub のタグ `v2.10.0-2` から取得）。
- `npm run check`（tsc --noEmit）: **エラー 0 件**。
  （devDependencies の解決は `@minecraft/server` ^2.10.0 → 2.11.0、
  `@minecraft/server-ui` ^2.2.0 → 2.3.0。manifest のピンは 2.10.0 / 2.2.0 のまま。
  先行パックと同じ条件。）
- `npm run build`（esbuild）: 成功、`scripts/main.js`（24.4kb）生成。
  バンドル内を確認し、`@minecraft/server` / `@minecraft/server-ui` は external の
  import として残ること、shared の EventManager / Scheduler /
  CustomCommandManager がバンドルに含まれていること
  （`setCustomCommandNameSpace('siege-s')` の呼び出し・`registerCustomDimension`
  の呼び出し入り）を確認した。`node --check` でも構文 OK。
  なお Team/commands.ts は元のとおり import されていないためバンドルには
  含まれない（型チェックの対象には含まれる）。
- 実機（ゲーム内）での動作確認は未実施（今回の対象外）。
