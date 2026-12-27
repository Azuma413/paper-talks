import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-CCa6l-z9.js';

const FAILED_15MIN = {
    categories: ['SuperMimic', 'InstantTrack', 'BlinkMimic', 'XMimic', '∇PO', 'BlinkMimic 2', 'MimicNow'],
    values: [495.8, 196.6, 141.0, 120.2, 27.8, 18.0, 0],
};
const ABLATION = {
    categories: [
        '模擬試験なし',
        'バリアなし',
        '接触後に罰する',
        '対称性は損失で',
        '参照姿勢リセット',
        '候補を一様に選ぶ',
        'MimicNow',
    ],
    values: [18.8, 17.2, 15.6, 1.4, 1.0, 0.4, 0],
};
const SCREENING_TIME = { physics: 314.5, worldModel: 28.9 };
const RECALL = {
    round: ['1 回目', '2 回目', '3 回目', '4 回目', '5 回目'],
    worldModel: [97, 93, 50, 45, 83],
    recent60s: [20, 33, 50, 55, 50],
    cumulative: [27, 20, 0, 0, 0],
};
const GRAD_COSINE = {
    categories: ['接触\n（0 cm 以下）', '0〜1 cm', '1〜5 cm', '5 cm 超'],
    values: [0.272, 0.371, 0.419, 0.6],
};
const TAIL_RETURN = {
    categories: ['全クリップ', '下位 1%', '下位 0.1%', '下位 0.01%'],
    noBarrier: [0.956, 0.776, 0.655, 0.347],
    ours: [0.954, 0.773, 0.702, 0.633],
};
const LEG_DISTANCE_CM = [0, 1, 2, 3, 4, 5, 6, 7];
const LEG_PENALTY = LEG_DISTANCE_CM.map((d) => Math.round(1000 * 0.1 * Math.max(0, 1 - d / 5)) / 1000);
const BODY_PENALTY = LEG_DISTANCE_CM.map((d) => Math.round(1000 * 0.01 * Math.max(0, 1 - d / 1)) / 1000);

const { Arrow,Step: Step$1,Svg,SvgBox,palette } = Object.assign({}, __siteDeck0);
function SeedOverlap() {
    const owner = [0, 3, 1, 4, 2, 2, 0, 4, 1, 3, 3, 1, 0, 2, 4, 1, 4, 2, 3, 0];
    const x0 = 84;
    const cell = 24;
    const row = 50;
    return (jsxRuntimeExports.jsxs(Svg, { w: 572, h: 296, anchor: "seed-map", children: [[0, 1, 2, 3, 4].map((r) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("text", { x: 0, y: 34 + r * row, fontSize: 20, fill: palette.ink, children: `${r + 1} 回目` }), owner.map((o, c) => (jsxRuntimeExports.jsx("rect", { x: x0 + c * cell, y: 12 + r * row, width: cell - 4, height: 30, rx: 4, fill: o === r ? palette.accentMark : palette.soft, stroke: o === r ? palette.accent : palette.line }, c)))] }, r))), jsxRuntimeExports.jsx("text", { x: x0 + 10 * cell, y: 286, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u5931\u6557\u3057\u305F 20 \u672C\u306E\u30AF\u30EA\u30C3\u30D7\uFF08\u6A59 = \u305D\u306E\u56DE\u3067\u5931\u6557\uFF09" })] }));
}
function Overview() {
    return (jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 360, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 130, w: 270, h: 100, label: "\u7269\u7406\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF", sub: "\u52D5\u304B\u3057\u3066\u9077\u79FB\u3092\u96C6\u3081\u308B", anchor: "sim" }), jsxRuntimeExports.jsx(Arrow, { x1: 278, y1: 180, x2: 422, y2: 180 }), jsxRuntimeExports.jsx("text", { x: 350, y: 166, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u9077\u79FB" }), jsxRuntimeExports.jsx(SvgBox, { x: 432, y: 130, w: 280, h: 100, label: "\u30EF\u30FC\u30EB\u30C9\u30E2\u30C7\u30EB f\u03C6", sub: "\u96C6\u3081\u305F\u9077\u79FB\u304B\u3089\u5B66\u7FD2", tone: "blue", anchor: "wm" }), jsxRuntimeExports.jsx(Arrow, { x1: 720, y1: 158, x2: 842, y2: 86, n: 1 }), jsxRuntimeExports.jsx(SvgBox, { x: 852, y: 6, w: 332, h: 100, label: "\u5F79\u5272 1: \u30DD\u30EA\u30B7\u30FC\u306E\u66F4\u65B0", sub: "f\u03C6 \u3092\u56FA\u5B9A\u3057\uFF0C\u03C0\u03B8 \u3092\u66F4\u65B0", n: 1, anchor: "update" }), jsxRuntimeExports.jsxs(Step$1, { as: "g", n: 1, fx: "fade", children: [jsxRuntimeExports.jsx("line", { x1: 852, y1: 46, x2: 135, y2: 46, stroke: palette.navy, strokeWidth: 3 }), jsxRuntimeExports.jsx("text", { x: 490, y: 32, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u66F4\u65B0\u3057\u305F \u03C0\u03B8 \u3067\uFF0C\u307E\u305F\u52D5\u304B\u3059" })] }), jsxRuntimeExports.jsx(Arrow, { x1: 135, y1: 45, x2: 135, y2: 122, n: 1 }), jsxRuntimeExports.jsx(Arrow, { x1: 720, y1: 202, x2: 842, y2: 274, color: palette.accent, n: 2 }), jsxRuntimeExports.jsx(SvgBox, { x: 852, y: 254, w: 332, h: 100, label: "\u5F79\u5272 2: \u5168\u30AF\u30EA\u30C3\u30D7\u306E\u6A21\u64EC\u8A66\u9A13", sub: "\u03C0\u03B8 \u3082 f\u03C6 \u3082\u56FA\u5B9A", tone: "accent", n: 2, anchor: "screen" }), jsxRuntimeExports.jsxs(Step$1, { as: "g", n: 2, fx: "fade", children: [jsxRuntimeExports.jsx("line", { x1: 852, y1: 314, x2: 135, y2: 314, stroke: palette.accent, strokeWidth: 3 }), jsxRuntimeExports.jsx("text", { x: 490, y: 344, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u5371\u306A\u3044\u533A\u9593\u3092\u91CD\u70B9\u7684\u306B\u7DF4\u7FD2" })] }), jsxRuntimeExports.jsx(Arrow, { x1: 135, y1: 315, x2: 135, y2: 238, color: palette.accent, n: 2 })] }));
}
function betaPath(a, b, x0, w, y0, h) {
    const pdf = (x) => Math.pow(x, a - 1) * Math.pow(1 - x, b - 1);
    const xs = Array.from({ length: 99 }, (_, i) => (i + 1) / 100);
    const peak = Math.max(...xs.map(pdf));
    const pts = xs.map((x) => `${(x0 + x * w).toFixed(1)},${(y0 - (pdf(x) / peak) * h).toFixed(1)}`);
    return `M${x0},${y0} L${pts.join(' L')} L${x0 + w},${y0} Z`;
}
function BetaSketch({ n }) {
    const x0 = 60;
    const w = 1060;
    const y0 = 122;
    return (jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 162, n: n, anchor: "beta-sketch", children: [jsxRuntimeExports.jsx("path", { d: betaPath(1.6, 16, x0, w, y0, 100), fill: palette.fillBlue, stroke: palette.blue, strokeWidth: 3, "data-anchor": "beta-false" }), jsxRuntimeExports.jsx("path", { d: betaPath(12, 6, x0, w, y0, 100), fill: palette.fillAccent, stroke: palette.accent, strokeWidth: 3, "data-anchor": "beta-true" }), jsxRuntimeExports.jsx("line", { x1: x0, y1: y0, x2: x0 + w, y2: y0, stroke: palette.ink, strokeWidth: 2 }), jsxRuntimeExports.jsx("text", { x: 230, y: 44, fontSize: 20, fontWeight: 700, fill: palette.blue, children: "\u8EE2\u3070\u306A\u304B\u3063\u305F\u533A\u9593: \u5916\u308C\u308B" }), jsxRuntimeExports.jsx("text", { x: 960, y: 36, fontSize: 20, fontWeight: 700, fill: palette.accent, children: "\u8EE2\u3073\u7D9A\u3051\u308B\u533A\u9593" }), jsxRuntimeExports.jsx("text", { x: 960, y: 64, fontSize: 20, fontWeight: 700, fill: palette.accent, children: "\u5019\u88DC\u306B\u6B8B\u308B" }), jsxRuntimeExports.jsx("text", { x: x0, y: 150, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "0" }), jsxRuntimeExports.jsx("text", { x: x0 + w, y: 150, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "1" }), jsxRuntimeExports.jsx("text", { x: x0 + w / 2, y: 152, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u5F15\u3044\u305F\u8EE2\u5012\u7387\uFF08\u6982\u5FF5\u56F3\uFF0E\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }));
}

const { BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,LineChart,Note,PaperFigure,ProjectVideo,Stack,Stat,Step,SymbolLegend,Table,TwoColumn } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'MimicNow の解説' };
const slides = [
    {
        id: 's01',
        kind: 'cover',
        chapter: '論文解説',
        title: 'MimicNow: 約 13 万本の動きを 15 分の学習で追い切る',
        msg: 'ワールドモデルで失敗を探し，信頼できる範囲で更新する',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Yen-Jen Wang et al. / UC Berkeley, University of Chicago / arXiv:2612.39768" }),
    },
    {
        id: 's02',
        chapter: '背景',
        sec: '既存手法',
        title: '全クリップを追えたのは長く学習したときだけ',
        msg: '15 分に縮めた既存手法には，平均 18 本以上の失敗が残る',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid01", w: 572, h: 330, caption: "\u53C2\u7167\u306E\u52D5\u304D\uFF08\u9752\uFF09\u3092\u8FFD\u3046\u30ED\u30DC\u30C3\u30C8\uFF08MuJoCo\uFF09", anchor: "demo" }), right: jsxRuntimeExports.jsxs(Step, { n: 1, children: [jsxRuntimeExports.jsx(Table, { columns: ['手法', '学習', '失敗'], fontSize: 24, rows: [
                                    ['SuperMimic', 'H100 2 枚で 9.8 時間', '0 本'],
                                    ['BlinkMimic 2', 'RTX 5090 で 15 分', '18.0 本'],
                                    ['SuperMimic', 'RTX 5090 で 15 分', '495.8 本'],
                                ], rowAnchors: { 0: 'row-long', 1: 'row-blink2', 2: 'row-short' } }), jsxRuntimeExports.jsx("div", { style: { height: 16 } }), jsxRuntimeExports.jsx(Note, { children: "129,514 \u30AF\u30EA\u30C3\u30D7\u4E2D\u306E\u5931\u6557\uFF0E15 \u5206\u306F 5 \u56DE\u306E\u5E73\u5747" })] }) }), jsxRuntimeExports.jsx(Callout, { n: 2, title: "\u3053\u306E\u8AD6\u6587\u306E\u554F\u3044", anchor: "question", children: "GPU 1 \u679A\uFF0C15 \u5206\u306E\u307E\u307E\uFF0C\u5931\u6557\u3092 0 \u672C\u306B\u3067\u304D\u308B\u304B\uFF1F" })] })),
    },
    {
        id: 's03',
        chapter: '背景',
        sec: '評価',
        title: '「失敗 0 本」は何を数えた数字か',
        msg: '腰の高さか傾きのずれがしきい値を超えたら，そのクリップは失敗',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "mu", tex: String.raw `\mu_t = \max\big(@1,\ @2\big)`, terms: [
                        { tex: String.raw `\frac{|z_t-\bar z_t|}{0.25\,\mathrm{m}}`, label: '腰の高さのずれ', step: 1 },
                        { tex: String.raw `\frac{|R_{33}-\bar R_{33}|}{0.8}`, label: '腰の傾きのずれ', step: 2 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: 'z_t', label: '腰の高さ' },
                        { tex: 'R_{33}', label: '腰の上向き軸の鉛直成分（直立で 1）' },
                        { tex: String.raw `\bar z_t,\ \bar R_{33}`, label: '参照の動きでの値' },
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 3, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u5931\u6557 0 \u672C\u306F\u300C\u5012\u308C\u305A\u306B\u6700\u5F8C\u307E\u3067\u52D5\u3051\u305F\u300D\u3068\u3044\u3046\u610F\u5473\u3067\uFF0C\u8155\u306E\u5F62\u3084\u6C34\u5E73\u65B9\u5411\u306E\u305A\u308C\u306F\u5165\u3089\u306A\u3044" })] })),
    },
    {
        id: 's04',
        chapter: '背景',
        sec: '課題',
        title: '最後の十数本を消すのが難しい 2 つの理由',
        msg: '失敗するクリップは毎回変わり，ワールドモデルは自己接触で外れる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsxs("p", { className: "text-24", style: { margin: 0 }, children: [jsxRuntimeExports.jsx(Em, { children: "\u7406\u7531 1" }), "\u3000\u5931\u6557\u304C\u5B66\u7FD2\u306E\u305F\u3073\u306B\u5225\u306E\u52D5\u304D\u306B\u51FA\u308B"] }), jsxRuntimeExports.jsx(SeedOverlap, {}), jsxRuntimeExports.jsx(Note, { children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09\uFF0E20 \u672C\u306B\u91CD\u306A\u308A\u304C\u306A\u3044\u3053\u3068\u306F Table II \u306E\u5024" })] }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsxs("p", { className: "text-24", style: { margin: 0 }, children: [jsxRuntimeExports.jsx(Em, { children: "\u7406\u7531 2" }), "\u3000\u30E2\u30C7\u30EB\u306E\u4E2D\u3067\u306F\u8DB3\u304C\u3059\u308A\u629C\u3051\u308B"] }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig4", w: 572, h: 380, crop: [0, 0, 0.652, 0.56], caption: "\u5DE6: \u30EF\u30FC\u30EB\u30C9\u30E2\u30C7\u30EB\uFF0C\u53F3: \u7269\u7406\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF", regions: { 'leg-wm': [0.0, 0.08, 0.3, 0.47], 'leg-sim': [0.33, 0.08, 0.3, 0.47] } })] }) }) })),
    },
    {
        id: 's05',
        chapter: '手法',
        sec: '全体像',
        title: '1 つのワールドモデルを 2 つの役割に使う',
        msg: 'ポリシーを勾配で更新する役割と，失敗しそうな動きを探す役割',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Overview, {}), jsxRuntimeExports.jsx(Note, { children: "\u03C0\u03B8: \u30DD\u30EA\u30B7\u30FC\uFF0E\u6A21\u64EC\u8A66\u9A13\u306F\u8AD6\u6587\u306E World-model screening\uFF0EFig. 2 \u3092\u3082\u3068\u306B\u4F5C\u6210" })] })),
    },
    {
        id: 's06',
        chapter: '手法',
        sec: '模擬試験',
        title: '模擬試験なら全クリップを 29 秒で調べられる',
        msg: 'ポリシーとワールドモデルを固定し，全クリップを並列に動かす',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid20", w: 572, h: 370, from: 0, to: 4.2, caption: "\u8D64\u304C\uFF0C\u5931\u6557\u3057\u305D\u3046\u3068\u5224\u5B9A\u3055\u308C\u305F\u52D5\u304D", anchor: "screen-video" }), right: jsxRuntimeExports.jsxs(Step, { n: 1, children: [jsxRuntimeExports.jsx(BarChart, { w: 572, h: 270, title: "\u5168\u30AF\u30EA\u30C3\u30D7\u3092 1 \u56DE\u8ABF\u3079\u308B\u6642\u9593", unit: " \u79D2", horizontal: true, decimals: 1, yMin: 0, yMax: 400, categories: ['物理シミュレータ', 'ワールドモデル'], series: [{ name: '時間', values: [SCREENING_TIME.physics, SCREENING_TIME.worldModel] }], highlight: "\u30EF\u30FC\u30EB\u30C9\u30E2\u30C7\u30EB", anchors: { 'ワールドモデル': 'bar-wm', '物理シミュレータ': 'bar-sim' } }), jsxRuntimeExports.jsx(Note, { children: "\u7269\u7406\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u306E\u5024\u306F\u8D77\u52D5\u3068\u30B3\u30F3\u30D1\u30A4\u30EB\u3092\u542B\u3080" })] }) }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u6A21\u64EC\u8A66\u9A13\u306F\u5148\u884C\u624B\u6CD5\u306B\u3082\u3042\u308B\uFF0E\u8DB3\u3057\u305F\u306E\u306F\uFF0C\u7269\u7406\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u306E\u6210\u7E3E\u3067\u7D5E\u308A\u76F4\u3059\u6240" })] })),
    },
    {
        id: 's07',
        chapter: '手法',
        sec: '模擬試験',
        title: 'どの区間を危ないとみなすか',
        msg: '転倒の兆しと体のずれを足し，0.6 を超えた区間を候補にする',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "psi", tex: String.raw `\psi_w = @1 + @2`, terms: [
                        { tex: String.raw `\min\big(\max_t \hat\mu_t,\ 1\big)`, label: '転倒の兆し（予測した μ の最大）', step: 1 },
                        { tex: String.raw `\frac{\max_t \hat e_t^{\,\mathrm{body}}}{0.25\,\mathrm{m}}`, label: '体の位置の誤差の最大', step: 2 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: 'w', label: 'ロールアウトの窓（最長 500 フレーム）' },
                        { tex: String.raw `\hat\mu_t`, label: 'ワールドモデルが予測した μ' },
                        { tex: String.raw `\hat e_t^{\,\mathrm{body}}`, label: '体の位置の RMS 誤差（4 ステップごと）' },
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 3, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u8EE2\u5012\u306E\u5146\u3057\u304C\u306A\u304F\u3066\u3082\uFF0C\u4F53\u304C 15 cm \u305A\u308C\u308B\u3060\u3051\u3067\u5019\u88DC\u306B\u5165\u308B" })] })),
    },
    {
        id: 's08',
        chapter: '手法',
        sec: '模擬試験',
        title: '12.6% を選ぶだけで失敗の 97% を拾える',
        msg: 'ただし，本当に失敗するのは候補の約 250 本に 1 本',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.62, gap: 40, left: jsxRuntimeExports.jsx(LineChart, { w: 700, h: 470, title: "\u540C\u3058\u672C\u6570\u3092\u9078\u3093\u3060\u3068\u304D\uFF0C\u62FE\u3048\u305F\u5931\u6557\u306E\u5272\u5408", unit: "%", yMin: 0, yMax: 100, x: RECALL.round, xLabel: "\u6A21\u64EC\u8A66\u9A13\u306E\u56DE\uFF085 \u56DE\u306E\u5B66\u7FD2\u306E\u5408\u8A08\uFF09", series: [
                    { name: '模擬試験', values: RECALL.worldModel, anchor: 'line-wm' },
                    { name: '直近 60 秒', values: RECALL.recent60s, anchor: 'line-recent' },
                    { name: '累積', values: RECALL.cumulative },
                ], highlight: "\u6A21\u64EC\u8A66\u9A13" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Note, { children: "\u300C\u76F4\u8FD1 60 \u79D2\u300D\u3068\u300C\u7D2F\u7A4D\u300D\u306F\uFF0C\u5B66\u7FD2\u4E2D\u306E\u30EA\u30BF\u30FC\u30F3\u304C\u4F4E\u3044\u9806\u306B\u9078\u3076\u65B9\u6CD5" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "97% \u306F 1 \u56DE\u76EE\u306E\u5024\uFF0E\u5931\u6557\u304C 10 \u672C\u524D\u5F8C\u307E\u3067\u6E1B\u308B\u3068\uFF0C\u534A\u5206\u307B\u3069\u53D6\u308A\u3053\u307C\u3059" }), jsxRuntimeExports.jsx(Stat, { n: 2, value: "1 / 250", label: "\u5019\u88DC\u306E\u3046\u3061\u672C\u5F53\u306B\u5931\u6557\u3059\u308B\u5272\u5408", sub: "1 \u56DE\u76EE\uFF0C\u304A\u304A\u3088\u305D\u306E\u5024", tone: "accent", anchor: "precision" })] }) })),
    },
    {
        id: 's09',
        chapter: '手法',
        sec: 'トンプソンサンプリング',
        title: '練習するほど，本当に転ぶ区間に絞られる',
        msg: '転倒率をベータ分布から引き，大きい順に練習へ回す',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "beta", tex: String.raw `\tilde p_b \sim \mathrm{Beta}\big(@1,\ @2\big)`, terms: [
                        { tex: String.raw `F_b+\bar p`, label: '転ぶほど，大きい値を引きやすい', step: 1 },
                        { tex: String.raw `\max(N_b+1-F_b,\,0)+1-\bar p`, label: '転ばないほど，小さい値を引きやすい', step: 2 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: 'F_b,\\ N_b', label: '区間 b で転んだ回数と試した回数（古いものほど減衰）' },
                        { tex: String.raw `\bar p`, label: '候補全体の転倒率' },
                    ] }), jsxRuntimeExports.jsx(BetaSketch, { n: 3 })] })),
    },
    {
        id: 's10',
        chapter: '手法',
        sec: 'リセット',
        title: 'ずれを残したまま，クリップの途中から再開する',
        msg: '参照の姿勢に戻すと，転倒の原因になったずれまで消える',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.59, gap: 36, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig3", w: 680, h: 500, caption: "\u30EA\u30BB\u30C3\u30C8\u65B9\u6CD5\u306E\u6BD4\u8F03\uFF08\u8AD6\u6587\u306E\u6A21\u5F0F\u56F3\uFF09", regions: { 'from-start': [0.03, 0.09, 0.95, 0.23], 'ref-reset': [0.03, 0.37, 0.95, 0.22], carried: [0.03, 0.65, 0.95, 0.22] }, reveal: [{ n: 1, r: [0, 0.345, 1, 0.255] }, { n: 2, r: [0, 0.625, 1, 0.255] }] }), right: jsxRuntimeExports.jsx(Bullets, { size: 24, gap: 30, items: [
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { tone: "blue", children: "\u6700\u521D\u304B\u3089" }), ": \u6BCE\u56DE 7 \u79D2\u3092\u518D\u751F\u3057\u76F4\u3059"] }), anchor: 'b-start' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { tone: "blue", children: "\u53C2\u7167\u306E\u59FF\u52E2\u304B\u3089" }), ": \u305A\u308C\u304C\u6D88\u3048\uFF0C\u5931\u6557\u304C\u518D\u73FE\u3057\u306A\u3044"] }), n: 1, anchor: 'b-ref' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u4FDD\u5B58\u3057\u305F\u72B6\u614B\u304B\u3089" }), "\uFF08Carried-state\uFF09: \u305A\u308C\u304C\u6B8B\u308A\uFF0C\u3059\u3050\u5931\u6557\u3092\u7DF4\u7FD2\u3067\u304D\u308B"] }), n: 2, anchor: 'b-carry' },
                ] }) })),
    },
    {
        id: 's11',
        chapter: '手法',
        sec: '左右の対称性',
        title: '左右を反転した動きにも，必ず反転した行動を返す',
        msg: '2 通りの出力を平均すると，重みによらず左右対称になる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "mirror", tex: String.raw `\pi_\theta(o,g) = \tfrac{1}{2}\Big(@1 + @2\Big)`, terms: [
                        { tex: String.raw `\tilde\pi_\theta(o,g)`, label: 'そのまま入れた出力', step: 1 },
                        { tex: String.raw `\sigma\big(\tilde\pi_\theta(\sigma(o),\sigma(g))\big)`, label: '反転して入れ，出力を反転して戻す', step: 2 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: 'o,\\ g', label: '観測の履歴と参照の動き' },
                        { tex: String.raw `\sigma`, label: '左右を反転する操作' },
                        { tex: String.raw `\tilde\pi_\theta`, label: '元のネットワーク' },
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "accent", anchor: "mirror-result", children: "\u7247\u5074\u306E\u52D5\u304D\u3067\u5B66\u3093\u3060\u3053\u3068\u304C\uFF0C\u53CD\u5BFE\u5074\u306E\u52D5\u304D\u306B\u3082\u305D\u306E\u307E\u307E\u53CD\u6620\u3055\u308C\u308B" })] })),
    },
    {
        id: 's12',
        chapter: '手法',
        sec: 'バリア',
        title: '体が触れる前から，すき間の狭さを罰する',
        msg: '余裕 ε を切ったところから罰が増え，勾配が体を離す向きに働く',
        steps: 3,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "barrier", size: 28, tex: String.raw `c_{\mathcal V}(q)=\sum_{(i,j)} @2\ @1`, terms: [
                            { tex: String.raw `\max\!\Big(0,\,1-\frac{d_{ij}(q)}{\epsilon_{ij}}\Big)`, label: 'すき間が ε を切ると増える', step: 1 },
                            { tex: String.raw `w_{ij}`, label: '部位の組ごとの重み', step: 2 },
                        ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: 'd_{ij}(q)', label: '関節角 q での部位 i と j の距離' },
                            { tex: String.raw `\epsilon_{ij}`, label: '余裕（両足 5 cm，ほかは 1 cm）' },
                        ] }), jsxRuntimeExports.jsx(Equation, { n: 2, size: 28, anchor: "reward-sub", tex: String.raw `\hat r \;\rightarrow\; \hat r - c_{\mathcal V}(\hat q)`, label: "\u60F3\u50CF\u306E\u4E2D\u306E\u5831\u916C\u304B\u3089\u7F70\u3092\u5F15\u304F" })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(LineChart, { n: 2, w: 572, h: 340, title: "\u4E21\u8DB3\u306E\u8DDD\u96E2\u3068\u7F70\u306E\u5927\u304D\u3055\uFF08\u5F0F\u304B\u3089\u8A08\u7B97\uFF09", yMin: 0, yMax: 0.12, yTicks: [0, 0.02, 0.04, 0.06, 0.08, 0.1], decimals: 2, x: LEG_DISTANCE_CM, xLabel: "\u4E21\u8DB3\u306E\u8DDD\u96E2 [cm]", endLabels: false, series: [
                            { name: '5 cm・重み 10 倍', values: LEG_PENALTY, anchor: 'line-leg' },
                            { name: '1 cm・重み 1 倍', values: BODY_PENALTY },
                        ], base: { y: 0.1, label: '1 ステップの報酬の上限' }, highlight: "5 cm\u30FB\u91CD\u307F 10 \u500D", anchor: "penalty-chart" }), jsxRuntimeExports.jsx(Callout, { n: 3, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u4E21\u8DB3\u304C\u89E6\u308C\u308B\u3068\uFF0C\u305D\u306E 1 \u30B9\u30C6\u30C3\u30D7\u306E\u5831\u916C\u304C\u5168\u90E8\u6D88\u3048\u308B\u5F37\u3055" })] }) })),
    },
    {
        id: 's13',
        chapter: '手法',
        sec: 'バリア',
        title: 'なぜ接触の 5 cm 手前で止めるのか',
        msg: 'モデルの勾配は，触れる前からシミュレータの勾配とずれ始める',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 40, left: jsxRuntimeExports.jsx(BarChart, { w: 620, h: 460, title: "\u52FE\u914D\u306E\u5411\u304D\u306E\u4E00\u81F4\uFF08\u30B3\u30B5\u30A4\u30F3\u985E\u4F3C\u5EA6\uFF0C1 \u3067\u5B8C\u5168\u306B\u4E00\u81F4\uFF09", yMin: 0, yMax: 0.8, decimals: 3, categories: GRAD_COSINE.categories, series: [{ name: 'コサイン類似度', values: GRAD_COSINE.values }], highlight: "1\u301C5 cm", anchors: { '1〜5 cm': 'bar-near', '5 cm 超': 'bar-far' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: '横軸は両足のすき間', anchor: 'axis' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u63A5\u89E6\u3057\u3066\u304B\u3089\u7F70\u3059\u308B\u3068\uFF0C\u52FE\u914D\u306F", jsxRuntimeExports.jsx(Em, { children: "\u3082\u3046\u5916\u308C\u3066\u3044\u308B" })] }), n: 1, anchor: 'too-late' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u5916\u308C\u308B\u5834\u6240\u3092\u63A8\u5B9A\u305B\u305A\uFF0C\u30ED\u30DC\u30C3\u30C8\u306E\u5F62\u304B\u3089\u5148\u306B\u6C7A\u3081\u3066\u3044\u308B" }), jsxRuntimeExports.jsx(Note, { children: "8.5 \u5206\u6642\u70B9\u306E\u30DD\u30EA\u30B7\u30FC\uFF0C32 \u30B9\u30C6\u30C3\u30D7\u5148\u307E\u3067\u306E\u52FE\u914D" })] }) })),
    },
    {
        id: 's14',
        chapter: '実験',
        sec: '主な結果',
        title: '15 分の学習を 10 回，すべて失敗 0 本',
        msg: '同じ 15 分の既存手法は，平均 18〜496 本を落とす',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.49, gap: 40, left: jsxRuntimeExports.jsx(BarChart, { w: 560, h: 480, title: "\u5931\u6557\u3057\u305F\u30AF\u30EA\u30C3\u30D7\u6570\uFF08129,514 \u672C\u4E2D\u306E\u5E73\u5747\uFF09", unit: " \u672C", horizontal: true, decimals: 1, yMin: 0, yMax: 600, categories: FAILED_15MIN.categories, series: [{ name: '失敗', values: FAILED_15MIN.values }], highlight: "MimicNow", anchors: { MimicNow: 'bar-ours', 'BlinkMimic 2': 'bar-blink2' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Stat, { n: 1, value: "1 / 78.4", label: "SuperMimic \u306E 0 \u672C\u9054\u6210\u6642\u3068\u6BD4\u3079\u305F GPU \u6642\u9593", sub: "H100 2 \u679A\u3067 9.8 \u6642\u9593 \u2192 RTX 5090 1 \u679A\u3067 15 \u5206", tone: "accent", anchor: "gpu" }), jsxRuntimeExports.jsx(Step, { n: 2, children: jsxRuntimeExports.jsx(Table, { fontSize: 20, columns: ['対象と初期姿勢の補正', 'MimicNow', 'BlinkMimic 2'], rows: [
                                ['全クリップ，補正あり', '0 本', '—'],
                                ['全クリップ，補正なし', '1.1 本', '18.0 本'],
                                ['足の重なりなし，補正なし', '0 本', '17.0 本'],
                            ], align: ['left', 'right', 'right'], highlightRow: 2, rowAnchors: { 0: 'row-init', 1: 'row-noinit', 2: 'row-fair' } }) })] }) })),
    },
    {
        id: 's15',
        chapter: '実験',
        sec: 'アブレーション',
        title: 'どの部品が失敗 0 本に効いているか',
        msg: '模擬試験とバリアは，どちらを外しても平均 17 本以上に増える',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 630, h: 480, title: "1 \u304B\u6240\u3060\u3051\u5909\u3048\u305F\u3068\u304D\u306E\u5931\u6557\uFF08\u5E73\u5747\uFF09", unit: " \u672C", horizontal: true, decimals: 1, yMin: 0, yMax: 24, categories: ABLATION.categories, series: [{ name: '失敗', values: ABLATION.values }], highlight: "MimicNow", anchors: { '模擬試験なし': 'bar-noscreen', 'バリアなし': 'bar-nobarrier', MimicNow: 'bar-ours' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['変えた所', '0 本の回'], rows: [
                            ['対称性は損失で', '5 回中 0 回'],
                            ['参照姿勢リセット', '5 回中 3 回'],
                            ['候補を一様に選ぶ', '5 回中 3 回'],
                            ['MimicNow', '10 回中 10 回'],
                        ], highlightRow: 3, rowAnchors: { 0: 'row-sym', 1: 'row-ref', 2: 'row-uniform', 3: 'row-ours' } }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "5 \u56DE\u4E2D 3 \u56DE\u3068 10 \u56DE\u4E2D 10 \u56DE\u306E\u5DEE\u306F\uFF0C\u540C\u3058\u5B9F\u529B\u3067\u3082 1 \u5272\u307B\u3069\u306E\u78BA\u7387\u3067\u51FA\u308B" })] }) })),
    },
    {
        id: 's16',
        chapter: '実験',
        sec: '下位のクリップ',
        title: '平均リターンではバリアの効果が見えない',
        msg: '差が出るのは，成績が最も悪い 0.01% のクリップ',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.56, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 640, h: 480, title: "\u5E73\u5747\u30EA\u30BF\u30FC\u30F3\uFF081 \u304C\u4E0A\u9650\uFF09", horizontal: true, yMin: 0, yMax: 1.2, yTicks: [0, 0.2, 0.4, 0.6, 0.8, 1], decimals: 3, categories: TAIL_RETURN.categories, series: [
                    { name: 'バリアなし', values: TAIL_RETURN.noBarrier },
                    { name: 'MimicNow', values: TAIL_RETURN.ours },
                ], highlight: "\u4E0B\u4F4D 0.01%", anchors: { '全クリップ': 'bars-all', '下位 0.01%': 'bars-tail' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['バリア', 'なし', 'あり'], rows: [
                            ['自己接触の割合 [%]', '13.75', '0.24'],
                            ['関節位置の誤差，骨盤基準 [mm]', '19.4', '21.4'],
                        ], rowAnchors: { 0: 'row-contact', 1: 'row-mpjpe' } }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u6B21\u306B\u8A66\u3059\u306A\u3089\uFF0CBlinkMimic 2 \u306B\u3053\u306E\u30D0\u30EA\u30A2\u3060\u3051\u3092\u8DB3\u3059" })] }) })),
    },
    {
        id: 's17',
        chapter: '実験',
        sec: '実機',
        title: '15 分のポリシーを追加学習なしで実機に載せる',
        msg: '同じポリシーが，シミュレーションと実機の両方で宙返りする',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid22", w: 572, h: 390, caption: "\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3", anchor: "flip-sim" }), right: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid23", w: 572, h: 390, caption: "\u5B9F\u6A5F\u306E Unitree G1\uFF08\u7B49\u901F\uFF09", anchor: "flip-real" }) }), jsxRuntimeExports.jsx(Note, { n: 1, label: "\u6CE8\u610F", anchor: "real-note", children: "\u5B9F\u6A5F\u306E\u8A66\u884C\u56DE\u6570\u3068\u6210\u529F\u7387\u306F\uFF0C\u8AD6\u6587\u306B\u8A18\u8F09\u304C\u306A\u3044" })] })),
    },
    {
        id: 's18',
        chapter: 'まとめ',
        sec: '要点',
        title: '速いモデルで探し，信頼できる範囲で学ぶ',
        msg: 'GPU 1 枚，15 分の学習で，全クリップの失敗を 0 本にした',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, stepped: true, points: [
                        { title: '失敗を探す', text: 'ワールドモデルで全クリップを調べ，物理シミュレータの成績で絞る', anchor: 'kp-find' },
                        { title: '接触を避ける', text: 'ロボットの形から作った罰で，自己接触の手前に保つ', anchor: 'kp-barrier' },
                        { title: '10 回とも 0 本', text: 'シミュレーションの全クリップで達成．実機でも動作', tone: 'accent', anchor: 'kp-result' },
                    ] }), jsxRuntimeExports.jsx("div", { style: { height: 24 } }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u8457\u8005\u304C\u6319\u3052\u308B\u8AB2\u984C", anchor: "limits", children: "\u610F\u56F3\u3057\u3066\u4F53\u3092\u89E6\u308C\u3055\u305B\u308B\u52D5\u304D\uFF0C\u5916\u306E\u7269\u4F53\uFF0C\u4E0D\u6574\u5730\u3078\u306E\u62E1\u5F35" })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
