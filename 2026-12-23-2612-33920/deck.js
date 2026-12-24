import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const tab1Act = [30.0, 33.0, 45.0, 55.0];
const tab1Pi0 = [55.0, 55.0, 43.3, 85.0];
const ablation = [
    ['時間だけ', '46.7%', '68.3%'],
    ['空間だけ', '48.3%', '76.7%'],
    ['両方', '55.0%', '85.0%'],
];
const addedTraj = [0, 10, 20, 30, 40, 50];
const fig3Dagger = [30.0, 33.3, 36.7, 50.0, 51.7, 56.7];
const fig3Teleop = [30.0, 33.3, 35.0, 40.0, 38.3, 40.0];
const fig3Ours = 55.0;
const gammas = ['γ = 1', 'γ = 2', 'γ = 5', 'γ = 10'];
const fig5Gamma = [50.0, 51.7, 55.0, 38.3];
const crossR2R2R = [31.7, 26.7, 23.3, 40.0];
const crossDagger = [46.7, 35.0, 28.3, 43.3];
const crossOurs = [43.3, 41.7, 33.3, 60.0];

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,LineChart,Note,PaperFigure,Pipeline,Stack,Step,Svg,SvgBox,SymbolLegend,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'Twin-DAgger の解説' };
const failureRates = [0, 0.2, 0.4, 0.6, 0.8, 1];
const weight = (gamma) => failureRates.map((f) => Math.pow(f, gamma));
function WarpSketch() {
    const offsets = [-78, -40, 40, 78];
    return (jsxRuntimeExports.jsxs(Svg, { w: 580, h: 400, children: [offsets.map((d) => (jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx("path", { d: `M 50 200 Q 170 ${200 + d * 0.9} 290 ${200 + d} T 530 200`, fill: "none", stroke: palette.accentMark, strokeWidth: 3, strokeDasharray: "8 6" }), jsxRuntimeExports.jsx("circle", { cx: 290, cy: 200 + d, r: 8, fill: palette.accentMark })] }, d))), jsxRuntimeExports.jsx("path", { d: "M 50 200 L 530 200", fill: "none", stroke: palette.navy, strokeWidth: 4 }), jsxRuntimeExports.jsx("circle", { cx: 50, cy: 200, r: 9, fill: palette.navy }), jsxRuntimeExports.jsxs("g", { "data-anchor": "sk-onset", children: [jsxRuntimeExports.jsx("circle", { cx: 290, cy: 200, r: 13, fill: palette.accent }), jsxRuntimeExports.jsx("text", { x: 290, y: 90, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.accent, children: "\u4ECB\u5165\u306E\u958B\u59CB\u70B9" })] }), jsxRuntimeExports.jsxs("g", { "data-anchor": "sk-end", children: [jsxRuntimeExports.jsx("circle", { cx: 530, cy: 200, r: 13, fill: palette.blue }), jsxRuntimeExports.jsx("text", { x: 520, y: 165, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.blue, children: "\u7D42\u70B9" })] }), jsxRuntimeExports.jsx("text", { x: 150, y: 320, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u30DD\u30EA\u30B7\u30FC\u304C\u52D5\u304B\u3059\u533A\u9593" }), jsxRuntimeExports.jsx("text", { x: 430, y: 320, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u4EBA\u304C\u4FEE\u6B63\u3059\u308B\u533A\u9593" }), jsxRuntimeExports.jsx("text", { x: 290, y: 370, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }));
}
function WeightSketch() {
    return (jsxRuntimeExports.jsxs(Svg, { w: 580, h: 400, children: [jsxRuntimeExports.jsx(Arrow, { x1: 60, y1: 300, x2: 560, y2: 300, color: palette.ink, width: 2 }), jsxRuntimeExports.jsx(Arrow, { x1: 60, y1: 300, x2: 60, y2: 50, color: palette.ink, width: 2 }), jsxRuntimeExports.jsx("text", { x: 80, y: 56, fontSize: 20, fill: palette.ink, children: "\u91CD\u307F w(t)" }), jsxRuntimeExports.jsx("text", { x: 40, y: 106, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "1" }), jsxRuntimeExports.jsx("text", { x: 40, y: 306, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "0" }), jsxRuntimeExports.jsx("line", { x1: 60, y1: 100, x2: 520, y2: 100, stroke: palette.line, strokeWidth: 2, strokeDasharray: "6 6" }), jsxRuntimeExports.jsx("line", { x1: 290, y1: 100, x2: 290, y2: 300, stroke: palette.line, strokeWidth: 2, strokeDasharray: "6 6" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, fx: "fade", anchor: "w-up", children: [jsxRuntimeExports.jsx("path", { d: "M 60 300 L 290 100", fill: "none", stroke: palette.blue, strokeWidth: 5 }), jsxRuntimeExports.jsx("text", { x: 125, y: 190, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.blue, children: "\u5897\u3084\u3059" })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, fx: "fade", anchor: "w-down", children: [jsxRuntimeExports.jsx("path", { d: "M 290 100 L 520 300", fill: "none", stroke: palette.accentMark, strokeWidth: 5 }), jsxRuntimeExports.jsx("text", { x: 455, y: 190, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.accent, children: "\u6E1B\u3089\u3059" })] }), jsxRuntimeExports.jsx("text", { x: 72, y: 332, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u524D\u306E\u7D42\u70B9" }), jsxRuntimeExports.jsx("text", { x: 290, y: 332, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u4ECB\u5165\u306E\u958B\u59CB\u70B9" }), jsxRuntimeExports.jsx("text", { x: 510, y: 332, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u4ECB\u5165\u306E\u7D42\u70B9" }), jsxRuntimeExports.jsx("text", { x: 290, y: 380, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }));
}
function RegionGrid() {
    const cells = [0, 1, 2, 3, 4, 5];
    return (jsxRuntimeExports.jsxs(Svg, { w: 500, h: 430, anchor: "grid", children: [cells.map((i) => {
                const x = 40 + (i % 2) * 215;
                const y = 10 + Math.floor(i / 2) * 120;
                return (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("rect", { x: x, y: y, width: 205, height: 110, rx: 8, fill: palette.fillBlue, stroke: palette.blue, strokeWidth: 2 }), jsxRuntimeExports.jsx("text", { x: x + 102, y: y + 45, textAnchor: "middle", fontSize: 24, fontWeight: 700, fill: palette.navy, children: "10 \u56DE" }), jsxRuntimeExports.jsx(Step, { as: "g", n: 1, children: jsxRuntimeExports.jsx("text", { x: x + 102, y: y + 84, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.accent, children: "\u5931\u6557\u304B\u3089 1 \u672C" }) })] }, i));
            }), jsxRuntimeExports.jsx("text", { x: 250, y: 410, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u4F5C\u696D\u9818\u57DF 50 cm \u00D7 32 cm \u306E 6 \u5206\u5272\uFF08\u6A21\u5F0F\u56F3\uFF09" })] }));
}
const slides = [
    {
        id: 's01', kind: 'cover', chapter: '論文解説',
        title: 'Twin-DAgger: 人の修正をデジタルツインで狙って増やす',
        msg: '「いつ」「どこで」失敗したかを使い，少ない介入でポリシーを強くする',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Jiahang Li \u307B\u304B\uFF0CarXiv:2612.33920" }),
    },
    {
        id: 's02', chapter: '背景', sec: 'DAgger',
        title: 'なぜ DAgger は人手がかかるのか',
        msg: '実機の DAgger は，介入 1 回で軌道が 1 本しか増えない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.36, gap: 40, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 400, h: 490, crop: [0, 0, 0.267, 1], caption: "\u5F93\u6765\u306E DAgger", anchor: "fig-dagger" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 28, children: [jsxRuntimeExports.jsx(Bullets, { size: 28, gap: 24, items: [
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u5C0F\u3055\u306A\u8AA4\u5DEE\u304C\u7A4D\u307F\u91CD\u306A\u308A\uFF0C\u30DD\u30EA\u30B7\u30FC\u304C", jsxRuntimeExports.jsx(Em, { children: "\u5B66\u7FD2\u5206\u5E03\u306E\u5916" }), "\u306B\u51FA\u308B"] }), anchor: 'shift' },
                            { text: 'DAgger は，実行中の人の修正を学習データに足す', anchor: 'dagger' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 1, anchor: "one-to-one", title: "\u8AB2\u984C", children: "\u4EBA\u306E\u624B\u9593\u3068\uFF0C\u5897\u3048\u308B\u8ECC\u9053\u306E\u6570\u304C 1 \u5BFE 1" })] }) })),
    },
    {
        id: 's03', chapter: '背景', sec: '既存の増強',
        title: 'デジタルツインで増やせば解決するか',
        msg: '既存の増強はどこも一様に増やし，失敗の情報を使わない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.34, gap: 40, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 390, h: 490, crop: [0.27, 0, 0.222, 1], caption: "\u4E00\u69D8\u306A\u5897\u5F37", anchor: "fig-naive" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 28, children: [jsxRuntimeExports.jsx(Bullets, { size: 28, gap: 24, items: [
                            { text: '実環境をシミュレータに再現し，軌道を大量に作る', anchor: 'dt' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u3059\u3079\u3066\u306E\u6642\u523B\u3068\u5834\u6240\u3092", jsxRuntimeExports.jsx(Em, { children: "\u540C\u3058\u91CD\u307F" }), "\u3067\u6271\u3046"] }), anchor: 'uniform' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", anchor: "reading", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", children: "\u4ECB\u5165\u306E\u5408\u6210\u306F IntervenGen \u304C\u5148\uFF0E\u65B0\u3057\u3044\u306E\u306F\uFF0C\u5897\u3084\u3059\u5834\u6240\u3068\u6642\u523B\u306E\u6C7A\u3081\u65B9" })] }) })),
    },
    {
        id: 's04', chapter: '手法', sec: '着眼点',
        title: '介入 1 回から 2 つの情報を読み取る',
        msg: '介入の時刻と場所から，ポリシーの弱点が分かる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 36, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 630, h: 490, crop: [0.495, 0, 0.505, 1], caption: "Twin-DAgger \u306E\u8003\u3048\u65B9", regions: { temporal: [0.762, 0.14, 0.21, 0.38], spatial: [0.762, 0.56, 0.21, 0.41] } }), right: jsxRuntimeExports.jsx(KeyPoints, { columns: 1, stepped: true, start: 1, points: [
                    { title: 'いつ（時間）', text: '介入が始まった時刻が，ポリシーの崩れた瞬間', anchor: 'when' },
                    { title: 'どこで（空間）', text: '領域ごとの成功率から，失敗しやすい場所が分かる', anchor: 'where', tone: 'accent' },
                ] }) })),
    },
    {
        id: 's05', chapter: '手法', sec: '全体像',
        title: '学習，探索，増強，再学習のループ',
        msg: '実機で失敗を見つけ，デジタルツインで増やし，ポリシーに戻す',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(Stack, { gap: 32, children: [jsxRuntimeExports.jsx(Pipeline, { stepped: true, height: 220, steps: [
                        { label: '事前学習', sub: 'デモ 100 本', anchor: 'pre' },
                        { label: '実機で探索', sub: '人が VR で修正', tone: 'blue', anchor: 'explore' },
                        { label: '狙った増強', sub: 'デジタルツイン内', tone: 'accent', anchor: 'augment' },
                        { label: '再学習', sub: '次の周の出発点', anchor: 'post' },
                    ] }), jsxRuntimeExports.jsx(Equation, { n: 3, anchor: "dpost", tex: String.raw `\mathcal{D}_{\mathrm{post}} = \mathcal{D}_{\mathrm{init}} \cup \mathcal{D}_{\mathrm{aug}}`, label: "\u518D\u5B66\u7FD2\u306E\u30C7\u30FC\u30BF = \u6700\u521D\u306E\u30C7\u30E2 + \u5897\u3084\u3057\u305F\u8ECC\u9053" })] })),
    },
    {
        id: 's06', chapter: '手法', sec: '介入の記録',
        title: '介入つきの軌道には何を記録するか',
        msg: '印 cₜ があるので，人が修正した区間を後から切り出せる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "traj", tex: String.raw `\tau_\theta = \{@1\}_{t=1}^{T} \cup @2`, terms: [
                        { tex: String.raw `(\boldsymbol{s}_t,\; c_t)`, label: '関節角 sₜ と，誰が操作中かを示す印 cₜ（0: ポリシー，1: 人）', step: 1 },
                        { tex: String.raw `\boldsymbol{p}^{\mathrm{obj}}_0`, label: '物体の最初の姿勢（FoundationPose で推定）', step: 2 },
                    ] }), jsxRuntimeExports.jsx(PaperFigure, { fig: "figu2", w: 1060, h: 335, crop: [0.01, 0.012, 0.98, 0.312], align: "center", caption: "\u5B9F\u6A5F\u3067\u4FEE\u6B63\u8ECC\u9053\u3092\u96C6\u3081\u308B\u69D8\u5B50\uFF08\u5DE6\u304B\u3089\u53F3\u3078\u9032\u3080\uFF09", anchor: "photos" })] })),
    },
    {
        id: 's07', chapter: '手法', sec: 'デジタルツイン',
        title: '修正軌道をデジタルツインで再生する',
        msg: '実機の場面を ManiSkill 3 に再現し，配置を変えて増やす',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.56, gap: 36, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "figu3", w: 650, h: 490, caption: "\u5B9F\u6A5F\u306E\u4FEE\u6B63 \u2192 \u518D\u751F \u2192 \u5897\u3084\u3057\u305F\u30B5\u30F3\u30D7\u30EB", regions: { real: [0, 0, 0.24, 1], replay: [0.267, 0, 0.237, 1], samples: [0.533, 0, 0.465, 1] } }), right: jsxRuntimeExports.jsx(Stack, { gap: 24, children: jsxRuntimeExports.jsx(Bullets, { size: 26, gap: 20, items: [
                        { text: '卓上と物体を 3D スキャンして取り込む', anchor: 'scan' },
                        { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u885D\u7A81\u306A\u3057" }), "\u3067", jsxRuntimeExports.jsx(Em, { children: "\u30BF\u30B9\u30AF\u6210\u529F" }), "\u306E\u8ECC\u9053\u3060\u3051\u3092\u6B8B\u3059"] }), n: 1, anchor: 'filter' },
                        { text: '照明，背景，カメラの位置も変える', n: 1, anchor: 'visual' },
                    ] }) }) })),
    },
    {
        id: 's08', chapter: '手法', sec: '時間の増強',
        title: '介入の開始点に摂動を加える',
        msg: '崩れた瞬間の姿勢だけをずらし，修正の終点は変えない',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.49, gap: 24, left: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Equation, { size: 28, tex: String.raw `\boldsymbol{e}'_{\mathrm{onset}} = \htmlData{anchor=e-org}{\boldsymbol{e}_{\mathrm{onset}}} + \htmlData{anchor=e-noise}{\boldsymbol{\varepsilon}}` }), jsxRuntimeExports.jsx(Equation, { size: 28, n: 1, tex: String.raw `\boldsymbol{\varepsilon} \sim \mathcal{N}(\boldsymbol{0},\, \htmlData{anchor=e-sigma}{\mathbf{\Sigma}})` }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: String.raw `\boldsymbol{e}_{\mathrm{onset}}`, label: '開始点の手先の姿勢' },
                            { tex: String.raw `\mathbf{\Sigma}`, label: '並進と回転をずらす幅' },
                        ] })] }), right: jsxRuntimeExports.jsx(WarpSketch, {}) })),
    },
    {
        id: 's09', chapter: '手法', sec: '時間の増強',
        title: '重み w(t) で前後の軌道につなぐ',
        msg: '摂動は介入の開始点で最大になり，終点で 0 に戻る',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.49, gap: 24, left: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Equation, { size: 28, n: 1, anchor: "eq-up", label: "\u4ECB\u5165\u306E\u524D: 0 \u304B\u3089 1 \u3078", tex: String.raw `w(t) = \frac{t - t_{\mathrm{end}}^{\mathrm{prev}}}{t_{\mathrm{onset}} - t_{\mathrm{end}}^{\mathrm{prev}}}` }), jsxRuntimeExports.jsx(Equation, { size: 28, n: 2, anchor: "eq-down", label: "\u4ECB\u5165\u306E\u9593: 1 \u304B\u3089 0 \u3078", tex: String.raw `w(t) = 1 - \frac{t - t_{\mathrm{onset}}}{t_{\mathrm{end}} - t_{\mathrm{onset}}}` }), jsxRuntimeExports.jsx(Note, { n: 2, anchor: "ik", children: "\u624B\u5148\u306E\u59FF\u52E2\u306F\uFF0C\u9006\u904B\u52D5\u5B66\u3067\u95A2\u7BC0\u89D2\u306B\u76F4\u3059" })] }), right: jsxRuntimeExports.jsx(WeightSketch, {}) })),
    },
    {
        id: 's10', chapter: '手法', sec: '空間の配分',
        title: '苦手な領域ほど多く増やす',
        msg: '失敗率の γ 乗に比例して，領域ごとの本数を決める',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 32, left: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "alloc", size: 28, tex: String.raw `N_i = \left\lfloor @1 \cdot \frac{@2}{\sum_{j=1}^{K} (1-S_j)^{\gamma}} \right\rfloor`, terms: [
                            { tex: String.raw `N_{\mathrm{total}}`, label: '新しく作る軌道の総数', step: 1 },
                            { tex: String.raw `(1-S_i)^{\gamma}`, label: '領域 i の重み．失敗率が高いほど大きい', step: 2 },
                        ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: 'S_i', label: '領域 i の成功率（実機で測定）' },
                            { tex: String.raw `\gamma`, label: '集中の強さ（論文では 5）' },
                        ] })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 12, children: [jsxRuntimeExports.jsx(LineChart, { w: 570, h: 400, n: 2, title: "\u5931\u6557\u7387\u3068\u91CD\u307F\u306E\u95A2\u4FC2", x: failureRates, xLabel: "\u5931\u6557\u7387 1 \u2212 S", yMin: 0, yMax: 1, decimals: 1, endLabels: false, series: [{ name: 'γ = 5', values: weight(5), anchor: 'curve5' }, { name: 'γ = 1', values: weight(1) }], highlight: "\u03B3 = 5" }), jsxRuntimeExports.jsx(Note, { n: 2, label: "\u6CE8", children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }) })),
    },
    {
        id: 's11', chapter: '実験', sec: '設定',
        title: '実機で 60 回試し，失敗から 6 本を使う',
        msg: '作業領域を 6 つに分け，領域ごとに 10 回ずつ動かす',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.45, gap: 36, left: jsxRuntimeExports.jsx(RegionGrid, {}), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['項目', '内容'], align: ['left', 'left'], rowAnchors: { 1: 'row-policy', 2: 'row-success' }, rows: [
                            ['タスク', 'ピックアンドプレース'],
                            ['ポリシー', 'ACT と π₀'],
                            ['成功の条件', '2000 ステップ以内，介入なし'],
                            ['ロボット', 'RealMan RM-75（7 自由度）'],
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 1, anchor: "seed", children: "\u4FEE\u6B63\u8ECC\u9053 6 \u672C\u3092\u7A2E\u306B\u3057\u3066\uFF0C100 \u672C\u3092\u5408\u6210\u3059\u308B" })] }) })),
    },
    {
        id: 's12', chapter: '実験', sec: '増強手法の比較',
        title: '一様な増強とどれだけ差がつくか',
        msg: '同じ 100 本の増強で，成功率は 20 ポイント以上高い',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(BarChart, { horizontal: true, w: 1040, h: 370, unit: "%", yMax: 100, decimals: 1, categories: ['ベース', 'R2R2R\n100 本', 'R2R2R\n500 本', 'Twin-DAgger\n100 本'], series: [{ name: 'ACT', values: tab1Act }, { name: 'π₀', values: tab1Pi0 }], highlight: 'Twin-DAgger\n100 本', anchors: { 'R2R2R\n100 本': 'bar-r100', 'R2R2R\n500 本': 'bar-r500', 'Twin-DAgger\n100 本': 'bar-ours' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", anchor: "reading", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", children: "R2R2R \u306E\u4FEE\u6B63\u8ECC\u9053\u306F 0 \u672C\uFF0E\u5DEE\u306B\u306F\uFF0C\u4FEE\u6B63\u30C7\u30FC\u30BF\u306E\u6709\u7121\u3082\u542B\u307E\u308C\u308B" })] })),
    },
    {
        id: 's13', chapter: '実験', sec: 'データ効率',
        title: '6 本の修正は DAgger の何本分か',
        msg: '修正 6 本で 55.0%．従来の DAgger は 50 本で 56.7%',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.62, gap: 32, left: jsxRuntimeExports.jsx(LineChart, { w: 710, h: 480, title: "\u8FFD\u52A0\u3057\u305F\u5B9F\u6A5F\u306E\u8ECC\u9053\u3068\u6210\u529F\u7387\uFF08ACT\uFF09", unit: "%", yMin: 0, yMax: 80, decimals: 1, x: addedTraj, xLabel: "\u8FFD\u52A0\u3057\u305F\u5B9F\u6A5F\u306E\u8ECC\u9053\u306E\u6570", xTicks: addedTraj, series: [{ name: '従来の DAgger', values: fig3Dagger, anchor: 'line-dagger' }, { name: 'テレオペ', values: fig3Teleop, anchor: 'line-teleop' }, { name: '提案（6 本）', values: addedTraj.map(() => fig3Ours), anchor: 'line-ours' }], highlight: "\u63D0\u6848\uFF086 \u672C\uFF09" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['手法', '学習に使う修正'], rows: [['従来の DAgger', '50 本'], ['Twin-DAgger', '6 本']], highlightRow: 1, rowAnchors: { 0: 'row-dagger', 1: 'row-ours' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", anchor: "reading", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", children: "6 \u672C\u306F\u5B66\u7FD2\u306B\u4F7F\u3063\u305F\u6570\uFF0E\u63A2\u7D22\u4E2D\u306E\u4ECB\u5165\u306F\uFF0C\u8A08\u7B97\u3067\u306F 42 \u56DE\u307B\u3069" })] }) })),
    },
    {
        id: 's14', chapter: '実験', sec: '領域ごとの分析',
        title: '苦手な領域は改善したか',
        msg: '右上は 0.2 から 0.6 に改善．右の中段は 0.3 で，R2R2R 500 本の 0.5 を下回る',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig4", w: 1184, h: 376, align: "center", caption: "\u9818\u57DF\u3054\u3068\u306E\u6210\u529F\u7387\uFF08ACT\uFF09", regions: {
                        'base-right': [0.115, 0.275, 0.09, 0.72],
                        'r500-tr': [0.63, 0.275, 0.088, 0.24],
                        'ours-tr': [0.886, 0.275, 0.088, 0.24],
                        'ours-tl': [0.797, 0.275, 0.088, 0.24],
                    } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", anchor: "reading", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", children: "\u6700\u3082\u4F38\u3073\u305F\u5DE6\u4E0A\u3078\u306E\u914D\u5206\u306F\uFF0C\u5F0F\u3069\u304A\u308A\u306A\u3089 100 \u672C\u4E2D 6 \u672C\u3060\u3051" })] })),
    },
    {
        id: 's15', chapter: '実験', sec: 'アブレーション',
        title: '時間と空間は片方だけでも効くか',
        msg: '両方を使うと最も高く，γ は上げすぎると成功率が落ちる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.46, gap: 36, left: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { fontSize: 24, columns: ['使う情報', 'ACT', 'π₀'], rows: ablation, highlightRow: 2, rowAnchors: { 0: 'row-time', 1: 'row-space', 2: 'row-both' } }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", anchor: "reading", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", children: "\u03B3 = 1 \u3068 5 \u306E\u5DEE\u306F\u6210\u529F 3 \u56DE\u5206\uFF0E5 \u307E\u3067\u306F\u5927\u5DEE\u304C\u306A\u3044" })] }), right: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 600, h: 440, title: "\u96C6\u4E2D\u306E\u5F37\u3055 \u03B3 \u3068\u6210\u529F\u7387\uFF08ACT\uFF09", unit: "%", yMax: 80, decimals: 1, categories: gammas, series: [{ name: '成功率', values: fig5Gamma }], highlight: "\u03B3 = 5", anchors: { 'γ = 5': 'bar-g5', 'γ = 10': 'bar-g10' } }) })),
    },
    {
        id: 's16', chapter: '実験', sec: 'ほかのタスク',
        title: '修正の数をそろえても差は残るか',
        msg: '同じ 6 本の修正から始めても，R2R2R を 10〜20 ポイント上回る',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.38, gap: 32, left: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "figu6", w: 438, h: 250, crop: [0.4, 0, 0.6, 1], caption: "\u4E0A: \u30DA\u30B0\u633F\u5165\uFF0C\u4E0B: \u4ED5\u5206\u3051", regions: { pih: [0.4, 0, 0.6, 0.5], cs: [0.4, 0.5, 0.6, 0.5] } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", anchor: "reading", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", children: "R2R2R \u306B\u3082\u540C\u3058 6 \u672C\u3092\u6E21\u3057\u305F\uFF0C\u6700\u3082\u516C\u5E73\u306A\u6BD4\u8F03" })] }), right: jsxRuntimeExports.jsx(BarChart, { horizontal: true, w: 700, h: 490, title: "\u307B\u304B\u306E 2 \u30BF\u30B9\u30AF\u306E\u6210\u529F\u7387", unit: "%", yMax: 80, decimals: 1, categories: ['ペグ挿入\nACT', 'ペグ挿入\nπ₀', '仕分け\nACT', '仕分け\nπ₀'], series: [
                    { name: 'R2R2R（6 本）', values: crossR2R2R },
                    { name: 'Twin-DAgger（6 本）', values: crossOurs },
                    { name: 'DAgger（50 本）', values: crossDagger },
                ], anchor: "cross", anchors: { '仕分け\nACT': 'bar-cs-act', '仕分け\nπ₀': 'bar-cs-pi' } }) })),
    },
    {
        id: 's17', chapter: 'まとめ', sec: '限界',
        title: 'どんな場面では使いにくいか',
        msg: '剛体を扱い，人の修正が間に合う失敗であることが前提',
        body: () => (jsxRuntimeExports.jsxs(Stack, { gap: 28, children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                        { title: '柔らかい物', text: '布やひもは，デジタルツインに再現しにくい', anchor: 'soft' },
                        { title: '作業領域の端', text: 'VR の操作を逆運動学で解くため，不自然な関節角になりうる', anchor: 'edge' },
                        { title: '間に合わない失敗', text: '物が割れるなど，後から修正できない失敗は扱えない', anchor: 'late' },
                    ] }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 170, children: [jsxRuntimeExports.jsx(SvgBox, { x: 40, y: 30, w: 300, h: 100, label: "\u4ECA\u306E\u524D\u63D0", sub: "\u525B\u4F53\u30FBVR\u30FB\u4E8B\u5F8C\u306E\u4FEE\u6B63", tone: "blue" }), jsxRuntimeExports.jsx(Arrow, { x1: 355, y1: 80, x2: 475, y2: 80 }), jsxRuntimeExports.jsx(SvgBox, { x: 490, y: 30, w: 654, h: 100, label: "\u8457\u8005\u304C\u6319\u3052\u308B\u4ECA\u5F8C\u306E\u65B9\u5411", sub: "\u52D5\u7684 3DGS\u30FB\u5916\u9AA8\u683C\u3067\u306E\u64CD\u4F5C\u30FB\u89E6\u899A\u306B\u3088\u308B\u4E88\u6E2C\u7684\u306A\u4ECB\u5165", tone: "accent", anchor: "future" })] })] })),
    },
    {
        id: 's18', chapter: 'まとめ', sec: 'まとめ',
        title: '失敗の時刻と場所を使って狙って増やす',
        msg: '少ない修正軌道でも，増やし方を選べば成功率は大きく伸びる',
        body: () => (jsxRuntimeExports.jsxs(Stack, { gap: 32, children: [jsxRuntimeExports.jsx(Pipeline, { height: 140, steps: [
                        { label: '介入の記録', sub: '修正 6 本' },
                        { label: '狙った増強', sub: '合成 100 本', tone: 'accent' },
                        { label: '再学習', sub: '元のデモ 100 本と一緒に' },
                    ] }), jsxRuntimeExports.jsx(KeyPoints, { columns: 2, points: [
                        { title: '時間', text: '介入の開始点に摂動を加え，終点は変えない', anchor: 'sum-time' },
                        { title: '空間', text: '失敗率の高い領域に，多くの軌道を割り当てる', anchor: 'sum-space' },
                        { title: '結果', text: '修正 6 本を 100 本に増やし，ACT 55.0%，π₀ 85.0%', tone: 'accent', anchor: 'sum-result' },
                        { title: '数をそろえた比較', text: '同じ 6 本を使う R2R2R とも，10〜20 ポイントの差', tone: 'accent', anchor: 'sum-fair' },
                    ] })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
