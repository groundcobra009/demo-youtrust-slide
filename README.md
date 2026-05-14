# demo-youtrust-slide

> Notion DBに登録された営業案件情報から、モノトーン基調の高品質な営業提案資料（.pptx）を Claude Code + Anthropic Agent Skills で自動生成するデモプロジェクト。

[![Claude Code](https://img.shields.io/badge/Built%20with-Claude%20Code-blueviolet)](https://claude.com/claude-code)
[![Skill: pptx](https://img.shields.io/badge/Skill-pptx-blue)](https://github.com/anthropics/skills/tree/main/skills/pptx)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## できること

- Notion の指定データベースから営業案件一覧を取得
- ユーザーに案件・カラー・枚数・プレゼン時間を AskUserQuestion で順次ヒアリング
- デザインシステム（`design/DESIGN.md`）に従って .pptx を自動生成
- 生成後はサブエージェントで自動QA → 検出した問題を修正 → 再生成

実際の生成例: [output/シンセサイズ株式会社_提案資料_20260514.pptx](output/)

## デザイン方針

| 要素 | 設計 |
| --- | --- |
| ベースカラー | **モノトーン固定**（白・黒・グレーのみ） |
| アクセントカラー | **4パターン**から案件ごとにユーザー選択（Crimson / Royal Navy / Emerald / Mustard） |
| 枚数 | スキルに固定値を持たず、毎回 AskUserQuestion で確認 |
| プレゼン時間 | 同じく毎回 AskUserQuestion で確認 |
| フォント | Noto Sans JP（日本語）+ Inter（英数字） |
| キャンバス | LAYOUT_WIDE（13.333 × 7.5 inch / 16:9） |

詳細は [`design/DESIGN.md`](design/DESIGN.md)。

## ワークフロー

```
ユーザー: 「営業資料を作って」
    ↓
[Step 0] DESIGN.md / notion.md / pptx SKILL.md を読み込み
    ↓
[Step 1] Notion MCP で案件 DB から一覧取得
    ↓
[Step 2] AskUserQuestion → 対象案件を選択
    ↓
[Step 3] 選択された案件の詳細を取得 → サマリ提示
    ↓
[Step 4] AskUserQuestion → アクセントカラー4択
    ↓
[Step 5] AskUserQuestion → 枚数 + プレゼン時間
    ↓
[Step 6] スライド構成案を提示 → ユーザー確認
    ↓
[Step 7] pptxgenjs で .pptx 生成
    ↓
[Step 8] サブエージェントで視覚QA → 修正ループ
    ↓
output/ に保存・報告
```

## ディレクトリ構造

```
demo-youtrust-slide/
├── README.md                                # 本ファイル
├── CHAT_HISTORY.md                          # 初回構築時の作業履歴
├── generate.js                              # .pptx 生成スクリプト（17スライド例）
├── package.json                             # pptxgenjs 依存
├── .claude/
│   └── skills/
│       ├── pptx/                            # Anthropic 公式 pptx スキル
│       │   ├── SKILL.md
│       │   ├── editing.md
│       │   ├── pptxgenjs.md
│       │   └── scripts/
│       └── youtrust-sales-deck/             # 本プロジェクト独自ワークフロー
│           └── SKILL.md
├── design/
│   └── DESIGN.md                            # デザインシステム定義
├── config/
│   └── notion.md                            # Notion DB 設定（URL/ID）
├── references/                              # 参考スライド画像置き場
└── output/                                  # 生成された .pptx の保存先
```

## セットアップ

### 1. 必要環境

- [Claude Code](https://claude.com/claude-code)
- Node.js 18 以上（推奨 22 LTS）
- Notion MCP サーバー接続済みワークスペース
- LibreOffice（QA用 PDF 変換）+ Poppler（`pdftoppm`）※QAをやる場合のみ

```bash
# macOS の場合
brew install node libreoffice poppler
```

### 2. 依存パッケージ

```bash
npm install
```

### 3. Notion DB の設定

[`config/notion.md`](config/notion.md) を編集し、**自分のNotionデータベース** の URL/ID を指定してください。

デフォルトは作者のデモ用 DB を指しています。営業情報のスキーマは以下のプロパティを推奨:

| プロパティ | 型 | 用途 |
| --- | --- | --- |
| 顧客名 | title | 案件タイトル |
| 業界 | select | 製造業 / 小売 / 物流 / IT/SaaS など |
| 規模 | text | 従業員規模（例: 500名） |
| ステータス | select | リード / 商談中 / 受注 / 失注 |
| 提案サービス | multi_select | 採用支援 / SaaS導入 / コンサル等 |
| キーパーソン | text | 推進派/慎重派/反対派の整理 |
| 課題 | text | 顧客の言葉をそのまま引用 |
| 効果試算 | number | 想定ROI（万円） |
| 次回アクション | date | 次回MTG日程 |

各ページ本文には、ヒアリング議事録・提案メモ・撤退条件などを Markdown で記載すると、より深いストーリーで生成されます。

## 使い方

Claude Code で本プロジェクトを開き、次のように依頼してください:

```
営業資料を作って
```

または:

```
Notion から提案書を作成して
```

`youtrust-sales-deck` スキルが起動し、対話形式でスライドが生成されます。

### スクリプト単体実行

すでに `generate.js` がある場合は、そのままNode.jsで実行できます:

```bash
node generate.js
```

QA用にPDF/JPG化:

```bash
soffice --headless --convert-to pdf --outdir output/qa output/your-deck.pptx
cd output/qa && pdftoppm -jpeg -r 100 your-deck.pdf slide
```

## デモ生成例

リポジトリ内の `output/シンセサイズ株式会社_提案資料_20260514.pptx` は、デモ用 Notion DB の架空案件「シンセサイズ株式会社（製造業・500名）」から生成した **17スライド / 約15〜20分** の営業提案資料です。

- アクセントカラー: Royal Navy `#1B3A6B`
- ストーリー軸: 「6ヶ月でKPIが動く」「ROI 240%」「撤退条件付きスモールスタート」
- ターゲット: 経営層（推進派の田中部長を背中押し・反対派の佐藤常務を安心させる構成）

## 構造化された設計のポイント

### 1. デザイン基準の外部化

色・タイポ・レイアウトはすべて `design/DESIGN.md` に集約。スキル本体にハードコードしないため、別ブランド・別配色への展開が容易です。

### 2. Notion 設定の一元管理

DB URL/ID は `config/notion.md` だけで管理。スキル本体や生成スクリプトにハードコードしません。

### 3. AskUserQuestion による都度確認

固定パラメータを避け、毎回ユーザーの判断を仰ぐ設計。営業案件ごとに最適な配色・尺感に微調整できます。

### 4. 視覚QAの自動化

pptxスキル規定に従い、生成→PDF化→JPG化→サブエージェント目視レビュー→修正、のループを組み込み。初回生成のレイアウト崩れを自動検出します。

## 技術スタック

- [Anthropic Claude Code](https://claude.com/claude-code) — エージェントランタイム
- [Anthropic Skills (pptx)](https://github.com/anthropics/skills/tree/main/skills/pptx) — PPTX生成エンジン
- [pptxgenjs](https://gitbrent.github.io/PptxGenJS/) — JavaScript PPTX 生成ライブラリ
- [Notion MCP](https://www.notion.so/) — Notion データソース接続
- LibreOffice + Poppler — 視覚QA用 PDF/画像変換

## ライセンス

MIT License — [LICENSE](LICENSE) 参照。

Anthropic公式の `pptx` スキル（`.claude/skills/pptx/`）は Anthropic の Proprietary License です。詳細は [`.claude/skills/pptx/LICENSE.txt`](.claude/skills/pptx/LICENSE.txt) を参照してください。

## 作者

[@groundcobra009](https://github.com/groundcobra009)

## 関連リンク

- [Anthropic Agent Skills 公式リポジトリ](https://github.com/anthropics/skills)
- [Claude Code ドキュメント](https://docs.anthropic.com/en/docs/claude-code)
- [pptxgenjs ドキュメント](https://gitbrent.github.io/PptxGenJS/docs/quick-start)
