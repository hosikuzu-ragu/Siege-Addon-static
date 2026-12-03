# Siege-Addon-static

Minecraft Bedrock 用ビヘイビアパック（Script API / TypeScript）。
repo のルート = パックのルート。

攻城戦向けの静的アドオン本体。エリア制限（ブロック操作・アイテム・
エンティティ・次元移動・爆発の制御）、チーム管理（ネームタグ・通知・
チームチャット）、管理用コマンド（warp 等）を実装する。

## 置き方
- `development_behavior_packs/Siege-Addon-static` からこの repo フォルダへ
  ジャンクションを張ると、ビルド結果がそのままゲームに読まれる。

## 使い方
```
npm install
npm run watch   # 保存のたびに scripts/main.js を再バンドル
npm run check   # 型チェック（tsc --noEmit）
npm run build   # 一回だけバンドル
```

## ルール
- ソースは `src/` の TypeScript のみ。`scripts/` はビルド成果物なので手で触らない。
- `scripts/main.js` はコミットする（clone しただけでゲームが読める状態にする）。
- manifest.json の script モジュールの entry は `scripts/main.js` を指す。
- 共通部品はパック内に持たず、`@hosikuzu/shared`（git 依存、タグ固定）
  から import する:
  - EventManager: `@hosikuzu/shared/core/EventManager/stable`
  - Scheduler: `@hosikuzu/shared/core/Scheduler`
  - CustomCommandManager: `@hosikuzu/shared/core/CustomCommandManager`
    （名前空間は、コマンドを組み立てる各モジュールの冒頭で
    `setCustomCommandNameSpace('siege-s')` で渡す）
- 移行時の判断や注意点は `MIGRATION-NOTES.md` を参照。
