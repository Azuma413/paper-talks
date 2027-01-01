import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-AWwKHHJj.js';

const LATENCY = [
    { gpu: 'B200（FP4）', ms: 58.1, anchor: 'lat-b200' },
    { gpu: 'H200（FP8）', ms: 80.5, anchor: 'lat-h200' },
    { gpu: 'RTX PRO 6000（FP4）', ms: 107.9, anchor: 'lat-rtx' },
];
const PERIOD_MS = 166.7;
const ROBOCURVE = [
    { name: 'Ora', min: 0.54, score: 53.5 },
    { name: 'MolmoAct2', min: 0.8, score: 19.5 },
    { name: 'GR00T N1.7', min: 0.9, score: 9.5 },
    { name: 'Dream-1', min: 1.5, score: 59.5 },
    { name: 'GPT-6.2 Astra', min: 2.7, score: 65.7 },
    { name: 'Astra（Codex）', min: 5.6, score: 97.3 },
    { name: 'Gemini 4 Carbon', min: 32.1, score: 54.5 },
];
const ROBOCURVE_TASKS = {
    names: ['Stack Bowls', 'Store In Safe', 'Sort Objects', 'Pack and Pour', 'Cap Pen', 'Stand Up Bottles'],
    values: [96.3, 93.8, 54.2, 27.0, 25.8, 24.3],
};
const EMBER = {
    names: ['Ora\n（3.1 分）', 'Astra 6.3\n（16.9 分）'],
    subtask: [44.7, 77.2],
    full: [10.8, 52.7],
};
const ABC = {
    names: ['器用さ', 'グラウン\nディング', '記号・\n長い手順', '数と記憶', '全体'],
    pre: [41.0, 70.0, 48.2, 39.2, 45.3],
    post: [56.5, 87.5, 78.6, 83.3, 72.6],
};
const VLM = {
    names: ['9 個の平均', 'MMMU', 'OCRBench', 'RoboSpatial'],
    base: [70.3, 47.2, 88.6, 61.1],
    ora: [65.5, 51.9, 79.0, 41.7],
};
const MU = 30;
const C = 4;
const MU_X = [0, 0.1, 0.2, 0.3, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 3.5, 4];
const MU_Y = MU_X.map((y) => (C * Math.log(1 + (MU * y) / C)) / Math.log(1 + MU));

const { Arrow,BarChart,Callout,Em,Equation,EquationBreakdown,KeyPoints,LineChart,Note,PaperFigure,Pipeline,ProjectVideo,Row,Stack,Stat,Step,Svg,SvgBox,SymbolLegend,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'Ora（リアルタイム・ロングコンテキストのロボット基盤モデル）の解説' };
function Label({ x, y, children, size = 20, anchor = 'start', bold = false, color = palette.ink }) {
    return (jsxRuntimeExports.jsx("text", { x: x, y: y, fontSize: size, textAnchor: anchor, fontWeight: bold ? 700 : 400, fill: color, children: children }));
}
function Cell({ x, y, w, h = 56, label, fill, dashed = false }) {
    return (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("rect", { x: x, y: y, width: w, height: h, rx: 8, fill: fill, stroke: palette.navy, strokeWidth: 2, strokeDasharray: dashed ? '6 5' : undefined }), jsxRuntimeExports.jsx("text", { x: x + w / 2, y: y + h / 2 + 7, fontSize: 20, textAnchor: "middle", fill: palette.ink, children: label })] }));
}
const SC = { x0: 70, x1: 620, y0: 330, y1: 30, min: 0.4, max: 50 };
const sx = (m) => SC.x0 + ((Math.log10(m) - Math.log10(SC.min)) / (Math.log10(SC.max) - Math.log10(SC.min))) * (SC.x1 - SC.x0);
const sy = (s) => SC.y0 - (s / 105) * (SC.y0 - SC.y1);
const LABEL_POS = {
    Ora: [0, -18, 'middle'],
    MolmoAct2: [14, 2, 'start'],
    'GR00T N1.7': [14, 12, 'start'],
    'Dream-1': [0, -16, 'middle'],
    'GPT-6.2 Astra': [14, 2, 'start'],
    'Astra（Codex）': [14, 18, 'start'],
    'Gemini 4 Carbon': [30, -16, 'end'],
};
const LX = 222;
const lw = (ms) => (ms / 180) * 400;
const slides = [
    {
        id: 's01',
        kind: 'cover',
        chapter: '論文解説',
        title: 'Ora：リーズニング（reasoning）の文と動きを 1 本のトークン列で出すロボット基盤モデル',
        msg: '9B の VLM が，専用のヘッドなしで両腕をリアルタイムに動かす',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Haoru Xue \u307B\u304B\uFF0C2026 \u5E74 12 \u6708\uFF08arXiv:2612.49210\uFF09" }),
    },
    {
        id: 's02',
        chapter: '導入',
        sec: '実機のデモ',
        title: '人の動画を見せるだけで，同じ順に重ねる',
        msg: 'プロンプトに入れるのは，動画と「follow the demo」の一文だけ',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 32, justify: "between", children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid03", w: 572, h: 400, caption: "\u30D7\u30ED\u30F3\u30D7\u30C8\u306B\u5165\u308C\u308B\u4EBA\u306E\u52D5\u753B", anchor: "human" }), jsxRuntimeExports.jsx(Step, { n: 1, fx: "fade", children: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid05", w: 572, h: 400, caption: "\u7D9A\u304D\u3092\u5B9F\u884C\u3059\u308B Ora\uFF08\u5B9F\u6A5F\uFF09", anchor: "robot" }) })] }), jsxRuntimeExports.jsx(Note, { n: 1, anchor: "nopair", children: "\u4EBA\u306E\u52D5\u753B\u3068\u30ED\u30DC\u30C3\u30C8\u306E\u52D5\u304D\u3092\u7D44\u306B\u3057\u305F\u30C7\u30FC\u30BF\u306F\uFF0C\u96C6\u3081\u3066\u3044\u306A\u3044" })] })),
    },
    {
        id: 's03',
        chapter: '背景',
        sec: '2 つの流れ',
        title: '速い VLA と，よく考えるエージェント',
        msg: 'Ora は，考える役と動かす役を 1 つの VLM にまとめる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 416, children: [jsxRuntimeExports.jsxs("g", { "data-anchor": "lane-vla", children: [jsxRuntimeExports.jsx(Label, { x: 0, y: 56, size: 24, bold: true, children: "VLA\u30FBWAM" }), jsxRuntimeExports.jsx(SvgBox, { x: 180, y: 6, w: 170, h: 84, label: "\u753B\u50CF\u30FB\u6307\u793A" }), jsxRuntimeExports.jsx(Arrow, { x1: 356, y1: 48, x2: 404, y2: 48 }), jsxRuntimeExports.jsx(SvgBox, { x: 410, y: 6, w: 210, h: 84, label: "VLM \u306A\u3069" }), jsxRuntimeExports.jsx(Arrow, { x1: 626, y1: 48, x2: 674, y2: 48 }), jsxRuntimeExports.jsx(SvgBox, { x: 680, y: 6, w: 220, h: 84, label: "\u30A2\u30AF\u30B7\u30E7\u30F3\u5C02\u7528", sub: "\u306E\u30D8\u30C3\u30C9", anchor: "vla-head" }), jsxRuntimeExports.jsx(Label, { x: 926, y: 42, size: 22, children: "\u901F\u3044\u304C\uFF0C\u5143\u306E\u30E2\u30C7\u30EB" }), jsxRuntimeExports.jsx(Label, { x: 926, y: 74, size: 22, children: "\u306E\u6C4E\u5316\u6027\u80FD\u3092\u4FDD\u3061\u306B\u304F\u3044" })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, anchor: "lane-agent", children: [jsxRuntimeExports.jsx(Label, { x: 0, y: 184, size: 24, bold: true, children: "VLM" }), jsxRuntimeExports.jsx(Label, { x: 0, y: 214, size: 24, bold: true, children: "\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8" }), jsxRuntimeExports.jsx(SvgBox, { x: 180, y: 146, w: 170, h: 84, label: "\u753B\u50CF\u30FB\u6307\u793A", n: 1 }), jsxRuntimeExports.jsx(Arrow, { x1: 356, y1: 188, x2: 404, y2: 188, n: 1 }), jsxRuntimeExports.jsx(SvgBox, { x: 410, y: 146, w: 210, h: 84, label: "VLM", n: 1 }), jsxRuntimeExports.jsx(Arrow, { x1: 626, y1: 188, x2: 674, y2: 188, n: 1 }), jsxRuntimeExports.jsx(SvgBox, { x: 680, y: 146, w: 220, h: 84, label: "\u30C4\u30FC\u30EB\u30FB\u30B3\u30FC\u30C9", n: 1 }), jsxRuntimeExports.jsx(Label, { x: 926, y: 182, size: 22, children: "\u6C4E\u5316\u3059\u308B\u304C\uFF0C\u9AD8\u983B\u5EA6\u3067" }), jsxRuntimeExports.jsx(Label, { x: 926, y: 214, size: 22, children: "\u5668\u7528\u306B\u52D5\u304F\u306E\u306F\u82E6\u624B" })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, anchor: "lane-ora", children: [jsxRuntimeExports.jsx(Label, { x: 0, y: 346, size: 28, bold: true, color: palette.accent, children: "Ora" }), jsxRuntimeExports.jsx(SvgBox, { x: 180, y: 286, w: 170, h: 94, label: "\u753B\u50CF\u30FB\u6307\u793A", sub: "\uFF0B\u3053\u308C\u307E\u3067\u5168\u90E8", n: 2 }), jsxRuntimeExports.jsx(Arrow, { x1: 356, y1: 333, x2: 404, y2: 333, n: 2 }), jsxRuntimeExports.jsx(SvgBox, { x: 410, y: 286, w: 490, h: 94, label: "1 \u3064\u306E VLM\uFF08Qwen3.5-9B\uFF09", sub: "\u6587\u3082\u30A2\u30AF\u30B7\u30E7\u30F3\u3082\u30C8\u30FC\u30AF\u30F3\u3068\u3057\u3066\u51FA\u3059", tone: "accent", n: 2 }), jsxRuntimeExports.jsx(Label, { x: 926, y: 327, size: 22, children: "\u30D7\u30E9\u30F3\u30CA\u30FC\u3082\u5C02\u7528\u306E" }), jsxRuntimeExports.jsx(Label, { x: 926, y: 359, size: 22, children: "\u30D8\u30C3\u30C9\u3082\u6301\u305F\u306A\u3044" })] }), jsxRuntimeExports.jsx(Label, { x: 1184, y: 411, size: 18, anchor: "end", children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }) })),
    },
    {
        id: 's04',
        chapter: '背景',
        sec: 'コンテキスト',
        title: '1 エピソードを 1 本のトークン列にする',
        msg: '見たこと，考えたこと，動いたことが，同じ列に並んで残る',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 84, anchor: "reset", children: [jsxRuntimeExports.jsx(Label, { x: 0, y: 36, size: 22, bold: true, children: "\u591A\u304F\u306E VLA" }), jsxRuntimeExports.jsx(Label, { x: 0, y: 66, size: 20, children: "\u6BCE\u56DE\u30EA\u30BB\u30C3\u30C8" }), [0, 1, 2].map((i) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx(Cell, { x: 170 + i * 345, y: 14, w: 150, label: "\u89B3\u6E2C\uFF0B\u6307\u793A", fill: palette.fillBlue }), jsxRuntimeExports.jsx(Cell, { x: 326 + i * 345, y: 14, w: 130, label: "\u30A2\u30AF\u30B7\u30E7\u30F3", fill: palette.fillAccent }), i < 2 ? jsxRuntimeExports.jsx("line", { x1: 485 + i * 345, x2: 485 + i * 345, y1: 2, y2: 82, stroke: palette.navy, strokeWidth: 3, strokeDasharray: "6 6" }) : null] }, i)))] }), jsxRuntimeExports.jsx(PaperFigure, { n: 1, fig: "fig2", w: 1160, h: 338, crop: [0.02, 0.113, 0.962, 0.336], align: "center", caption: "Ora \u306E\u30C8\u30FC\u30AF\u30F3\u5217\uFF08\u300Cspell agi\u300D\u306E\u6700\u521D\u306E\u90E8\u5206\uFF09", regions: {
                        plan: [0.158, 0.312, 0.24, 0.096], bbox: [0.163, 0.252, 0.66, 0.032],
                        acts: [0.572, 0.32, 0.085, 0.032], stream: [0.025, 0.3, 0.8, 0.148],
                    } })] })),
    },
    {
        id: 's05',
        chapter: '手法',
        sec: '全体像',
        title: '1 ステップで，文かアクションのどちらかを出す',
        msg: '6 Hz で判断し，5 フレーム分の動きを 30 Hz で実行する',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 410, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 150, w: 180, h: 110, label: "\u89B3\u6E2C", sub: "\u753B\u50CF\u30FB\u624B\u5148\u306E\u72B6\u614B", anchor: "obs" }), jsxRuntimeExports.jsx(Arrow, { x1: 188, y1: 205, x2: 232, y2: 205 }), jsxRuntimeExports.jsx(SvgBox, { x: 240, y: 140, w: 190, h: 130, label: "Ora", sub: "6 Hz \u3067 1 \u56DE", tone: "blue", anchor: "ora" }), jsxRuntimeExports.jsx(Arrow, { x1: 438, y1: 180, x2: 492, y2: 105, n: 1 }), jsxRuntimeExports.jsx(Arrow, { x1: 438, y1: 230, x2: 492, y2: 295, n: 1 }), jsxRuntimeExports.jsx(SvgBox, { x: 500, y: 40, w: 240, h: 104, label: "\u30EA\u30FC\u30BA\u30CB\u30F3\u30B0\u306E\u6587", sub: "\u8A08\u753B\u30FB\u78BA\u8A8D\u30FB\u8FD4\u4E8B", n: 1, anchor: "think" }), jsxRuntimeExports.jsx(SvgBox, { x: 500, y: 250, w: 240, h: 104, label: "\u30A2\u30AF\u30B7\u30E7\u30F3\u30C8\u30FC\u30AF\u30F3", sub: "\u3044\u3064\u3082 5 \u500B", tone: "accent", n: 1, anchor: "act" }), jsxRuntimeExports.jsx(Arrow, { x1: 748, y1: 302, x2: 790, y2: 302, n: 2 }), jsxRuntimeExports.jsx(SvgBox, { x: 798, y: 250, w: 170, h: 104, label: "\u30C7\u30B3\u30FC\u30C0\u30FC", sub: "FSQ\uFF0C\u56FA\u5B9A", n: 2, anchor: "decoder" }), jsxRuntimeExports.jsx(Arrow, { x1: 976, y1: 302, x2: 1012, y2: 302, n: 2 }), jsxRuntimeExports.jsx(SvgBox, { x: 1018, y: 250, w: 166, h: 104, label: "\u4E21\u8155\u306E\u52D5\u304D", sub: "5 \u30D5\u30EC\u30FC\u30E0", n: 2, anchor: "motion" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, anchor: "append", children: [jsxRuntimeExports.jsx("path", { d: "M 620 360 L 620 396 L 90 396 L 90 276", fill: "none", stroke: palette.navy, strokeWidth: 3, strokeDasharray: "8 7" }), jsxRuntimeExports.jsx("path", { d: "M 82 282 L 90 266 L 98 282 Z", fill: palette.navy }), jsxRuntimeExports.jsx(Label, { x: 350, y: 384, anchor: "middle", children: "\u51FA\u3057\u305F\u30C8\u30FC\u30AF\u30F3\u3082\uFF0C\u540C\u3058\u5217\u306E\u5F8C\u308D\u306B\u52A0\u308F\u308B" })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx(Label, { x: 768, y: 88, size: 20, children: "\u6587\u306E\u30B9\u30C6\u30C3\u30D7\u3067\u306F\u52D5\u304D\u3092\u51FA\u3055\u305A\uFF0C" }), jsxRuntimeExports.jsx(Label, { x: 768, y: 116, size: 20, children: "\u6B21\u306E\u30B9\u30C6\u30C3\u30D7\u3067\u7D9A\u304D\u3092\u51FA\u3059" })] }), jsxRuntimeExports.jsx(Label, { x: 1184, y: 403, size: 18, anchor: "end", children: "\u8AD6\u6587 Fig. 8 \u3092\u3082\u3068\u306B\u4F5C\u6210\u3057\u305F\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }) })),
    },
    {
        id: 's06',
        chapter: '手法',
        sec: '最初の 1 トークン',
        title: '考えるか動くかを，最初の 1 トークンで決める',
        msg: '切り替えの規則を作らず，次のトークンの予測として学習する',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, left: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: 'h_k', label: 'ステップ k までの全トークン' },
                            { tex: 'y_{k,1}', label: 'ステップ k の最初の出力トークン' },
                            { tex: String.raw `\mathcal{A}`, label: '4,096 個のアクショントークン' },
                        ] }), jsxRuntimeExports.jsx(Equation, { n: 1, size: 26, anchor: "eq-act", label: "\u52D5\u304F\u78BA\u7387\uFF1A\u30A2\u30AF\u30B7\u30E7\u30F3\u30C8\u30FC\u30AF\u30F3\u306E\u78BA\u7387\u306E\u5408\u8A08", tex: String.raw `p_\theta(\mathsf{act}\mid h_k)=\sum_{v\in\mathcal{A}} p_\theta(y_{k,1}=v\mid h_k)` }), jsxRuntimeExports.jsx(Equation, { n: 2, size: 26, anchor: "eq-think", label: "\u8003\u3048\u308B\u78BA\u7387\uFF1A<think> \u304C\u51FA\u308B\u78BA\u7387", tex: String.raw `p_\theta(\mathsf{think}\mid h_k)=p_\theta(y_{k,1}=\texttt{<think>}\mid h_k)` })] }), right: jsxRuntimeExports.jsx(Stack, { gap: 16, children: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid23", w: 572, h: 392, caption: "\u7A7A\u632F\u308A\u306B\u6C17\u3065\u3044\u3066\uFF0C\u3064\u304B\u307F\u76F4\u3059\uFF08\u5B9F\u6A5F\uFF09", anchor: "retry" }) }) })),
    },
    {
        id: 's07',
        chapter: '手法',
        sec: 'アクションのコーデック',
        title: '5 個のトークンで，小さな動きを正確に出す',
        msg: '量子化の前に 0 の近くを引き伸ばし，小さな動きの誤差を減らす',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 36, align: "start", children: [jsxRuntimeExports.jsxs(Stack, { gap: 16, style: { width: 610 }, children: [jsxRuntimeExports.jsxs(Svg, { w: 610, h: 100, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 6, w: 260, h: 88, label: "5 \u30D5\u30EC\u30FC\u30E0 \u00D7 20 \u6B21\u5143", sub: "100 \u500B\u306E\u6570", anchor: "nums" }), jsxRuntimeExports.jsx(Arrow, { x1: 270, y1: 50, x2: 338, y2: 50 }), jsxRuntimeExports.jsx(SvgBox, { x: 346, y: 6, w: 264, h: 88, label: "5 \u30C8\u30FC\u30AF\u30F3 \u00D7 12 bit", sub: "60 bit", tone: "accent", anchor: "bits" })] }), jsxRuntimeExports.jsx(Equation, { n: 1, size: 28, anchor: "mulaw", label: "y\uFF1A\u6B63\u898F\u5316\u3057\u305F\u52D5\u304D\uFF0C\u03BC = 30\uFF1A\u4F38\u3070\u3059\u5F37\u3055\uFF0Cc = 4\uFF1A\u4E0A\u9650", tex: String.raw `F_\mu(y)=\operatorname{sign}(y)\;c\;\frac{\ln(1+\htmlData{anchor=mu}{\mu}\,|y|/c)}{\ln(1+\mu)}` })] }), jsxRuntimeExports.jsx(LineChart, { n: 1, w: 520, h: 290, title: "\u5F0F\u304B\u3089\u8A08\u7B97\u3057\u305F\u5909\u63DB\u306E\u5F62", anchor: "curve", x: MU_X, xLabel: "\u6B63\u898F\u5316\u3057\u305F\u52D5\u304D y", yMin: 0, yMax: 4, yTicks: [0, 2, 4], xTicks: [0, 1, 2, 3, 4], decimals: 0, endLabels: false, series: [{ name: 'μ-law', values: MU_Y }, { name: '変換なし', values: MU_X }], highlight: "\u03BC-law" })] }), jsxRuntimeExports.jsx(Table, { n: 2, columns: ['コーデック', '1 cm 未満の誤差', '8 cm 超の誤差', '止めた腕のドリフト'], rows: [['最初の版（MSE，変換なし）', '3.21 mm', '11.5 mm', '4.65 mm/s'], ['Ora（L1，μ-law，実機データ）', '1.31 mm', '13.7 mm', '1.04 mm/s']], highlightRow: 1, rowAnchors: { 1: 'codec-ora' }, fontSize: 22 })] })),
    },
    {
        id: 's08',
        chapter: '手法',
        sec: 'KV キャッシュ',
        title: 'ふだんのステップは，KV キャッシュから消す',
        msg: '学習のマスクと推論の消し方を同じにして，長いエピソードを扱う',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "mask", size: 30, tex: String.raw `M(q,\kappa)=[\kappa\le q]\;\wedge\;\big(@1\;\vee\;@2\big)`, terms: [
                        { tex: String.raw `[\mathrm{step}(\kappa)=\mathrm{step}(q)]`, label: '同じステップの中は見てよい', step: 1 },
                        { tex: String.raw `[\kappa\ \text{persistent}]`, label: 'persistent の印が付いたトークンは，いつでも見てよい', step: 2 },
                    ] }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 176, children: [jsxRuntimeExports.jsxs("g", { "data-anchor": "keep", children: [jsxRuntimeExports.jsx(Cell, { x: 0, y: 20, w: 120, label: "\u6307\u793A", fill: palette.fillBlue }), jsxRuntimeExports.jsx(Cell, { x: 140, y: 20, w: 110, label: "\u89B3\u6E2C", fill: palette.fillBlue }), jsxRuntimeExports.jsx(Cell, { x: 256, y: 20, w: 170, label: "\u30EA\u30FC\u30BA\u30CB\u30F3\u30B0\u306E\u6587", fill: palette.fillBlue })] }), jsxRuntimeExports.jsxs("g", { "data-anchor": "evict", children: [jsxRuntimeExports.jsx(Cell, { x: 456, y: 20, w: 100, label: "\u89B3\u6E2C", fill: palette.white, dashed: true }), jsxRuntimeExports.jsx(Cell, { x: 562, y: 20, w: 120, label: "\u30A2\u30AF\u30B7\u30E7\u30F3", fill: palette.white, dashed: true }), jsxRuntimeExports.jsx(Cell, { x: 702, y: 20, w: 100, label: "\u89B3\u6E2C", fill: palette.white, dashed: true }), jsxRuntimeExports.jsx(Cell, { x: 808, y: 20, w: 120, label: "\u30A2\u30AF\u30B7\u30E7\u30F3", fill: palette.white, dashed: true })] }), jsxRuntimeExports.jsxs("g", { "data-anchor": "now", children: [jsxRuntimeExports.jsx(Cell, { x: 958, y: 20, w: 100, label: "\u89B3\u6E2C", fill: palette.fillAccent }), jsxRuntimeExports.jsx(Cell, { x: 1064, y: 20, w: 120, label: "\u30A2\u30AF\u30B7\u30E7\u30F3", fill: palette.fillAccent })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx("line", { x1: 958, x2: 1184, y1: 92, y2: 92, stroke: palette.accent, strokeWidth: 4 }), jsxRuntimeExports.jsx(Label, { x: 1071, y: 122, anchor: "middle", bold: true, children: "\u4ECA\u306E\u30B9\u30C6\u30C3\u30D7" })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, children: [jsxRuntimeExports.jsx("line", { x1: 0, x2: 426, y1: 92, y2: 92, stroke: palette.blue, strokeWidth: 4 }), jsxRuntimeExports.jsx(Label, { x: 213, y: 122, anchor: "middle", bold: true, children: "persistent\uFF1A\u6B63\u78BA\u306B\u6B8B\u3059" }), jsxRuntimeExports.jsx("line", { x1: 456, x2: 928, y1: 92, y2: 92, stroke: palette.navy, strokeWidth: 3, strokeDasharray: "6 5" }), jsxRuntimeExports.jsx(Label, { x: 692, y: 122, anchor: "middle", bold: true, children: "\u3075\u3060\u3093\u306E\u30B9\u30C6\u30C3\u30D7\uFF1A\u30AD\u30E3\u30C3\u30B7\u30E5\u304B\u3089\u6D88\u3059" }), jsxRuntimeExports.jsx(Label, { x: 692, y: 152, anchor: "middle", children: "\u30EA\u30CB\u30A2\u30A2\u30C6\u30F3\u30B7\u30E7\u30F3\uFF08GDN\uFF09\u306E\u72B6\u614B\u306B\u8981\u7D04\u304C\u6B8B\u308B" })] })] }), jsxRuntimeExports.jsx(Note, { label: "\u8A18\u53F7", children: "q\uFF1A\u898B\u308B\u5074\uFF08\u30AF\u30A8\u30EA\uFF09\uFF0C\u03BA\uFF1A\u898B\u3089\u308C\u308B\u5074\uFF08\u30AD\u30FC\uFF09\uFF0C\u03BA \u2264 q\uFF1A\u672A\u6765\u306F\u898B\u306A\u3044" })] })),
    },
    {
        id: 's09',
        chapter: '手法',
        sec: '記憶',
        title: '1 分以上前に見た引き出しを思い出す',
        msg: '考えたときの観測は，正確なまま列に残っている',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig3", w: 1184, h: 256, crop: [0.02, 0.43, 0.962, 0.262], align: "center", caption: "\u7BB1\u3092\u63A2\u3059\u9014\u4E2D\u3067\u898B\u305F\u30DD\u30C6\u30C8\u3092\uFF0C82 \u79D2\u306E\u6642\u70B9\u3067\u983C\u307E\u308C\u308B\uFF08\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\uFF09", regions: { seen: [0.025, 0.47, 0.152, 0.215], recall: [0.362, 0.47, 0.277, 0.215], reopen: [0.67, 0.47, 0.31, 0.215] }, reveal: [{ n: 1, r: [0.332, 0.43, 0.65, 0.262] }] }), jsxRuntimeExports.jsx(KeyPoints, { columns: 2, numbered: false, points: [
                        { title: '正確に残る（KV キャッシュ）', text: '指示，リーズニングの文，そのきっかけの観測', n: 2, tone: 'accent', anchor: 'exact' },
                        { title: '要約だけが残る（GDN の状態）', text: 'ふだんのステップの観測とアクション', n: 2, anchor: 'lossy' },
                    ] })] })),
    },
    {
        id: 's10',
        chapter: '手法',
        sec: 'リアルタイム推論',
        title: '動いている間に，次の計算を済ませる',
        msg: '測った 3 種類の GPU で，遅延の中央値は 166.7 ms の周期に収まる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 28, align: "start", children: [jsxRuntimeExports.jsxs(Svg, { w: 624, h: 330, children: [jsxRuntimeExports.jsx(Label, { x: 0, y: 24, size: 22, bold: true, children: "\u30A2\u30AF\u30B7\u30E7\u30F3\u304C\u5C4A\u304F\u307E\u3067\u306E\u9045\u5EF6\uFF08\u4E2D\u592E\u5024\uFF09" }), LATENCY.map((d, i) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx(Label, { x: 212, y: 88 + i * 76, anchor: "end", children: d.gpu }), jsxRuntimeExports.jsx("rect", { "data-anchor": d.anchor, x: LX, y: 58 + i * 76, width: lw(d.ms), height: 46, rx: 4, fill: palette.blue }), jsxRuntimeExports.jsx("text", { x: LX + 10, y: 88 + i * 76, fontSize: 20, fontWeight: 700, fill: palette.white, children: `${d.ms} ms` }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx("rect", { x: LX + lw(d.ms), y: 58 + i * 76, width: lw(PERIOD_MS - d.ms), height: 46, fill: palette.fillAccent, stroke: palette.accent, strokeWidth: 2, strokeDasharray: "6 5" }), i === 0 ? jsxRuntimeExports.jsx(Label, { x: LX + lw(d.ms) + 14, y: 88 + i * 76, children: "\u6587\u306B\u4F7F\u3048\u308B\u6B8B\u308A" }) : null] })] }, d.gpu))), jsxRuntimeExports.jsx("line", { x1: LX + lw(PERIOD_MS), x2: LX + lw(PERIOD_MS), y1: 44, y2: 278, stroke: palette.accent, strokeWidth: 4 }), jsxRuntimeExports.jsx("g", { "data-anchor": "deadline", children: jsxRuntimeExports.jsx(Label, { x: LX + lw(PERIOD_MS), y: 306, anchor: "middle", bold: true, color: palette.accent, children: "1 \u5468\u671F 166.7 ms" }) })] }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid15", w: 532, h: 346, caption: "\u52D5\u304F\u30B3\u30F3\u30D9\u30A2\u304B\u3089\u306E\u4ED5\u5206\u3051\uFF08\u5B9F\u6A5F\uFF09", anchor: "conveyor" })] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "budget", children: "\u52D5\u304D\u3092\u6B62\u3081\u305A\u306B\u66F8\u3051\u308B\u6587\u306F\uFF0CH200 \u3067\u7D04 67 \u30C8\u30FC\u30AF\u30F3\uFF0CRTX PRO 6000 \u3067\u7D04 27 \u30C8\u30FC\u30AF\u30F3\u307E\u3067" })] })),
    },
    {
        id: 's11',
        chapter: '学習',
        sec: 'Agentic DAgger',
        title: '失敗を，VLM が言葉で直して学習データに加える',
        msg: '復帰の動きは Ora が自分で出すので，on-policy のデータになる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Pipeline, { height: 132, steps: [
                        { label: 'ロールアウト', sub: 'Ora が自分で動く', anchor: 'roll' },
                        { label: '巻き戻して指示', sub: 'VLM が文を挿入', tone: 'blue', n: 1, anchor: 'steer' },
                        { label: '自分で復帰', sub: '動きはすべて Ora', tone: 'accent', n: 2, anchor: 'recover' },
                        { label: '学習データに加える', sub: '指示を Ora の考えに', n: 2, anchor: 'relabel' },
                    ] }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig6", w: 1184, h: 320, crop: [0.04, 0.518, 0.955, 0.235], align: "center", caption: "\u50BE\u3044\u305F A \u3092\uFF0C\u673A\u306B\u5F53\u3066\u3066\u8D77\u3053\u3059\uFF08\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\uFF09", regions: { tilted: [0.06, 0.594, 0.177, 0.132], words: [0.292, 0.682, 0.087, 0.022], fixed: [0.604, 0.59, 0.37, 0.14] }, reveal: [{ n: 1, r: [0.24, 0.57, 0.14, 0.18] }, { n: 2, r: [0.38, 0.56, 0.62, 0.19] }, { n: 2, r: [0.322, 0.59, 0.06, 0.085] }] })] })),
    },
    {
        id: 's12',
        chapter: '学習',
        sec: 'RL',
        title: '文とアクションを，同じ報酬で学習する',
        msg: 'アクションもトークンなので，LLM の RL をそのまま使える',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "adv", size: 32, tex: String.raw `A_i \;=\; @1 \;-\; @2`, terms: [
                        { tex: 'r_i', label: 'エピソード i の最後に 1 回だけ出る報酬（0〜1，部分点あり）', step: 0 },
                        { tex: String.raw `\frac{1}{16}\sum_{j=1}^{16} r_j`, label: '同じ場面から始めた 16 エピソードの平均', step: 1 },
                    ] }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 164, n: 2, children: [jsxRuntimeExports.jsx(Cell, { x: 0, y: 70, w: 120, label: "\u89B3\u6E2C", fill: palette.white, dashed: true }), jsxRuntimeExports.jsx("g", { "data-anchor": "tok-think", children: jsxRuntimeExports.jsx(Cell, { x: 140, y: 70, w: 130, label: "<think>", fill: palette.fillAccent }) }), jsxRuntimeExports.jsx("g", { "data-anchor": "tok-text", children: jsxRuntimeExports.jsx(Cell, { x: 276, y: 70, w: 220, label: "\u30EA\u30FC\u30BA\u30CB\u30F3\u30B0\u306E\u6587", fill: palette.fillAccent }) }), jsxRuntimeExports.jsx(Cell, { x: 516, y: 70, w: 120, label: "\u89B3\u6E2C", fill: palette.white, dashed: true }), jsxRuntimeExports.jsx("g", { "data-anchor": "tok-act", children: jsxRuntimeExports.jsx(Cell, { x: 656, y: 70, w: 270, label: "\u30A2\u30AF\u30B7\u30E7\u30F3 5 \u500B", fill: palette.fillAccent }) }), jsxRuntimeExports.jsx(Cell, { x: 946, y: 70, w: 80, label: "\u2026", fill: palette.white, dashed: true }), jsxRuntimeExports.jsx(Cell, { x: 1046, y: 70, w: 138, label: "\u7D42\u4E86", fill: palette.fillAccent }), [205, 386, 791, 1115].map((x) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx(Label, { x: x, y: 24, anchor: "middle", bold: true, color: palette.accent, children: "\u00D7 A\u1D62" }), jsxRuntimeExports.jsx(Arrow, { x1: x, y1: 32, x2: x, y2: 64, color: palette.accent, n: 2 })] }, x))), jsxRuntimeExports.jsx(Label, { x: 592, y: 156, anchor: "middle", children: "\u81EA\u5206\u3067\u9078\u3093\u3060\u30C8\u30FC\u30AF\u30F3\u306B\u306F\uFF0C\u3069\u308C\u3082\u540C\u3058 A\u1D62 \u3092\u639B\u3051\u308B\uFF08\u89B3\u6E2C\u306B\u306F\u639B\u3051\u306A\u3044\uFF09" })] }), jsxRuntimeExports.jsx(Note, { label: "\u8A18\u53F7", children: "r\uFF1A\u6700\u5F8C\u306B 1 \u56DE\u3060\u3051\u51FA\u308B\u5831\u916C\uFF080\u301C1\uFF0C\u90E8\u5206\u70B9\u3042\u308A\uFF09\uFF0ESection 7.3 \u306E Dr. GRPO \u306E\u8AAC\u660E\u3092\u5F0F\u306B\u3057\u305F" })] })),
    },
    {
        id: 's13',
        chapter: '実験',
        sec: 'RoboCurve（実機）',
        title: '第三者の実機評価で，いちばん速かった',
        msg: '平均 32 秒で 53.5%．オープンウェイトのロボットモデルでは最高点',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 24, align: "start", children: [jsxRuntimeExports.jsxs(Svg, { w: 640, h: 392, children: [[0, 50, 100].map((v) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("line", { x1: SC.x0, x2: SC.x1, y1: sy(v), y2: sy(v), stroke: palette.line, strokeWidth: 2 }), jsxRuntimeExports.jsx(Label, { x: SC.x0 - 8, y: sy(v) + 7, anchor: "end", children: `${v}%` })] }, v))), [0.5, 1, 2, 5, 10, 30].map((v) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("line", { x1: sx(v), x2: sx(v), y1: SC.y0, y2: SC.y0 + 6, stroke: palette.navy, strokeWidth: 2 }), jsxRuntimeExports.jsx(Label, { x: sx(v), y: SC.y0 + 28, anchor: "middle", children: `${v}` })] }, v))), jsxRuntimeExports.jsx(Label, { x: (SC.x0 + SC.x1) / 2, y: 386, anchor: "middle", children: "1 \u56DE\u3042\u305F\u308A\u306E\u5E73\u5747\u6642\u9593\uFF08\u5206\uFF0C\u5BFE\u6570\u8EF8\uFF09" }), jsxRuntimeExports.jsx(Label, { x: SC.x0, y: 26, bold: true, children: "\u5E73\u5747\u30B9\u30B3\u30A2" }), ROBOCURVE.map((d) => {
                                    const ours = d.name === 'Ora';
                                    const [dx, dy, anchor] = LABEL_POS[d.name] ?? [12, 6, 'start'];
                                    return (jsxRuntimeExports.jsxs("g", { "data-anchor": ours ? 'pt-ora' : d.name === 'Astra（Codex）' ? 'pt-codex' : undefined, children: [jsxRuntimeExports.jsx("circle", { cx: sx(d.min), cy: sy(d.score), r: ours ? 12 : 8, fill: ours ? palette.accent : palette.blue }), jsxRuntimeExports.jsx(Label, { x: sx(d.min) + dx, y: sy(d.score) + dy, anchor: anchor, bold: ours, size: ours ? 24 : 18, color: ours ? palette.accent : palette.ink, children: d.name })] }, d.name));
                                })] }), jsxRuntimeExports.jsx(BarChart, { n: 1, w: 470, h: 392, title: "Ora \u306E\u30BF\u30B9\u30AF\u5225\u30B9\u30B3\u30A2", unit: "%", yMax: 100, yTicks: [0, 50, 100], horizontal: true, categories: ROBOCURVE_TASKS.names, series: [{ name: 'スコア', values: ROBOCURVE_TASKS.values }], decimals: 1, anchors: { 'Stack Bowls': 'task-bowls', 'Store In Safe': 'task-safe', 'Cap Pen': 'task-pen' } })] }), jsxRuntimeExports.jsx(Note, { children: "6 \u30BF\u30B9\u30AF \u00D7 20 \u56DE\uFF0C\u8FFD\u52A0\u5B66\u7FD2\u306A\u3057\uFF0E\u30B9\u30B3\u30A2\u306F\u9014\u4E2D\u307E\u3067\u306E\u9054\u6210\u306B\u3082\u70B9\u304C\u4ED8\u304F\uFF0E19 \u30B7\u30B9\u30C6\u30E0\u306E\u3046\u3061 7 \u3064\u3092\u8868\u793A" })] })),
    },
    {
        id: 's14',
        chapter: '実験',
        sec: 'Ember-0（実機）',
        title: '速く進むが，最後まで終える割合は低い',
        msg: 'サブタスクの達成率は 44.7% だが，タスク全体の完了率は 10.8%',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.54, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 620, h: 420, title: "16 \u30BF\u30B9\u30AF\u306E\u5E73\u5747\uFF08\u5B9F\u6A5F\uFF0C%\uFF09", yLabel: "\u5272\u5408\uFF08%\uFF09", yMax: 100, decimals: 1, categories: EMBER.names, highlight: EMBER.names[0], series: [{ name: 'サブタスクの達成率', values: EMBER.subtask }, { name: 'タスク全体の完了率', values: EMBER.full }], anchors: { [EMBER.names[0]]: 'ember-ora', [EMBER.names[1]]: 'ember-astra' } }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsxs(Row, { gap: 48, children: [jsxRuntimeExports.jsx(Stat, { value: "41.6%", label: "\u6700\u521D\u306E 1 \u5206\u307E\u3067", sub: "\u30B5\u30D6\u30BF\u30B9\u30AF\u306E\u9054\u6210\u7387", anchor: "first-min" }), jsxRuntimeExports.jsx(Stat, { value: "44.7%", label: "\u7D42\u4E86\u307E\u3067", sub: "\u5E73\u5747 3.07 \u5206", tone: "accent", anchor: "final" })] }), jsxRuntimeExports.jsx(Callout, { tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "stall", children: "1 \u5206\u3092\u904E\u304E\u3066\u304B\u3089\u306E\u4F38\u3073\u306F 3.1 \u30DD\u30A4\u30F3\u30C8\uFF0E\u6642\u9593\u3092\u8DB3\u3059\u3060\u3051\u3067\u306F\u8FFD\u3044\u4ED8\u304D\u306B\u304F\u3044" })] }) }) }), jsxRuntimeExports.jsx(Note, { children: "\u5404\u30BF\u30B9\u30AF 30 \u56DE\uFF0C1 \u56DE\u306F\u6700\u9577 30 \u5206\uFF0E\uFF08 \uFF09\u5185\u306F 1 \u56DE\u306E\u5E73\u5747\u6642\u9593" })] })),
    },
    {
        id: 's15',
        chapter: '実験',
        sec: 'ABC シミュレーション',
        title: 'RL で成功率が 45.3% から 72.6% へ',
        msg: '29 タスクの平均で 27.3 ポイント伸び，数と記憶のタスクの伸びが最も大きい',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 28, align: "start", children: [jsxRuntimeExports.jsx(BarChart, { w: 740, h: 420, title: "ABC \u306E\u6210\u529F\u7387\uFF08BF16\uFF0C\u5404\u30BF\u30B9\u30AF 20 \u56DE\uFF09", yLabel: "\u6210\u529F\u7387\uFF08%\uFF09", yMax: 100, decimals: 1, categories: ABC.names, highlight: "\u5168\u4F53", series: [{ name: 'RL 前', values: ABC.pre }, { name: 'RL 後', values: ABC.post }], anchors: { 全体: 'abc-all', 数と記憶: 'abc-mem' } }), jsxRuntimeExports.jsx(Step, { n: 1, style: { width: 416 }, children: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Table, { columns: ['タスク', 'RL 後'], rows: [['CAT を綴る', '90%'], ['複数の引き出しの探索', '35%'], ['コンベアのピック', '0%']], rowAnchors: { 1: 'row-drawer', 2: 'row-conveyor' }, fontSize: 22 }), jsxRuntimeExports.jsx(Callout, { tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", children: "\u30C7\u30E2\u3067\u898B\u305F\u529B\u3082\uFF0C\u56DE\u6570\u3067\u6E2C\u308B\u3068\u5DEE\u304C\u51FA\u308B" })] }) })] }), jsxRuntimeExports.jsx(Note, { anchor: "indist", children: "29 \u30BF\u30B9\u30AF\u306F RL \u3067\u5B66\u7FD2\u3057\u305F\u30BF\u30B9\u30AF\u3068\u540C\u3058\uFF08\u8AD6\u6587\u3082 in-distribution \u3068\u660E\u8A18\uFF09" })] })),
    },
    {
        id: 's16',
        chapter: '実験',
        sec: 'RL による変化',
        title: '同じ計画の繰り返しが，RL で減った',
        msg: '報酬は最後の 1 回だけでも，考えるタイミングと動きの両方が変わる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.56, gap: 32, left: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid44", w: 646, h: 236, to: 60, caption: "RL \u524D\uFF1ABAIR \u3068\u7DB4\u308B\u30BF\u30B9\u30AF", anchor: "pre" }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid45", w: 646, h: 236, to: 40, caption: "RL \u5F8C\uFF1A\u540C\u3058\u30BF\u30B9\u30AF", anchor: "post" })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(Table, { columns: ['', 'RL 前', 'RL 後'], rows: [['同じ計画の連続', '298 回', '18 回'], ['終了の宣言', '62.4%', '3.8%'], ['リーズニングターン', '2.89', '4.40']], rowAnchors: { 0: 'row-repeat', 1: 'row-done', 2: 'row-plan' }, fontSize: 22 }), jsxRuntimeExports.jsx(Note, { n: 1, children: "\u7D42\u4E86\u306E\u5BA3\u8A00\u306F\u30A8\u30D4\u30BD\u30FC\u30C9\u306E\u5272\u5408\uFF0E\u30EA\u30FC\u30BA\u30CB\u30F3\u30B0\u30BF\u30FC\u30F3\u306F\uFF0C\u30A2\u30AF\u30B7\u30E7\u30F3\u30C1\u30E3\u30F3\u30AF 100 \u500B\u3042\u305F\u308A" }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "next", children: "\u30EA\u30FC\u30BA\u30CB\u30F3\u30B0\u30BF\u30FC\u30F3\u3092\u6B62\u3081\u3066\u6E2C\u308C\u3070\uFF0C\u6587\u306E\u52B9\u679C\u3092\u5207\u308A\u5206\u3051\u3089\u308C\u308B" })] }) })),
    },
    {
        id: 's17',
        chapter: '考察',
        sec: 'VLM の能力',
        title: '元の VLM の能力は，どこまで残ったか',
        msg: '平均の低下は 4.8 ポイント．ただし，ベンチマークごとの差が大きい',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 690, h: 470, title: "VLM \u30D9\u30F3\u30C1\u30DE\u30FC\u30AF\u306E\u6B63\u7B54\u7387", yLabel: "\u6B63\u7B54\u7387\uFF08%\uFF09", yMax: 100, decimals: 1, categories: VLM.names, highlight: "RoboSpatial", series: [{ name: 'Qwen3.5-9B', values: VLM.base }, { name: 'Ora', values: VLM.ora }], anchors: { '9 個の平均': 'vlm-avg', RoboSpatial: 'vlm-spatial' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Stat, { value: "\u22124.8 pt", label: "9 \u500B\u306E\u30D9\u30F3\u30C1\u30DE\u30FC\u30AF\u306E\u5E73\u5747", sub: "70.3% \u2192 65.5%", anchor: "avg-drop" }), jsxRuntimeExports.jsxs(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "spatial-read", children: ["\u4F4E\u4E0B\u306E\u3046\u3061\u7D04 2.2 \u30DD\u30A4\u30F3\u30C8\u306F\uFF0C", jsxRuntimeExports.jsx(Em, { tone: "blue", children: "RoboSpatial" }), " \u306E 1 \u3064\u3060\u3051\u3067\u751F\u3058\u3066\u3044\u308B"] })] }) })),
    },
    {
        id: 's18',
        chapter: 'まとめ',
        title: 'Ora のまとめ',
        msg: '考えることと動くことを，1 つの VLM の 1 本のトークン列にまとめた',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, stepped: true, points: [
                        { title: '1 本のトークン列', text: '考えるか動くかを，最初の 1 トークンで決める', anchor: 'sum-stream' },
                        { title: 'リアルタイム', text: '5 トークンのアクションで，30 Hz の制御を続ける', anchor: 'sum-realtime' },
                        { title: 'まとめて RL', text: '文とアクションを，同じ報酬で学習する', tone: 'accent', anchor: 'sum-rl' },
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 2, title: "\u6B8B\u308B\u8AB2\u984C", anchor: "sum-limit", children: "\u9577\u3044\u5B9F\u6A5F\u30BF\u30B9\u30AF\u3092\uFF0C\u6700\u5F8C\u307E\u3067\u7D42\u3048\u308B\u529B" }), jsxRuntimeExports.jsx(Note, { n: 2, children: "\u91CD\u307F\uFF0C\u5B66\u7FD2\u306E\u30EC\u30B7\u30D4\uFF0C\u63A8\u8AD6\u30B3\u30FC\u30C9\u304C\u516C\u958B\u3055\u308C\u3066\u3044\u308B" })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
