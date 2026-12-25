import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const returnCurve = {
    x: [0.061, 0.12, 0.208, 0.326, 0.502, 0.795, 1.001, 1.586, 2.521, 3.164, 5.006, 9.368],
    y: [0.7034, 0.8042, 0.8495, 0.8665, 0.897, 0.9152, 0.9246, 0.9319, 0.9426, 0.9363, 0.9499, 0.96],
};
const sonicReturn = 0.9;
const scaling = {
    hours: [1, 7, 40, 264],
    gpuHours: [0.539, 1.35, 1.908, 1.892],
    error: [6.79, 7.38, 10.96, 9.93],
};
const horizon = {
    H: [8, 16, 32, 64, 128],
    critic: [0.392, 0.843, 0.866, 0.863, 0.823],
    noCritic: [0.087, 0.25, 0.84, 0.862, 0.835],
};
const lafan = [0.6, 0.7, 0.72, 0.82];
const speed = {
    worldModel: [0.843, 6.71],
    mujocoWarp: [0.0784, 0.261],
};
const failures = [
    ['宙返り（44 本）', '44', '1', '0'],
    ['横に転がる（22 本）', '22', '2', '0'],
    ['寝る・起きる（99 本）', '28', '8', '0'],
    ['幅跳び（24 本）', '15', '0', '0'],
    ['全体（129,514 本）', '179', '25', '0'],
];
const velocityError = [0.49, 0.16];

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,LineChart,Note,PaperFigure,ProjectVideo,Row,Stack,Stat,Step,Svg,SvgBox,SymbolLegend,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'SuperMimic の解説' };
const slides = [
    {
        id: 's01', kind: 'cover', chapter: '論文解説',
        title: 'SuperMimic: 1 つのワールドモデルで学ぶヒューマノイド全身制御',
        msg: 'GPU 1 枚・3 時間で，128 枚・7 日間の SONIC のリターンを超える',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Qiayuan Liao, Yiyang Shao, Junfeng Long \u307B\u304B\uFF08CoRL 2026\uFF09" }),
    },
    {
        id: 's02', chapter: '背景', sec: 'モーショントラッキング',
        title: '動きを増やすほど学習の計算が膨らむ',
        msg: '体の動力学は共通なのに，PPO はそれを明示的にモデル化しない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.48, gap: 40, align: "center", left: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Bullets, { items: [
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { tone: "blue", children: "\u84B8\u7559" }), ": \u52D5\u304D\u3054\u3068\u306E\u30A8\u30AD\u30B9\u30D1\u30FC\u30C8\u3092 1 \u3064\u306B\u307E\u3068\u3081\u308B"] }), anchor: 'distill' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { tone: "blue", children: "\u5927\u898F\u6A21 PPO" }), ": 1 \u3064\u306E\u30DD\u30EA\u30B7\u30FC\u3092\u5168\u52D5\u4F5C\u3067\u5B66\u7FD2\u3059\u308B"] }), anchor: 'brute' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 1, anchor: "shared", title: "\u8457\u8005\u306E\u7740\u773C\u70B9", children: "\u53C2\u7167\u3059\u308B\u52D5\u304D\u306F\u9055\u3063\u3066\u3082\uFF0C\u30ED\u30DC\u30C3\u30C8\u306E\u52D5\u529B\u5B66\u306F\u540C\u3058" })] }), right: jsxRuntimeExports.jsx(PaperFigure, { n: 1, fig: "fig1", w: 570, h: 480, crop: [0.685, 0, 0.315, 1], caption: "SONIC \u3068 SuperMimic \u306E\u8A08\u7B97\u91CF", regions: { cluster: [0.688, 0.1, 0.308, 0.69] } }) })),
    },
    {
        id: 's03', chapter: '背景', sec: '先行研究',
        title: '学習した動力学を使う研究は前からある',
        msg: 'SuperMimic は，解析的勾配での学習を大規模な動きと実機へ広げた',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { fontSize: 26, style: { width: '100%' }, columns: ['手法', 'ロールアウト', 'ポリシーの更新', '対象'], rows: [
                        ['SuperTrack', '学習したモデル', '解析的勾配', 'シミュレーション'],
                        ['RWM', '学習したモデル', 'PPO', '実機のロボット'],
                        ['DMO', 'シミュレータ', '解析的勾配', 'タスクごとに学習'],
                        ['SuperMimic', '学習したモデル', '解析的勾配', '多数の動き＋実機ヒューマノイド'],
                    ], align: ['left', 'left', 'left', 'left'], highlightRow: 3, rowAnchors: { 0: 'row-supertrack', 1: 'row-rwm', 3: 'row-ours' } }), jsxRuntimeExports.jsx(Note, { n: 1, children: "\u89E3\u6790\u7684\u52FE\u914D: \u30E2\u30C7\u30EB\u3092\u5FAE\u5206\u3057\u3066\u5F97\u308B\u52FE\u914D" })] })),
    },
    {
        id: 's04', chapter: '手法', sec: '全体像',
        title: '3 段階のループで同時に学習する',
        msg: '集める → ワールドモデルを合わせる → その中でポリシーを改善する',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 1184, h: 470, caption: "\u96EA\u306E\u5370\u306F\u56FA\u5B9A\uFF0C\u708E\u306E\u5370\u306F\u5B66\u7FD2\u4E2D\uFF0E\u9752\u3044\u7834\u7DDA\u306F\u52FE\u914D", regions: { collect: [0.003, 0.08, 0.32, 0.68], fit: [0.34, 0.08, 0.32, 0.68], improve: [0.676, 0.08, 0.32, 0.68], buffer: [0.003, 0.865, 0.993, 0.125] }, reveal: [{ n: 1, r: [0.335, 0.08, 0.33, 0.78] }, { n: 2, r: [0.67, 0.08, 0.33, 0.78] }] })),
    },
    {
        id: 's05', chapter: '手法', sec: 'ワールドモデル',
        title: '次の状態をどう予測するか',
        msg: '摩擦などの条件 ξ も入力し，決定論的なモデルで予測する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.48, gap: 36, align: "center", left: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Equation, { anchor: "dyn", tex: String.raw `\hat{s}_{t+1} = f_\omega(\htmlData{anchor=in-state}{\hat{s}_t},\, \htmlData{anchor=in-action}{a_t},\, \htmlData{anchor=in-xi}{\xi})` }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: String.raw `\hat{s}_t`, label: '状態（ハットはモデルの予測）' },
                            { tex: 'a_t', label: '行動（関節の目標値）' },
                            { tex: String.raw `\xi`, label: '摩擦，関節の較正，胴体の重心' },
                            { tex: String.raw `f_\omega`, label: '動力学モデル（MLP，重み ω）' },
                        ] })] }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid07", w: 580, h: 340, caption: "\u767D: \u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\uFF0C\u9752: \u30EF\u30FC\u30EB\u30C9\u30E2\u30C7\u30EB\u306E\u4E88\u6E2C", anchor: "wm-video" }) }) })),
    },
    {
        id: 's06', chapter: '手法', sec: 'ワールドモデル',
        title: 'ワールドモデルの損失',
        msg: '自分の予測を入力に戻しながら，8 ステップ先まで記録に合わせる',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "wm", size: 30, tex: String.raw `\mathcal{L}_{\mathrm{WM}}(\omega)=\mathbb{E}_{\mathcal{B}}\sum_{j=1}^{k}\Big[\,@1+@2+@3\,\Big]`, terms: [
                        { tex: String.raw `\lVert\hat{s}_j-s_j\rVert^2`, label: '状態の予測誤差', step: 1 },
                        { tex: String.raw `(\hat{r}_j-r_j)^2+\lVert\hat{\bar{o}}_j-\bar{o}_j\rVert^2`, label: '報酬と，ノイズなし観測の予測誤差', step: 2 },
                        { tex: String.raw `\mathrm{BCE}(\hat{d}_j,d_j)`, label: '終了判定の交差エントロピー', step: 3 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: String.raw `\mathcal{B},\ k`, label: 'リプレイバッファと，窓の長さ（k = 8）' },
                        { tex: String.raw `r_j,\ \bar{o}_j`, label: '報酬と，ノイズなし観測' },
                        { tex: 'd_j', label: '終了したかどうか（0 か 1）' },
                    ] })] })),
    },
    {
        id: 's07', chapter: '手法', sec: 'ポリシーの更新',
        title: 'PPO と BPTT は勾配の取り方が違う',
        msg: 'BPTT は，リターンをワールドモデル越しに行動で微分する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 404, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 28, fontSize: 24, fontWeight: 700, fill: palette.navy, children: "PPO" }), jsxRuntimeExports.jsx("text", { x: 1180, y: 28, textAnchor: "end", fontSize: 20, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 50, w: 220, h: 84, label: "\u30DD\u30EA\u30B7\u30FC" }), jsxRuntimeExports.jsx(Arrow, { x1: 228, y1: 92, x2: 322, y2: 92 }), jsxRuntimeExports.jsx(SvgBox, { x: 330, y: 50, w: 220, h: 84, label: "\u884C\u52D5", sub: "\u30B5\u30F3\u30D7\u30EB\u3059\u308B" }), jsxRuntimeExports.jsx(Arrow, { x1: 558, y1: 92, x2: 652, y2: 92 }), jsxRuntimeExports.jsx(SvgBox, { x: 660, y: 50, w: 240, h: 84, label: "\u52D5\u529B\u5B66", sub: "\u30D6\u30E9\u30C3\u30AF\u30DC\u30C3\u30AF\u30B9", anchor: "blackbox" }), jsxRuntimeExports.jsx(Arrow, { x1: 908, y1: 92, x2: 972, y2: 92 }), jsxRuntimeExports.jsx(SvgBox, { x: 980, y: 50, w: 200, h: 84, label: "\u30EA\u30BF\u30FC\u30F3" }), jsxRuntimeExports.jsx("text", { x: 590, y: 176, textAnchor: "middle", fontSize: 22, fill: palette.ink, "data-anchor": "ppo-weight", children: "\u8A66\u3057\u305F\u884C\u52D5\u306E\u78BA\u7387\u3092\uFF0C\u30A2\u30C9\u30D0\u30F3\u30C6\u30FC\u30B8\u3067\u91CD\u307F\u4ED8\u3051\u3057\u3066\u66F4\u65B0" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 246, fontSize: 24, fontWeight: 700, fill: palette.accent, children: "SuperMimic\uFF08BPTT: Backpropagation-through-time\uFF09" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 264, w: 220, h: 84, label: "\u30DD\u30EA\u30B7\u30FC", tone: "accent", n: 1 }), jsxRuntimeExports.jsx(Arrow, { x1: 228, y1: 290, x2: 322, y2: 290, n: 1 }), jsxRuntimeExports.jsx(SvgBox, { x: 330, y: 264, w: 220, h: 84, label: "\u884C\u52D5", sub: "\u6C7A\u5B9A\u8AD6\u7684", n: 1 }), jsxRuntimeExports.jsx(Arrow, { x1: 558, y1: 290, x2: 652, y2: 290, n: 1 }), jsxRuntimeExports.jsx(SvgBox, { x: 660, y: 264, w: 240, h: 84, label: "\u30EF\u30FC\u30EB\u30C9\u30E2\u30C7\u30EB", sub: "\u5FAE\u5206\u3067\u304D\u308B", tone: "blue", n: 1, anchor: "wm-box" }), jsxRuntimeExports.jsx(Arrow, { x1: 908, y1: 290, x2: 972, y2: 290, n: 1 }), jsxRuntimeExports.jsx(SvgBox, { x: 980, y: 264, w: 200, h: 84, label: "\u30EA\u30BF\u30FC\u30F3", n: 1 }), jsxRuntimeExports.jsx(Arrow, { x1: 972, y1: 326, x2: 908, y2: 326, n: 1, dashed: true, color: palette.accent }), jsxRuntimeExports.jsx(Arrow, { x1: 652, y1: 326, x2: 558, y2: 326, n: 1, dashed: true, color: palette.accent }), jsxRuntimeExports.jsx(Arrow, { x1: 322, y1: 326, x2: 228, y2: 326, n: 1, dashed: true, color: palette.accent }), jsxRuntimeExports.jsx("text", { x: 590, y: 394, textAnchor: "middle", fontSize: 22, fill: palette.accent, "data-anchor": "grad-back", children: "\u7834\u7DDA: \u52FE\u914D\u304C\u30EF\u30FC\u30EB\u30C9\u30E2\u30C7\u30EB\u3092\u901A\u3063\u3066\u623B\u308B" })] })] }) })),
    },
    {
        id: 's08', chapter: '手法', sec: 'ポリシーの更新',
        title: 'ポリシーの目的関数',
        msg: '32 ステップだけ想像し，その先はクリティックで見積もる',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "obj", size: 30, tex: String.raw `\hat{J}(\theta)=\mathbb{E}\Big[\,@1+@2\,\Big]`, terms: [
                        { tex: String.raw `\sum_{t=0}^{H-1}\gamma^t\hat{c}_t\,\hat{r}_{t+1}`, label: '想像した H ステップの報酬', step: 1 },
                        { tex: String.raw `\gamma^H\hat{c}_H\,V_\psi(\hat{s}_H,g_H,\xi)`, label: 'H より先のリターンの見積もり', step: 2 },
                    ] }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.36, gap: 40, left: jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: String.raw `\hat{c}_t`, label: '生存の重み' },
                            { tex: String.raw `V_\psi`, label: 'クリティック' },
                            { tex: 'g_H', label: '目標の動き' },
                            { tex: String.raw `\gamma`, label: '割引率（0.99）' },
                        ] }), right: jsxRuntimeExports.jsxs(Svg, { w: 730, h: 180, n: 3, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 20, w: 270, h: 76, label: "\u30EF\u30FC\u30EB\u30C9\u30E2\u30C7\u30EB\u3067\u60F3\u50CF", tone: "blue", n: 3, anchor: "window" }), jsxRuntimeExports.jsx(SvgBox, { x: 282, y: 20, w: 360, h: 76, label: "\u30AF\u30EA\u30C6\u30A3\u30C3\u30AF\u3067\u898B\u7A4D\u3082\u308B", n: 3, anchor: "beyond" }), jsxRuntimeExports.jsx(Arrow, { x1: 650, y1: 58, x2: 722, y2: 58, n: 3 }), jsxRuntimeExports.jsx("text", { x: 0, y: 130, fontSize: 20, fill: palette.ink, children: "0 \u79D2" }), jsxRuntimeExports.jsx("text", { x: 276, y: 130, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "0.64 \u79D2\uFF08H = 32\uFF0C50 Hz\uFF09" }), jsxRuntimeExports.jsx("text", { x: 0, y: 170, fontSize: 20, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }) })] })),
    },
    {
        id: 's09', chapter: '手法', sec: 'クリティック',
        title: 'クリティックがあると何が変わるか',
        msg: '短いホライズンで学習でき，押された後の立て直しもできる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 36, align: "center", left: jsxRuntimeExports.jsx(LineChart, { w: 630, h: 460, title: "\u30DB\u30E9\u30A4\u30BA\u30F3 H \u3068\u6700\u7D42\u30EA\u30BF\u30FC\u30F3\uFF08LAFAN1\uFF09", x: horizon.H, logX: true, xTicks: horizon.H, xLabel: "\u30DB\u30E9\u30A4\u30BA\u30F3 H\uFF08\u30B9\u30C6\u30C3\u30D7\uFF09", yMin: 0, yMax: 1, decimals: 2, endLabels: false, series: [
                    { name: 'クリティックあり', values: horizon.critic, anchor: 'line-critic' },
                    { name: 'なし', values: horizon.noCritic, anchor: 'line-nocritic' },
                ], highlight: "\u30AF\u30EA\u30C6\u30A3\u30C3\u30AF\u3042\u308A" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Table, { n: 1, columns: ['', '押された後（シミュレーション）'], align: ['left', 'left'], rows: [['あり', '0.5〜2.4 秒で静止'], ['なし', '0.5 m/s でもふらつき続ける']], highlightRow: 0, rowAnchors: { 0: 'push-critic', 1: 'push-none' } }), jsxRuntimeExports.jsx(Note, { n: 1, children: "T \u30DD\u30FC\u30BA\u3067\u9759\u6B62\u4E2D\u306B\uFF0C0.5\u301C4 m/s \u306E\u901F\u5EA6\u3092\u52A0\u3048\u308B" })] }) })),
    },
    {
        id: 's10', chapter: '手法', sec: '実機への準備',
        title: '実機に移すために何をランダム化するか',
        msg: 'ノイズと物理パラメータは変えるが，突然押す外乱は入れない',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                        { title: 'センサノイズ', text: '予測したノイズなし観測に，後から足す', anchor: 'noise' },
                        { title: '物理パラメータ', text: '摩擦，関節の較正，胴体の重心を ξ に入れる', anchor: 'physics' },
                        { title: '突然押す外乱は外す', text: '状態が不連続に変わり，モデルで表せない', tone: 'accent', n: 1, anchor: 'nopush' },
                    ] }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 150, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 30, w: 250, h: 84, label: "\u30EF\u30FC\u30EB\u30C9\u30E2\u30C7\u30EB", sub: "\u03BE \u3092\u5165\u529B", tone: "blue" }), jsxRuntimeExports.jsx(Arrow, { x1: 258, y1: 72, x2: 342, y2: 72 }), jsxRuntimeExports.jsx(SvgBox, { x: 350, y: 30, w: 230, h: 84, label: "\u30CE\u30A4\u30BA\u306A\u3057\u89B3\u6E2C" }), jsxRuntimeExports.jsx(Arrow, { x1: 588, y1: 72, x2: 672, y2: 72 }), jsxRuntimeExports.jsx(SvgBox, { x: 680, y: 30, w: 230, h: 84, label: "\uFF0B\u30BB\u30F3\u30B5\u30CE\u30A4\u30BA", anchor: "add-noise" }), jsxRuntimeExports.jsx(Arrow, { x1: 918, y1: 72, x2: 982, y2: 72 }), jsxRuntimeExports.jsx(SvgBox, { x: 990, y: 30, w: 190, h: 84, label: "\u30DD\u30EA\u30B7\u30FC", tone: "accent" })] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u62BC\u3057\u3066\u935B\u3048\u305F\u3044\u30BF\u30B9\u30AF\u3067\u306F\uFF0C\u5916\u529B\u3082\u30E2\u30C7\u30EB\u306B\u5165\u529B\u3059\u308B\u5DE5\u592B\u304C\u8981\u308A\u305D\u3046" })] })),
    },
    {
        id: 's11', chapter: '実験', sec: 'SONIC との比較',
        title: '3 時間で SONIC のリターンを超える',
        msg: 'GPU 時間は 1,000 分の 1 未満．ただし GPU とデータ量は異なる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 36, align: "center", left: jsxRuntimeExports.jsx(LineChart, { w: 630, h: 460, title: "GPU \u6642\u9593\u3068\u6B63\u898F\u5316\u30EA\u30BF\u30FC\u30F3\uFF08129,514 \u672C\uFF09", x: returnCurve.x, logX: true, xTicks: [0.1, 1, 10], xLabel: "GPU \u6642\u9593\uFF08H100 1 \u679A\uFF0C\u5BFE\u6570\u8EF8\uFF09", yMin: 0.6, yMax: 1, yTicks: [0.6, 0.7, 0.8, 0.9, 1], decimals: 2, endLabels: false, series: [{ name: 'SuperMimic', values: returnCurve.y, anchor: 'line-ours' }], highlight: "SuperMimic", base: { y: sonicReturn, label: 'SONIC 0.90' } }), right: jsxRuntimeExports.jsx(Table, { n: 1, columns: ['', 'SONIC', 'SuperMimic'], rows: [['GPU', 'L40 × 128', 'H100 × 1'], ['学習時間', '168 h', '3 h'], ['GPU 時間', '約 21,000', '3'], ['動きのデータ', '611 h', '264.56 h']], align: ['left', 'right', 'right'], rowAnchors: { 0: 'row-gpu', 2: 'row-gpuh', 3: 'row-data' }, highlightRow: 2 }) })),
    },
    {
        id: 's12', chapter: '実験', sec: 'SONIC との比較',
        title: '失敗した動きは何本か',
        msg: 'SONIC は 179 本，SuperMimic は 25 本，学習を延ばすと 0 本',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.62, gap: 32, left: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Table, { columns: ['動きの種類', 'SONIC', '1 GPU 3 h', '2 GPU 9.8 h'], rows: failures, highlightRow: 4, rowAnchors: { 0: 'row-flip', 4: 'row-total' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u672A\u77E5\u306E\u52D5\u304D\u3078\u306E\u5F37\u3055\u3067\u306F\u306A\u304F\uFF0C\u5B66\u7FD2\u3057\u305F\u52D5\u304D\u3092\u3069\u3053\u307E\u3067\u8FFD\u3048\u305F\u304B\u306E\u6570" })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 12, children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid11", w: 430, h: 242, caption: "SONIC\uFF08360\u00B0 \u306E\u5B99\u8FD4\u308A\uFF09", anchor: "vid-sonic" }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid12", w: 430, h: 242, caption: "SuperMimic\uFF082 GPU 9.8 h\uFF09", anchor: "vid-ours" })] }) })),
    },
    {
        id: 's13', chapter: '実験', sec: '条件をそろえた比較',
        title: '同じ条件の PPO と比べる',
        msg: 'PPO-Sim は 8 GPU で 18 時間学習しても，0.82 に届かない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 36, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 690, h: 470, title: "\u6B63\u898F\u5316\u30EA\u30BF\u30FC\u30F3\uFF08LAFAN1\uFF0C40 \u672C\uFF09", yMin: 0, yMax: 1, decimals: 2, categories: ['PPO-Sim\n1 GPU 18 h', 'PPO-Sim\n4 GPU 18 h', 'PPO-Sim\n8 GPU 18 h', 'SuperMimic\n1 GPU 1.2 h'], series: [{ name: 'リターン', values: lafan }], highlight: 'SuperMimic\n1 GPU 1.2 h', anchors: { 'SuperMimic\n1 GPU 1.2 h': 'bar-ours', 'PPO-Sim\n8 GPU 18 h': 'bar-ppo8' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Note, { label: "\u5171\u901A\u306E\u6761\u4EF6", children: "\u52D5\u304D\uFF0C\u89B3\u6E2C\uFF0C\u5831\u916C\uFF0C\u7D42\u4E86\u6761\u4EF6\uFF0C\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u306E\u5927\u304D\u3055" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u6761\u4EF6\u304C\u305D\u308D\u3063\u305F\u3053\u306E\u6BD4\u8F03\u3067\u3082\uFF0CGPU \u6642\u9593\u306E\u5DEE\u306F 120 \u500D\u4EE5\u4E0A" })] }) })),
    },
    {
        id: 's14', chapter: '実験', sec: '速さの理由',
        title: 'なぜ少ない計算で学習できるのか',
        msg: 'ロールアウトが速く，解析的勾配で必要なステップ数も減る',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.46, gap: 32, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 530, h: 440, title: "\u30ED\u30FC\u30EB\u30A2\u30A6\u30C8\u306E\u901F\u3055\uFF08H100\uFF09", yLabel: "\u767E\u4E07\u30B9\u30C6\u30C3\u30D7/\u79D2", yMin: 0, yMax: 8, decimals: 2, categories: ['2k 並列', '16k 並列'], anchors: { '16k 並列': 'bar-16k' }, series: [{ name: 'MuJoCo Warp', values: speed.mujocoWarp }, { name: 'ワールドモデル', values: speed.worldModel }] }), right: jsxRuntimeExports.jsx(PaperFigure, { n: 1, fig: "fig5", w: 620, h: 400, crop: [0.5, 0, 0.5, 1], caption: "\u60F3\u50CF\u3057\u305F\u30B9\u30C6\u30C3\u30D7\u6570\u3068\u5B66\u7FD2\u4E2D\u306E\u30EA\u30BF\u30FC\u30F3", regions: { gap64: [0.775, 0.14, 0.215, 0.12], 'x-steps': [0.7, 0.86, 0.17, 0.13] } }) })),
    },
    {
        id: 's15', chapter: '実験', sec: 'データ量',
        title: '動きを 264 倍に増やすとどうなるか',
        msg: '計算量の増え方は緩やかで，予測誤差も安定している',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 36, children: [jsxRuntimeExports.jsx(LineChart, { w: 574, h: 345, title: "\u76EE\u6A19\u30EA\u30BF\u30FC\u30F3\u307E\u3067\u306E GPU \u6642\u9593\uFF080.54 \u2192 1.89\uFF09", x: scaling.hours, logX: true, xTicks: scaling.hours, xLabel: "\u52D5\u304D\u306E\u30C7\u30FC\u30BF\uFF08\u6642\u9593\uFF0C\u5BFE\u6570\u8EF8\uFF09", yMin: 0, yMax: 3, decimals: 2, endLabels: false, series: [{ name: 'GPU 時間', values: scaling.gpuHours, anchor: 'line-cost' }], highlight: "GPU \u6642\u9593" }), jsxRuntimeExports.jsx(LineChart, { n: 1, w: 574, h: 345, title: "8 \u30B9\u30C6\u30C3\u30D7\u4E88\u6E2C\u8AA4\u5DEE\uFF08\u00D710\u207B\u00B3\uFF09", x: scaling.hours, logX: true, xTicks: scaling.hours, xLabel: "\u52D5\u304D\u306E\u30C7\u30FC\u30BF\uFF08\u6642\u9593\uFF0C\u5BFE\u6570\u8EF8\uFF09", yMin: 0, yMax: 15, decimals: 1, endLabels: false, series: [{ name: '予測誤差', values: scaling.error, anchor: 'line-error' }], highlight: "\u4E88\u6E2C\u8AA4\u5DEE" })] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u6B21\u306B\u898B\u305F\u3044\u306E\u306F\uFF0C\u5B66\u7FD2\u304B\u3089\u5916\u3057\u305F\u7A2E\u985E\u306E\u52D5\u304D\u3067\u306E\u4E88\u6E2C\u8AA4\u5DEE" })] })),
    },
    {
        id: 's16', chapter: '実験', sec: '実機',
        title: '実機の Unitree G1 で動かす',
        msg: '1 つのポリシーが，動きごとの調整なしで転がりや宙返りをこなす',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 24, children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid05", w: 640, h: 360, caption: "\u6D77\u5CB8\u3067\u8EE2\u304C\u3063\u305F\u5F8C\uFF0C180\u00B0 \u306E\u5B99\u8FD4\u308A", anchor: "vid-bay" }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid09", w: 520, h: 360, caption: "\u6797\u306E\u4E2D\u3067\u98DB\u3073\u8FBC\u3093\u3067\u8EE2\u304C\u308B", anchor: "vid-grove" })] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u8A66\u884C\u56DE\u6570\u3068\u6210\u529F\u7387\u306F\u8AD6\u6587\u306B\u306A\u3044\u306E\u3067\uFF0C\u5B9F\u6A5F\u3067\u3082\u53EF\u80FD\u3060\u3068\u793A\u3059\u30C7\u30E2\u3068\u3057\u3066\u898B\u308B" })] })),
    },
    {
        id: 's17', chapter: '考察', sec: '応用と限界',
        title: '速度指令への応用と残る課題',
        msg: '同じワールドモデルで別の指令も学べるが，地形と物体は未対応',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 570, h: 440, title: "\u901F\u5EA6\u306E\u76F8\u5BFE\u8AA4\u5DEE\u306E\u4E2D\u592E\u5024\uFF08\u5C0F\u3055\u3044\u307B\u3069\u826F\u3044\uFF09", yMin: 0, yMax: 0.6, decimals: 2, categories: ['蒸留', '速度追従の報酬\n（RL）'], series: [{ name: '相対誤差', values: velocityError }], highlight: '速度追従の報酬\n（RL）', anchors: { '速度追従の報酬\n（RL）': 'bar-rl', '蒸留': 'bar-distill' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(Bullets, { items: [
                                { text: 'ワールドモデルはシミュレータのデータだけで学習', anchor: 'limit-sim' },
                                { text: '平らな地面だけで，地形や物体との接触は今後の課題', anchor: 'limit-terrain' },
                            ] }) }), jsxRuntimeExports.jsx(Note, { children: "\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u3067 672 \u901A\u308A\u306E\u6307\u4EE4\u3092\u8A55\u4FA1\uFF0E\u5B66\u7FD2\u30B7\u30FC\u30C9\u306F\u5404 1 \u3064" })] }) })),
    },
    {
        id: 's18', chapter: 'まとめ', sec: '要点',
        title: 'SuperMimic のまとめ',
        msg: '動力学を 1 つのワールドモデルで共有し，その勾配でポリシーを学ぶ',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                        { title: '共有する動力学', text: '1 つのワールドモデルを，ポリシーと一緒に学習', anchor: 'sum-model' },
                        { title: '少ない計算量', text: '速いロールアウトと解析的勾配で，学習を短縮', tone: 'accent', anchor: 'sum-compute' },
                        { title: 'データ量と実機', text: '264 倍のデータでも予測誤差が安定．実機でも動作', anchor: 'sum-real' },
                    ] }), jsxRuntimeExports.jsxs(Row, { gap: 48, justify: "center", children: [jsxRuntimeExports.jsx(Stat, { value: "3 \u6642\u9593", label: "GPU 1 \u679A\u3067 SONIC \u306E\u30EA\u30BF\u30FC\u30F3\u3092\u8D85\u3048\u308B", tone: "accent", anchor: "sum-3h" }), jsxRuntimeExports.jsx(Stat, { value: "179 \u2192 25 \u2192 0", label: "\u5931\u6557\u3057\u305F\u52D5\u304D\uFF08\u672C\uFF09", sub: "SONIC \u2192 3 h \u2192 2 GPU 9.8 h" })] })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
