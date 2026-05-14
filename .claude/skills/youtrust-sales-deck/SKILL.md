---
name: youtrust-sales-deck
description: Notion DBに登録された案件アイテムから、YOUTRUST営業提案資料（.pptx）を生成するエンドツーエンドのワークフロー。「営業資料を作って」「提案書を作成」「Notionから資料を作る」「YOUTRUSTスライド」などの指示でトリガー。Notion MCPで案件一覧を取得 → ユーザーが対象を選択 → カラー/枚数/プレゼン時間をAskUserQuestionで決定 → design/DESIGN.mdに従ってpptxスキルで生成する。
---

# YOUTRUST Sales Deck Generator

## 役割

Notion DB から営業案件情報を取得し、`design/DESIGN.md` に定義されたモノトーン基調デザインに従って、PowerPoint（.pptx）形式の営業提案資料を生成する。

## 前提

- **Notion DB**: `config/notion.md` で定義（**ハードコードせず必ず設定ファイル参照**）
- **デザイン基準**: `design/DESIGN.md` （**毎回必ず読み込むこと**）
- **PPTX生成**: 同梱の `pptx` スキル（`.claude/skills/pptx/SKILL.md`）に従う
- **出力先**: `output/` ディレクトリ

## 実行手順（必ずこの順序で）

### Step 0. 設計書を読み込む

このスキルが起動したら、**必ず最初に** 以下を Read すること:

1. `design/DESIGN.md` — デザインシステム全体
2. `config/notion.md` — Notion DB の構造と取得方法
3. `.claude/skills/pptx/SKILL.md` — PPTX生成手順

### Step 1. Notion DB から案件一覧を取得

Notion MCP を使って、指定 DB のアイテム一覧を取得する。Database ID は `config/notion.md` から取得すること。

取得方法:
- `mcp__58f562c5-8815-45d1-82db-0a89efdf7eb8__notion-fetch` で DB URL を渡す、または
- `mcp__58f562c5-8815-45d1-82db-0a89efdf7eb8__notion-search` で DB 内を検索する

各アイテムの **タイトル** を抽出する。

### Step 2. AskUserQuestion で対象案件を選択させる

取得したアイテムのタイトルを最大4件まで AskUserQuestion の options として提示し、ユーザーに「どの案件の営業資料を作成するか」を選ばせる。

- 5件以上ある場合は、`multiSelect: false` の `AskUserQuestion` を複数回に分けて提示するか、「直近4件」「すべて表示」のように絞り込んで提示する
- ユーザーは "Other" で別案件名を直接入力することもできる
- 選択後、当該 Notion ページの本文・プロパティを Notion MCP で取得し、案件情報の全容を把握する

### Step 3. 案件情報をユーザーに要約報告

取得した案件情報のサマリ（案件名・想定顧客・課題・提案ポイント等）を 5〜8行で要約し、ユーザーに「この内容で進めて問題ないか」を口頭確認する（AskUserQuestionではなくテキスト出力でOK）。

不足情報がある場合のみ、ここで AskUserQuestion で補足を取得する。

### Step 4. AskUserQuestion でアクセントカラーを選択させる

`design/DESIGN.md` 第2章に定義された **4パターン** を AskUserQuestion の options として提示する。各オプションの description には「印象」「適した相手」を必ず含めること。

```
- Pattern A — Crimson（情熱・決断 / クロージング・経営層向け）
- Pattern B — Royal Navy（信頼・知性 / 金融・コンサル・初回提案）
- Pattern C — Emerald（成長・実績 / 実績訴求・サステナビリティ）
- Pattern D — Mustard（独自性・温度感 / クリエイティブ・差別化）
```

### Step 5. AskUserQuestion で枚数とプレゼン時間を取得

以下を **1回の AskUserQuestion 呼び出しの中で同時に** 質問する（questions配列に複数質問を含める）:

**質問A: プレゼン想定時間**
- 5〜10分 / 15〜20分 / 30〜45分 / 60分以上

**質問B: スライド枚数**
- 10枚前後（ショート）/ 15〜20枚（スタンダード）/ 25〜30枚（フル）/ 40枚以上（詳細版）

> 時間と枚数は連動するため、ユーザーが矛盾した選択をした場合は、テキストで「○分なら△枚程度が一般的ですが、このまま進めてよいか」と確認すること。

### Step 6. スライド構成案を提示

枚数・時間・案件内容に基づいて、スライド構成案（目次相当）をテキストでユーザーに提示する。

例（15〜20枚 / 15〜20分の場合）:
```
1. 表紙
2. アジェンダ
3. 課題提起 — 〇〇市場における△△の現状
4. 課題の深掘り — 顧客の Pain Point
5. ソリューション概要
6. ソリューション詳細 ①
7. ソリューション詳細 ②
8. 導入効果（KPI）
9. 導入事例 ①
10. 導入事例 ②
11. 価格・プラン
12. 導入スケジュール
13. 体制・サポート
14. よくあるご質問
15. 次のステップ（CTA）
```

ユーザーに「この構成で進めてよいか / 修正したい箇所はあるか」を確認する。OKを得てから Step 7 へ。

### Step 7. PPTX を生成

`.claude/skills/pptx/SKILL.md` の手順に従い、pptxgenjs ベースでスライドを生成する。

**遵守事項**:
- `design/DESIGN.md` の配色・タイポグラフィ・レイアウトを **必ず守る**
- Step 4 で選ばれたアクセントカラーのみを使用（他3パターンの色は混入禁止）
- 出力ファイル名は `output/{案件タイトル}_{YYYYMMDD}.pptx`
- スライドサイズは 13.333 × 7.5 inch（ワイド16:9）

### Step 8. 生成結果の確認

生成完了後、以下をユーザーに報告:
- 出力ファイルパス（クリック可能なリンクで）
- スライド総枚数
- 使用したアクセントカラー
- 参照した Notion ページタイトル

## 禁則事項

- **Step 0 を飛ばさない**: 毎回必ず DESIGN.md を読み込むこと（記憶に頼らない）
- **カラー固定の禁止**: ユーザーに毎回必ず4パターンから選んでもらう（前回の選択を流用しない）
- **枚数固定の禁止**: 同じく毎回 AskUserQuestion で確認
- **DBの硬直化禁止**: Notion DB は `config/notion.md` に記載の ID を使う。ハードコードを避け、設定ファイル経由で参照する
- **アクセント混在禁止**: 1つの資料内で複数のアクセント色を使わない

## 関連ファイル

- `design/DESIGN.md` — デザインシステム
- `config/notion.md` — Notion DB 設定
- `.claude/skills/pptx/SKILL.md` — PPTX生成スキル
- `output/` — 生成された .pptx の出力先
- `references/` — 過去資料・参考スライド画像置き場
