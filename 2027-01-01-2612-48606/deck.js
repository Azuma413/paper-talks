import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-AWwKHHJj.js';

const PLAN = {
    groups: ['Luna', 'Haiku', 'Fable', 'Astra'],
    fullHist: [62.9, 58.0, 85.9, 91.3],
    init: [66.6, 73.9, 88.6, 92.4],
    memi: [85.4, 90.8, 97.1, 99.4],
    human: 90.5,
};
const ACT = {
    names: ['FrameSamp\n+Modul', 'PonderPounce 9B', 'SimpleMemVLA', 'Embodied-Astra', 'FullHist', 'Init', 'MEMI'],
    values: [44.5, 60.8, 88.3, 92.1, 85.3, 88.3, 97.0],
};
const MIKASA = [
    ['RememberColor3・5・9', '100', '100'],
    ['ShellGameTouch', '57', '73'],
    ['InterceptMedium', '0', '0'],
    ['5 タスクの平均', '71.4', '74.6'],
];
const LABEL_ABLATION = {
    groups: ['Luna・Plan', 'Haiku・Plan', 'Astra・Act'],
    init: [66.6, 73.9, 88.3],
    allData: [77.9, 85.0, null],
    policyOnly: [75.5, 86.9, 89.9],
    memi: [85.4, 90.8, 97.0],
};
const PRINCIPLES = {
    groups: ['Luna・Plan', 'Haiku・Plan'],
    noS: [79.8, 87.8],
    noP: [81.6, 88.1],
    noN: [87.6, 92.5],
    memi: [85.4, 90.8],
};
const TWO_FAILURES = [
    ['StopCube', '34%', '54%', '34%', '36%', '94%'],
    ['VideoPlaceButton', '28%', '76%', '26%', '74%', '84%'],
];
const REAL = [
    ['FullHist', '2/10', '0/10', '2/20'],
    ['Init', '4/10', '7/10', '11/20'],
    ['MEMI', '7/10', '10/10', '17/20'],
];

const { Step: Step$1,Svg: Svg$1,palette: palette$1 } = Object.assign({}, __siteDeck0);
const FS = 18;
const textW = (s) => [...s].reduce((a, c) => a + (c.charCodeAt(0) > 255 ? FS : FS * 0.58), 0);
function GroupedBars({ w, h, title, groups, series, base, anchors = {} }) {
    const left = 48;
    const right = base ? textW(base.label) + 14 : 6;
    const top = 100;
    const bottom = 38;
    const pw = w - left - right;
    const ph = h - top - bottom;
    const y = (v) => top + ph * (1 - v / 100);
    const gw = pw / groups.length;
    const slot = (gw * 0.86) / series.length;
    const bw = Math.min(56, slot - 6);
    let lx = left;
    const legend = series.map(s => {
        const x = lx;
        lx += textW(s.name) + 52;
        return { s, x };
    });
    return (jsxRuntimeExports.jsxs(Svg$1, { w: w, h: h, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 28, fontSize: 22, fontWeight: 700, fill: palette$1.navy, children: title }), legend.map(({ s, x }) => (jsxRuntimeExports.jsxs(Step$1, { as: "g", n: s.n ?? 0, fx: "fade", children: [jsxRuntimeExports.jsx("rect", { x: x, y: 48, width: 16, height: 16, rx: 3, fill: s.color }), jsxRuntimeExports.jsx("text", { x: x + 23, y: 62, fontSize: FS, fontWeight: s.strong ? 700 : 500, fill: palette$1.ink, children: s.name })] }, s.name))), [0, 25, 50, 75, 100].map(t => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("line", { x1: left, x2: left + pw, y1: y(t), y2: y(t), stroke: t === 0 ? palette$1.navy : palette$1.line, strokeWidth: t === 0 ? 2 : 1.2 }), jsxRuntimeExports.jsx("text", { x: left - 8, y: y(t) + 6, textAnchor: "end", fontSize: FS, fill: palette$1.ink, children: t })] }, t))), base && (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("line", { x1: left, x2: left + pw, y1: y(base.y), y2: y(base.y), stroke: palette$1.navy, strokeWidth: 2, strokeDasharray: "8 6" }), jsxRuntimeExports.jsx("text", { x: left + pw + 8, y: y(base.y) + 6, fontSize: FS, fontWeight: 700, fill: palette$1.navy, children: base.label })] })), groups.map((g, gi) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("text", { x: left + gw * (gi + 0.5), y: h - 10, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette$1.ink, children: g }), series.map((s, si) => {
                        const v = s.values[gi];
                        const cx = left + gw * gi + gw * 0.07 + slot * (si + 0.5);
                        if (v === null || v === undefined) {
                            return (jsxRuntimeExports.jsxs(Step$1, { as: "g", n: s.n ?? 0, fx: "fade", anchor: anchors[`${g}|${s.name}`], children: [jsxRuntimeExports.jsx("rect", { x: cx - bw / 2, y: y(24), width: bw, height: y(0) - y(24), rx: 4, fill: "none", stroke: palette$1.navy, strokeWidth: 1.5, strokeDasharray: "5 5" }), jsxRuntimeExports.jsx("text", { x: cx, y: y(12) + 6, textAnchor: "middle", fontSize: FS, fill: palette$1.ink, children: "\u306A\u3057" })] }, s.name));
                        }
                        return (jsxRuntimeExports.jsxs(Step$1, { as: "g", n: s.n ?? 0, fx: "up", delay: 0.05 * (gi * series.length + si), anchor: anchors[`${g}|${s.name}`], children: [jsxRuntimeExports.jsx("rect", { x: cx - bw / 2, y: y(v), width: bw, height: y(0) - y(v), rx: 3, fill: s.color }), jsxRuntimeExports.jsx("text", { x: cx, y: y(v) - 7, textAnchor: "middle", fontSize: FS, fontWeight: s.strong ? 700 : 500, fill: palette$1.ink, stroke: palette$1.white, strokeWidth: 5, paintOrder: "stroke", strokeLinejoin: "round", children: v.toFixed(1) })] }, s.name));
                    })] }, g)))] }));
}

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,MUTED,Note,PaperFigure,Row,SERIES,Stack,Stat,Step,Svg,SvgBox,SymbolLegend,Table,Tex,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'MEMI の解説' };
const C = { fullHist: MUTED, init: SERIES[0], allData: SERIES[2], policyOnly: '#6f86b5', memi: SERIES[1] };
const slides = [
    {
        id: 's01',
        kind: 'cover',
        chapter: '論文解説',
        title: 'MEMI: Reverse-Engineering What Robots Should Remember',
        msg: 'ポリシーの失敗から，記憶ラベルそのものを直す',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Sooyoung Ryu, Yinpei Dai, Yilun Du, Chelsea Finn, Yuejiang Liu\uFF08arXiv 2026\uFF09" }),
    },
    {
        id: 's02',
        chapter: '背景',
        sec: '記憶が要るタスク',
        title: '今の画像だけでは次の行動が決まらない',
        msg: 'デモから行動は分かるが，何を覚えていたかは分からない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, align: "start", left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig6", w: 572, h: 420, crop: [0.008, 0.053, 0.461, 0.322], caption: "StopCube\uFF08RoboMME\uFF09", regions: { target: [0.23, 0.19, 0.06, 0.065], button: [0.24, 0.085, 0.06, 0.06] } }), right: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Bullets, { size: 26, gap: 18, items: [
                            { text: 'キューブが的の上を往復する', anchor: 'move' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u6C7A\u3081\u3089\u308C\u305F\u56DE\u6570\u3060\u3051\u901A\u308B\u77AC\u9593\u306B\uFF0C", jsxRuntimeExports.jsx(Em, { children: "\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u6B62\u3081\u308B" })] }), anchor: 'press' },
                            { text: '何回通ったかは，今の画像に写らない', anchor: 'count' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 1, title: "\u30C7\u30E2\u306B\u5199\u3089\u306A\u3044\u3082\u306E", anchor: "hidden", children: "\u305D\u306E\u884C\u52D5\u306E\u305F\u3081\u306B\uFF0C\u4F55\u3092\u899A\u3048\u3066\u3044\u305F\u304B" })] }) })),
    },
    {
        id: 's03',
        chapter: '背景',
        sec: '既存手法',
        title: '記憶ラベルは一度決めると固定されていた',
        msg: '明示的な記憶は直接教えられるが，ラベルが正しいとは限らない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { columns: ['記憶の持たせ方', '記憶の中身'], fontSize: 26, rows: [
                        ['履歴をそのまま渡す', '過去の観測の列'],
                        ['特徴を学習して蓄える', 'メモリバンクの特徴'],
                        ['明示的に書き出す', '要約文，キーフレーム，状態の記録'],
                    ], highlightRow: 2, rowAnchors: { 0: 'row-hist', 1: 'row-feat', 2: 'row-explicit' }, colWidths: [480, 690] }), jsxRuntimeExports.jsx(Step, { n: 1, anchor: "fixed", children: jsxRuntimeExports.jsx(Note, { label: "\u8AB2\u984C", children: "\u30E9\u30D9\u30EB\u306F\u5B66\u7FD2\u4E2D\u305A\u3063\u3068\u56FA\u5B9A\u3067\uFF0C\u629C\u3051\u305F\u60C5\u5831\u306F\u629C\u3051\u305F\u307E\u307E" }) }), jsxRuntimeExports.jsx(Callout, { n: 1, title: "\u3053\u306E\u8AD6\u6587\u306E\u554F\u3044", anchor: "question", children: "\u6700\u521D\u306E\u30E9\u30D9\u30EB\u306E\u307E\u307E\u306B\u305B\u305A\uFF0C\u8A18\u61B6\u305D\u306E\u3082\u306E\u3092\u826F\u304F\u3067\u304D\u308B\u304B\uFF1F" })] })),
    },
    {
        id: 's04',
        chapter: '手法',
        sec: '逆問題',
        title: '行動から記憶を逆算する',
        msg: 'アノテータがデモ全体を見て，各時刻に必要だった記憶を推定する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 1184, h: 330, align: "center", caption: "(a) \u5F93\u6765\u306E\u9806\u554F\u984C\uFF0C(b) MEMI \u306E\u9006\u554F\u984C", regions: {
                        'fwd-label': [0.12, 0.01, 0.36, 0.17], 'fwd-policy': [0.05, 0.265, 0.355, 0.165],
                        'inv-annot': [0.544, 0.265, 0.45, 0.165], 'inv-label': [0.638, 0.01, 0.36, 0.17], 'inv-act': [0.59, 0.5, 0.35, 0.25],
                    }, reveal: [{ n: 1, r: [0.515, 0, 0.485, 1] }] }), jsxRuntimeExports.jsxs(Row, { gap: 24, align: "stretch", children: [jsxRuntimeExports.jsx(Step, { n: 0, style: { flex: 1 }, children: jsxRuntimeExports.jsxs(Note, { label: "\u9806\u554F\u984C", children: ["\u6C7A\u3081\u3089\u308C\u305F\u8A18\u61B6\u30E9\u30D9\u30EB ", jsxRuntimeExports.jsx(Tex, { children: String.raw `\tilde m` }), " \u3092\u4F7F\u3044\uFF0C\u30DD\u30EA\u30B7\u30FC ", jsxRuntimeExports.jsx(Tex, { children: String.raw `\pi_\theta` }), " \u304C\u884C\u52D5\u3092\u5B66\u3076"] }) }), jsxRuntimeExports.jsx(Step, { n: 1, style: { flex: 1 }, children: jsxRuntimeExports.jsxs(Note, { label: "\u9006\u554F\u984C", children: ["\u884C\u52D5\u3092\u8AAC\u660E\u3067\u304D\u308B\u8A18\u61B6\u30E9\u30D9\u30EB ", jsxRuntimeExports.jsx(Tex, { children: String.raw `\tilde m` }), " \u3092\uFF0C\u30A2\u30CE\u30C6\u30FC\u30BF ", jsxRuntimeExports.jsx(Tex, { children: String.raw `\alpha_\phi` }), " \u304C\u63A8\u5B9A\u3059\u308B"] }) })] })] })),
    },
    {
        id: 's05',
        chapter: '手法',
        sec: 'ポリシー',
        title: '記憶を書き換えながら行動を決める',
        msg: '入力の記憶は，学習中はアノテータのラベル，実行時は自分が書いた記憶',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "pol", size: 36, tex: String.raw `@1 = \pi_\theta\!\left(q,\; o_t,\; @2\;\right)`, terms: [
                        { tex: String.raw `\left(m_t,\; \hat a_t\right)`, label: '出力: 更新した記憶と，予測した行動', step: 1 },
                        { tex: String.raw `\tilde m_{t-1}`, label: '入力: 1 つ前の記憶ラベル（実行時は，自分が書いた記憶に替わる）', step: 2 },
                    ] }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.46, gap: 36, left: jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: 'q', label: 'タスクの指示文' },
                            { tex: 'o_t', label: '時刻 t の観測' },
                            { tex: String.raw `m_t,\ \tilde m_t`, label: 'ポリシーの記憶，記憶ラベル' },
                            { tex: String.raw `\hat a_t`, label: '予測した行動' },
                            { tex: String.raw `\theta`, label: 'ポリシーのプロンプト' },
                        ] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(Note, { label: "\u8A18\u61B6\u306E\u5F62", children: "\u30D5\u30A3\u30FC\u30EB\u30C9\u3068\u5024\u306E\u7D44\u3067\u66F8\u304F" }), jsxRuntimeExports.jsx(Table, { columns: ['フィールド', '値', '意味'], fontSize: 24, anchor: "mem-example", rows: [
                                    [jsxRuntimeExports.jsx("code", { children: "passage_count" }, "a"), '2', '的を 2 回通った'],
                                    [jsxRuntimeExports.jsx("code", { children: "keyframes" }, "b"), '[0, 16, 32]', '見返す画像の時刻'],
                                ], align: ['left', 'center', 'left'], rowAnchors: { 0: 'mem-count' } })] }) })] })),
    },
    {
        id: 's06',
        chapter: '手法',
        sec: '最適化',
        title: '失敗を自然言語のフィードバックにして 2 つのプロンプトを直す',
        msg: 'モデルの重みは更新せず，プロンプト φ と θ だけを書き直す',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 196, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 4, w: 340, h: 112, label: "1. \u30D5\u30A9\u30EF\u30FC\u30C9", sub: "\u30E9\u30D9\u30EB\u3092\u4ED8\u3051\uFF0C\u8A18\u61B6\u3068\u884C\u52D5\u3092\u4E88\u6E2C", tone: "blue", anchor: "fwd" }), jsxRuntimeExports.jsx(Arrow, { x1: 350, y1: 60, x2: 412, y2: 60, n: 1 }), jsxRuntimeExports.jsx(SvgBox, { x: 422, y: 4, w: 340, h: 112, label: "2. \u30D0\u30C3\u30AF\u30EF\u30FC\u30C9", sub: "\u5916\u308C\u305F\u539F\u56E0\u3092\u6587\u7AE0\u3067\u8A3A\u65AD", tone: "blue", n: 1, anchor: "bwd" }), jsxRuntimeExports.jsx(Arrow, { x1: 772, y1: 60, x2: 834, y2: 60, n: 2 }), jsxRuntimeExports.jsx(SvgBox, { x: 844, y: 4, w: 340, h: 112, label: "3. \u66F8\u304D\u76F4\u3057", sub: "\u8A3A\u65AD\u3092\u307E\u3068\u3081\u3066 \u03C6 \u3068 \u03B8 \u3092\u66F4\u65B0", tone: "accent", n: 2, anchor: "rev" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, fx: "fade", children: [jsxRuntimeExports.jsx("path", { d: "M1014,120 V164 H170 V134", fill: "none", stroke: palette.navy, strokeWidth: 3 }), jsxRuntimeExports.jsx("path", { d: "M170,120 L162,136 L178,136 Z", fill: palette.navy }), jsxRuntimeExports.jsx("text", { x: 592, y: 190, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u30C7\u30E2\u3092 5 \u672C\u305A\u3064\u9078\u3073\u76F4\u3057\u3066\uFF0C5 \u56DE\u304F\u308A\u8FD4\u3059" })] })] }), jsxRuntimeExports.jsx(Step, { n: 2, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 2, numbered: false, points: [
                            { title: 'アノテータのプロンプト φ', text: '何を覚えるか（フィールドと中身）を決める', tone: 'accent', anchor: 'phi' },
                            { title: 'ポリシーのプロンプト θ', text: '記憶をどう更新し，どう使うかを決める', anchor: 'theta' },
                        ] }) }), jsxRuntimeExports.jsx(Callout, { n: 3, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read", children: "\u30D5\u30A3\u30FC\u30C9\u30D0\u30C3\u30AF\u3067\u76F4\u3059\u4ED5\u7D44\u307F\u306F\u65E2\u5B58\uFF0E\u8DB3\u3057\u305F\u306E\u306F\uFF0C\u30A2\u30CE\u30C6\u30FC\u30BF\u306E\u30D7\u30ED\u30F3\u30D7\u30C8\u3082\u76F4\u3059\u3053\u3068" })] })),
    },
    {
        id: 's07',
        chapter: '手法',
        sec: '3 つの原則',
        title: '良い記憶の条件を 3 つの誤差で測る',
        msg: '同じ行動を説明できる記憶はいくつもあるので，条件を付けて絞り込む',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "obj", size: 34, tex: String.raw `\min_{\phi,\,\theta}\;\; @1 \;+\; @2 \;+\; @3`, terms: [
                        { tex: String.raw `\mathcal{L}_{\mathrm{suf}}(\phi,\theta)`, label: '行動のずれ', step: 1 },
                        { tex: String.raw `\mathcal{L}_{\mathrm{pred}}(\phi,\theta)`, label: '記憶のずれ', step: 2 },
                        { tex: String.raw `\mathcal{L}_{\mathrm{nec}}(\phi,\theta)`, label: '一度も使われないフィールドの数', step: 3 },
                    ] }), jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                        { title: '十分性', text: 'Sufficiency: デモの行動を再現できる情報がある', n: 1, anchor: 'suf' },
                        { title: '予測可能性', text: 'Predictability: 観測と前の記憶から作り直せる', n: 2, anchor: 'pred' },
                        { title: '必要性', text: 'Necessity: 行動に使わない情報を持たない', n: 3, anchor: 'nec' },
                    ] }), jsxRuntimeExports.jsx(Equation, { n: 3, size: 26, anchor: "nec-eq", tex: String.raw `\mathcal{L}_{\mathrm{nec}} = \Big|\, \mathcal{F}_\phi \setminus \textstyle\bigcup_{t} U_t \,\Big|`, label: jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "F: \u8A18\u61B6\u306E\u5168\u30D5\u30A3\u30FC\u30EB\u30C9\uFF0CU: \u6642\u523B t \u306E\u884C\u52D5\u306B\u4F7F\u3063\u305F\u3068\u5831\u544A\u3055\u308C\u305F\u30D5\u30A3\u30FC\u30EB\u30C9" }) })] })),
    },
    {
        id: 's08',
        chapter: '手法',
        sec: '十分性',
        title: '行動のずれから足りない記憶が見つかる',
        msg: 'StopCube では，回数に加えて動きの履歴も要ると分かった',
        steps: 3,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, left: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Equation, { size: 28, anchor: "suf-eq", label: "\u884C\u52D5\u306E\u305A\u308C D\u2090 \u306E\u5E73\u5747\uFF08N \u306F\u5168\u6642\u523B\u306E\u6570\uFF09", tex: String.raw `\mathcal{L}_{\mathrm{suf}} = \frac{1}{N}\sum_{t} \mathcal{D}_a\!\left(\htmlData{anchor=a-hat}{\hat a_t},\; \htmlData{anchor=a-demo}{a_t}\right)` }), jsxRuntimeExports.jsxs(Svg, { w: 574, h: 320, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 2, w: 574, h: 84, label: "\u6700\u521D\u306E\u8A18\u61B6", sub: "passage_count\uFF08\u56DE\u6570\uFF09\uFF0Clast_side\uFF08\u6700\u5F8C\u306B\u898B\u3048\u305F\u5074\uFF09", n: 1, anchor: "mem-init" }), jsxRuntimeExports.jsx(Arrow, { x1: 287, y1: 90, x2: 287, y2: 114, n: 2 }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 118, w: 574, h: 84, label: "\u884C\u52D5\u306E\u305A\u308C", sub: "\u30C7\u30E2\u306F\u300C\u62BC\u3059\u300D\uFF0C\u30DD\u30EA\u30B7\u30FC\u306E\u4E88\u6E2C\u306F\u300C\u5F85\u3064\u300D", tone: "blue", n: 2, anchor: "err" }), jsxRuntimeExports.jsx(Arrow, { x1: 287, y1: 206, x2: 287, y2: 230, n: 3 }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 234, w: 574, h: 84, label: "motion_history \u3092\u8FFD\u52A0", sub: "\u6642\u523B\u4ED8\u304D\u306E\u4F4D\u7F6E\u304B\u3089\uFF0C\u6B21\u306B\u7684\u3092\u901A\u308B\u6642\u523B\u3092\u4E88\u6E2C\u3059\u308B", tone: "accent", n: 3, anchor: "add" })] })] }), right: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig6", w: 520, h: 340, crop: [0.4775, 0.051, 0.5175, 0.361], caption: "\u4E0A: Init\uFF0C\u4E0B: MEMI", regions: { 'fig-init': [0.505, 0.052, 0.49, 0.16], 'fig-memi': [0.505, 0.219, 0.49, 0.16] } }), jsxRuntimeExports.jsx(Stat, { n: 3, value: "34% \u2192 94%", label: "StopCube \u306E\u6210\u529F\u7387", sub: "Luna \u306E Plan\uFF0C5 \u56DE\u306E\u66F4\u65B0\u5F8C", tone: "accent", anchor: "stat" })] }) })),
    },
    {
        id: 's09',
        chapter: '手法',
        sec: '予測可能性',
        title: '未来の行動を書き写した記憶ラベルをはじく',
        msg: 'アノテータは先の行動を知っているので，答えを記憶に書けてしまう',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 274, children: [jsxRuntimeExports.jsx("text", { x: 190, y: 24, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.navy, children: "\u8A18\u61B6\u30E9\u30D9\u30EB\u306E\u4E2D\u8EAB" }), jsxRuntimeExports.jsx("text", { x: 592, y: 24, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.navy, children: "\u5B66\u7FD2\u4E2D\uFF08\u30E9\u30D9\u30EB\u3092\u5165\u529B\uFF09" }), jsxRuntimeExports.jsx("text", { x: 994, y: 24, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.navy, children: "\u5B9F\u884C\u6642\uFF08\u81EA\u5206\u306E\u8A18\u61B6\u3092\u5165\u529B\uFF09" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 40, w: 360, h: 84, label: "\u300C\u6B21\u306F\u62BC\u3059\u300D", sub: "\u672A\u6765\u306E\u884C\u52D5\u306E\u66F8\u304D\u5199\u3057", anchor: "leak" }), jsxRuntimeExports.jsx(Arrow, { x1: 366, y1: 82, x2: 414, y2: 82 }), jsxRuntimeExports.jsx(SvgBox, { x: 422, y: 40, w: 340, h: 84, label: "\u884C\u52D5\u306E\u305A\u308C\u306F 0", sub: "\u7B54\u3048\u3092\u898B\u3066\u3044\u308B\u3060\u3051", anchor: "leak-train" }), jsxRuntimeExports.jsx(Arrow, { x1: 768, y1: 82, x2: 816, y2: 82, n: 1 }), jsxRuntimeExports.jsx(SvgBox, { x: 824, y: 40, w: 360, h: 84, label: "\u2717 \u66F8\u3051\u306A\u3044", sub: "\u672A\u6765\u306F\u898B\u3048\u306A\u3044", n: 1, anchor: "leak-test" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 148, w: 360, h: 84, label: "\u56DE\u6570\u3068\u6642\u523B\u4ED8\u304D\u306E\u4F4D\u7F6E", sub: "\u89B3\u6E2C\u304B\u3089\u5206\u304B\u308B\u60C5\u5831", tone: "accent", n: 1 }), jsxRuntimeExports.jsx(Arrow, { x1: 366, y1: 190, x2: 414, y2: 190, n: 1 }), jsxRuntimeExports.jsx(SvgBox, { x: 422, y: 148, w: 340, h: 84, label: "\u884C\u52D5\u3092\u518D\u73FE\u3067\u304D\u308B", tone: "accent", n: 1 }), jsxRuntimeExports.jsx(Arrow, { x1: 768, y1: 190, x2: 816, y2: 190, n: 1 }), jsxRuntimeExports.jsx(SvgBox, { x: 824, y: 148, w: 360, h: 84, label: "\u25CB \u66F8\u3051\u308B", sub: "\u89B3\u6E2C\u3068\u524D\u306E\u8A18\u61B6\u304B\u3089\u66F4\u65B0\u3059\u308B", tone: "accent", n: 1 }), jsxRuntimeExports.jsx("text", { x: 1184, y: 264, textAnchor: "end", fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }), jsxRuntimeExports.jsx(Equation, { n: 2, size: 30, anchor: "pred-eq", label: "\u30DD\u30EA\u30B7\u30FC\u304C\u66F8\u3044\u305F\u8A18\u61B6\u3068\u30E9\u30D9\u30EB\u306E\u305A\u308C D\u2098 \u306E\u5E73\u5747", tex: String.raw `\mathcal{L}_{\mathrm{pred}} = \frac{1}{N}\sum_{t} \mathcal{D}_m\!\left(\htmlData{anchor=m-pol}{m_t},\; \htmlData{anchor=m-label}{\tilde m_t}\right)` })] })),
    },
    {
        id: 's10',
        chapter: '実験',
        sec: '設定',
        title: '最初のプロンプトからどれだけ伸びるか',
        msg: 'RoboMME の 16 タスクと MIKASA-Robo の 5 タスクで比べる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { columns: ['手法', '入力する記憶', 'プロンプト'], fontSize: 24, colWidths: [200, 480, 480], rows: [
                        ['FullHist', '観測の履歴すべて', '最適化しない'],
                        ['Init', '自分で書いた記憶', 'デモ 5 本で作って固定'],
                        ['MEMI', '自分で書いた記憶', 'Init から 5 回更新'],
                    ], highlightRow: 2, rowAnchors: { 0: 'row-full', 1: 'row-init', 2: 'row-memi' } }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 2, numbered: false, points: [
                            { title: 'Plan', text: '自然言語のサブゴールを選ぶ', anchor: 'plan' },
                            { title: 'Act', text: '手先の目標位置を直接出す', anchor: 'act' },
                        ] }) }), jsxRuntimeExports.jsx(Note, { label: "\u8A66\u884C", children: "RoboMME \u306F\u5404 50 \u56DE\uFF0CMIKASA-Robo \u306F\u5404 100 \u56DE" })] })),
    },
    {
        id: 's11',
        chapter: '実験',
        sec: 'Plan',
        title: '4 つのモデルすべてで Init を上回る',
        msg: 'Astra は 99.4%，Haiku は人間の 90.5% に並ぶ',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.67, gap: 32, left: jsxRuntimeExports.jsx(GroupedBars, { w: 780, h: 460, title: "RoboMME\u30FBPlan \u306E\u5E73\u5747\u6210\u529F\u7387\uFF08%\uFF09", groups: PLAN.groups, series: [
                    { name: 'FullHist', values: PLAN.fullHist, color: C.fullHist },
                    { name: 'Init', values: PLAN.init, color: C.init },
                    { name: 'MEMI', values: PLAN.memi, color: C.memi, strong: true },
                ], base: { y: PLAN.human, label: '人間 90.5' }, anchors: { 'Astra|MEMI': 'bar-astra', 'Haiku|MEMI': 'bar-haiku', 'Luna|MEMI': 'bar-luna' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 28, children: [jsxRuntimeExports.jsx(Stat, { value: "99.4%", label: "Astra \u306E Plan", sub: "16 \u30BF\u30B9\u30AF\u306E\u5E73\u5747", tone: "accent", anchor: "stat-astra" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read", children: "Haiku \u306E\u30E9\u30D9\u30EB\u3068\u30D7\u30ED\u30F3\u30D7\u30C8\u306F\uFF0CFable \u304C\u66F8\u3044\u3066\u3044\u308B" })] }) })),
    },
    {
        id: 's12',
        chapter: '実験',
        sec: 'Act',
        title: '手先を直接動かしても平均 97.0%',
        msg: 'RoboMME では先行手法を上回り，MIKASA-Robo では平均が並ぶ',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.51, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 590, h: 440, horizontal: true, title: "RoboMME\u30FBAct \u306E\u5E73\u5747\u6210\u529F\u7387", unit: "%", yMax: 100, decimals: 1, categories: ACT.names, series: [{ name: '成功率', values: ACT.values }], highlight: "MEMI", anchors: { MEMI: 'bar-memi', 'Embodied-Astra': 'bar-ea' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Table, { n: 1, columns: ['MIKASA-Robo（%）', 'Init', 'MEMI'], rows: MIKASA, fontSize: 22, highlightRow: 3, rowAnchors: { 0: 'row-color', 2: 'row-im', 3: 'row-mean' }, align: ['left', 'right', 'right'], colWidths: [300, 110, 120] }), jsxRuntimeExports.jsx(Note, { n: 1, label: "\u5148\u884C\u624B\u6CD5", children: "SimpleMemVLA \u306F\u5E73\u5747 74.0%" }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read", children: "\u5E73\u5747\u306F\u4E26\u3093\u3067\u3082\uFF0C\u89E3\u3051\u308B\u30BF\u30B9\u30AF\u304C\u9055\u3046" })] }) })),
    },
    {
        id: 's13',
        chapter: '実験',
        sec: 'ラベルを直す効果',
        title: '記憶ラベルまで直すとさらに伸びる',
        msg: '3 つの設定すべてで，MEMI が Policy-only を上回る',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.64, gap: 32, left: jsxRuntimeExports.jsx(GroupedBars, { w: 740, h: 460, title: "RoboMME \u306E\u5E73\u5747\u6210\u529F\u7387\uFF08%\uFF09", groups: LABEL_ABLATION.groups, series: [
                    { name: 'Init', values: LABEL_ABLATION.init, color: C.init },
                    { name: 'Init-all-data', values: LABEL_ABLATION.allData, color: C.allData, n: 1 },
                    { name: 'Policy-only', values: LABEL_ABLATION.policyOnly, color: C.policyOnly },
                    { name: 'MEMI', values: LABEL_ABLATION.memi, color: C.memi, strong: true },
                ], anchors: {
                    'Astra・Act|MEMI': 'bar-astra', 'Astra・Act|Policy-only': 'bar-astra-pol', 'Astra・Act|Init-all-data': 'none-astra',
                    'Luna・Plan|Init-all-data': 'bar-luna-all', 'Luna・Plan|MEMI': 'bar-luna',
                } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Bullets, { size: 22, items: [
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { tone: "blue", children: "Policy-only" }), ": \u03C6 \u306F\u56FA\u5B9A\uFF0C\u03B8 \u3060\u3051\u76F4\u3059"] }), anchor: 'pol' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { tone: "blue", children: "Init-all-data" }), ": \u540C\u3058 23\u301C28 \u672C\u306E\u30C7\u30E2\u3067\u521D\u671F\u5316\u3057\uFF0C\u66F4\u65B0\u3057\u306A\u3044"] }), n: 1, anchor: 'all' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read", children: "Luna \u306E\u4F38\u3073 18.8 pt \u306E\u3046\u3061\uFF0C11.3 pt \u306F\u30C7\u30E2\u3092\u5897\u3084\u3059\u3060\u3051\u3067\u5C4A\u304F" })] }) })),
    },
    {
        id: 's14',
        chapter: '実験',
        sec: '3 つの原則',
        title: '十分性と予測可能性は外すと下がる',
        msg: '必要性は成功率をほぼ変えず，記憶のフィールドを減らす',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.62, gap: 40, left: jsxRuntimeExports.jsx(GroupedBars, { w: 710, h: 450, title: "\u539F\u5247\u3092 1 \u3064\u305A\u3064\u5916\u3057\u305F\u3068\u304D\u306E\u5E73\u5747\u6210\u529F\u7387\uFF08%\uFF09", groups: PRINCIPLES.groups, series: [
                    { name: '十分性なし', values: PRINCIPLES.noS, color: '#6f86b5' },
                    { name: '予測可能性なし', values: PRINCIPLES.noP, color: SERIES[2] },
                    { name: '必要性なし', values: PRINCIPLES.noN, color: MUTED },
                    { name: 'MEMI', values: PRINCIPLES.memi, color: C.memi, strong: true },
                ], anchors: { 'Luna・Plan|十分性なし': 'luna-s', 'Luna・Plan|予測可能性なし': 'luna-p', 'Haiku・Plan|必要性なし': 'haiku-n' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Stat, { n: 1, value: "42 \u2192 36", label: "Haiku \u306E\u8A18\u61B6\u30D5\u30A3\u30FC\u30EB\u30C9\u306E\u6570", sub: "16 \u30BF\u30B9\u30AF\u306E\u5408\u8A08\uFF0E\u5FC5\u8981\u6027\u3092\u5165\u308C\u308B\u3068\u6E1B\u308B", tone: "accent", anchor: "fields" }), jsxRuntimeExports.jsx(Note, { n: 1, label: "\u691C\u5B9A", children: "\u5FC5\u8981\u6027\u306E\u6709\u7121\u3067\u306F\uFF0C\u3069\u3061\u3089\u306E\u30E2\u30C7\u30EB\u3082\u6709\u610F\u5DEE\u306A\u3057\uFF08McNemar \u691C\u5B9A\uFF09" })] }) })),
    },
    {
        id: 's15',
        chapter: '実験',
        sec: '2 つの失敗',
        title: 'デモを増やせば直る失敗，直らない失敗',
        msg: 'StopCube が大きく伸びたのは，失敗を見てラベルを直した条件だけ',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig6", w: 1060, h: 218, crop: [0.007, 0.6515, 0.987, 0.197], caption: "VideoPlaceButton: \u30DC\u30BF\u30F3\u3092\u62BC\u3057\u305F\u76F4\u5F8C\u306E\u7684\u306B\u7F6E\u304F\u4F8B", regions: {
                        before: [0.008, 0.653, 0.185, 0.161], after: [0.393, 0.653, 0.185, 0.161],
                        'pic-init': [0.613, 0.652, 0.188, 0.164], 'pic-memi': [0.806, 0.652, 0.188, 0.164],
                    } }), jsxRuntimeExports.jsx(Table, { n: 1, columns: ['Luna の Plan', 'Init', 'Init-all-data', 'Policy-only', '十分性なし', 'MEMI'], rows: TWO_FAILURES, fontSize: 22, rowAnchors: { 0: 'row-stop', 1: 'row-vpb' }, align: ['left', 'right', 'right', 'right', 'right', 'right'], colWidths: [290, 130, 190, 180, 170, 140] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read", children: "\u629C\u3051\u305F\u30D5\u30A3\u30FC\u30EB\u30C9\u306F\uFF0C\u5931\u6557\u3092\u898B\u3066\u30E9\u30D9\u30EB\u3092\u76F4\u3059\u3068\u898B\u3064\u304B\u308B" })] })),
    },
    {
        id: 's16',
        chapter: '実験',
        sec: '実機',
        title: '実機でも 20 回中 17 回成功',
        msg: '2 つのタスクの両方で，Init を上回る',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.51, gap: 36, left: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig9", w: 590, h: 190, crop: [0.3415, 0.457, 0.645, 0.187], caption: "TrackCube", regions: { lift: [0.668, 0.457, 0.319, 0.187] } }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig9", w: 590, h: 174, crop: [0.008, 0.734, 0.985, 0.257], caption: "DrawPattern", regions: { human: [0.008, 0.734, 0.985, 0.121], robot: [0.008, 0.871, 0.985, 0.12] } }), jsxRuntimeExports.jsx(Note, { children: "\u30AB\u30C3\u30D7\u306E\u4F4D\u7F6E\u3068\u70B9\u306E\u5EA7\u6A19\u306F\uFF0C\u3042\u3089\u304B\u3058\u3081\u4E0E\u3048\u308B" })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { n: 1, columns: ['成功回数', 'TrackCube', 'DrawPattern', '合計'], rows: REAL, fontSize: 22, highlightRow: 2, align: ['left', 'center', 'center', 'center'], rowAnchors: { 1: 'row-init', 2: 'row-memi' } }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read", children: "TrackCube \u306F 4 \u629E\u306A\u306E\u3067\uFF0C\u5076\u7136\u3067\u3082\u5E73\u5747 2.5 \u56DE\u306F\u5F53\u305F\u308B" })] }) })),
    },
    {
        id: 's17',
        chapter: 'まとめ',
        sec: '限界と次の実験',
        title: 'まだ確かめられていないこと',
        msg: 'デモが必要で，毎ステップの推論は計算コストが大きく，長いタスクは未検証',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                        { title: 'デモが必要', text: '行動の誤りを見つけるには，エキスパートのデモが要る', anchor: 'lim-demo' },
                        { title: '推論の計算コスト', text: '毎ステップ推論モデルを動かす．小さいモデルへの蒸留が案', anchor: 'lim-cost' },
                        { title: '長いタスク', text: '記憶の更新が長い系列にも汎化するかは未検証', anchor: 'lim-long' },
                    ] }), jsxRuntimeExports.jsxs(Svg, { n: 1, w: 1184, h: 110, anchor: "swap-test", children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 8, w: 530, h: 88, label: "\u4ECA\u56DE\u306E TrackCube", sub: "\u5165\u308C\u66FF\u3048 5 \u56DE\u3067\uFF0CMEMI \u306F 10 \u56DE\u4E2D 7 \u56DE\u6210\u529F" }), jsxRuntimeExports.jsx(Arrow, { x1: 542, y1: 52, x2: 642, y2: 52 }), jsxRuntimeExports.jsx(SvgBox, { x: 654, y: 8, w: 530, h: 88, label: "\u8457\u8005\u304C\u6319\u3052\u308B\u6B21\u306E\u5B9F\u9A13", sub: "\u5165\u308C\u66FF\u3048\u306E\u56DE\u6570\u3092\u5897\u3084\u3057\u3066\uFF0C\u6B63\u78BA\u3055\u3092\u6E2C\u308B", tone: "accent", anchor: "swap-ten" })] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read", children: "\u5165\u308C\u66FF\u3048 10 \u56DE\u306A\u3089\u7D04 5 \u5272\u304C\u76EE\u5B89\uFF0E\u5927\u304D\u304F\u4E0B\u56DE\u308C\u3070\uFF0C\u9577\u3044\u30BF\u30B9\u30AF\u306B\u5F31\u3044" })] })),
    },
    {
        id: 's18',
        chapter: 'まとめ',
        sec: '要点',
        title: '何を覚えるかも失敗から学べる',
        msg: '記憶ラベルを固定せず，ポリシーと一緒に直していく',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                        { title: '逆問題', text: 'デモの行動から，必要だった記憶を逆算する', anchor: 'sum-inv' },
                        { title: '3 つの原則', text: '行動のずれ，記憶のずれ，使わないフィールドで記憶の良さを測る', anchor: 'sum-pri' },
                        { title: '両方を直す', text: '失敗のフィードバックで，アノテータとポリシーのプロンプトを書き直す', tone: 'accent', anchor: 'sum-fix' },
                    ] }), jsxRuntimeExports.jsxs(Row, { gap: 80, justify: "center", style: { marginTop: 20 }, children: [jsxRuntimeExports.jsx(Stat, { value: "97.0%", label: "RoboMME\u30FBAct \u306E\u5E73\u5747\u6210\u529F\u7387", sub: "Astra\uFF0C16 \u30BF\u30B9\u30AF", tone: "accent", anchor: "sum-act" }), jsxRuntimeExports.jsx(Stat, { value: "17 / 20", label: "\u5B9F\u6A5F\u306E\u6210\u529F\u56DE\u6570", sub: "TrackCube \u3068 DrawPattern", tone: "accent", anchor: "sum-real" })] })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
