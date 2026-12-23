import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const tab1 = {
    act: [30.0, 33.0, 45.0, 46.7, 48.3, 55.0],
    pi0: [55.0, 55.0, 43.3, 68.3, 76.7, 85.0],
};
const added = [0, 10, 20, 30, 40, 50];
const fig3 = {
    teleop: [30.0, 33.3, 35.0, 40.0, 38.3, 40.0],
    dagger: [30.0, 33.3, 36.7, 50.0, 51.7, 56.7],
    ours: 55.0,
};
const figS5 = {
    teleop: [55.0, 51.7, 56.7, 55.0, 58.3, 61.7],
    dagger: [55.0, 60.0, 58.3, 71.7, 75.0, 80.0],
    ours: 85.0,
};
const fig4base = [
    [0.4, 0.2],
    [0.5, 0.2],
    [0.3, 0.2],
];
const alloc = {
    g1: [14, 19, 11, 19, 16, 19],
    g5: [6, 26, 2, 26, 13, 26],
    g10: [1, 30, 0, 30, 7, 30],
};
const fig5 = {
    gammaX: ['1', '2', '5', '10'],
    gamma: [50.0, 51.7, 55.0, 38.3],
    sigmaX: ['0.5', '1', '2', '5'],
    sigma: [51.7, 55.0, 50.0, 40.0],
};
const pih = { act: [16.7, 31.7, 46.7, 43.3], pi0: [15.0, 26.7, 35.0, 41.7] };
const cs = { act: [13.3, 23.3, 28.3, 33.3], pi0: [33.3, 40.0, 43.3, 60.0] };

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,LineChart,Note,PaperFigure,Pipeline,Stack,Step,Svg,SvgBox,SymbolLegend,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'Twin-DAgger の解説' };
const T = (p) => (jsxRuntimeExports.jsx("text", { x: p.x, y: p.y, textAnchor: p.anchor ?? 'middle', fontSize: p.size ?? 20, fontWeight: p.bold ? 700 : 500, fill: p.fill ?? palette.ink, children: p.children }));
const CELL_TONE = (v) => (v <= 0.2 ? palette.fillAccent : v >= 0.4 ? palette.fillBlue : palette.soft);
const taskCats = ['ベース', 'R2R2R\n6→100 本', 'DAgger\n50 本', 'Twin-DAgger\n6→100 本'];
const slides = [
    {
        id: 's01', kind: 'cover', chapter: '論文解説',
        title: 'Twin-DAgger: 人の修正 6 本をデジタルツインで増やす模倣学習',
        msg: 'ポリシーが「いつ」「どこで」失敗したかに合わせてデータを作る',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Jiahang Li, Zhirui Zhang, Kairan Ding, et al.\uFF082026\uFF09" }),
    },
    {
        id: 's02', chapter: '背景', sec: 'DAgger',
        title: '実機の DAgger はなぜ大変なのか',
        msg: '介入 1 回で増える学習データは軌道 1 本だけ',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1140, h: 318, children: [jsxRuntimeExports.jsx("rect", { x: 20, y: 170, width: 1110, height: 100, rx: 14, fill: palette.fillBlue, stroke: palette.blue, strokeWidth: 2 }), jsxRuntimeExports.jsx(T, { x: 150, y: 256, fill: palette.navy, bold: true, children: "\u30C7\u30E2\u306E\u5206\u5E03" }), jsxRuntimeExports.jsx("path", { d: "M60 210 C 240 210, 340 190, 520 70", fill: "none", stroke: palette.navy, strokeWidth: 5, "data-anchor": "drift" }), jsxRuntimeExports.jsx("circle", { cx: 60, cy: 210, r: 9, fill: palette.navy }), jsxRuntimeExports.jsx("circle", { cx: 520, cy: 70, r: 11, fill: palette.red }), jsxRuntimeExports.jsx(T, { x: 270, y: 90, fill: palette.navy, children: "\u5C0F\u3055\u306A\u8AA4\u5DEE\u304C\u7A4D\u307F\u91CD\u306A\u308B" }), jsxRuntimeExports.jsx(T, { x: 520, y: 42, fill: palette.ink, bold: true, children: "\u5206\u5E03\u306E\u5916" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, fx: "fade", children: [jsxRuntimeExports.jsx("path", { d: "M520 70 C 680 30, 720 215, 880 215 L 1110 215", fill: "none", stroke: palette.accentMark, strokeWidth: 5, "data-anchor": "correction" }), jsxRuntimeExports.jsx(T, { x: 830, y: 100, fill: palette.accent, bold: true, children: "\u4EBA\u306E\u4ECB\u5165\u306B\u3088\u308B\u4FEE\u6B63" })] }), jsxRuntimeExports.jsx(T, { x: 1130, y: 304, anchor: "end", children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }), jsxRuntimeExports.jsx(Callout, { n: 2, anchor: "one-to-one", title: "\u5B9F\u6A5F DAgger \u306E\u8AB2\u984C", children: "\u4EBA\u306E\u624B\u9593\u3068\u8ECC\u9053\u306E\u6570\u304C 1 \u5BFE 1 \u306A\u306E\u3067\uFF0C\u591A\u69D8\u306A\u5931\u6557\u3092\u96C6\u3081\u304D\u308C\u306A\u3044" })] })),
    },
    {
        id: 's03', chapter: '背景', sec: '既存手法の課題',
        title: '一様に増やすだけでは足りない',
        msg: 'Twin-DAgger は，介入から失敗の時間と空間のパターンを読み取る',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 1110, h: 476, align: "center", style: { alignSelf: 'center' }, regions: {
                conventional: [0.003, 0.005, 0.26, 0.985], naive: [0.271, 0.005, 0.219, 0.985], ours: [0.498, 0.005, 0.499, 0.985],
                wasted: [0.296, 0.795, 0.167, 0.165], temporal: [0.761, 0.14, 0.211, 0.378], spatial: [0.761, 0.558, 0.211, 0.412],
            }, reveal: [{ n: 1, r: [0.268, 0, 0.226, 1] }, { n: 2, r: [0.496, 0, 0.504, 1] }] })),
    },
    {
        id: 's04', chapter: '手法', sec: '全体像',
        title: 'Twin-DAgger の 4 段階ループ',
        msg: '実機で失敗を調べ，デジタルツインで増やし，学習し直す',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Pipeline, { stepped: true, height: 160, steps: [
                        { label: '1. 事前学習', sub: '初期デモ 100 本', anchor: 'pre' },
                        { label: '2. 実機で探索', sub: '人が短く介入', tone: 'blue', anchor: 'explore' },
                        { label: '3. DT で拡張', sub: '時間と空間の情報', tone: 'accent', anchor: 'augment' },
                        { label: '4. 事後学習', sub: 'ポリシーを更新', anchor: 'post' },
                    ] }), jsxRuntimeExports.jsx(Step, { n: 3, children: jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 70, children: [jsxRuntimeExports.jsx("path", { d: "M1040 6 L 1040 42 L 440 42", fill: "none", stroke: palette.navy, strokeWidth: 3 }), jsxRuntimeExports.jsx(Arrow, { x1: 440, y1: 42, x2: 440, y2: 4 }), jsxRuntimeExports.jsx(T, { x: 740, y: 66, children: "\u66F4\u65B0\u3057\u305F\u30DD\u30EA\u30B7\u30FC\u3067\uFF0C\u6B21\u306E\u63A2\u7D22\u3078" })] }) }), jsxRuntimeExports.jsx(Equation, { n: 3, size: 30, anchor: "dpost", label: "\u4E8B\u5F8C\u5B66\u7FD2\u306E\u30C7\u30FC\u30BF = \u521D\u671F\u30C7\u30E2\uFF08\u56FA\u5B9A\uFF09 + DT \u3067\u4F5C\u3063\u305F\u62E1\u5F35\u30C7\u30FC\u30BF\uFF08\u66F4\u65B0\uFF09", tex: String.raw `\mathcal{D}_{\mathrm{post}} = \htmlData{anchor=dinit}{\mathcal{D}_{\mathrm{init}}} \cup \htmlData{anchor=daug}{\mathcal{D}_{\mathrm{aug}}}` }), jsxRuntimeExports.jsx(Note, { label: "\u7565\u8A9E", children: "DT = \u30C7\u30B8\u30BF\u30EB\u30C4\u30A4\u30F3\uFF08Digital Twin\uFF09\uFF0C\u5B9F\u74B0\u5883\u3092\u518D\u73FE\u3057\u305F\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u74B0\u5883" })] })),
    },
    {
        id: 's05', chapter: '手法', sec: '介入の記録',
        title: '介入付きの軌道には何を記録するか',
        msg: 'cₜ が切り替わる時刻から，介入の開始と終了が分かる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "traj", size: 34, tex: String.raw `\tau_\theta = \bigl\{\bigl(@1,\ @2\bigr)\bigr\}_{t=1}^{T} \cup\, @3`, terms: [
                        { tex: String.raw `\bm{s}_t`, label: '時刻 t のロボットの関節角', step: 0 },
                        { tex: String.raw `c_t`, label: '介入の印（0: ポリシー，1: 人）', step: 1 },
                        { tex: String.raw `\bm{p}^{\mathrm{obj}}_0`, label: '物体の初期姿勢（FoundationPose で推定）', step: 2 },
                    ] }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 210, n: 1, children: [jsxRuntimeExports.jsx("rect", { x: 90, y: 40, width: 420, height: 64, fill: palette.fillBlue, stroke: palette.blue, strokeWidth: 2 }), jsxRuntimeExports.jsx("rect", { x: 510, y: 40, width: 280, height: 64, fill: palette.fillAccent, stroke: palette.accentMark, strokeWidth: 2, "data-anchor": "int-seg" }), jsxRuntimeExports.jsx("rect", { x: 790, y: 40, width: 330, height: 64, fill: palette.fillBlue, stroke: palette.blue, strokeWidth: 2 }), jsxRuntimeExports.jsx(T, { x: 300, y: 80, children: "\u30DD\u30EA\u30B7\u30FC\u304C\u52D5\u304B\u3059  c = 0" }), jsxRuntimeExports.jsx(T, { x: 650, y: 80, fill: palette.accent, bold: true, children: "\u4EBA\u304C\u52D5\u304B\u3059  c = 1" }), jsxRuntimeExports.jsx(T, { x: 955, y: 80, children: "\u30DD\u30EA\u30B7\u30FC\u304C\u52D5\u304B\u3059  c = 0" }), jsxRuntimeExports.jsx(Arrow, { x1: 90, y1: 130, x2: 1130, y2: 130 }), jsxRuntimeExports.jsxs("g", { "data-anchor": "onset", children: [jsxRuntimeExports.jsx("line", { x1: 510, y1: 26, x2: 510, y2: 140, stroke: palette.red, strokeWidth: 4 }), jsxRuntimeExports.jsx(T, { x: 510, y: 166, bold: true, children: "\u4ECB\u5165\u306E\u958B\u59CB t_onset" })] }), jsxRuntimeExports.jsxs("g", { "data-anchor": "tend", children: [jsxRuntimeExports.jsx("line", { x1: 790, y1: 26, x2: 790, y2: 140, stroke: palette.navy, strokeWidth: 4 }), jsxRuntimeExports.jsx(T, { x: 790, y: 166, bold: true, children: "\u4ECB\u5165\u306E\u7D42\u4E86 t_end" })] }), jsxRuntimeExports.jsx(T, { x: 1130, y: 204, anchor: "end", children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] })] })),
    },
    {
        id: 's06', chapter: '手法', sec: 'デジタルツイン',
        title: '実機の修正をデジタルツインで再生して増やす',
        msg: '衝突せずタスクに成功した軌道だけを学習データに残す',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Stack, { gap: 12, align: "center", children: [jsxRuntimeExports.jsxs(Svg, { w: 980, h: 34, children: [jsxRuntimeExports.jsx(T, { x: 117, y: 25, fill: palette.navy, bold: true, size: 22, children: "\u5B9F\u6A5F\u306E\u4FEE\u6B63" }), jsxRuntimeExports.jsx(T, { x: 378, y: 25, fill: palette.navy, bold: true, size: 22, children: "DT \u3067\u306E\u518D\u751F" }), jsxRuntimeExports.jsx(T, { x: 752, y: 25, fill: palette.accent, bold: true, size: 22, children: "\u5897\u3084\u3057\u305F\u30B5\u30F3\u30D7\u30EB" })] }), jsxRuntimeExports.jsx(PaperFigure, { fig: "figu3", w: 980, h: 356, crop: [0, 0, 1, 0.462], align: "center", regions: { real: [0.018, 0.02, 0.205, 0.435], replay: [0.283, 0.02, 0.205, 0.435], samples: [0.548, 0.02, 0.435, 0.435] } })] }), jsxRuntimeExports.jsx(Bullets, { size: 22, gap: 8, items: [
                        { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["ManiSkill 3 \u306B\uFF0C\u30ED\u30DC\u30C3\u30C8\u306E\u30E2\u30C7\u30EB\u3068\u30B9\u30AD\u30E3\u30F3\u3057\u305F ", jsxRuntimeExports.jsx(Em, { tone: "blue", children: "3D \u30E1\u30C3\u30B7\u30E5" }), "\u3092\u914D\u7F6E"] }), anchor: 'build' },
                        { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u7269\u4F53\u306E\u914D\u7F6E\u306B\u5408\u308F\u305B\u3066", jsxRuntimeExports.jsx(Em, { children: "\u8ECC\u9053\u3092\u5909\u5F62" }), "\u3057\uFF0C\u7167\u660E\u30FB\u80CC\u666F\u30FB\u8996\u70B9\u3082\u5909\u3048\u308B"] }), n: 1, anchor: 'warp' },
                    ] })] })),
    },
    {
        id: 's07', chapter: '手法', sec: '時間の工夫',
        title: '介入の開始点の周りで失敗の状態を増やす',
        msg: '開始時の手先姿勢に摂動を加え，介入の終点の姿勢は変えない',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "pert", size: 32, tex: String.raw `\bm{e}'_{\mathrm{onset},i} = @1 + @2,\qquad \bm{\varepsilon}_i \sim \mathcal{N}\bigl(\bm{0},\, @3\bigr)`, terms: [
                        { tex: String.raw `\bm{e}_{\mathrm{onset},i}`, label: 'i 回目の介入を始めた瞬間の手先姿勢', step: 1 },
                        { tex: String.raw `\bm{\varepsilon}_i`, label: '姿勢をずらすガウスノイズ', step: 2 },
                        { tex: String.raw `\mathbf{\Sigma}_i`, label: 'ずらす大きさを決める共分散', step: 3 },
                    ] }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 236, children: [jsxRuntimeExports.jsx("path", { d: "M80 120 C 240 120, 360 120, 520 110 S 800 120, 940 120 L 1110 120", fill: "none", stroke: palette.navy, strokeWidth: 5 }), jsxRuntimeExports.jsx("circle", { cx: 80, cy: 120, r: 9, fill: palette.navy }), jsxRuntimeExports.jsx(T, { x: 80, y: 155, children: "\u59CB\u70B9" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, fx: "fade", children: [[34, 72, 150, 188].map((y) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("path", { d: `M80 120 C 240 120, 360 ${y}, 520 ${y} S 800 120, 940 120`, fill: "none", stroke: palette.accentMark, strokeWidth: 3, strokeDasharray: "9 6" }), jsxRuntimeExports.jsx("circle", { cx: 520, cy: y, r: 8, fill: palette.accentMark })] }, y))), jsxRuntimeExports.jsx("g", { "data-anchor": "cloud", children: jsxRuntimeExports.jsx("ellipse", { cx: 520, cy: 111, rx: 34, ry: 100, fill: "none", stroke: palette.accent, strokeWidth: 2 }) })] }), jsxRuntimeExports.jsx("circle", { cx: 520, cy: 110, r: 10, fill: palette.red }), jsxRuntimeExports.jsx(T, { x: 566, y: 26, anchor: "start", bold: true, children: "\u4ECB\u5165\u306E\u958B\u59CB\u70B9" }), jsxRuntimeExports.jsxs("g", { "data-anchor": "endpoint", children: [jsxRuntimeExports.jsx("circle", { cx: 940, cy: 120, r: 11, fill: palette.navy }), jsxRuntimeExports.jsx(T, { x: 940, y: 88, bold: true, children: "\u4ECB\u5165\u306E\u7D42\u70B9\uFF08\u5909\u3048\u306A\u3044\uFF09" })] }), jsxRuntimeExports.jsx(T, { x: 1164, y: 228, anchor: "end", children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] })] })),
    },
    {
        id: 's08', chapter: '手法', sec: '時間の工夫',
        title: '重み w(t) で前後の姿勢を滑らかにつなぐ',
        msg: '摂動を徐々に加え，介入の終点までに徐々に 0 へ戻す',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, align: "center", left: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Equation, { size: 28, anchor: "w-up", label: "\u4ECB\u5165\u306E\u524D: 0 \u304B\u3089 1 \u3078\u5897\u3048\u308B", tex: String.raw `w(t)=\frac{t-t_{\mathrm{end},i-1}}{t_{\mathrm{onset},i}-t_{\mathrm{end},i-1}}` }), jsxRuntimeExports.jsx(Equation, { n: 1, size: 28, anchor: "w-down", label: "\u4ECB\u5165\u4E2D: 1 \u304B\u3089 0 \u3078\u6E1B\u308B", tex: String.raw `w(t)=1-\frac{t-t_{\mathrm{onset},i}}{t_{\mathrm{end},i}-t_{\mathrm{onset},i}}` })] }), right: jsxRuntimeExports.jsxs(Svg, { w: 570, h: 340, children: [jsxRuntimeExports.jsx(Arrow, { x1: 60, y1: 260, x2: 550, y2: 260 }), jsxRuntimeExports.jsx(Arrow, { x1: 60, y1: 260, x2: 60, y2: 20 }), jsxRuntimeExports.jsx(T, { x: 82, y: 34, anchor: "start", bold: true, children: "\u91CD\u307F w(t)" }), jsxRuntimeExports.jsx(T, { x: 40, y: 267, children: "0" }), jsxRuntimeExports.jsx(T, { x: 40, y: 87, children: "1" }), jsxRuntimeExports.jsx("line", { x1: 60, y1: 80, x2: 300, y2: 80, stroke: palette.line, strokeWidth: 2, strokeDasharray: "6 6" }), jsxRuntimeExports.jsx("line", { x1: 300, y1: 80, x2: 300, y2: 260, stroke: palette.line, strokeWidth: 2, strokeDasharray: "6 6" }), jsxRuntimeExports.jsx("line", { x1: 60, y1: 260, x2: 300, y2: 80, stroke: palette.blue, strokeWidth: 6, "data-anchor": "ramp-up" }), jsxRuntimeExports.jsx(Step, { as: "g", n: 1, fx: "fade", children: jsxRuntimeExports.jsx("line", { x1: 300, y1: 80, x2: 500, y2: 260, stroke: palette.accentMark, strokeWidth: 6, "data-anchor": "ramp-down" }) }), jsxRuntimeExports.jsx(T, { x: 90, y: 290, children: "\u524D\u56DE\u306E\u7D42\u308F\u308A" }), jsxRuntimeExports.jsx(T, { x: 300, y: 290, children: "\u4ECB\u5165\u306E\u958B\u59CB" }), jsxRuntimeExports.jsx(T, { x: 490, y: 290, children: "\u4ECB\u5165\u306E\u7D42\u4E86" }), jsxRuntimeExports.jsx(T, { x: 550, y: 330, anchor: "end", children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }) }), jsxRuntimeExports.jsx(Note, { n: 2, label: "\u5909\u5F62\u306E\u5F8C", anchor: "ik", children: "\u4F4D\u7F6E\u306F\u7DDA\u5F62\u88DC\u9593\uFF0C\u56DE\u8EE2\u306F Slerp \u3067\u6DF7\u305C\uFF0C\u9006\u904B\u52D5\u5B66\uFF08IK\uFF09\u3067\u95A2\u7BC0\u89D2\u306B\u623B\u3059" })] })),
    },
    {
        id: 's09', chapter: '手法', sec: '空間の工夫',
        title: '失敗の多い領域に多くの軌道を割り当てる',
        msg: '領域ごとの失敗率から，作る軌道の本数 Nᵢ を決める',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "quota", size: 36, tex: String.raw `N_i=\left\lfloor @1\cdot\frac{@2}{@3}\right\rfloor`, terms: [
                        { tex: String.raw `N_{\mathrm{total}}`, label: '新しく作る軌道の総数', step: 1 },
                        { tex: String.raw `(1-S_i)^{\gamma}`, label: '領域 i の失敗率を γ 乗した重み', step: 2 },
                        { tex: String.raw `\textstyle\sum_{j=1}^{K}(1-S_j)^{\gamma}`, label: '全領域の重みの合計（配分の割合にそろえる）', step: 3 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: 'S_i', label: '領域 i の成功率（実機の探索で測る）' },
                        { tex: 'K', label: '領域の数（実験では 6）' },
                        { tex: String.raw `\gamma`, label: '失敗の多い領域に集中させる強さ（既定 5）' },
                    ] })] })),
    },
    {
        id: 's10', chapter: '手法', sec: '空間の工夫',
        title: 'γ を変えると本数の配分はどう変わるか',
        msg: 'γ が大きいほど，成功率の低い領域に本数が集まる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.3, gap: 32, left: jsxRuntimeExports.jsxs(Svg, { w: 340, h: 370, children: [jsxRuntimeExports.jsx(T, { x: 170, y: 24, bold: true, fill: palette.navy, children: "\u30D9\u30FC\u30B9\u306E\u6210\u529F\u7387 S\u1D62" }), fig4base.map((row, r) => row.map((v, c) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("rect", { x: 30 + c * 142, y: 42 + r * 108, width: 136, height: 102, rx: 8, fill: CELL_TONE(v), stroke: palette.navy, strokeWidth: 2 }), jsxRuntimeExports.jsx(T, { x: 98 + c * 142, y: 82 + r * 108, children: ['左上', '右上', '左中', '右中', '左下', '右下'][r * 2 + c] ?? '' }), jsxRuntimeExports.jsx(T, { x: 98 + c * 142, y: 120 + r * 108, size: 28, bold: true, children: v.toFixed(1) })] }, `${r}-${c}`))))] }), right: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 796, h: 370, title: "100 \u672C\u306E\u914D\u5206\uFF08\u5F0F\u304B\u3089\u306E\u8A66\u7B97\uFF09", unit: "", yMax: 35, yLabel: "\u672C\u6570", decimals: 0, categories: ['左上\n0.4', '右上\n0.2', '左中\n0.5', '右中\n0.2', '左下\n0.3', '右下\n0.2'], series: [{ name: 'γ = 1', values: alloc.g1 }, { name: 'γ = 5（既定）', values: alloc.g5 }, { name: 'γ = 10', values: alloc.g10 }], anchors: { '右上\n0.2': 'alloc-hard', '左中\n0.5': 'alloc-easy' } }) }), jsxRuntimeExports.jsx(Note, { n: 1, label: "\u8A66\u7B97\u306E\u6761\u4EF6", children: "\u8AD6\u6587 Fig. 4 (a) \u306E\u6210\u529F\u7387\u3092\u5F0F\u306B\u4EE3\u5165\u3057\u305F\u5024\u3067\uFF0C\u8AD6\u6587\u306E\u5B9F\u6E2C\u5024\u3067\u306F\u306A\u3044" })] })),
    },
    {
        id: 's11', chapter: '実験', sec: '設定',
        title: '実機のピックアンドプレースで評価する',
        msg: '6 領域 × 10 試行で成功率を測り，失敗軌道 6 本を種にする',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "figu2", w: 1184, h: 232, crop: [0.015, 0.1745, 0.97, 0.1475], caption: "\u5B9F\u6A5F\u3067\u306E\u4ECB\u5165\u4ED8\u304D\u30C7\u30FC\u30BF\u53CE\u96C6\u306E\u4F8B\uFF08\u5DE6\u304B\u3089\u53F3\u3078\u9032\u3080\uFF09", anchor: "task" }), jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                        { title: '領域と試行', text: '作業領域を 6 分割し，各 10 回，計 60 回', anchor: 'trials' },
                        { title: 'ポリシー', text: 'ACT と π₀ を，初期デモ 100 本で事前学習', n: 1, anchor: 'policies' },
                        { title: 'Twin-DAgger の種', text: '各領域の失敗軌道 1 本，計 6 本から 100 本を作る', n: 1, tone: 'accent', anchor: 'seeds' },
                    ] }), jsxRuntimeExports.jsx(Note, { children: "\u6210\u529F = \u4ECB\u5165\u306A\u3057\u3067 2000 \u30B9\u30C6\u30C3\u30D7\u4EE5\u5185\u306B\u5B8C\u4E86" })] })),
    },
    {
        id: 's12', chapter: '実験', sec: '成功率',
        title: '同じ 100 本でも成功率は大きく変わる',
        msg: 'Twin-DAgger は ACT で 55%，π₀ で 85% と最も高い',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(BarChart, { w: 1184, h: 390, title: "\u5B9F\u6A5F\u306E\u6210\u529F\u7387\uFF08%\uFF0C6 \u9818\u57DF\u306E\u5E73\u5747\uFF09", yMax: 100, decimals: 1, categories: ['ベース', 'R2R2R\n100 本', 'R2R2R\n500 本', '時間のみ\n100 本', '空間のみ\n100 本', 'Twin-DAgger\n100 本'], series: [{ name: 'ACT', values: tab1.act }, { name: 'π₀', values: tab1.pi0 }], highlight: 'Twin-DAgger\n100 本', anchors: { 'ベース': 'b-base', 'R2R2R\n100 本': 'b-r100', 'R2R2R\n500 本': 'b-r500', '時間のみ\n100 本': 'b-time', '空間のみ\n100 本': 'b-space', 'Twin-DAgger\n100 本': 'b-ours' } }), jsxRuntimeExports.jsx(Note, { n: 1, label: "\u6BD4\u8F03\u306E\u6761\u4EF6", anchor: "cond", children: "R2R2R = Real2Render2Real\uFF0E\u4EBA\u306E\u4FEE\u6B63\u306F R2R2R \u304C 0 \u672C\uFF0C\u53F3\u306E 3 \u6761\u4EF6\u304C 6 \u672C" })] })),
    },
    {
        id: 's13', chapter: '実験', sec: '人手の比較',
        title: '修正 6 本で 50 本の DAgger に並ぶか',
        msg: 'ACT では 1.7 ポイント差でほぼ並び，π₀ では 5 ポイント上回る',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 32, left: jsxRuntimeExports.jsx(LineChart, { w: 576, h: 400, title: "ACT", unit: "%", yMin: 0, yMax: 100, x: added, xLabel: "\u8DB3\u3057\u305F\u5B9F\u6A5F\u306E\u8ECC\u9053\uFF08\u672C\uFF09", anchor: "act-chart", highlight: "\u63D0\u6848\uFF086 \u672C\uFF09", series: [{ name: '提案（6 本）', values: added.map(() => fig3.ours), anchor: 'act-ours' }, { name: 'DAgger', values: fig3.dagger, anchor: 'act-dagger' }, { name: 'テレオペ', values: fig3.teleop, anchor: 'act-teleop' }] }), right: jsxRuntimeExports.jsx(LineChart, { n: 1, w: 576, h: 400, title: "\u03C0\u2080", unit: "%", yMin: 0, yMax: 100, x: added, xLabel: "\u8DB3\u3057\u305F\u5B9F\u6A5F\u306E\u8ECC\u9053\uFF08\u672C\uFF09", anchor: "pi-chart", highlight: "\u63D0\u6848\uFF086 \u672C\uFF09", series: [{ name: '提案（6 本）', values: added.map(() => figS5.ours), anchor: 'pi-ours' }, { name: 'DAgger', values: figS5.dagger, anchor: 'pi-dagger' }, { name: 'テレオペ', values: figS5.teleop, anchor: 'pi-teleop' }] }) }), jsxRuntimeExports.jsx(Note, { n: 2, label: "\u8AD6\u6587\u306E\u300C15%\u300D", anchor: "ratio", children: "6 \u672C \u00F7 40 \u672C = 15%\uFF0E50 \u672C\u3092\u57FA\u6E96\u306B\u3059\u308B\u3068 12%\uFF08\u63D0\u6848\u306E\u6A2A\u7DDA\u306F 6 \u672C\u306E\u3068\u304D\u306E\u5024\uFF09" })] })),
    },
    {
        id: 's14', chapter: '実験', sec: '領域ごとの分析',
        title: '苦手な領域の成功率は上がったか',
        msg: '右上は 0.2 から 0.6 に上がったが，右の中央は 0.3 にとどまる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig4", w: 1040, h: 396, align: "center", style: { alignSelf: 'center' }, caption: "\u9818\u57DF\u3054\u3068\u306E\u6210\u529F\u7387\uFF08\u8272\u304C\u6FC3\u3044\u307B\u3069\u9AD8\u3044\uFF09", regions: {
                        'base-right': [0.115, 0.275, 0.09, 0.715], 'r500-tr': [0.629, 0.275, 0.088, 0.235], 'r500-mr': [0.629, 0.514, 0.088, 0.235],
                        'ours-tl': [0.797, 0.275, 0.088, 0.235], 'ours-tr': [0.886, 0.275, 0.088, 0.235], 'ours-mr': [0.886, 0.514, 0.088, 0.235],
                    } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", anchor: "region-take", children: "\u6539\u5584\u306F\u5927\u304D\u3044\u304C\uFF0C\u3059\u3079\u3066\u306E\u9818\u57DF\u3067\u6700\u826F\u3067\u306F\u306A\u3044" })] })),
    },
    {
        id: 's15', chapter: '実験', sec: '感度分析',
        title: '集中の強さと摂動の大きさをどう選ぶか',
        msg: 'γ = 5，Σ = 1 が最もよく，大きすぎると成功率が下がる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 32, left: jsxRuntimeExports.jsx(BarChart, { w: 576, h: 390, title: "\u96C6\u4E2D\u306E\u5F37\u3055 \u03B3\uFF08\u7A7A\u9593\uFF09", unit: "%", yMax: 100, decimals: 1, categories: fig5.gammaX.map((v) => `γ = ${v}`), series: [{ name: '成功率', values: fig5.gamma }], highlight: "\u03B3 = 5", anchors: { 'γ = 5': 'g5', 'γ = 10': 'g10' } }), right: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 576, h: 390, title: "\u6442\u52D5\u306E\u5927\u304D\u3055 \u03A3\uFF08\u6642\u9593\uFF09", unit: "%", yMax: 100, decimals: 1, categories: fig5.sigmaX.map((v) => `Σ = ${v}`), series: [{ name: '成功率', values: fig5.sigma }], highlight: "\u03A3 = 1", anchors: { 'Σ = 1': 'sig1', 'Σ = 5': 'sig5' } }) }), jsxRuntimeExports.jsx(Note, { label: "\u6761\u4EF6", children: "ACT\uFF0C\u30D4\u30C3\u30AF\u30A2\u30F3\u30C9\u30D7\u30EC\u30FC\u30B9\uFF0C6 \u9818\u57DF\u306E\u5E73\u5747\u6210\u529F\u7387" })] })),
    },
    {
        id: 's16', chapter: '実験', sec: '別のタスク',
        title: '精密な挿入と長い作業でも効くか',
        msg: '挿入の ACT だけは DAgger に届かず，ほかの 3 条件では最も高い',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 32, left: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "figu6", w: 576, h: 150, crop: [0, 0, 1, 0.495], caption: "\u30DA\u30B0\u633F\u5165\uFF08Peg-in-Hole\uFF09" }), jsxRuntimeExports.jsx(BarChart, { w: 576, h: 310, title: "\u6210\u529F\u7387\uFF08%\uFF09", yMax: 80, decimals: 1, categories: taskCats, series: [{ name: 'ACT', values: pih.act }, { name: 'π₀', values: pih.pi0 }], highlight: taskCats[3], anchors: { [taskCats[2] ?? '']: 'pih-dagger', [taskCats[3] ?? '']: 'pih-ours' } })] }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(PaperFigure, { n: 1, fig: "figu6", w: 576, h: 150, crop: [0, 0.505, 1, 0.495], caption: "\u8272\u3054\u3068\u306E\u4ED5\u5206\u3051\uFF08Sorting\uFF09" }), jsxRuntimeExports.jsx(BarChart, { n: 1, w: 576, h: 310, title: "\u6210\u529F\u7387\uFF08%\uFF09", yMax: 80, decimals: 1, categories: taskCats, series: [{ name: 'ACT', values: cs.act }, { name: 'π₀', values: cs.pi0 }], highlight: taskCats[3], anchors: { [taskCats[2] ?? '']: 'cs-dagger', [taskCats[3] ?? '']: 'cs-ours' } })] }) }) })),
    },
    {
        id: 's17', chapter: 'まとめ', sec: '限界',
        title: 'Twin-DAgger で対応できない場面は何か',
        msg: '剛体が主な対象で，回復できない失敗は直せない',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, stepped: true, points: [
                        { title: '柔らかい物体', text: '布やひもは，デジタルツインでの再現が難しい', anchor: 'lim-soft' },
                        { title: '作業領域の端', text: '逆運動学の解が，不自然な関節の姿勢になることがある', anchor: 'lim-ik' },
                        { title: '回復できない失敗', text: '壊れやすい物を割るなど，介入が間に合わない', anchor: 'lim-break' },
                    ] }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 150, n: 3, anchor: "cost", children: [jsxRuntimeExports.jsx(SvgBox, { x: 120, y: 20, w: 400, h: 104, label: "\u5B9F\u6A5F\u3067 60 \u56DE\u8A66\u884C", sub: "\u4EBA\u304C\u898B\u5B88\u308A\uFF0C\u6210\u529F\u7387\u3092\u6E2C\u308B", tone: "blue", anchor: "cost-60" }), jsxRuntimeExports.jsx(Arrow, { x1: 534, y1: 72, x2: 650, y2: 72 }), jsxRuntimeExports.jsx(SvgBox, { x: 664, y: 20, w: 400, h: 104, label: "\u5931\u6557\u8ECC\u9053 6 \u672C", sub: "\u62E1\u5F35\u306E\u7A2E\u306B\u4F7F\u3046", tone: "accent", anchor: "cost-6" })] }), jsxRuntimeExports.jsx(Callout, { n: 3, tone: "blue", title: "\u6570\u5024\u3092\u8AAD\u3080\u3068\u304D\u306E\u6CE8\u610F", children: "\u300C6 \u672C\u300D\u306F\u7A2E\u306E\u6570\u3067\uFF0C60 \u56DE\u306E\u8A66\u884C\u3092\u898B\u5B88\u308B\u624B\u9593\u306F\u5225\u306B\u304B\u304B\u308B" })] })),
    },
    {
        id: 's18', chapter: 'まとめ', sec: 'まとめ',
        title: '失敗した時刻と場所に合わせてデータを増やす',
        msg: '介入 1 回から，「いつ」と「どこで」の両方を読み取る',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, stepped: true, points: [
                        { title: '着眼点', text: '介入から，失敗の時間と空間のパターンを読み取る', anchor: 'sum-idea' },
                        { title: '2 つの工夫', text: '介入の開始点に摂動を加え，失敗の多い領域に本数を多く配る', anchor: 'sum-method' },
                        { title: '実機の結果', text: '修正 6 本を 100 本に増やし，ACT で 55%，π₀ で 85%', tone: 'accent', anchor: 'sum-result' },
                    ] }), jsxRuntimeExports.jsx(Pipeline, { height: 140, steps: [
                        { label: '修正 6 本', sub: '各領域から 1 本', tone: 'blue' },
                        { label: 'いつ・どこで', sub: '失敗のパターン', tone: 'accent' },
                        { label: '拡張 100 本', sub: 'デジタルツイン' },
                        { label: '事後学習', sub: '初期デモと合わせる' },
                    ] })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
