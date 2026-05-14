// シンセサイズ株式会社向け 営業提案資料生成スクリプト
// design/DESIGN.md に準拠 / アクセント: Royal Navy

const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 inch
pres.author = "YOUTRUST";
pres.title = "シンセサイズ株式会社 ご提案資料";
pres.subject = "6ヶ月でKPIが動くDX提案";

// ===== Color tokens (DESIGN.md 第1章 / 第2章 Pattern B) =====
const C = {
  ink: "0A0A0A",          // Primary text
  graphite: "3F3F46",     // Secondary text
  mid: "71717A",          // Tertiary text
  light: "D4D4D8",        // Divider
  off: "FAFAFA",          // Surface
  white: "FFFFFF",
  charcoal: "18181B",     // Inverse surface
  accent: "1B3A6B",       // Royal Navy
  accentSub: "0E2342",
  accentLight: "8FA8C9",  // Navy 30% — for use on charcoal backgrounds
};

// ===== Typography =====
const FONT_JP = "Noto Sans JP";
const FONT_EN = "Inter";

// ===== Layout constants =====
const W = 13.333;
const H = 7.5;
const SAFE = 0.5;
const CONTENT_W = W - SAFE * 2;
const CONTENT_X = SAFE;

// Helper to add page footer (slide number + brand)
function addFooter(slide, n, total) {
  slide.addText(`シンセサイズ株式会社 ご提案 / YOUTRUST`, {
    x: SAFE, y: H - 0.35, w: 6, h: 0.25,
    fontSize: 9, color: C.mid, fontFace: FONT_JP, margin: 0,
  });
  slide.addText(`${n} / ${total}`, {
    x: W - SAFE - 1, y: H - 0.35, w: 1, h: 0.25,
    fontSize: 9, color: C.mid, fontFace: FONT_EN, align: "right", margin: 0,
  });
}

function addPageTitle(slide, title, kicker) {
  if (kicker) {
    slide.addText(kicker.toUpperCase(), {
      x: SAFE, y: SAFE, w: CONTENT_W, h: 0.3,
      fontSize: 10, color: C.accent, fontFace: FONT_EN,
      bold: true, charSpacing: 4, margin: 0,
    });
  }
  slide.addText(title, {
    x: SAFE, y: SAFE + 0.32, w: CONTENT_W, h: 0.7,
    fontSize: 26, color: C.ink, fontFace: FONT_JP,
    bold: true, margin: 0,
  });
  // No underline accent line (DESIGN.md rule: avoid AI-tell accent lines)
}

const TOTAL = 17;
let n = 0;

// ============================================================
// Slide 01 — Cover
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.charcoal };

  // Vertical accent bar (left edge)
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.12, h: H, fill: { color: C.accent }, line: { color: C.accent },
  });

  // Eyebrow
  s.addText("PROPOSAL / 2026.05.25", {
    x: 1.0, y: 1.0, w: 10, h: 0.4,
    fontSize: 12, color: C.light, fontFace: FONT_EN, bold: true, charSpacing: 4, margin: 0,
  });

  // Main title
  s.addText("6ヶ月でKPIが動く DX 提案", {
    x: 1.0, y: 1.7, w: 11.3, h: 1.4,
    fontSize: 48, color: C.white, fontFace: FONT_JP, bold: true, margin: 0,
  });

  // Sub title
  s.addText([
    { text: "採用と現場効率化を、", options: {} },
    { text: "撤退条件付きスモールスタート", options: { color: C.accentLight, bold: true } },
    { text: " で。", options: {} },
  ], {
    x: 1.0, y: 3.2, w: 11.3, h: 0.7,
    fontSize: 22, color: "C7C7CC", fontFace: FONT_JP, margin: 0,
  });

  // Client
  s.addText("シンセサイズ株式会社 御中", {
    x: 1.0, y: H - 1.8, w: 11.3, h: 0.5,
    fontSize: 20, color: C.white, fontFace: FONT_JP, bold: true, margin: 0,
  });
  s.addText("製造業（電子部品） / 従業員500名", {
    x: 1.0, y: H - 1.3, w: 11.3, h: 0.35,
    fontSize: 13, color: C.light, fontFace: FONT_JP, margin: 0,
  });

  // Brand
  s.addText("YOUTRUST", {
    x: W - 2.5, y: H - 0.7, w: 2, h: 0.3,
    fontSize: 12, color: C.white, fontFace: FONT_EN, bold: true, charSpacing: 6, align: "right", margin: 0,
  });
}

// ============================================================
// Slide 02 — Agenda
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "本日のアジェンダ", "01 — Agenda");

  const items = [
    ["01", "現状の課題認識", "ヒアリングの振り返り"],
    ["02", "課題の構造化", "3つの根本要因"],
    ["03", "私たちの提案", "3つの柱と効果試算"],
    ["04", "リスク対策", "撤退条件とスモールスタート"],
    ["05", "導入事例とスケジュール", "プレシジョン社実績 / 6ヶ月計画"],
    ["06", "次のステップ", "5/25 ミーティングで合意したいこと"],
  ];

  const startY = 1.9;
  const rowH = 0.75;
  items.forEach(([num, title, sub], i) => {
    const y = startY + i * rowH;
    s.addText(num, {
      x: SAFE, y, w: 0.9, h: rowH - 0.1,
      fontSize: 28, color: C.accent, fontFace: FONT_EN, bold: true, valign: "middle", margin: 0,
    });
    s.addText(title, {
      x: SAFE + 1.0, y, w: 5.5, h: 0.4,
      fontSize: 18, color: C.ink, fontFace: FONT_JP, bold: true, valign: "middle", margin: 0,
    });
    s.addText(sub, {
      x: SAFE + 1.0, y: y + 0.4, w: 7.5, h: 0.3,
      fontSize: 12, color: C.mid, fontFace: FONT_JP, margin: 0,
    });
    if (i < items.length - 1) {
      s.addShape(pres.shapes.LINE, {
        x: SAFE, y: y + rowH - 0.05, w: CONTENT_W, h: 0,
        line: { color: C.light, width: 0.75 },
      });
    }
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 03 — 顧客の発言（引用）
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "現状の課題認識", "02 — Voice of Customer");

  s.addText("5/8 ヒアリングでの貴社のお声をそのまま引用します。", {
    x: SAFE, y: 1.6, w: CONTENT_W, h: 0.35,
    fontSize: 13, color: C.mid, fontFace: FONT_JP, margin: 0,
  });

  const quotes = [
    {
      text: "DXは進めたい。\nただし半年で結果を",
      speaker: "田中 部長（経営企画部 / 推進派）",
    },
    {
      text: "1億円かけて止まった\n他社例も聞いている",
      speaker: "佐藤 常務（管理本部 / 慎重派）",
    },
    {
      text: "中堅は疲弊。\n若手の補充も追いつかない",
      speaker: "田中 部長",
    },
  ];

  const startY = 2.2;
  const cardH = 1.45;
  const cardW = (CONTENT_W - 0.4) / 3;
  quotes.forEach((q, i) => {
    const x = SAFE + i * (cardW + 0.2);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: startY, w: cardW, h: cardH,
      fill: { color: C.off }, line: { color: C.light, width: 0.75 },
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: startY, w: 0.06, h: cardH, fill: { color: C.accent }, line: { color: C.accent },
    });
    s.addText("“", {
      x: x + 0.2, y: startY + 0.05, w: 0.5, h: 0.5,
      fontSize: 36, color: C.accent, fontFace: FONT_EN, bold: true, margin: 0,
    });
    s.addText(q.text, {
      x: x + 0.25, y: startY + 0.45, w: cardW - 0.35, h: cardH - 0.85,
      fontSize: 13, color: C.ink, fontFace: FONT_JP, bold: true, valign: "top", margin: 0,
    });
    s.addText(q.speaker, {
      x: x + 0.25, y: startY + cardH - 0.4, w: cardW - 0.35, h: 0.3,
      fontSize: 9, color: C.mid, fontFace: FONT_JP, margin: 0,
    });
  });

  s.addText("→ 「半年で成果」「リスクへの慎重さ」「採用・現場の疲弊」が今回の論点。", {
    x: SAFE, y: startY + cardH + 0.4, w: CONTENT_W, h: 0.4,
    fontSize: 15, color: C.ink, fontFace: FONT_JP, bold: true, margin: 0,
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 04 — 課題の構造化
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "課題の構造化 — 3つの根本要因", "03 — Problem Structure");

  const cards = [
    {
      num: "01",
      title: "採用難",
      sub: "中堅離職 × 若手補充不足",
      detail: "年間20名退職、補充は10名以下。\n中堅層の負荷が増し、離職が加速する負のサイクル。",
    },
    {
      num: "02",
      title: "成果が見えない",
      sub: "過去IT投資の \"見えなさ\"",
      detail: "経営層に投資判断材料が乏しい。\n6ヶ月でKPIが動く設計でなければ役員会で止まる。",
    },
    {
      num: "03",
      title: "コスト懸念",
      sub: "佐藤常務の慎重姿勢",
      detail: "他社の失敗例を見聞き。\n初期費用が大きい提案は議題に上げにくい。",
    },
  ];

  const startY = 1.9;
  const cardH = 4.2;
  const cardW = (CONTENT_W - 0.6) / 3;
  cards.forEach((c, i) => {
    const x = SAFE + i * (cardW + 0.3);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: startY, w: cardW, h: cardH,
      fill: { color: C.white }, line: { color: C.light, width: 0.75 },
    });
    // Top accent bar
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: startY, w: cardW, h: 0.08, fill: { color: C.accent }, line: { color: C.accent },
    });
    s.addText(c.num, {
      x: x + 0.4, y: startY + 0.4, w: 1.5, h: 0.5,
      fontSize: 24, color: C.accent, fontFace: FONT_EN, bold: true, margin: 0,
    });
    s.addText(c.title, {
      x: x + 0.4, y: startY + 1.0, w: cardW - 0.8, h: 0.5,
      fontSize: 20, color: C.ink, fontFace: FONT_JP, bold: true, margin: 0,
    });
    s.addText(c.sub, {
      x: x + 0.4, y: startY + 1.55, w: cardW - 0.8, h: 0.4,
      fontSize: 12, color: C.graphite, fontFace: FONT_JP, margin: 0,
    });
    s.addShape(pres.shapes.LINE, {
      x: x + 0.4, y: startY + 2.05, w: cardW - 0.8, h: 0,
      line: { color: C.light, width: 0.75 },
    });
    s.addText(c.detail, {
      x: x + 0.4, y: startY + 2.2, w: cardW - 0.8, h: cardH - 2.5,
      fontSize: 12, color: C.ink, fontFace: FONT_JP, valign: "top", margin: 0,
      paraSpaceAfter: 4,
    });
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 05 — 私たちの提案 全体像
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "私たちの提案 — 3つの柱", "04 — Our Proposal");

  s.addText("採用 × 業務効率化 × 経営の可視化 を 6ヶ月で同時に動かす。", {
    x: SAFE, y: 1.6, w: CONTENT_W, h: 0.4,
    fontSize: 16, color: C.graphite, fontFace: FONT_JP, margin: 0,
  });

  const pillars = [
    {
      no: "01",
      label: "採用支援",
      title: "採用代行 + スカウト",
      price: "年額 300万円",
      kpi: "1ヶ月目から応募開始\n応募数 +50%",
    },
    {
      no: "02",
      label: "業務効率化 SaaS",
      title: "テンプレ + 運用支援",
      price: "年額 200万円",
      kpi: "3ヶ月で運用定着\n月次30時間削減",
    },
    {
      no: "03",
      label: "経営の可視化",
      title: "KPIダッシュボード",
      price: "提案価格に内包",
      kpi: "役員会で月次レポート\n撤退判断材料",
    },
  ];

  const startY = 2.3;
  const cardH = 4.0;
  const cardW = (CONTENT_W - 0.6) / 3;
  pillars.forEach((p, i) => {
    const x = SAFE + i * (cardW + 0.3);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: startY, w: cardW, h: cardH,
      fill: { color: C.off }, line: { color: C.light, width: 0.75 },
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: startY, w: 0.08, h: cardH, fill: { color: C.accent }, line: { color: C.accent },
    });
    s.addText(p.no, {
      x: x + 0.35, y: startY + 0.3, w: 1.5, h: 0.5,
      fontSize: 28, color: C.accent, fontFace: FONT_EN, bold: true, margin: 0,
    });
    s.addText(p.label, {
      x: x + 0.35, y: startY + 0.95, w: cardW - 0.7, h: 0.35,
      fontSize: 11, color: C.graphite, fontFace: FONT_JP, bold: true, charSpacing: 2, margin: 0,
    });
    s.addText(p.title, {
      x: x + 0.35, y: startY + 1.35, w: cardW - 0.7, h: 0.9,
      fontSize: 17, color: C.ink, fontFace: FONT_JP, bold: true, valign: "top", margin: 0,
    });
    s.addShape(pres.shapes.LINE, {
      x: x + 0.35, y: startY + 2.4, w: cardW - 0.7, h: 0,
      line: { color: C.light, width: 0.75 },
    });
    s.addText(p.price, {
      x: x + 0.35, y: startY + 2.55, w: cardW - 0.7, h: 0.4,
      fontSize: 16, color: C.accent, fontFace: FONT_EN, bold: true, margin: 0,
    });
    s.addText(p.kpi, {
      x: x + 0.35, y: startY + 3.05, w: cardW - 0.7, h: 0.8,
      fontSize: 11, color: C.ink, fontFace: FONT_JP, valign: "top", margin: 0,
    });
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 06 — 柱①採用支援
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "柱① 採用支援パッケージ", "05 — Pillar 1 / Recruiting");

  // Left: description
  s.addText("製造業中堅層に強いYOUTRUSTスカウト網。 \nリファラル機能で離職リスクを早期検知。", {
    x: SAFE, y: 1.7, w: 6.5, h: 1.0,
    fontSize: 15, color: C.ink, fontFace: FONT_JP, margin: 0,
  });

  const features = [
    ["スカウト送信", "月100通保証 / 製造業中堅層に特化"],
    ["応募管理", "現職リストとの重複チェック自動化"],
    ["リファラル", "従業員ネットワーク経由で離職予兆を検知"],
    ["KPIレポート", "応募数・通過率・面談化率を月次で可視化"],
  ];

  features.forEach((f, i) => {
    const y = 3.0 + i * 0.7;
    s.addShape(pres.shapes.OVAL, {
      x: SAFE, y: y + 0.05, w: 0.35, h: 0.35,
      fill: { color: C.accent }, line: { color: C.accent },
    });
    s.addText(String(i + 1), {
      x: SAFE, y: y + 0.05, w: 0.35, h: 0.35,
      fontSize: 14, color: C.white, fontFace: FONT_EN, bold: true, align: "center", valign: "middle", margin: 0,
    });
    s.addText(f[0], {
      x: SAFE + 0.5, y, w: 1.8, h: 0.4,
      fontSize: 14, color: C.ink, fontFace: FONT_JP, bold: true, margin: 0,
    });
    s.addText(f[1], {
      x: SAFE + 2.3, y, w: 4.5, h: 0.4,
      fontSize: 12, color: C.graphite, fontFace: FONT_JP, margin: 0,
    });
  });

  // Right: highlight box
  s.addShape(pres.shapes.RECTANGLE, {
    x: 8.0, y: 1.7, w: 4.8, h: 4.5,
    fill: { color: C.charcoal }, line: { color: C.charcoal },
  });
  s.addText("INVESTMENT", {
    x: 8.3, y: 1.95, w: 4.5, h: 0.3,
    fontSize: 11, color: C.accentLight, fontFace: FONT_EN, bold: true, charSpacing: 4, margin: 0,
  });
  s.addText("年額 300万円", {
    x: 8.3, y: 2.3, w: 4.5, h: 0.7,
    fontSize: 32, color: C.white, fontFace: FONT_JP, bold: true, margin: 0,
  });
  s.addText("（月額 25万円）", {
    x: 8.3, y: 3.0, w: 4.5, h: 0.4,
    fontSize: 12, color: C.light, fontFace: FONT_JP, margin: 0,
  });
  s.addShape(pres.shapes.LINE, {
    x: 8.3, y: 3.6, w: 4.2, h: 0, line: { color: C.accent, width: 1 },
  });
  s.addText("EXPECTED OUTCOME (6 months)", {
    x: 8.3, y: 3.85, w: 4.5, h: 0.3,
    fontSize: 10, color: C.accentLight, fontFace: FONT_EN, bold: true, charSpacing: 3, margin: 0,
  });
  s.addText([
    { text: "応募数 ", options: { color: C.light } },
    { text: "+50%", options: { color: C.white, bold: true } },
    { text: "  /  通過率 ", options: { color: C.light, breakLine: false } },
    { text: "+20%", options: { color: C.white, bold: true } },
  ], {
    x: 8.3, y: 4.15, w: 4.5, h: 0.5,
    fontSize: 16, fontFace: FONT_JP, margin: 0,
  });
  s.addText("採用コスト換算で年間 800万円の効果を想定。", {
    x: 8.3, y: 4.8, w: 4.5, h: 0.8,
    fontSize: 12, color: C.light, fontFace: FONT_JP, valign: "top", margin: 0,
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 07 — 柱② SaaS導入
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "柱② 業務効率化 SaaS 導入", "06 — Pillar 2 / Operations");

  s.addText("Notionテンプレート × 運用支援で、現場の \"見えない仕事\" を半年で構造化。", {
    x: SAFE, y: 1.7, w: CONTENT_W, h: 0.45,
    fontSize: 15, color: C.ink, fontFace: FONT_JP, margin: 0,
  });

  // 3-phase timeline
  const phases = [
    { m: "Month 1", title: "現状の棚卸し", detail: "現場業務を5領域に整理 / 主要KPI 8項目を設定" },
    { m: "Month 2-3", title: "テンプレ展開", detail: "業務マニュアル / 議事録 / 顧客台帳をNotion化" },
    { m: "Month 4-6", title: "運用定着", detail: "週次ふりかえり / 月次運用レポート / 内製化支援" },
  ];

  const startY = 2.7;
  const cardH = 2.6;
  const cardW = (CONTENT_W - 0.6) / 3;
  phases.forEach((p, i) => {
    const x = SAFE + i * (cardW + 0.3);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: startY, w: cardW, h: cardH,
      fill: { color: C.off }, line: { color: C.light, width: 0.75 },
    });
    s.addText(p.m, {
      x: x + 0.3, y: startY + 0.25, w: cardW - 0.6, h: 0.35,
      fontSize: 12, color: C.accent, fontFace: FONT_EN, bold: true, charSpacing: 3, margin: 0,
    });
    s.addText(p.title, {
      x: x + 0.3, y: startY + 0.65, w: cardW - 0.6, h: 0.6,
      fontSize: 18, color: C.ink, fontFace: FONT_JP, bold: true, margin: 0,
    });
    s.addText(p.detail, {
      x: x + 0.3, y: startY + 1.35, w: cardW - 0.6, h: 1.1,
      fontSize: 12, color: C.graphite, fontFace: FONT_JP, valign: "top", margin: 0,
    });
    // Arrow between cards
    if (i < phases.length - 1) {
      s.addText("→", {
        x: x + cardW + 0.05, y: startY + cardH / 2 - 0.2, w: 0.2, h: 0.4,
        fontSize: 18, color: C.accent, fontFace: FONT_EN, bold: true, margin: 0,
      });
    }
  });

  // Bottom bar
  s.addShape(pres.shapes.RECTANGLE, {
    x: SAFE, y: 5.7, w: CONTENT_W, h: 1.0,
    fill: { color: C.charcoal }, line: { color: C.charcoal },
  });
  s.addText("年額 200万円", {
    x: SAFE + 0.4, y: 5.85, w: 4.5, h: 0.7,
    fontSize: 24, color: C.white, fontFace: FONT_JP, bold: true, valign: "middle", margin: 0,
  });
  s.addText("月次30時間削減 / 効果換算 400万円/年", {
    x: 5.5, y: 5.85, w: 7.3, h: 0.7,
    fontSize: 13, color: C.light, fontFace: FONT_JP, valign: "middle", align: "right", margin: 0,
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 08 — 柱③ KPIダッシュボード
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "柱③ 半年KPIダッシュボード", "07 — Pillar 3 / Visibility");

  s.addText("「投資が見えない」を解消する、役員会必読の月次レポート。", {
    x: SAFE, y: 1.7, w: CONTENT_W, h: 0.45,
    fontSize: 15, color: C.ink, fontFace: FONT_JP, margin: 0,
  });

  // For Sato - special callout
  s.addShape(pres.shapes.RECTANGLE, {
    x: SAFE, y: 2.4, w: CONTENT_W, h: 0.8,
    fill: { color: C.off }, line: { color: C.accent, width: 1.5 },
  });
  s.addText("佐藤常務向けポイント", {
    x: SAFE + 0.3, y: 2.55, w: 3, h: 0.3,
    fontSize: 11, color: C.accent, fontFace: FONT_JP, bold: true, charSpacing: 2, margin: 0,
  });
  s.addText("「過去のIT投資が見えないまま終わった」を繰り返さないための仕組み。", {
    x: SAFE + 0.3, y: 2.85, w: CONTENT_W - 0.6, h: 0.35,
    fontSize: 14, color: C.ink, fontFace: FONT_JP, bold: true, margin: 0,
  });

  // 4 KPI cards
  const kpis = [
    { label: "採用 KPI", items: "応募数 / 通過率\n内定承諾率" },
    { label: "業務効率 KPI", items: "削減時間 / 自動化\n運用定着率" },
    { label: "離職 KPI", items: "離職率 / 中堅滞留\nリファラル数" },
    { label: "ROI KPI", items: "投資対効果\n撤退ライン到達" },
  ];

  const startY = 3.5;
  const cardH = 1.4;
  const cardW = (CONTENT_W - 0.6) / 4;
  kpis.forEach((k, i) => {
    const x = SAFE + i * (cardW + 0.2);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: startY, w: cardW, h: cardH,
      fill: { color: C.white }, line: { color: C.light, width: 0.75 },
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: startY, w: cardW, h: 0.06,
      fill: { color: C.accent }, line: { color: C.accent },
    });
    s.addText(k.label, {
      x: x + 0.2, y: startY + 0.2, w: cardW - 0.4, h: 0.4,
      fontSize: 14, color: C.ink, fontFace: FONT_JP, bold: true, margin: 0,
    });
    s.addText(k.items, {
      x: x + 0.2, y: startY + 0.6, w: cardW - 0.4, h: 0.7,
      fontSize: 11, color: C.graphite, fontFace: FONT_JP, valign: "top", margin: 0,
    });
  });

  s.addText("→ 毎月、役員会の冒頭5分でレビューできる粒度で提供します。", {
    x: SAFE, y: 5.4, w: CONTENT_W, h: 0.4,
    fontSize: 14, color: C.ink, fontFace: FONT_JP, bold: true, margin: 0,
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 09 — 効果試算 ROI 240%
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "効果試算 — ROI 240%", "08 — Business Case");

  // Big number
  s.addText("ROI", {
    x: SAFE, y: 1.8, w: 2, h: 0.4,
    fontSize: 13, color: C.accent, fontFace: FONT_EN, bold: true, charSpacing: 4, margin: 0,
  });
  s.addText("240%", {
    x: SAFE, y: 2.2, w: 6, h: 2.0,
    fontSize: 120, color: C.ink, fontFace: FONT_EN, bold: true, margin: 0,
  });
  s.addText("初年度 効果 1,200万円 / 投資 500万円", {
    x: SAFE, y: 4.3, w: 6, h: 0.4,
    fontSize: 16, color: C.graphite, fontFace: FONT_JP, bold: true, margin: 0,
  });

  // Right column: breakdown
  const breakdown = [
    { label: "採用コスト削減", value: "800万円", note: "求人広告 / エージェント費の削減" },
    { label: "業務効率化", value: "400万円", note: "月次30時間削減 × 人件費換算" },
    { label: "合計 効果", value: "1,200万円", note: "", strong: true },
    { label: "投資額（年間）", value: "500万円", note: "採用支援300 + SaaS導入200" },
  ];

  const startY = 1.85;
  const rowH = 0.95;
  breakdown.forEach((b, i) => {
    const y = startY + i * rowH;
    if (b.strong) {
      s.addShape(pres.shapes.RECTANGLE, {
        x: 7.5, y: y - 0.05, w: 5.3, h: rowH,
        fill: { color: C.off }, line: { color: C.accent, width: 1 },
      });
    }
    s.addText(b.label, {
      x: 7.7, y, w: 2.5, h: 0.35,
      fontSize: 12, color: C.mid, fontFace: FONT_JP, bold: true, margin: 0,
    });
    s.addText(b.value, {
      x: 7.7, y: y + 0.35, w: 3, h: 0.5,
      fontSize: 22, color: b.strong ? C.accent : C.ink, fontFace: FONT_JP, bold: true, margin: 0,
    });
    if (b.note) {
      s.addText(b.note, {
        x: 10.7, y: y + 0.4, w: 2.1, h: 0.4,
        fontSize: 10, color: C.mid, fontFace: FONT_JP, align: "right", valign: "middle", margin: 0,
      });
    }
  });

  s.addText("* 効果試算は社内モデル試算。実績は導入後3ヶ月時点で再算定します。", {
    x: SAFE, y: 6.6, w: CONTENT_W, h: 0.3,
    fontSize: 9, color: C.mid, fontFace: FONT_JP, italic: true, margin: 0,
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 10 — スモールスタート案
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "スモールスタート案 — 3ヶ月100万円", "09 — Small Start");

  s.addText("最初から年間契約は不要。3ヶ月でやめられる設計から始めます。", {
    x: SAFE, y: 1.7, w: CONTENT_W, h: 0.4,
    fontSize: 15, color: C.ink, fontFace: FONT_JP, margin: 0,
  });

  // Timeline
  const stages = [
    { phase: "Trial", duration: "3ヶ月", cost: "100万円", action: "採用支援のみ単発で実施" },
    { phase: "Decision", duration: "判定", cost: "—", action: "成功基準を満たすかレビュー" },
    { phase: "Continue", duration: "年契", cost: "500万円", action: "満たせば3柱の年額契約に移行" },
  ];

  const startY = 2.4;
  const cardH = 2.3;
  const cardW = (CONTENT_W - 0.4) / 3;
  stages.forEach((p, i) => {
    const x = SAFE + i * (cardW + 0.2);
    const isMain = i === 0;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: startY, w: cardW, h: cardH,
      fill: { color: isMain ? C.charcoal : C.off },
      line: { color: isMain ? C.charcoal : C.light, width: 0.75 },
    });
    s.addText(p.phase, {
      x: x + 0.3, y: startY + 0.25, w: cardW - 0.6, h: 0.35,
      fontSize: 11, color: isMain ? C.accentLight : C.accent, fontFace: FONT_EN, bold: true, charSpacing: 3, margin: 0,
    });
    s.addText(p.duration, {
      x: x + 0.3, y: startY + 0.6, w: cardW - 0.6, h: 0.5,
      fontSize: 22, color: isMain ? C.white : C.ink, fontFace: FONT_JP, bold: true, margin: 0,
    });
    s.addText(p.cost, {
      x: x + 0.3, y: startY + 1.15, w: cardW - 0.6, h: 0.5,
      fontSize: 18, color: isMain ? C.white : C.graphite, fontFace: FONT_EN, bold: true, margin: 0,
    });
    s.addText(p.action, {
      x: x + 0.3, y: startY + 1.7, w: cardW - 0.6, h: 0.5,
      fontSize: 11, color: isMain ? C.light : C.graphite, fontFace: FONT_JP, valign: "top", margin: 0,
    });
  });

  // Success criteria
  s.addShape(pres.shapes.RECTANGLE, {
    x: SAFE, y: 5.1, w: CONTENT_W, h: 1.6,
    fill: { color: C.off }, line: { color: C.light, width: 0.75 },
  });
  s.addText("3ヶ月後の成功基準", {
    x: SAFE + 0.3, y: 5.3, w: 5, h: 0.35,
    fontSize: 12, color: C.accent, fontFace: FONT_JP, bold: true, charSpacing: 2, margin: 0,
  });
  s.addText([
    { text: "応募数 ", options: { color: C.ink } },
    { text: "+50%", options: { color: C.accent, bold: true } },
    { text: "      書類選考通過率 ", options: { color: C.ink } },
    { text: "+20%", options: { color: C.accent, bold: true } },
    { text: "      役員会レビュー ", options: { color: C.ink } },
    { text: "月次実施", options: { color: C.accent, bold: true } },
  ], {
    x: SAFE + 0.3, y: 5.7, w: CONTENT_W - 0.6, h: 0.6,
    fontSize: 18, fontFace: FONT_JP, bold: true, margin: 0,
  });
  s.addText("達成しなかった場合は、追加費用なしで撤退いただけます。", {
    x: SAFE + 0.3, y: 6.3, w: CONTENT_W - 0.6, h: 0.3,
    fontSize: 12, color: C.graphite, fontFace: FONT_JP, margin: 0,
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 11 — 撤退条件（佐藤常務対策）
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "リスク対策 — 撤退条件を明示します", "10 — Exit Criteria");

  s.addText("「1億円かけて止まった他社事例」を本案件で再現しないための設計。", {
    x: SAFE, y: 1.7, w: CONTENT_W, h: 0.4,
    fontSize: 15, color: C.ink, fontFace: FONT_JP, margin: 0,
  });

  // 2 exit lines
  const lines = [
    {
      no: "01",
      when: "3ヶ月時点",
      cond: "応募数 +20% 未満",
      action: "1ヶ月の無償延長を実施。改善が見えなければ撤退判断。",
    },
    {
      no: "02",
      when: "6ヶ月時点",
      cond: "年換算 ROI 100% 未満",
      action: "年額契約への移行を見送り、本契約は当該フェーズで終了。",
    },
  ];

  lines.forEach((l, i) => {
    const y = 2.4 + i * 1.5;
    s.addShape(pres.shapes.RECTANGLE, {
      x: SAFE, y, w: CONTENT_W, h: 1.3,
      fill: { color: C.off }, line: { color: C.light, width: 0.75 },
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: SAFE, y, w: 0.1, h: 1.3, fill: { color: C.accent }, line: { color: C.accent },
    });
    s.addText(l.no, {
      x: SAFE + 0.3, y: y + 0.25, w: 1.0, h: 0.8,
      fontSize: 36, color: C.accent, fontFace: FONT_EN, bold: true, margin: 0,
    });
    s.addText(l.when, {
      x: SAFE + 1.5, y: y + 0.25, w: 2.0, h: 0.3,
      fontSize: 11, color: C.mid, fontFace: FONT_JP, bold: true, charSpacing: 2, margin: 0,
    });
    s.addText(l.cond, {
      x: SAFE + 1.5, y: y + 0.55, w: 4.5, h: 0.5,
      fontSize: 20, color: C.ink, fontFace: FONT_JP, bold: true, margin: 0,
    });
    s.addText(l.action, {
      x: 6.5, y: y + 0.3, w: CONTENT_W - 6.2, h: 0.85,
      fontSize: 13, color: C.graphite, fontFace: FONT_JP, valign: "middle", margin: 0,
    });
  });

  // Safety guard
  s.addShape(pres.shapes.RECTANGLE, {
    x: SAFE, y: 5.7, w: CONTENT_W, h: 1.0,
    fill: { color: C.charcoal }, line: { color: C.charcoal },
  });
  s.addText("SAFETY DESIGN", {
    x: SAFE + 0.4, y: 5.85, w: 3, h: 0.3,
    fontSize: 10, color: C.accentLight, fontFace: FONT_EN, bold: true, charSpacing: 3, margin: 0,
  });
  s.addText("撤退条件は契約書3ページ目に明記。月次レポートで進捗が可視化されます。", {
    x: SAFE + 0.4, y: 6.15, w: CONTENT_W - 0.8, h: 0.4,
    fontSize: 14, color: C.white, fontFace: FONT_JP, bold: true, margin: 0,
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 12 — 他社失敗との違い（比較表）
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "他社で止まった案件と何が違うか", "11 — How We Differ");

  s.addText("佐藤常務が言及された「1億円で止まった案件」と本提案の構造的な違い。", {
    x: SAFE, y: 1.7, w: CONTENT_W, h: 0.4,
    fontSize: 14, color: C.graphite, fontFace: FONT_JP, margin: 0,
  });

  const rows = [
    ["観点", "他社で止まった事例", "本提案"],
    ["初期投資", "数千万〜1億円", "100万円のトライアルから"],
    ["成果が見える時期", "1〜2年後", "3ヶ月でKPI / 6ヶ月でROI"],
    ["撤退条件", "明示なし", "数値条件を契約書に明記"],
    ["役員会への可視化", "プロジェクト末期に報告", "月次レポート（必読）"],
    ["失敗時のコスト", "投資の全額が損失", "最大100万円で撤退可能"],
  ];

  const startY = 2.3;
  const rowH = 0.6;
  const colW = [3.0, 4.7, CONTENT_W - 7.7];
  rows.forEach((row, ri) => {
    let x = SAFE;
    row.forEach((cell, ci) => {
      const isHeader = ri === 0;
      const isFavor = ci === 2 && !isHeader;
      const fill = isHeader ? C.charcoal : (ri % 2 === 0 ? C.off : C.white);
      s.addShape(pres.shapes.RECTANGLE, {
        x, y: startY + ri * rowH, w: colW[ci], h: rowH,
        fill: { color: fill },
        line: { color: C.light, width: 0.5 },
      });
      const textColor = isHeader ? C.white : (isFavor ? C.accent : C.ink);
      s.addText(cell, {
        x: x + 0.2, y: startY + ri * rowH, w: colW[ci] - 0.4, h: rowH,
        fontSize: isHeader ? 12 : 13,
        color: textColor,
        fontFace: FONT_JP,
        bold: isHeader || isFavor,
        valign: "middle", margin: 0,
        charSpacing: isHeader ? 2 : 0,
      });
      x += colW[ci];
    });
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 13 — 導入事例 プレシジョン社
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "導入事例 — 株式会社プレシジョン", "12 — Case Study");

  // Left: facts
  s.addText("CASE STUDY", {
    x: SAFE, y: 1.8, w: 3, h: 0.3,
    fontSize: 10, color: C.accent, fontFace: FONT_EN, bold: true, charSpacing: 3, margin: 0,
  });
  s.addText("株式会社プレシジョン", {
    x: SAFE, y: 2.1, w: 7, h: 0.5,
    fontSize: 22, color: C.ink, fontFace: FONT_JP, bold: true, margin: 0,
  });
  s.addText("製造業（精密機械） / 従業員600名", {
    x: SAFE, y: 2.65, w: 7, h: 0.35,
    fontSize: 13, color: C.graphite, fontFace: FONT_JP, margin: 0,
  });

  // Tags
  const tags = ["採用支援", "年額300万円", "6ヶ月で成果"];
  tags.forEach((t, i) => {
    const x = SAFE + i * 1.7;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 3.2, w: 1.5, h: 0.35,
      fill: { color: C.off }, line: { color: C.accent, width: 0.5 },
    });
    s.addText(t, {
      x, y: 3.2, w: 1.5, h: 0.35,
      fontSize: 10, color: C.accent, fontFace: FONT_JP, bold: true, align: "center", valign: "middle", margin: 0,
    });
  });

  // Challenge → Solution → Result
  const story = [
    ["CHALLENGE", "課題", "中堅層の離職が止まらず、現場に補充が回らない状態。役員会で過去のIT投資の不透明感への批判があり、追加投資が動かない状況。"],
    ["SOLUTION", "施策", "採用支援で月100通スカウト + 月次役員会レポート。 \"6ヶ月で成果\" を明確にコミット。"],
    ["RESULT", "成果", "6ヶ月で応募数 2.3倍 / 内定承諾率 +18pt / 役員会で追加投資が承認。"],
  ];

  story.forEach((row, i) => {
    const y = 4.0 + i * 0.85;
    s.addText(row[0], {
      x: SAFE, y, w: 1.2, h: 0.3,
      fontSize: 10, color: C.accent, fontFace: FONT_EN, bold: true, charSpacing: 3, margin: 0,
    });
    s.addText(row[1], {
      x: SAFE, y: y + 0.3, w: 1.2, h: 0.4,
      fontSize: 14, color: C.ink, fontFace: FONT_JP, bold: true, margin: 0,
    });
    s.addText(row[2], {
      x: SAFE + 1.5, y, w: 6.0, h: 0.7,
      fontSize: 12, color: C.ink, fontFace: FONT_JP, valign: "middle", margin: 0,
    });
  });

  // Right: big number
  s.addShape(pres.shapes.RECTANGLE, {
    x: 8.5, y: 1.8, w: 4.3, h: 4.8,
    fill: { color: C.charcoal }, line: { color: C.charcoal },
  });
  s.addText("応募数（6ヶ月）", {
    x: 8.6, y: 2.05, w: 4.1, h: 0.35,
    fontSize: 11, color: C.accentLight, fontFace: FONT_JP, bold: true, charSpacing: 2, align: "center", margin: 0,
  });
  // "2.3" with "倍" as rich text, centered
  s.addText([
    { text: "2.3", options: { fontSize: 96, color: C.white, fontFace: FONT_EN, bold: true } },
    { text: " 倍", options: { fontSize: 36, color: C.accentLight, fontFace: FONT_JP, bold: true } },
  ], {
    x: 8.6, y: 2.5, w: 4.1, h: 2.6,
    align: "center", valign: "middle", margin: 0,
  });
  s.addShape(pres.shapes.LINE, {
    x: 9.0, y: 5.3, w: 3.3, h: 0, line: { color: C.accentLight, width: 1 },
  });
  s.addText("内定承諾率 +18pt", {
    x: 8.6, y: 5.5, w: 4.1, h: 0.5,
    fontSize: 18, color: C.white, fontFace: FONT_JP, bold: true, align: "center", margin: 0,
  });
  s.addText("導入6ヶ月時点", {
    x: 8.6, y: 6.0, w: 4.1, h: 0.3,
    fontSize: 10, color: C.light, fontFace: FONT_JP, align: "center", margin: 0,
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 14 — 導入スケジュール 6ヶ月
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "導入スケジュール — 6ヶ月計画", "13 — Roadmap");

  s.addText("毎月、KPIが動いていることを役員会で確認できる進行設計。", {
    x: SAFE, y: 1.7, w: CONTENT_W, h: 0.4,
    fontSize: 14, color: C.graphite, fontFace: FONT_JP, margin: 0,
  });

  // Months header
  const months = ["M1", "M2", "M3", "M4", "M5", "M6"];
  const colStart = 2.5;
  const colW = (CONTENT_W - 2.0) / 6;

  // Header row
  months.forEach((m, i) => {
    s.addText(m, {
      x: colStart + i * colW, y: 2.3, w: colW, h: 0.4,
      fontSize: 14, color: C.accent, fontFace: FONT_EN, bold: true, align: "center", margin: 0,
    });
  });

  // Tracks (rows with bars)
  const tracks = [
    { label: "採用支援", start: 0, end: 6, milestones: { 1: "応募開始", 3: "成功基準判定", 6: "ROI評価" } },
    { label: "SaaS導入", start: 0, end: 6, milestones: { 1: "棚卸し", 3: "展開完了", 6: "定着" } },
    { label: "KPIレポート", start: 1, end: 6, milestones: { 1: "初回レポート", 6: "総括" } },
  ];

  tracks.forEach((t, ti) => {
    const y = 2.9 + ti * 1.0;
    s.addText(t.label, {
      x: SAFE, y: y + 0.05, w: 1.9, h: 0.5,
      fontSize: 13, color: C.ink, fontFace: FONT_JP, bold: true, valign: "middle", margin: 0,
    });
    // Bar
    s.addShape(pres.shapes.RECTANGLE, {
      x: colStart + t.start * colW + 0.05,
      y: y + 0.15,
      w: (t.end - t.start) * colW - 0.1,
      h: 0.3,
      fill: { color: C.accent }, line: { color: C.accent },
    });
    // Milestones below the bar
    Object.entries(t.milestones).forEach(([month, label]) => {
      const mi = Number(month);
      s.addShape(pres.shapes.OVAL, {
        x: colStart + (mi - 1) * colW + colW / 2 - 0.08, y: y + 0.15 + 0.1, w: 0.16, h: 0.16,
        fill: { color: C.accentSub }, line: { color: C.accentSub, width: 1.5 },
      });
      s.addText(label, {
        x: colStart + (mi - 1) * colW - colW / 2, y: y + 0.55, w: colW * 2, h: 0.3,
        fontSize: 9, color: C.graphite, fontFace: FONT_JP, align: "center", margin: 0,
      });
    });
  });

  // Faint grid lines (months) — every month
  for (let i = 0; i <= 6; i++) {
    s.addShape(pres.shapes.LINE, {
      x: colStart + i * colW, y: 2.7, w: 0, h: 3.4,
      line: { color: C.light, width: 0.5, dashType: "dash" },
    });
  }

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 15 — 体制・サポート
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "体制・サポート", "14 — Team & Support");

  s.addText("シンセサイズ社専属のチームを編成します。", {
    x: SAFE, y: 1.7, w: CONTENT_W, h: 0.4,
    fontSize: 15, color: C.ink, fontFace: FONT_JP, margin: 0,
  });

  const team = [
    { role: "Account Director", name: "山田 健太郎", focus: "週次連携 / 役員会対応" },
    { role: "Recruiting Lead", name: "中島 慶太郎", focus: "スカウト戦略 / 応募者管理" },
    { role: "Ops Consultant", name: "佐々木 美穂", focus: "業務設計 / Notion運用" },
    { role: "Data Analyst", name: "鈴木 智", focus: "月次KPIレポート作成" },
  ];

  const startY = 2.4;
  const cardH = 1.6;
  const cardW = (CONTENT_W - 0.6) / 4;
  team.forEach((m, i) => {
    const x = SAFE + i * (cardW + 0.2);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: startY, w: cardW, h: cardH,
      fill: { color: C.off }, line: { color: C.light, width: 0.75 },
    });
    s.addShape(pres.shapes.OVAL, {
      x: x + cardW / 2 - 0.3, y: startY + 0.2, w: 0.6, h: 0.6,
      fill: { color: C.accent }, line: { color: C.accent },
    });
    s.addText(m.name.charAt(0), {
      x: x + cardW / 2 - 0.3, y: startY + 0.2, w: 0.6, h: 0.6,
      fontSize: 22, color: C.white, fontFace: FONT_JP, bold: true, align: "center", valign: "middle", margin: 0,
    });
    s.addText(m.role, {
      x: x + 0.2, y: startY + 0.9, w: cardW - 0.4, h: 0.3,
      fontSize: 10, color: C.accent, fontFace: FONT_EN, bold: true, charSpacing: 2, align: "center", margin: 0,
    });
    s.addText(m.name, {
      x: x + 0.2, y: startY + 1.15, w: cardW - 0.4, h: 0.3,
      fontSize: 13, color: C.ink, fontFace: FONT_JP, bold: true, align: "center", margin: 0,
    });
    s.addText(m.focus, {
      x: x + 0.2, y: startY + 1.4, w: cardW - 0.4, h: 0.25,
      fontSize: 10, color: C.graphite, fontFace: FONT_JP, align: "center", margin: 0,
    });
  });

  // Support cadence
  s.addShape(pres.shapes.RECTANGLE, {
    x: SAFE, y: 4.5, w: CONTENT_W, h: 1.8,
    fill: { color: C.off }, line: { color: C.light, width: 0.75 },
  });
  s.addText("サポート体制", {
    x: SAFE + 0.3, y: 4.65, w: 4, h: 0.35,
    fontSize: 12, color: C.accent, fontFace: FONT_JP, bold: true, charSpacing: 2, margin: 0,
  });
  const supports = [
    ["週次", "1時間のオペレーション同期会"],
    ["月次", "役員会向けKPIレポート提出"],
    ["四半期", "戦略レビュー / 撤退条件チェック"],
  ];
  supports.forEach((sup, i) => {
    const x = SAFE + 0.3 + i * 4.2;
    s.addText(sup[0], {
      x, y: 5.1, w: 1.0, h: 0.4,
      fontSize: 18, color: C.ink, fontFace: FONT_JP, bold: true, margin: 0,
    });
    s.addText(sup[1], {
      x: x + 0.9, y: 5.1, w: 3.3, h: 0.4,
      fontSize: 11, color: C.graphite, fontFace: FONT_JP, valign: "middle", margin: 0,
    });
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 16 — FAQ
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.white };
  addPageTitle(s, "よくあるご質問", "15 — FAQ");

  const faqs = [
    ["Q1", "競合サービスと比較したときの違いは？", "他社は \"システム提供\" が中心。当社は撤退条件付き運用支援で \"成果\" にコミット。"],
    ["Q2", "途中で解約した場合の費用は？", "トライアル中は追加費用なし。年契約後も6ヶ月時点のROI判定で撤退可能。"],
    ["Q3", "情報セキュリティはどう担保？", "ISMS認証済み。データは国内リージョン保管。NDA締結後に詳細をご案内します。"],
    ["Q4", "経営層への報告フォーマットの自由度は？", "標準テンプレ + 御社カスタマイズに対応。初回1ヶ月で貴社フォーマット化します。"],
  ];

  const startY = 1.85;
  const rowH = 1.15;
  faqs.forEach((f, i) => {
    const y = startY + i * rowH;
    s.addText(f[0], {
      x: SAFE, y, w: 0.7, h: 0.5,
      fontSize: 20, color: C.accent, fontFace: FONT_EN, bold: true, margin: 0,
    });
    s.addText(f[1], {
      x: SAFE + 0.8, y, w: CONTENT_W - 0.8, h: 0.4,
      fontSize: 14, color: C.ink, fontFace: FONT_JP, bold: true, margin: 0,
    });
    s.addText(f[2], {
      x: SAFE + 0.8, y: y + 0.4, w: CONTENT_W - 0.8, h: 0.6,
      fontSize: 12, color: C.graphite, fontFace: FONT_JP, valign: "top", margin: 0,
    });
    if (i < faqs.length - 1) {
      s.addShape(pres.shapes.LINE, {
        x: SAFE, y: y + rowH - 0.1, w: CONTENT_W, h: 0,
        line: { color: C.light, width: 0.5 },
      });
    }
  });

  addFooter(s, n, TOTAL);
}

// ============================================================
// Slide 17 — 次のステップ CTA
// ============================================================
{
  n++;
  const s = pres.addSlide();
  s.background = { color: C.charcoal };

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.12, h: H, fill: { color: C.accent }, line: { color: C.accent },
  });

  s.addText("NEXT STEPS", {
    x: 1.0, y: 1.0, w: 10, h: 0.4,
    fontSize: 12, color: C.accentLight, fontFace: FONT_EN, bold: true, charSpacing: 4, margin: 0,
  });

  s.addText("5/25 のMTGで合意したいこと", {
    x: 1.0, y: 1.5, w: 11.3, h: 0.9,
    fontSize: 38, color: C.white, fontFace: FONT_JP, bold: true, margin: 0,
  });

  const steps = [
    { num: "01", title: "スモールスタート可否のご判断", detail: "3ヶ月100万円のトライアル契約を進めるか" },
    { num: "02", title: "成功基準のすり合わせ", detail: "応募数+50% / 通過率+20% に追加で見たいKPIの確認" },
    { num: "03", title: "キックオフの目標日", detail: "6月初週スタートを想定。社内承認スケジュールの確認" },
  ];

  steps.forEach((stp, i) => {
    const y = 3.0 + i * 0.95;
    s.addText(stp.num, {
      x: 1.0, y, w: 1.0, h: 0.5,
      fontSize: 28, color: C.accentLight, fontFace: FONT_EN, bold: true, margin: 0,
    });
    s.addText(stp.title, {
      x: 2.0, y, w: 10, h: 0.4,
      fontSize: 18, color: C.white, fontFace: FONT_JP, bold: true, margin: 0,
    });
    s.addText(stp.detail, {
      x: 2.0, y: y + 0.4, w: 10, h: 0.4,
      fontSize: 12, color: C.light, fontFace: FONT_JP, margin: 0,
    });
  });

  // Contact
  s.addShape(pres.shapes.LINE, {
    x: 1.0, y: 6.5, w: 11.3, h: 0, line: { color: C.accentLight, width: 1 },
  });
  s.addText("担当: 山田 健太郎（Account Director）", {
    x: 1.0, y: 6.7, w: 8, h: 0.35,
    fontSize: 11, color: C.light, fontFace: FONT_JP, margin: 0,
  });
  s.addText("YOUTRUST", {
    x: W - 2.5, y: 6.7, w: 2, h: 0.35,
    fontSize: 11, color: C.white, fontFace: FONT_EN, bold: true, charSpacing: 6, align: "right", margin: 0,
  });
}

// ============================================================
// Write file
// ============================================================
const out = `output/シンセサイズ株式会社_提案資料_20260514.pptx`;
pres.writeFile({ fileName: out }).then(name => {
  console.log("✅ Generated:", name);
});
