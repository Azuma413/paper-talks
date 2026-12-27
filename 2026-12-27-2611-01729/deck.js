import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-CCa6l-z9.js';

const liberoEpochs = [1, 10, 100];
const liberoOde = [75.8, 93.4, 93.1];
const liberoFmDit = [13.5, 80.1, 85.4];
const liberoA2a = [42.2, 86.9, 85.6];
const perturbOn = [80.0, 94.0];
const perturbOff = [67.5, 89.0];
const regOde = [80.0, 94.0, 62.4];
const regMlp = [42.0, 91.5, 35.8];
const realRobots = ['単腕', '双腕', '器用ハンド', 'ヒューマノイド'];
const realTimeFm = [64.5, 31.0, 36.3, 67.0];
const realTimeOde = [15.1, 8.4, 10.3, 46.0];
const boundaryFm = [8.0, 5.4, 6.2, 1.5];
const boundaryOde = [1.4, 1.0, 0.7, 0.4];
const realTasks = [
    {
        robot: '単腕 Franka（50 エポック）',
        tasks: [
            { name: 'マンゴーを箱へ', ours: 95, base: 75 },
            { name: '鍵を掛ける', ours: 90, base: 75 },
            { name: '靴下を引き出しへ', ours: 75, base: 40 },
            { name: 'ブロック挿入', ours: 70, base: 20 },
        ],
    },
    {
        robot: '双腕 R1 Lite',
        tasks: [
            { name: '花瓶に挿す（ポピー）', ours: 30, base: 20 },
            { name: '花瓶に挿す（ダリア）', ours: 60, base: 40 },
            { name: '電子レンジ', ours: 75, base: 20 },
            { name: '花 2 本（1 本成功）', ours: 55, base: 20 },
            { name: '花 2 本（両方成功）', ours: 10, base: 5 },
            { name: 'タオルをたたむ', ours: 45, base: 15 },
            { name: '引き出し', ours: 60, base: 0 },
        ],
    },
    {
        robot: '器用ハンド Sharpa',
        tasks: [
            { name: '缶を皿へ', ours: 90, base: 70 },
            { name: 'カードを配る', ours: 10, base: 0 },
            { name: 'カップを起こす', ours: 85, base: 0 },
            { name: '錠剤を注ぐ', ours: 85, base: 50 },
            { name: 'キューブを積む', ours: 65, base: 0 },
        ],
    },
    {
        robot: 'ヒューマノイド G1',
        tasks: [
            { name: 'おもちゃを箱へ', ours: 60, base: 35 },
            { name: '電子レンジ', ours: 70, base: 30 },
            { name: 'かごを机へ', ours: 95, base: 60 },
            { name: '枕をソファへ', ours: 60, base: 20 },
        ],
    },
];
const armShare = [
    { name: 'デモ', left: 50, right: 50, anchor: 'arm-demo' },
    { name: 'ODE Policy', left: 40, right: 60, anchor: 'arm-ode' },
    { name: 'FM-DiT', left: 70, right: 30, anchor: 'arm-fm' },
];
const gripperRows = [
    ['ランプ（論文の既定）', '80.0', '92.5', '94.8', '94.0', '74', '82', '87'],
    ['別の分類ヘッド', '75.5', '94.8', '95.3', '94.8', '89', '90', '87'],
    ['2 値のまま積分', '75.3', '92.0', '89.5', '90.3', '77', '69', '78'],
];

const { Arrow,MUTED,Step: Step$1,Svg,palette } = Object.assign({}, __siteDeck0);
const line = (pts) => pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
function PathMatchingSketch() {
    const x0 = 60;
    const dx = 56;
    const demoY = [190, 150, 166, 108, 128, 76, 104, 58, 74];
    const pathY = [190, 170, 149, 129, 112, 98, 87, 79, 74];
    const demo = demoY.map((y, i) => [x0 + i * dx, y]);
    const path = pathY.map((y, i) => [x0 + i * dx, y]);
    return (jsxRuntimeExports.jsxs(Svg, { w: 572, h: 250, children: [jsxRuntimeExports.jsx("line", { x1: 40, y1: 222, x2: 545, y2: 222, stroke: palette.line, strokeWidth: 2 }), jsxRuntimeExports.jsx("text", { x: 545, y: 245, textAnchor: "end", fontSize: 18, fill: palette.ink, children: "\u30ED\u30DC\u30C3\u30C8\u306E\u6642\u9593 t" }), jsxRuntimeExports.jsx("g", { "data-anchor": "sketch-demo", children: demo.map(([x, y], i) => (jsxRuntimeExports.jsx("circle", { cx: x, cy: y, r: 7, fill: palette.navy }, i))) }), jsxRuntimeExports.jsx(Step$1, { as: "g", n: 1, fx: "fade", children: jsxRuntimeExports.jsx("path", { d: line(path), fill: "none", stroke: palette.accentMark, strokeWidth: 5, strokeLinecap: "round" }) }), jsxRuntimeExports.jsx(Step$1, { as: "g", n: 2, fx: "fade", children: demo.map(([x, y], i) => {
                    const py = path[i]?.[1] ?? y;
                    return Math.abs(py - y) > 3 ? (jsxRuntimeExports.jsx("line", { x1: x, y1: y, x2: x, y2: py, stroke: palette.red, strokeWidth: 4 }, i)) : null;
                }) }), jsxRuntimeExports.jsx("circle", { cx: 300, cy: 26, r: 7, fill: palette.navy }), jsxRuntimeExports.jsx("text", { x: 316, y: 32, fontSize: 18, fill: palette.ink, children: "\u30C7\u30E2\u306E\u6307\u4EE4" }), jsxRuntimeExports.jsx("line", { x1: 412, y1: 26, x2: 440, y2: 26, stroke: palette.accentMark, strokeWidth: 5 }), jsxRuntimeExports.jsx("text", { x: 448, y: 32, fontSize: 18, fill: palette.ink, children: "\u7A4D\u5206\u3057\u305F\u7D4C\u8DEF" })] }));
}
function PerturbationSketch() {
    const x0 = 70;
    const dx = 52;
    const demo = Array.from({ length: 9 }, (_, i) => [x0 + i * dx, 205 - i * 5 - 14 * Math.sin(i * 0.7)]);
    const target = demo.map(([x, y], i) => [x, y - 120 * Math.pow(0.7, i)]);
    const start = target[0] ?? [x0, 85];
    const base = demo[0] ?? [x0, 205];
    return (jsxRuntimeExports.jsxs(Svg, { w: 560, h: 270, children: [jsxRuntimeExports.jsx("path", { d: line(demo), fill: "none", stroke: palette.navy, strokeWidth: 4, strokeDasharray: "9 7" }), jsxRuntimeExports.jsx("text", { x: 490, y: 222, textAnchor: "end", fontSize: 18, fill: palette.ink, children: "\u30C7\u30E2\u306E\u7D4C\u8DEF" }), jsxRuntimeExports.jsxs("g", { "data-anchor": "sketch-delta", children: [jsxRuntimeExports.jsx(Arrow, { x1: base[0], y1: base[1] - 8, x2: start[0], y2: start[1] + 10, color: palette.accent }), jsxRuntimeExports.jsx("text", { x: start[0] - 34, y: (start[1] + base[1]) / 2 + 6, fontSize: 24, fontStyle: "italic", fill: palette.accent, children: "\u03B4" })] }), jsxRuntimeExports.jsxs("g", { "data-anchor": "sketch-return", children: [jsxRuntimeExports.jsx("path", { d: line(target), fill: "none", stroke: palette.accentMark, strokeWidth: 5, strokeLinecap: "round" }), target.map(([x, y], i) => (jsxRuntimeExports.jsx("circle", { cx: x, cy: y, r: 6, fill: palette.accentMark }, i)))] }), jsxRuntimeExports.jsx("text", { x: 210, y: 92, fontSize: 18, fill: palette.accent, fontWeight: 700, children: "\u76EE\u6A19\u306E\u7D4C\u8DEF\uFF08\u305A\u308C\u3092\u6BCE\u56DE \u03C1 \u500D\u306B\u7E2E\u3081\u308B\uFF09" }), jsxRuntimeExports.jsx("text", { x: 70, y: 250, fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }));
}
const ROW = 28;
const HEAD = 28;
const PLOT_X = 232;
const PLOT_W = 230;
function Dumbbell({ groups, y0 }) {
    let y = y0;
    return (jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: groups.map((g) => {
            const headY = y;
            y += HEAD;
            const rows = g.tasks.map((t) => {
                const cy = y + ROW / 2;
                y += ROW;
                return { ...t, cy };
            });
            const bottom = y;
            y += 12;
            return (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("text", { x: 0, y: headY + 21, fontSize: 19, fontWeight: 700, fill: palette.navy, children: g.robot }), [0, 50, 100].map((v) => (jsxRuntimeExports.jsx("line", { x1: PLOT_X + (PLOT_W * v) / 100, x2: PLOT_X + (PLOT_W * v) / 100, y1: headY + HEAD, y2: bottom, stroke: palette.line, strokeWidth: 1.5 }, v))), rows.map((r) => {
                        const xo = PLOT_X + (PLOT_W * r.ours) / 100;
                        const xb = PLOT_X + (PLOT_W * r.base) / 100;
                        const micro = g.robot.startsWith('双腕') && r.name === '電子レンジ';
                        return (jsxRuntimeExports.jsxs("g", { "data-anchor": micro ? 'row-microwave' : undefined, children: [jsxRuntimeExports.jsx("text", { x: 8, y: r.cy + 6, fontSize: 18, fill: palette.ink, children: r.name }), jsxRuntimeExports.jsx("line", { x1: xb, x2: xo, y1: r.cy, y2: r.cy, stroke: palette.accentMark, strokeWidth: 4 }), jsxRuntimeExports.jsx("circle", { cx: xb, cy: r.cy, r: 7, fill: MUTED }), jsxRuntimeExports.jsx("circle", { cx: xo, cy: r.cy, r: 8, fill: palette.accentMark }), jsxRuntimeExports.jsx("text", { x: xb - 11, y: r.cy + 6, fontSize: 18, textAnchor: "end", fill: palette.ink, children: r.base }), jsxRuntimeExports.jsx("text", { x: xo + 13, y: r.cy + 6, fontSize: 18, fontWeight: 700, fill: palette.accent, children: r.ours })] }, r.name));
                    })] }, g.robot));
        }) }));
}
function RealTaskChart() {
    const [franka, dual, hand, humanoid] = realTasks;
    if (!franka || !dual || !hand || !humanoid)
        return null;
    return (jsxRuntimeExports.jsxs(Svg, { w: 1080, h: 380, children: [jsxRuntimeExports.jsx("g", { "data-anchor": "group-franka", children: jsxRuntimeExports.jsx(Dumbbell, { groups: [franka], y0: 0 }) }), jsxRuntimeExports.jsx(Dumbbell, { groups: [dual], y0: HEAD + ROW * 4 + 12 }), jsxRuntimeExports.jsxs("g", { transform: "translate(570 0)", children: [jsxRuntimeExports.jsx(Dumbbell, { groups: [hand], y0: 0 }), jsxRuntimeExports.jsx(Dumbbell, { groups: [humanoid], y0: HEAD + ROW * 5 + 12 }), jsxRuntimeExports.jsxs("g", { transform: "translate(0 340)", children: [jsxRuntimeExports.jsx("circle", { cx: 16, cy: 16, r: 8, fill: palette.accentMark }), jsxRuntimeExports.jsx("text", { x: 32, y: 22, fontSize: 18, fill: palette.ink, children: "ODE Policy" }), jsxRuntimeExports.jsx("circle", { cx: 160, cy: 16, r: 7, fill: MUTED }), jsxRuntimeExports.jsx("text", { x: 176, y: 22, fontSize: 18, fill: palette.ink, children: "\u30D9\u30FC\u30B9\u30E9\u30A4\u30F3\u306E\u6700\u9AD8\u5024\uFF08\u6210\u529F\u7387 %\uFF09" })] })] })] }));
}
function ArmShareBars() {
    const x = 290;
    const w = 800;
    return (jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 112, children: [armShare.map((r, i) => {
                const y = 2 + i * 37;
                const lw = (w * r.left) / 100;
                return (jsxRuntimeExports.jsxs("g", { "data-anchor": r.anchor, children: [jsxRuntimeExports.jsx("text", { x: 276, y: y + 22, textAnchor: "end", fontSize: 20, fontWeight: 700, fill: palette.ink, children: r.name }), jsxRuntimeExports.jsx("rect", { x: x, y: y, width: lw, height: 31, fill: palette.fillBlue, stroke: palette.blue, strokeWidth: 2 }), jsxRuntimeExports.jsx("rect", { x: x + lw, y: y, width: w - lw, height: 31, fill: palette.fillAccent, stroke: palette.accentMark, strokeWidth: 2 }), jsxRuntimeExports.jsxs("text", { x: x + lw / 2, y: y + 22, textAnchor: "middle", fontSize: 19, fill: palette.ink, children: ["\u5DE6\u8155 ", r.left, "%"] }), jsxRuntimeExports.jsxs("text", { x: x + lw + (w - lw) / 2, y: y + 22, textAnchor: "middle", fontSize: 19, fill: palette.ink, children: ["\u53F3\u8155 ", r.right, "%"] })] }, r.name));
            }), jsxRuntimeExports.jsx("text", { x: 0, y: 24, fontSize: 18, fill: palette.ink, children: "\u30C8\u30DE\u30C8\u3092\u5165\u308C\u308B\u8155" })] }));
}
function RampSketch() {
    const panel = (tx, label, d, color, anchor) => (jsxRuntimeExports.jsxs("g", { transform: `translate(${tx} 0)`, "data-anchor": anchor, children: [jsxRuntimeExports.jsx("rect", { x: 0, y: 34, width: 300, height: 104, rx: 8, fill: palette.white, stroke: palette.line, strokeWidth: 2 }), jsxRuntimeExports.jsx("path", { d: d, fill: "none", stroke: color, strokeWidth: 5, strokeLinejoin: "round" }), jsxRuntimeExports.jsx("text", { x: 150, y: 22, textAnchor: "middle", fontSize: 19, fontWeight: 700, fill: palette.ink, children: label })] }));
    return (jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 176, children: [panel(20, 'デモの 2 値の指令', 'M20 120 H150 V54 H280', palette.navy, 'ramp-binary'), jsxRuntimeExports.jsx(Arrow, { x1: 336, y1: 86, x2: 428, y2: 86 }), panel(442, '学習の目標：短いランプ', 'M20 120 H120 L180 54 H280', palette.accentMark, 'ramp-target'), jsxRuntimeExports.jsx(Arrow, { x1: 758, y1: 86, x2: 850, y2: 86 }), panel(864, '実行：しきい値で 2 値へ', 'M20 120 H156 V54 H280', palette.navy, 'ramp-exec'), jsxRuntimeExports.jsx("text", { x: 592, y: 166, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09\uFF0E\u6A2A\u8EF8\u306F\u6642\u9593\uFF0C\u7E26\u8EF8\u306F\u30B0\u30EA\u30C3\u30D1\u306E\u958B\u9589" })] }));
}

const { BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,LineChart,Note,PaperFigure,ProjectVideo,Row,Stack,Stat,Step,SymbolLegend,Table,TwoColumn } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'ODE Policy の解説' };
const slides = [
    {
        id: 's01',
        kind: 'cover',
        chapter: '論文解説',
        title: 'ODE Policy：行動の値ではなく，行動の変化を学ぶ',
        msg: '速度場をロボットの物理時間で積分し，前の指令から次の指令を作る',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Jia et al.\uFF0C2026\uFF08arXiv:2611.01729v2\uFF09" }),
    },
    {
        id: 's02',
        chapter: '背景',
        sec: '従来のポリシー',
        title: '行動の値を直接出すと何が困るのか',
        msg: '動きの連続性までデータから学ぶので，境目で指令が跳び，推論も遅い',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.54, gap: 36, align: "center", left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 630, h: 480, crop: [0, 0, 0.518, 0.515], caption: "\u5F93\u6765\uFF1A\u884C\u52D5\u306E\u5024\u3092\u4E26\u3079\u3066\u51FA\u529B\u3059\u308B", regions: { head: [0.228, 0.08, 0.13, 0.17], stems: [0.372, 0.1, 0.095, 0.135], jump1: [0.192, 0.335, 0.045, 0.065], jump2: [0.293, 0.385, 0.045, 0.075] } }), right: jsxRuntimeExports.jsx(Bullets, { size: 24, gap: 22, items: [
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u89B3\u6E2C\u304B\u3089\u6B21\u306E\u884C\u52D5\u306E\u5024\u3092\u76F4\u63A5\u51FA\u3059\uFF08", jsxRuntimeExports.jsx(Em, { tone: "blue", children: "direct-action" }), "\uFF09"] }), anchor: 'direct' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u30C1\u30E3\u30F3\u30AF\u306E\u5883\u76EE\u3067", jsxRuntimeExports.jsx(Em, { children: "\u6307\u4EE4\u304C\u8DF3\u3076" }), "\u3053\u3068\u304C\u3042\u308B"] }), anchor: 'jump' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u62E1\u6563\u3084\u30D5\u30ED\u30FC\u306F\uFF0C1 \u30C1\u30E3\u30F3\u30AF\u306B", jsxRuntimeExports.jsx(Em, { children: "\u4F55\u5EA6\u3082\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u3092\u547C\u3076" })] }), n: 1, anchor: 'slow' },
                ] }) })),
    },
    {
        id: 's03',
        chapter: '背景',
        sec: '関連研究',
        title: 'ODE を使うポリシーは前からある',
        msg: '違いは，どの時間で積分し，速度場にどんな制約を置くか',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { fontSize: 26, columns: ['流れ', '何を ODE で書くか', '積分する時間', '制約・弱点'], align: ['left', 'left', 'left', 'left'], rows: [
                        ['DMP など', '行動の変化', '物理時間', '形や安定性の制約で，動きが少数'],
                        ['拡散・フローマッチング', 'ノイズから行動への変換', '生成のための時間', 'チャンクを毎回作り直す'],
                        ['ODE Policy', '行動の変化', '物理時間', '構造の制約なし'],
                    ], highlightRow: 2, rowAnchors: { 0: 'row-dmp', 1: 'row-flow', 2: 'row-ode' }, colWidths: [240, 280, 220, 444] }), jsxRuntimeExports.jsx(Callout, { n: 1, anchor: "question", title: "\u3053\u306E\u8AD6\u6587\u306E\u63D0\u6848", children: "\u884C\u52D5\u306E\u901F\u5EA6\u5834\u3092\u5B66\u3073\uFF0C\u7269\u7406\u6642\u9593\u3067\u7A4D\u5206\u3057\u3066\u6307\u4EE4\u3092\u4F5C\u308B" })] })),
    },
    {
        id: 's04',
        chapter: '手法',
        sec: '全体像',
        title: '出力を行動の値から速度場に置き換える',
        msg: 'エンコーダは従来のまま，前の指令から積分して次の指令を作る',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.54, gap: 36, align: "center", left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 630, h: 480, crop: [0.522, 0, 0.478, 0.515], caption: "ODE Policy\uFF1A\u901F\u5EA6\u5834\u3092\u5B66\u3093\u3067\u7A4D\u5206\u3059\u308B", regions: { encoder: [0.605, 0.12, 0.14, 0.09], field: [0.75, 0.115, 0.185, 0.145], join: [0.668, 0.285, 0.05, 0.155] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Bullets, { size: 24, gap: 18, items: [
                            { text: jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "\u89B3\u6E2C\u3092\u57CB\u3081\u8FBC\u307F z\u209C \u306B\u3059\u308B\u6240\u306F\u5F93\u6765\u3068\u540C\u3058" }), anchor: 'same' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u884C\u52D5\u306E", jsxRuntimeExports.jsx(Em, { children: "\u901F\u5EA6\u5834 f\u03B8" }), " \u3092\u51FA\u529B\u3059\u308B"] }), anchor: 'out-field' },
                        ] }), jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['チャンクの中で', '対象'], rows: [['固定する', '観測の埋め込み zₜ'], ['積分で進める', '指令 a（前の指令から開始）']], align: ['left', 'left'], rowAnchors: { 0: 'fixed', 1: 'moving' } })] }) })),
    },
    {
        id: 's05',
        chapter: '手法',
        sec: '速度場と積分',
        title: '次の指令は，前の指令に速度の積分を足したもの',
        msg: '連続する指令の関係は，データではなく式の形で決まる',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Equation, { size: 30, label: "\u901F\u5EA6\u5834\uFF1A\u3044\u307E\u306E\u884C\u52D5\u3068\u89B3\u6E2C\u304B\u3089\uFF0C\u884C\u52D5\u306E\u5909\u308F\u308A\u65B9\u3092\u6C7A\u3081\u308B", tex: String.raw `\htmlData{anchor=adot}{\dot a(t)} = f_\theta\big(\htmlData{anchor=a-in}{a(t)},\ \htmlData{anchor=z-in}{z_t}\big)` }), jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "int", size: 30, tex: String.raw `\hat a_{t+k} = @1 + @2`, terms: [
                        { tex: String.raw `\hat a_{t+k-1}`, label: '1 つ前の指令から出発する', step: 1 },
                        { tex: String.raw `\int_{t+k-1}^{t+k} f_\theta\big(a(t'), z_t\big)\,dt'`, label: '1 制御ステップ分の変化を足す', step: 2 },
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 3, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u30AA\u30A4\u30E9\u30FC\u6CD5\u3067\u8DB3\u308A\u308B\u306A\u3089\uFF0C\u4E2D\u8EAB\u306F\u300C\u524D\u306E\u6307\u4EE4\u306B\u5897\u5206\u3092\u8DB3\u3059\u300D\u518D\u5E30" })] })),
    },
    {
        id: 's06',
        chapter: '手法',
        sec: '学習',
        title: '速度ではなく，積分した経路をデモに合わせる',
        msg: '速度の正解ラベルを作らず，積分の各ステップを通して勾配を流す',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, align: "center", left: jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "loss", size: 28, tex: String.raw `\mathcal{L}_{\mathrm{path}} = \frac{1}{H}\sum_{k=0}^{H-1}\big\lVert @1 - @2 \big\rVert^2`, terms: [
                    { tex: String.raw `\hat a_{t+k}`, label: '速度場を積分して得た指令', step: 1 },
                    { tex: String.raw `a_{t+k}`, label: 'デモの指令', step: 2 },
                ] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(PathMatchingSketch, {}), jsxRuntimeExports.jsx(Note, { label: "\u56F3", children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09\uFF0E\u8D64\u7DDA\u306F\u640D\u5931\u306E\u305A\u308C" }), jsxRuntimeExports.jsx(Note, { label: "\u8A18\u53F7", children: "H\uFF1A\u30C1\u30E3\u30F3\u30AF\u306E\u9577\u3055\uFF08LIBERO \u3067\u306F 8\uFF09" })] }) })),
    },
    {
        id: 's07',
        chapter: '手法',
        sec: '縮小摂動',
        title: '出発点をずらして，デモへの戻り方を教える',
        msg: '縮小摂動がないと，たまった誤差でデモから外れやすい',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, align: "center", left: jsxRuntimeExports.jsxs(Stack, { gap: 12, children: [jsxRuntimeExports.jsx(Equation, { size: 28, label: "k \u30B9\u30C6\u30C3\u30D7\u76EE\u306E\u76EE\u6A19\uFF08\u03B4\uFF1A\u51FA\u767A\u70B9\u306E\u6442\u52D5\uFF0C\u03C1\uFF1A\u6E1B\u8870\u7387\uFF09", tex: String.raw `\htmlData{anchor=demo-term}{a_{t+k}} + \htmlData{anchor=decay-term}{\rho^{k+1}\delta}` }), jsxRuntimeExports.jsx(PerturbationSketch, {})] }), right: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 564, h: 410, title: "LIBERO \u306E\u6210\u529F\u7387\uFF08%\uFF0C1 \u30B7\u30FC\u30C9\uFF09", yMax: 100, decimals: 1, categories: ['1 エポック', '20 エポック'], series: [{ name: '摂動なし', values: perturbOff }, { name: '摂動あり', values: perturbOn }], anchors: { '1 エポック': 'bar-ep1', '20 エポック': 'bar-ep20' } }) }), jsxRuntimeExports.jsx(Note, { label: "\u8A2D\u5B9A", anchor: "setting", children: "LIBERO \u3067\u306F\u5B66\u7FD2\u533A\u9593\u306E\u534A\u5206\u3092\u7D04 1 cm\u30FB0.03 rad \u305A\u3089\u3059\uFF08\u03C1 = 0.7\uFF09" })] })),
    },
    {
        id: 's08',
        chapter: '手法',
        sec: '推論',
        title: 'チャンクは計測値ではなく，前の指令から始める',
        msg: '前の指令から積分を続けると，学習の序盤も境目の滑らかさも良くなる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 32, align: "center", left: jsxRuntimeExports.jsx(PaperFigure, { fig: "figu10", w: 700, h: 460, crop: [0.253, 0, 0.5, 1], caption: "\u5DE6\uFF1A\u6210\u529F\u7387\uFF0C\u53F3\uFF1A\u5883\u76EE\u306E\u5909\u5316 \u00F7 \u30C1\u30E3\u30F3\u30AF\u5185\u306E\u5909\u5316", credit: "\u51FA\u5178: arXiv:2611.01729 Fig. C10\uFF08\u90E8\u5206\uFF09", regions: { ep1: [0.33, 0.33, 0.035, 0.37], ep20: [0.468, 0.15, 0.03, 0.08], restart: [0.59, 0.2, 0.155, 0.13], seamless: [0.59, 0.62, 0.155, 0.08] } }), right: jsxRuntimeExports.jsx(Bullets, { size: 24, gap: 22, items: [
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "Seamless" }), "\uFF1A\u524D\u306E\u30C1\u30E3\u30F3\u30AF\u306E\u6700\u5F8C\u306E\u6307\u4EE4\u304B\u3089\u7A4D\u5206"] }), anchor: 'seamless-text' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { tone: "blue", children: "Restart" }), "\uFF1A\u8A08\u6E2C\u3057\u305F\u72B6\u614B\u304B\u3089\u59CB\u3081\u76F4\u3059"] }), anchor: 'restart-text' },
                    { text: jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "20 \u30A8\u30DD\u30C3\u30AF\u76EE\u306F\u540C\u3058\u6210\u529F\u7387\u3067\u3082\uFF0C\u5883\u76EE\u306E\u8DF3\u3073\u306F\u6B8B\u308B" }), n: 1, anchor: 'jump-text' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u5DEE\u5206\u306E\u6307\u4EE4\u306F\uFF0C", jsxRuntimeExports.jsx(Em, { children: "\u76EE\u6A19\u59FF\u52E2\u306B\u76F4\u3057\u3066\u304B\u3089" }), "\u7A4D\u5206"] }), n: 2, anchor: 'convert' },
                ] }) })),
    },
    {
        id: 's09',
        chapter: '手法',
        sec: '多峰性',
        title: '左右どちらも正解のとき，どう片方を選ぶか',
        msg: 'チャンクの初めに向きを 1 つ選び，速度場全体をそちらへ傾ける',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.56, gap: 32, align: "center", left: jsxRuntimeExports.jsxs(Row, { gap: 16, children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 310, h: 480, crop: [0, 0.59, 0.192, 0.41], caption: "\u5E73\u5747\u306E\u901F\u5EA6\u5834", anchor: "plain" }), jsxRuntimeExports.jsx(PaperFigure, { n: 1, fig: "fig2", w: 310, h: 480, crop: [0.578, 0.59, 0.195, 0.41], caption: "diversity head \u3042\u308A", anchor: "withhead" })] }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Equation, { size: 30, label: "diversity head \u3092\u8DB3\u3057\u305F\u901F\u5EA6", tex: String.raw `\dot a = f_\theta(a, z_t) + \htmlData{anchor=lambda}{\lambda_k} \odot \htmlData{anchor=eps}{\varepsilon}` }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                                { tex: String.raw `\varepsilon`, label: '混合ガウスから選ぶ向き（チャンク内で固定）' },
                                { tex: String.raw `\lambda_k`, label: 'ステップ k ごとの足す強さ' },
                                { tex: String.raw `\odot`, label: '要素ごとの積' },
                            ] })] }) }) })),
    },
    {
        id: 's10',
        chapter: '手法',
        sec: '強化学習',
        title: '強化学習では，前の指令に足すだけの actor になる',
        msg: '前の指令がそのまま残る項があり，勾配が時間をさかのぼって届く',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.52, gap: 36, align: "center", left: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Equation, { size: 30, label: "1 \u5236\u5FA1\u30B9\u30C6\u30C3\u30D7\u306B 1 \u56DE\u306E\u30AA\u30A4\u30E9\u30FC\u6CD5", tex: String.raw `\hat a_t = \htmlData{anchor=identity}{\hat a_{t-1}} + \htmlData{anchor=rl-field}{f_\theta(\hat a_{t-1}, z_t)}` }), jsxRuntimeExports.jsxs(Row, { gap: 20, children: [jsxRuntimeExports.jsx(Stat, { n: 1, value: "+30%", label: "\u8A55\u4FA1\u30EA\u30BF\u30FC\u30F3\u306E\u5DEE", sub: "\u5B66\u7FD2\u958B\u59CB\u304B\u3089 30 \u5206\u672A\u6E80", tone: "accent", anchor: "gain" }), jsxRuntimeExports.jsx(Stat, { n: 1, value: "1.0\u301C1.1", label: "\u6700\u521D\u306E\u884C\u52D5\u306B\u5C4A\u304F\u52FE\u914D", sub: "\u6700\u5F8C\u306E\u884C\u52D5\u3068\u306E\u6BD4\uFF0E\u5F93\u6765\u306F\u7D04 0.57", anchor: "grad" })] }), jsxRuntimeExports.jsx(Note, { n: 2, label: "\u6761\u4EF6", anchor: "bound", children: "1 \u30B9\u30C6\u30C3\u30D7\u306E\u5909\u5316\u306B\u4E0A\u9650\u3092\u4ED8\u3051\u3066\u5B66\u7FD2" })] }), right: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid27", w: 548, h: 390, caption: "\u5B9F\u6A5F\u306E G1\uFF08actor \u306F\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u3067\u5B66\u7FD2\uFF09", anchor: "dance" }) })),
    },
    {
        id: 's11',
        chapter: '実験',
        sec: '学習の速さ',
        title: '1 エポック目から高い成功率に届くか',
        msg: 'LIBERO を 1 周学ぶだけで 75.8%，ベースラインの最高は 43.2%',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 36, align: "center", left: jsxRuntimeExports.jsx(LineChart, { w: 690, h: 470, title: "LIBERO \u306E\u6210\u529F\u7387\uFF083 \u30B7\u30FC\u30C9\u5E73\u5747\uFF0C\u30D9\u30FC\u30B9\u30E9\u30A4\u30F3\u306F\u629C\u7C8B\uFF09", unit: "%", yMin: 0, yMax: 100, logX: true, decimals: 1, x: liberoEpochs, xTicks: liberoEpochs, xLabel: "\u30A8\u30DD\u30C3\u30AF\uFF08\u5BFE\u6570\u8EF8\uFF09", series: [
                    { name: 'ODE Policy', values: liberoOde, anchor: 'line-ours' },
                    { name: 'A2A-DiT', values: liberoA2a, anchor: 'line-a2a' },
                    { name: 'FM-DiT', values: liberoFmDit, anchor: 'line-fm' },
                ], highlight: "ODE Policy" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Note, { label: "\u6761\u4EF6", children: "\u30A8\u30F3\u30B3\u30FC\u30C0\u3068\u30C7\u30FC\u30BF\u306F\u5171\u901A\uFF0EFM \u306F\u30D5\u30ED\u30FC\u30DE\u30C3\u30C1\u30F3\u30B0\uFF0CA2A \u306F\u904E\u53BB\u306E\u884C\u52D5\u304B\u3089\u59CB\u3081\u308B\u30D5\u30ED\u30FC" }), jsxRuntimeExports.jsx(Stat, { n: 1, value: "\u30C7\u30E2 1/5", label: "\u3067 FM-DiT \u306E\u5168\u30C7\u30E2\u5B66\u7FD2\u306B\u4E26\u3076", sub: "86.6% \u3068 85.4%\uFF08100 \u30A8\u30DD\u30C3\u30AF\u76EE\uFF09", tone: "accent", anchor: "fifth" })] }) })),
    },
    {
        id: 's12',
        chapter: '実験',
        sec: 'アブレーション',
        title: '効いたのは積分か，ネットワークか',
        msg: '同じネットワークで値を直接回帰すると，序盤と汎化で大きく落ちる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(BarChart, { w: 1184, h: 335, title: "\u540C\u3058\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u3067\u306E\u6BD4\u8F03\uFF08\u6210\u529F\u7387 %\uFF09", yMax: 100, decimals: 1, categories: ['LIBERO 1 エポック', 'LIBERO 20 エポック', 'LIBERO-plus 10 エポック'], series: [{ name: '行動の値を直接回帰', values: regMlp }, { name: 'ODE Policy', values: regOde }], anchors: { 'LIBERO 1 エポック': 'reg-ep1', 'LIBERO 20 エポック': 'reg-ep20', 'LIBERO-plus 10 エポック': 'reg-plus' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u524D\u306E\u6307\u4EE4\u304B\u3089\u306E\u5897\u5206\u3092\u4E00\u62EC\u3067\u56DE\u5E30\u3059\u308B\u7248\u3068\u6BD4\u3079\u308B\u3068\uFF0C\u7A4D\u5206\u306E\u52B9\u679C\u3092\u5207\u308A\u5206\u3051\u3089\u308C\u308B" })] })),
    },
    {
        id: 's13',
        chapter: '実験',
        sec: 'VLA',
        title: 'VLA の行動ヘッドを置き換えるとどうなるか',
        msg: 'π0.5 では約 3% のパラメータのヘッドで，1 エポック目に 96.0% に届く',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.53, gap: 34, align: "center", left: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['1 エポック目の成功率', 'LIBERO', 'LIBERO-plus'], rows: [
                            ['ODE ヘッド（13.7M）', '96.0%', '71.5%'],
                            ['FM・事前学習済み（430M）', '88.0%', '69.2%'],
                            ['FM・乱数から学習（430M）', '75.5%', '52.6%'],
                        ], highlightRow: 0, rowAnchors: { 0: 'row-ode', 1: 'row-fm', 2: 'row-fmr' }, colWidths: [320, 130, 150] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u77ED\u3044\u5FAE\u8ABF\u6574\u306A\u3089 ODE \u30D8\u30C3\u30C9\uFF0C\u9577\u304F\u5B66\u7FD2\u3057\u3066\u6C4E\u5316\u3092\u72D9\u3046\u306A\u3089\u4E8B\u524D\u5B66\u7FD2\u6E08\u307F\u306E\u30D8\u30C3\u30C9" })] }), right: jsxRuntimeExports.jsx(PaperFigure, { n: 1, fig: "fig7", w: 530, h: 490, crop: [0.337, 0.665, 0.318, 0.335], caption: "LIBERO-plus\uFF08\u5B66\u7FD2\u306B\u306A\u3044\u5909\u5316\uFF09\u3067\u306E\u63A8\u79FB\uFF0C1 \u30B7\u30FC\u30C9", regions: { 'h-cross': [0.49, 0.745, 0.16, 0.05] } }) })),
    },
    {
        id: 's14',
        chapter: '実験',
        sec: '実機',
        title: '実機 18 タスクで成功率はどう変わるか',
        msg: 'ベースラインのある 18 タスクすべてで，ODE Policy の成功率が最も高い',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Row, { justify: "center", children: jsxRuntimeExports.jsx(RealTaskChart, {}) }), jsxRuntimeExports.jsx(Note, { n: 1, label: "\u691C\u5B9A", anchor: "fisher", children: "\u5404 20 \u8A66\u884C\uFF0E\u5358\u72EC\u3067\u6709\u610F\u306A\u306E\u306F 18 \u30BF\u30B9\u30AF\u4E2D 10\uFF08Fisher \u306E\u6B63\u78BA\u691C\u5B9A\uFF0CP < 0.05\uFF09" })] })),
    },
    {
        id: 's15',
        chapter: '実験',
        sec: '実機の多峰性',
        title: '引き出しタスクで両方の腕を使い分けるか',
        msg: 'ODE Policy は左右どちらの腕でも入れ，成功率は 60%',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 36, justify: "center", children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid44", w: 540, h: 362, caption: "ODE Policy\uFF1A\u53F3\u8155\u3067\u5165\u308C\uFF0C\u5DE6\u8155\u3067\u9589\u3081\u308B", anchor: "vid-ode" }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid46", w: 540, h: 362, caption: "FM-DiT\uFF1A\u3064\u304B\u3081\u305A\u306B\u7D42\u308F\u308B\uFF08\u6210\u529F\u7387 0%\uFF09", anchor: "vid-fm" })] }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(ArmShareBars, {}) })] })),
    },
    {
        id: 's16',
        chapter: '実験',
        sec: '速さと滑らかさ',
        title: '実機で速く，滑らかに動けるか',
        msg: '1 チャンクの生成が速く，境目の加速度はデモの 0.4〜1.4 倍に収まる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 574, h: 385, title: "1 \u30C1\u30E3\u30F3\u30AF\u306E\u751F\u6210\u6642\u9593\uFF08ms\uFF0C\u77ED\u3044\u307B\u3069\u826F\u3044\uFF09", decimals: 1, categories: realRobots, series: [{ name: 'FM-DiT', values: realTimeFm }, { name: 'ODE Policy', values: realTimeOde }], anchors: { 単腕: 'time-single', ヒューマノイド: 'time-humanoid' } }), right: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 574, h: 385, title: "\u5883\u76EE\u3067\u306E\u6307\u4EE4\u306E\u52A0\u901F\u5EA6\uFF08\u30C7\u30E2 = 1\uFF09", decimals: 1, categories: realRobots, series: [{ name: 'FM-DiT', values: boundaryFm }, { name: 'ODE Policy', values: boundaryOde }], anchors: { 単腕: 'acc-single', ヒューマノイド: 'acc-humanoid' }, anchor: "acc" }) }), jsxRuntimeExports.jsx(Note, { label: "\u6761\u4EF6", children: "\u30D2\u30E5\u30FC\u30DE\u30CE\u30A4\u30C9\u306E FM-DiT \u306F\uFF0CGR00T N1.7 \u306E\u5143\u306E\u884C\u52D5\u30D8\u30C3\u30C9" })] })),
    },
    {
        id: 's17',
        chapter: '考察',
        sec: '限界',
        title: '急に切り替わる信号は苦手',
        msg: '2 値のグリッパは，短いランプに直すか，別のヘッドで扱う',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(RampSketch, {}), jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['グリッパの扱い（成功率 %）', '全体 1', '5', '10', '20', 'Long 5', '10', '20'], rows: gripperRows, rowAnchors: { 0: 'row-ramp', 1: 'row-head', 2: 'row-raw' }, best: [null, 'max', 'max', 'max', 'max', 'max', 'max', null], colWidths: [384, 120, 110, 110, 110, 130, 110, 110] }), jsxRuntimeExports.jsx(Note, { n: 1, label: "\u8868", children: "\u5217\u306E\u6570\u5B57\u306F\u30A8\u30DD\u30C3\u30AF\uFF0E\u5168\u4F53\u306F LIBERO \u306E\u5E73\u5747\uFF0C1 \u30B7\u30FC\u30C9" })] })),
    },
    {
        id: 's18',
        chapter: 'まとめ',
        title: 'ODE Policy のまとめ',
        msg: '行動の変化を学んで積分すると，速く学べて，滑らかに動ける',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.54, gap: 36, align: "center", left: jsxRuntimeExports.jsx(Bullets, { stepped: true, size: 26, gap: 26, items: [
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u901F\u5EA6\u5834" }), "\u3092\u5B66\u3073\uFF0C\u524D\u306E\u6307\u4EE4\u304B\u3089\u7269\u7406\u6642\u9593\u3067\u7A4D\u5206\u3059\u308B"] }), anchor: 'sum-field' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u7A4D\u5206\u3057\u305F\u7D4C\u8DEF\u3092\u30C7\u30E2\u306B\u5408\u308F\u305B\uFF0C", jsxRuntimeExports.jsx(Em, { children: "\u6442\u52D5" }), "\u3067\u623B\u308A\u65B9\u3082\u6559\u3048\u308B"] }), anchor: 'sum-train' },
                    { text: jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "\u5B66\u7FD2\u306E\u5E8F\u76E4\uFF0C\u751F\u6210\u306E\u901F\u3055\uFF0C\u5883\u76EE\u306E\u6ED1\u3089\u304B\u3055\u306B\u52B9\u304F" }), anchor: 'sum-effect' },
                    { text: jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "2 \u5024\u306E\u4FE1\u53F7\u306B\u306F\uFF0C\u30E9\u30F3\u30D7\u306A\u3069\u306E\u5DE5\u592B\u304C\u8981\u308B" }), n: 2, anchor: 'sum-limit' },
                ] }), right: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid35", w: 530, h: 380, caption: "ODE Policy\uFF1A\u53CC\u8155\u3067\u96FB\u5B50\u30EC\u30F3\u30B8\u306B\u5165\u308C\u3066\u9589\u3081\u308B", anchor: "sum-video" }) })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
