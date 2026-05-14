# Notion 設定

営業資料生成のソースとなる Notion データベース情報。

## データベース

> **⚠️ Forkして使う方へ**: 以下の値を **自分のNotion DB** に書き換えてから利用してください。

| 項目 | 値 |
| --- | --- |
| Database URL | `https://www.notion.so/YOUR_WORKSPACE/YOUR_DATABASE_ID?v=YOUR_VIEW_ID` |
| Database ID | `YOUR_DATABASE_ID_HERE` |
| View ID | `YOUR_VIEW_ID_HERE` |

## アクセス方法

Notion MCP サーバ経由でアクセスする。利用するツール:

- `mcp__58f562c5-8815-45d1-82db-0a89efdf7eb8__notion-fetch` — URLからページ/DB全体を取得
- `mcp__58f562c5-8815-45d1-82db-0a89efdf7eb8__notion-search` — キーワード検索
- `mcp__58f562c5-8815-45d1-82db-0a89efdf7eb8__notion-query-database-view` — DB ビューを問い合わせ

## 想定される取得項目（仮スキーマ）

実際のスキーマは初回アクセス時に確認すること。一般的に以下を期待:

- **タイトル**（案件名 / 提案先企業名）
- **顧客プロフィール**（業界・規模・所在地）
- **課題 / Pain Point**
- **提案ソリューション概要**
- **想定予算 / 期待効果**
- **競合状況**
- **担当営業 / ステージ**

## ワークフローでの使い方

1. `notion-fetch` で DB URL を渡し、アイテム一覧を取得
2. 各アイテムの「タイトル」プロパティを抽出
3. AskUserQuestion でユーザーに対象アイテムを選択させる
4. 選択されたページの本文・プロパティを `notion-fetch` で詳細取得
5. その情報をベースに営業資料を組み立てる

> **重要**: Database ID は変わる可能性があるため、必ずこの `config/notion.md` を参照して読み込むこと。スキル本体やプロンプトにハードコードしない。
