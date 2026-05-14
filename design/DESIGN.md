# DESIGN.md — 営業資料デザインシステム

本ドキュメントは YOUTRUST 営業提案資料のデザイン基準を定義する。
**ベースはモノトーン**で固定し、アクセントカラーのみ案件ごとにAskUserQuestionで選択する。

---

## 1. コーポレートカラー（固定 / Monotone Base）

モノトーンを基調とすることで、信頼感・誠実さ・読みやすさを担保する。
アクセントは必ず1色のみとし、誌面の95%以上はモノトーンで占める。

| 役割 | 名称 | HEX | RGB | 用途 |
| --- | --- | --- | --- | --- |
| Primary Text | Ink Black | `#0A0A0A` | 10, 10, 10 | 本文・見出し |
| Secondary Text | Graphite | `#3F3F46` | 63, 63, 70 | サブテキスト |
| Tertiary Text | Mid Gray | `#71717A` | 113, 113, 122 | キャプション・補足 |
| Divider / Line | Light Gray | `#D4D4D8` | 212, 212, 216 | 罫線・枠線 |
| Surface | Off White | `#FAFAFA` | 250, 250, 250 | 背景（明） |
| Background | Pure White | `#FFFFFF` | 255, 255, 255 | スライド地色 |
| Inverse Surface | Charcoal | `#18181B` | 24, 24, 27 | 表紙・章扉 |

> **原則**: 表紙・章扉は Charcoal 背景 × White テキスト。本文ページは White 背景 × Ink Black テキスト。

---

## 2. アクセントカラー（4パターン / 案件ごとに選択）

スライド作成時、AskUserQuestion で以下の4つから1つを選ぶ。
アクセントはハイライト・KPI数値・グラフのキーバー・CTA枠のみに使用。

### Pattern A — Crimson（情熱・決断）
- Accent: `#C8102E`（深紅）
- Accent Sub: `#7A0A1B`
- 用途: クロージング・経営層向け・決断を促す提案
- 印象: 力強さ・本気度・緊急性

### Pattern B — Royal Navy（信頼・知性）
- Accent: `#1B3A6B`（濃紺）
- Accent Sub: `#0E2342`
- 用途: 金融・コンサル・大企業向け・初回提案
- 印象: 誠実・知性・落ち着き

### Pattern C — Emerald（成長・実績）
- Accent: `#0E7C66`（深緑）
- Accent Sub: `#08493C`
- 用途: 実績訴求・成長性提案・サステナビリティ訴求
- 印象: 安定・成長・実直

### Pattern D — Mustard（独自性・温度感）
- Accent: `#C8961E`（マスタード）
- Accent Sub: `#7A5B0F`
- 用途: クリエイティブ・差別化提案・カジュアル業界
- 印象: 温かみ・個性・人間味

> AskUserQuestion で4パターン提示する際、各オプションの description には「印象」「適した相手」を必ず含めること。

---

## 3. タイポグラフィ

### 日本語
- **見出し**: Noto Sans JP Bold / Heavy
- **本文**: Noto Sans JP Regular / Medium
- **数字（KPI強調）**: Inter Bold（半角数字は Inter で組む）

### 英語
- Inter / Helvetica Neue

### サイズ階層（PPTX, ワイド画面16:9基準）
| 用途 | サイズ(pt) | weight |
| --- | --- | --- |
| 表紙タイトル | 44 | Bold |
| 章扉タイトル | 36 | Bold |
| スライドタイトル | 28 | Bold |
| サブタイトル | 18 | Medium |
| 本文 | 16 | Regular |
| 箇条書き | 14 | Regular |
| キャプション・脚注 | 10 | Regular |
| KPI数値 | 60–72 | Bold（Inter） |

---

## 4. レイアウト原則

- **キャンバス**: 13.333 × 7.5 inch（ワイド16:9 / 1920×1080相当）
- **セーフエリア**: 上下左右 0.5 inch
- **グリッド**: 12カラム、ガター 0.15 inch
- **余白**: コンテンツ密度を下げ、1スライド1メッセージを徹底
- **整列**: 左揃え基本。中央揃えは表紙・章扉のみ
- **罫線**: Light Gray `#D4D4D8` を 0.75pt で使用。装飾線は禁止

---

## 5. スライドテンプレート種別

| 種別 | 用途 | 配色 |
| --- | --- | --- |
| Cover | 表紙 | Charcoal 背景 × White テキスト × Accent ライン |
| Section Divider | 章扉 | Charcoal 背景 × White 番号 × Accent 下線 |
| Agenda | 目次 | White 背景 × 章番号に Accent |
| Content (1col) | 本文単段 | White 背景 × Ink Black |
| Content (2col) | 本文二段 | White 背景 × 中央に Light Gray 罫線 |
| KPI | 数値訴求 | White 背景 × KPI数値に Accent |
| Comparison | 比較表 | ヘッダ行に Off White、強調列に Accent 細枠 |
| Quote | お客様の声 | Off White 背景 × 大きめ括弧 |
| Closing / CTA | クロージング | Charcoal 背景 × Accent ボタン |

---

## 6. グラフ・図解

- グラフのキーシリーズに Accent カラー、サブシリーズはモノトーン（Graphite, Mid Gray, Light Gray のグラデーション）
- 棒グラフは縦棒基本、横軸は時系列以外なら横棒を検討
- パイチャートは原則禁止。必要な場合はドーナツ＋中心数値
- 図解の枠線は 0.75pt Light Gray、強調枠のみ 1.5pt Accent

---

## 7. やってはいけないこと

- 複数のアクセントカラーを同一スライド内で混在させない（必ず1色）
- 影・グラデーション・3D効果は使わない（フラットデザイン徹底）
- 絵文字・装飾アイコンの濫用禁止（Material/Lucide系のラインアイコンのみ可）
- フォントを混在させない（日本語は Noto Sans JP、英数字は Inter で統一）
- スライド内テキストを30行以上にしない（読まれない）
