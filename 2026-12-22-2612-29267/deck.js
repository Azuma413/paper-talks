import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const formationScale = {
    categories: ['10 体', '100 体', '2,000 体'],
    mappo: [100, 13, 1],
    mabptt: [100, 96, 93],
};
const counterflowTime = {
    categories: ['MA-BPTT 4 h', '譲り合い*', 'MA-BPTT 2 h', 'MAPPO 8 h', 'MAPPO 4 h', '突進ルール'],
    values: [34.0, 36.2, 38.8, 54.7, 63.3, 76.7],
};
const footballRows = [
    ['MA-BPTT', '2.68', '3.7', '55.8', '1.9'],
    ['MAPPO', '8.19', '15.7', '24.7', '6.8'],
];
const ablationRows = [
    ['MAPPO-WM（推定）', '12–24 m', '1–4%'],
    ['MA-BPTT（微分）', '0.16 m 以内', '91–96%'],
];
const gradCut = {
    categories: ['2 h\n45 s 以内', '2 h\n60 s 以内', '4 h\n45 s 以内', '4 h\n60 s 以内'],
    full: [40, 43, 48, 48],
    cut: [0, 32, 0, 46],
};
const wmError = {
    categories: ['Formation\nH=0.5 s', 'Counterflow\nH=1 s', 'Football\n7v7, H=1 s', 'Football\n13v13, H=2 s'],
    values: [1.4, 3.6, 2.6, 6.8],
};

const { BarChart,Bullets,Callout,Equation,EquationBreakdown,KeyPoints,LineChart,Note,PaperFigure,Pipeline,ProjectVideo,Row,Stack,Stat,Step,Svg,SvgBox,Arrow,SymbolLegend,Table,Tex,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'MA-BPTT（微分可能なワールドモデルによるマルチエージェント強化学習）の解説' };
const slides = [
    {
        id: 's01',
        kind: 'cover',
        chapter: '論文解説',
        title: 'MA-BPTT: 微分可能なワールドモデルでマルチエージェント強化学習をスケールさせる',
        msg: '1 体分のモデルを複製してチームを想像し，チームのリターンを各自の行動で微分する',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Chuye Hong, Qiayuan Liao, Koushil Sreenath\uFF08UC Berkeley\uFF09\u30FBarXiv:2612.29267" }),
    },
    {
        id: 's02',
        chapter: '背景',
        sec: '2 つのコスト',
        title: 'モデルフリー MARL はチームが大きいほど高くつく',
        msg: 'シミュレーションの重さと，ノイズに埋もれるクレジットの 2 つが壁になる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 2, stepped: true, points: [
                        { title: 'シミュレーションが重い', text: '人数と接触で遅く，別々の方策は自分のデータだけで学ぶ', anchor: 'cost-sim' },
                        { title: 'クレジットがノイズに埋もれる', text: '自分の貢献が仲間の探索ノイズに紛れる', anchor: 'cost-credit' },
                    ] }), jsxRuntimeExports.jsxs(Row, { gap: 40, children: [jsxRuntimeExports.jsx(Stat, { value: "1 \u6841", label: "\u63A5\u89E6\u306B\u3088\u308B GPU \u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u306E\u4F4E\u901F\u5316", anchor: "stat-sim", style: { flex: 1 } }), jsxRuntimeExports.jsx(Stat, { n: 1, value: "1/\u221AN", label: "\u30C1\u30FC\u30E0\u5831\u916C\u3067\u306E\u30AF\u30EC\u30B8\u30C3\u30C8\u306E SNR", anchor: "stat-snr", style: { flex: 1 } })] }), jsxRuntimeExports.jsx(Callout, { n: 2, anchor: "idea", title: "\u3053\u306E\u8AD6\u6587\u306E\u767A\u60F3", children: "\u5FAE\u5206\u53EF\u80FD\u306A\u30C1\u30FC\u30E0\u306E\u30E2\u30C7\u30EB\u3067\u7DF4\u7FD2\u3057\uFF0C\u30AF\u30EC\u30B8\u30C3\u30C8\u306F\u5FAE\u5206\u3067\u6C42\u3081\u308B" })] })),
    },
    {
        id: 's03',
        chapter: '背景',
        sec: '既存手法',
        title: 'MAPPO は全員の行動を 1 つのアドバンテージで評価する',
        msg: 'チーム全体の揺らぎを含む Âₜ が，各エージェントの勾配の重みになる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 36, align: "start", left: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "lr", size: 30, tex: String.raw `\hat g^{\mathrm{LR}} = \sum_t \sum_{i=1}^{N} @1\, @2`, terms: [
                            { tex: String.raw `\hat A_t`, label: 'チームのリターンから作る 1 つのアドバンテージ（全員共通）', step: 1 },
                            { tex: String.raw `\nabla_\theta \log \pi_\theta(u_{i,t} \mid o_{i,t})`, label: 'エージェント i が実際に選んだ行動の対数尤度の勾配', step: 2 },
                        ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: 'N', label: 'チームの人数' },
                            { tex: String.raw `o_{i,t},\,u_{i,t}`, label: 'エージェント i の観測と行動' },
                        ] })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 12, children: [jsxRuntimeExports.jsx(LineChart, { n: 2, anchor: "snr", w: 500, h: 330, title: "\u30AF\u30EC\u30B8\u30C3\u30C8\u306E SNR \u3068\u4EBA\u6570", logX: true, decimals: 0, x: [1, 10, 100, 1000], xLabel: "\u30C1\u30FC\u30E0\u306E\u4EBA\u6570 N\uFF08\u5BFE\u6570\u8EF8\uFF09", yLabel: "\u76F8\u5BFE SNR\uFF08N=1 \u3092 100\uFF09", yMin: 0, yMax: 100, series: [{ name: 'SNR ∝ 1/√N', values: [100, 31.6, 10, 3.2], anchor: 'snr-line' }], endLabels: false }), jsxRuntimeExports.jsx(Note, { n: 2, label: "\u6CE8", children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09\uFF0E\u8AD6\u6587 Sec. III-D \u306E O(1/\u221AN)" })] }) })),
    },
    {
        id: 's04',
        chapter: '手法',
        sec: '全体像',
        title: 'MA-BPTT は収集・想像・微分の 3 段階で学習する',
        msg: 'シミュレータはデータを集めるだけで，方策の更新はワールドモデルの中で行う',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 345, anchor: "overview", children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 30, w: 300, h: 140, label: "\u2460 \u53CE\u96C6", sub: "\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u3067\u5B9F\u884C", anchor: "box-collect" }), jsxRuntimeExports.jsx("text", { x: 150, y: 215, textAnchor: "middle", fontSize: 22, fill: palette.ink, children: "\u63A2\u7D22\u30CE\u30A4\u30BA\u4ED8\u304D\u306E\u65B9\u7B56\u3067" }), jsxRuntimeExports.jsx("text", { x: 150, y: 247, textAnchor: "middle", fontSize: 22, fill: palette.ink, children: "\u9077\u79FB\u3068\u521D\u671F\u72B6\u614B\u3092\u96C6\u3081\u308B" }), jsxRuntimeExports.jsx(Arrow, { n: 1, x1: 305, y1: 100, x2: 437, y2: 100 }), jsxRuntimeExports.jsx(Step, { as: "g", n: 1, children: jsxRuntimeExports.jsx("text", { x: 371, y: 83, textAnchor: "middle", fontSize: 20, fill: palette.navy, children: "\u30D0\u30C3\u30D5\u30A1 B" }) }), jsxRuntimeExports.jsx(SvgBox, { n: 1, x: 442, y: 30, w: 300, h: 140, label: "\u2461 \u60F3\u50CF", sub: "f\u03C9 \u3092 N \u500B\u30B3\u30D4\u30FC", tone: "blue", anchor: "box-imagine" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx("text", { x: 592, y: 215, textAnchor: "middle", fontSize: 22, fill: palette.ink, children: "\u30C1\u30FC\u30E0\u5168\u54E1\u3092 1 \u56DE\u306E" }), jsxRuntimeExports.jsx("text", { x: 592, y: 247, textAnchor: "middle", fontSize: 22, fill: palette.ink, children: "\u30D0\u30C3\u30C1\u8A08\u7B97\u3067\u9032\u3081\u308B" })] }), jsxRuntimeExports.jsx(Arrow, { n: 2, x1: 747, y1: 100, x2: 879, y2: 100 }), jsxRuntimeExports.jsx(Step, { as: "g", n: 2, children: jsxRuntimeExports.jsx("text", { x: 813, y: 83, textAnchor: "middle", fontSize: 20, fill: palette.navy, children: "\u30ED\u30FC\u30EB\u30A2\u30A6\u30C8" }) }), jsxRuntimeExports.jsx(SvgBox, { n: 2, x: 884, y: 30, w: 300, h: 140, label: "\u2462 \u5FAE\u5206", sub: "BPTT \u3067\u30AF\u30EC\u30B8\u30C3\u30C8", tone: "accent", anchor: "box-diff" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, anchor: "loop", children: [jsxRuntimeExports.jsx("text", { x: 1034, y: 215, textAnchor: "middle", fontSize: 22, fill: palette.ink, children: "\u30EA\u30BF\u30FC\u30F3\u3092\u6642\u9593\u3068" }), jsxRuntimeExports.jsx("text", { x: 1034, y: 247, textAnchor: "middle", fontSize: 22, fill: palette.ink, children: "\u4EF2\u9593\u3092\u307E\u305F\u3044\u3067\u9006\u4F1D\u64AD" }), jsxRuntimeExports.jsx("path", { d: "M 1034 265 L 1034 298 L 150 298", fill: "none", stroke: palette.navy, strokeWidth: 3 }), jsxRuntimeExports.jsx(Arrow, { x1: 150, y1: 298, x2: 150, y2: 262 }), jsxRuntimeExports.jsx("text", { x: 592, y: 333, textAnchor: "middle", fontSize: 22, fill: palette.navy, children: "\u66F4\u65B0\u3057\u305F\u65B9\u7B56 \u03C0\u03B8 \u3092\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u3078\u623B\u3059" })] })] }), jsxRuntimeExports.jsx(Note, { label: "\u6CE8", children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09\uFF0E\u8AD6\u6587 Fig. 2 \u3092\u3082\u3068\u306B\u4F5C\u6210" })] })),
    },
    {
        id: 's05',
        chapter: '手法',
        sec: '1 体のモデル',
        title: 'まず 1 体のヒューマノイドのワールドモデルを学ぶ',
        msg: '次の状態を，現在の状態・関節目標・物理パラメータ・接触形状から予測する',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "wm", size: 34, tex: String.raw `\hat{\boldsymbol{s}}_{i,k+1} = f_\omega\big(@1,\; @2\big)`, terms: [
                        { tex: String.raw `\hat{\boldsymbol{s}}_{i,k},\, a_{i,k}`, label: '現在の状態（14 剛体の姿勢と速度）と，コントローラが出す関節目標', step: 1 },
                        { tex: String.raw `\xi_i,\, \mathcal{G}_{i,k}`, label: '物理パラメータと，近くの他者・障害物の接触形状（接触があるタスクのみ）', step: 2 },
                    ] }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.48, gap: 36, align: "start", left: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(SymbolLegend, { items: [
                                    { tex: 'k', label: '制御ステップ（50 Hz）' },
                                    { tex: String.raw `\omega`, label: 'モデルのパラメータ（全員で共有）' },
                                ] }), jsxRuntimeExports.jsx(Note, { anchor: "wm-note", children: "MLP \u304C\u72B6\u614B\u306E\u5DEE\u5206\u3092\u4E88\u6E2C\uFF0E\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u306E 6,140 \u4E07\u30B9\u30C6\u30C3\u30D7\u3067\u5B66\u7FD2" })] }), right: jsxRuntimeExports.jsxs(Svg, { w: 590, h: 215, anchor: "wm-roll", children: [jsxRuntimeExports.jsx("text", { x: 295, y: 26, textAnchor: "middle", fontSize: 20, fill: palette.navy, children: "\u5404\u5236\u5FA1\u30B9\u30C6\u30C3\u30D7\u306E\u72B6\u614B\u306E\u4E88\u6E2C" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 50, w: 92, h: 70, label: "k" }), jsxRuntimeExports.jsx(Arrow, { x1: 96, y1: 85, x2: 120, y2: 85, head: 10 }), jsxRuntimeExports.jsx(SvgBox, { x: 124, y: 50, w: 64, h: 70, label: "f\u03C9", tone: "blue" }), jsxRuntimeExports.jsx(Arrow, { x1: 192, y1: 85, x2: 216, y2: 85, head: 10 }), jsxRuntimeExports.jsx(SvgBox, { x: 220, y: 50, w: 92, h: 70, label: "k+1" }), jsxRuntimeExports.jsx(Arrow, { x1: 316, y1: 85, x2: 340, y2: 85, head: 10 }), jsxRuntimeExports.jsx(SvgBox, { x: 344, y: 50, w: 64, h: 70, label: "f\u03C9", tone: "blue" }), jsxRuntimeExports.jsx(Arrow, { x1: 412, y1: 85, x2: 436, y2: 85, head: 10 }), jsxRuntimeExports.jsx(SvgBox, { x: 440, y: 50, w: 92, h: 70, label: "k+2" }), jsxRuntimeExports.jsx("text", { x: 562, y: 92, textAnchor: "middle", fontSize: 24, fill: palette.ink, children: "\u2026" }), jsxRuntimeExports.jsx("text", { x: 295, y: 160, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u4E88\u6E2C\u3092\u6B21\u306E\u5165\u529B\u306B\u3057\u3066 32 \u30B9\u30C6\u30C3\u30D7\u5148\u307E\u3067\u5F53\u3066\u306F\u3081\u308B" }), jsxRuntimeExports.jsx("text", { x: 295, y: 200, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }) })] })),
    },
    {
        id: 's06',
        chapter: '手法',
        sec: 'チームのモデル',
        title: '1 体のモデルを N 個複製してチームのモデルにする',
        msg: 'コピー同士は，予測した状態から計算する観測・センサ・接触だけでつながる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Equation, { anchor: "eq2", size: 28, label: "\u30C1\u30FC\u30E0\u306E\u30E2\u30C7\u30EB F\u03C9\uFF08\u03C9 \u3092\u5171\u6709\u3059\u308B N \u500B\u306E\u30B3\u30D4\u30FC\uFF09", tex: String.raw `\hat S_{t+1} = \Big\{ \htmlData{anchor=eq2-f}{(f_\omega)^{\circ K}} \big(\hat{\boldsymbol s}_{i,t},\ \kappa_\phi(\htmlData{anchor=eq2-x}{x_i(\hat S_t)},\, u_{i,t}),\ \xi_i,\ \htmlData{anchor=eq2-g}{\mathcal G_i(\hat S_t)}\big) \Big\}_{i=1}^{N}` }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, align: "start", left: jsxRuntimeExports.jsx(PaperFigure, { n: 1, fig: "fig2", w: 570, h: 270, crop: [0.22, 0.52, 0.34, 0.37], caption: "\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8 i \u306E 1 \u65B9\u7B56\u30B9\u30C6\u30C3\u30D7", anchor: "fig-agent" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u65B9\u7B56 ", jsxRuntimeExports.jsx(Tex, { children: String.raw `\pi_{\theta_i}` }), " \u306F 10 Hz \u3067\u884C\u52D5 ", jsxRuntimeExports.jsx(Tex, { children: String.raw `u_{i,t}` }), " \u3092\u51FA\u3059"] }), n: 1, anchor: 'b-policy' },
                                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u56FA\u5B9A\u306E\u30B3\u30F3\u30C8\u30ED\u30FC\u30E9 ", jsxRuntimeExports.jsx(Tex, { children: String.raw `\kappa_\phi` }), " \u3068 ", jsxRuntimeExports.jsx(Tex, { children: String.raw `f_\omega` }), " \u3092 50 Hz \u3067 5 \u56DE"] }), n: 1, anchor: 'b-loop' },
                                ] }), jsxRuntimeExports.jsx(Callout, { n: 2, anchor: "batch", title: "\u63A5\u89E6\u304C\u3042\u3063\u3066\u3082\u4E00\u5B9A\u306E\u30B3\u30B9\u30C8", children: "\u5168\u54E1\u5206\u3092 1 \u56DE\u306E\u30D0\u30C3\u30C1\u8A08\u7B97\u3067\u9032\u3081\u308B" })] }) })] })),
    },
    {
        id: 's07',
        chapter: '手法',
        sec: '目的関数',
        title: '想像したロールアウトのリターンを最大化する',
        msg: 'H ステップ分の報酬と，その先を見積もるクリティックの和を目的関数にする',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "obj", size: 32, tex: String.raw `\hat J(\theta) = \mathbb{E}_{\hat S_0 \sim \mathcal B}\Big[ @1 + @2 \Big]`, terms: [
                        { tex: String.raw `\sum_{t=0}^{H-1} \gamma^t \hat c_t\, \hat r_{t+1}`, label: '想像した H ステップのチーム報酬．ĉₜ は転倒の予測確率から作り，微分できる', step: 1 },
                        { tex: String.raw `\gamma^H \hat c_H\, V_\psi(\hat S_H)`, label: '想像の先のリターンを見積もるクリティック（報酬が遠いタスクだけ）', step: 2 },
                    ] }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.48, gap: 36, align: "start", left: jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: String.raw `\hat S_0 \sim \mathcal B`, label: '記録したチームの初期状態' },
                            { tex: 'H', label: '想像の長さ（例: 5 ステップ ＝ 0.5 s）' },
                            { tex: String.raw `\gamma`, label: '割引率' },
                        ] }), right: jsxRuntimeExports.jsxs(Svg, { w: 590, h: 215, anchor: "obj-timeline", children: [jsxRuntimeExports.jsx("path", { d: "M 0 48 L 0 40 L 420 40 L 420 48", fill: "none", stroke: palette.navy, strokeWidth: 2 }), jsxRuntimeExports.jsx("text", { x: 210, y: 28, textAnchor: "middle", fontSize: 20, fill: palette.navy, children: "\u60F3\u50CF\u3057\u305F H \u30B9\u30C6\u30C3\u30D7" }), jsxRuntimeExports.jsx("text", { x: 515, y: 28, textAnchor: "middle", fontSize: 20, fill: palette.navy, children: "\u305D\u306E\u5148" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 60, w: 90, h: 64, label: "\u5831\u916C 1", tone: "blue", anchor: "tl-r1" }), jsxRuntimeExports.jsx(SvgBox, { x: 110, y: 60, w: 90, h: 64, label: "\u5831\u916C 2", tone: "blue" }), jsxRuntimeExports.jsx("text", { x: 265, y: 100, textAnchor: "middle", fontSize: 24, fill: palette.ink, children: "\u2026" }), jsxRuntimeExports.jsx(SvgBox, { x: 330, y: 60, w: 90, h: 64, label: "\u5831\u916C H", tone: "blue" }), jsxRuntimeExports.jsx(SvgBox, { x: 450, y: 60, w: 130, h: 64, label: "V\u03C8", sub: "\u30AF\u30EA\u30C6\u30A3\u30C3\u30AF", tone: "accent", anchor: "tl-critic" }), jsxRuntimeExports.jsx("text", { x: 290, y: 165, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u5404\u30B9\u30C6\u30C3\u30D7\u306E\u5831\u916C\u306F\u751F\u5B58\u306E\u78BA\u7387\u3067\u91CD\u307F\u4ED8\u3051" }), jsxRuntimeExports.jsx("text", { x: 290, y: 203, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }) })] })),
    },
    {
        id: 's08',
        chapter: '手法',
        sec: 'クレジット',
        title: '各エージェントのクレジットを微分で直接計算する',
        msg: '自分の未来と仲間の未来の両方を通じた，チームのリターンへの効き目が分かる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "credit", size: 28, tex: String.raw `\frac{d\hat J}{du_{j,t}} = \sum_{\tau=t+1}^{H}\Big[ @1 + @2 \Big]`, terms: [
                        { tex: String.raw `\frac{\partial \hat J}{\partial \hat{\boldsymbol s}_{j,\tau}}\frac{d\hat{\boldsymbol s}_{j,\tau}}{du_{j,t}}`, label: '自分の未来: 自分の状態の変化がチームの報酬をどう変えるか', step: 1 },
                        { tex: String.raw `\sum_{i \neq j}\frac{\partial \hat J}{\partial \hat{\boldsymbol s}_{i,\tau}}\frac{d\hat{\boldsymbol s}_{i,\tau}}{du_{j,t}}`, label: '仲間の未来: 自分の行動が仲間の観測・押し合い・反応を変える効果', step: 2 },
                    ] }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 32, align: "center", left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 680, h: 290, crop: [0.575, 0.08, 0.425, 0.53], caption: "\u9006\u4F1D\u64AD\u3067\u30AF\u30EC\u30B8\u30C3\u30C8\u304C\u6D41\u308C\u308B\u5411\u304D", anchor: "fig-back" }), right: jsxRuntimeExports.jsxs(Note, { label: "\u65B9\u7B56\u306E\u66F4\u65B0", anchor: "eq5", children: [jsxRuntimeExports.jsx(Tex, { children: String.raw `\nabla_\theta \hat J = \sum_j \sum_t \big(\tfrac{d\hat J}{du_{j,t}}\big)^{\!\top} \tfrac{\partial \pi_\theta(o_{j,t})}{\partial \theta}` }), jsxRuntimeExports.jsx("br", {}), "\u5168\u54E1\u306E\u30AF\u30EC\u30B8\u30C3\u30C8\u3092\u8DB3\u3057\u3066 Adam \u3067\u66F4\u65B0"] }) })] })),
    },
    {
        id: 's09',
        chapter: '手法',
        sec: '推定と微分',
        title: '尤度比の推定には 2 種類のノイズが乗る',
        msg: '仲間の探索ノイズはベースラインで消えず，クレジットの SNR は 1/√N に落ちる',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "noise", size: 32, tex: String.raw `\tfrac{1}{\sigma}\,\epsilon_j\big(R - b(S)\big) = @1 + @2 + @3`, terms: [
                        { tex: String.raw `g_j`, label: '本当のクレジット．MA-BPTT はこれを微分で直接求める', step: 1 },
                        { tex: String.raw `(\epsilon_j \epsilon_j^{\top} - I)\, g_j`, label: '自分の探索ノイズ．1 体だけでも SNR は 1/√(m+1)', step: 2 },
                        { tex: String.raw `\epsilon_j \sum_{i \neq j} \epsilon_i^{\top} g_i`, label: '仲間の探索ノイズ．ベースラインで消えず，SNR は O(1/√N)', step: 3 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: String.raw `\epsilon_j`, label: 'エージェント j の探索ノイズ（標準正規）' },
                        { tex: String.raw `g_j,\ m`, label: 'j のクレジット（リターンの勾配），行動の次元' },
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 3, anchor: "tradeoff", title: "MA-BPTT \u306E\u7ACB\u5834", children: "g\u2C7C \u3092\u76F4\u63A5\u8A08\u7B97\u3059\u308B\u306E\u3067\u3069\u3061\u3089\u306E\u30CE\u30A4\u30BA\u3082\u306A\u3044\uFF0E\u4EE3\u308F\u308A\u306B\u30E2\u30C7\u30EB\u306E\u8AA4\u5DEE\u3092\u8CA0\u3046" })] })),
    },
    {
        id: 's10',
        chapter: '手法',
        sec: '学習ループ',
        title: '収集・モデルの当てはめ・方策の更新を回す',
        msg: 'コントローラは固定し，方策と，タスクに必要な部分のモデルだけを更新する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Pipeline, { height: 130, steps: [
                        { label: '① 収集', sub: '探索ノイズ付き' },
                        { label: 'バッファ B', sub: '遷移と初期状態' },
                        { label: '② モデル', sub: '必要な部分を再学習', tone: 'blue', anchor: 'p-fit' },
                        { label: '③ 想像＋BPTT', sub: '方策を更新', tone: 'accent', anchor: 'p-bptt' },
                    ] }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(Table, { fontSize: 24, columns: ['タスク', 'モデルの更新', 'クリティック', '想像の長さ'], rows: [
                            ['Formation', 'なし（固定）', 'なし', '0.5 s'],
                            ['Counterflow', '接触ブランチ', 'あり', '1 s'],
                            ['Football', 'キャッチ・タックル', 'あり', '1〜2 s'],
                        ], rowAnchors: { 0: 'row-formation', 1: 'row-counterflow', 2: 'row-football' } }) })] })),
    },
    {
        id: 's11',
        chapter: '実験',
        sec: '設定',
        title: '3 つのタスクがそれぞれ別のコストを突く',
        msg: '人数・接触・役割分担の難しさで，同じチーム報酬の MAPPO と比べる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { fontSize: 24, columns: ['', 'Formation', 'Counterflow', 'Football'], rows: [
                        ['突くコスト', '人数', '接触', '役割分担'],
                        ['人数', '2,000 体', '30 vs 30', '13 vs 13'],
                        ['方策', '全員で共有', '全員で共有', '1 人 1 つ'],
                        ['観測', '半径 10 m', 'レイと 6 m 以内', 'フィールド全体'],
                    ], highlightRow: 0, rowAnchors: { 0: 'row-cost', 2: 'row-policy' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", anchor: "setup", title: "\u6BD4\u8F03\u306E\u6761\u4EF6", children: "\u5168\u54E1 G1\uFF0829 \u95A2\u7BC0\uFF09\u3067\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u4E0A\u3067\u8A55\u4FA1\uFF0EMAPPO \u306F\u540C\u3058\u89B3\u6E2C\u30FB\u5831\u916C\u3067\u540C\u7B49\u4EE5\u4E0A\u306E\u5B66\u7FD2\u6642\u9593" })] })),
    },
    {
        id: 's12',
        chapter: '実験',
        sec: 'Formation',
        title: '2,000 体が文字を描く Formation で 93% を被覆',
        msg: '同じチーム報酬で MAPPO は 1%．人数が増えるほど差が開く',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, align: "start", left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid01", w: 560, h: 370, caption: "SUPER|MIMIC \u3092\u4F5C\u308B 2,000 \u4F53\uFF08\u65E9\u9001\u308A\uFF09", anchor: "vid-formation" }), right: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 560, h: 370, title: "\u4EBA\u6570\u3054\u3068\u306E\u88AB\u8986\u7387\uFF08\u63A5\u89E6\u3042\u308A\u306E\u30C6\u30B9\u30C8\uFF09", unit: "%", yMax: 100, categories: formationScale.categories, series: [
                            { name: 'MAPPO', values: formationScale.mappo },
                            { name: 'MA-BPTT', values: formationScale.mabptt },
                        ], highlight: "2,000 \u4F53", anchors: { '2,000 体': 'bar-2000', '100 体': 'bar-100' } }) }), jsxRuntimeExports.jsx(Note, { n: 2, anchor: "formation-note", children: "2,000 \u4F53\u306F 2 \u6642\u9593\u30FB3 \u30B7\u30FC\u30C9\u5E73\u5747\uFF0C10\u30FB100 \u4F53\u306F\u5404 1 \u56DE\uFF08\u8868 IV\uFF09\uFF0EMAPPO \u306B\u500B\u5225\u306E\u5831\u916C\u3092\u4E0E\u3048\u3066\u3082 14%" })] })),
    },
    {
        id: 's13',
        chapter: '実験',
        sec: 'Counterflow',
        title: '開口部のすれ違いで，回る待ち列が自然に生まれた',
        msg: '4 時間の学習で完了時間の中央値は 34.0 s．どの手書きルールよりも速い',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.48, gap: 36, align: "start", left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid02", w: 540, h: 360, caption: "\u5DE6 MA-BPTT\uFF0C\u53F3 MAPPO\uFF08\u540C\u3058\u5B66\u7FD2\u6642\u9593\uFF0C6 \u500D\u901F\uFF09", anchor: "vid-counterflow" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(BarChart, { n: 1, w: 590, h: 320, horizontal: true, title: "\u5168 60 \u4F53\u304C\u901A\u904E\u3059\u308B\u307E\u3067\u306E\u6642\u9593\uFF08\u4E2D\u592E\u5024\uFF09", unit: " s", decimals: 1, yMax: 80, categories: counterflowTime.categories, series: [{ name: '完了時間', values: counterflowTime.values }], highlight: ['MA-BPTT 4 h', 'MA-BPTT 2 h'], anchors: { 'MA-BPTT 4 h': 'bar-ours-4h', '譲り合い*': 'bar-yield', 'MAPPO 8 h': 'bar-mappo-8h' } }), jsxRuntimeExports.jsx(Note, { n: 1, label: "*", children: "\u3069\u3061\u3089\u304C\u5148\u306B\u901A\u308B\u304B\u3092\u6559\u3048\u305F\u624B\u66F8\u304D\u30EB\u30FC\u30EB" }), jsxRuntimeExports.jsx(Callout, { n: 2, anchor: "within45", title: "45 s \u4EE5\u5185\u306B\u5168\u54E1\u901A\u904E", children: "MA-BPTT\uFF082 h\uFF0973%\uFF0CMAPPO\uFF088 h\uFF090%" })] }) })),
    },
    {
        id: 's14',
        chapter: '実験',
        sec: 'Football',
        title: '13 人の守備が，役割を教わらずに分業した',
        msg: '1 プレーで攻撃側に進まれる距離は，MAPPO の 8.19 m に対し 2.68 m',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.46, gap: 32, align: "start", left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid03", w: 520, h: 360, caption: "\u540C\u3058\u30D7\u30EC\u30FC\uFF08\u5DE6 MA-BPTT\uFF0C\u53F3 MAPPO\uFF09\uFF0E\u65E7\u7248\u306E\u65B9\u7B56\u3067\u8A18\u9332", anchor: "vid-football" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 24, columns: ['手法', '獲得距離↓', 'TD 率↓', 'タックル率↑'], rows: footballRows.map((r) => [r[0] ?? '', `${r[1] ?? ''} m`, `${r[2] ?? ''}%`, `${r[3] ?? ''}%`]), highlightRow: 0, rowAnchors: { 0: 'row-ours', 1: 'row-mappo' } }), jsxRuntimeExports.jsx(Note, { n: 1, anchor: "train-time", label: "\u5B66\u7FD2\u6642\u9593", children: "MA-BPTT 1.9 h\uFF0CMAPPO 6.8 h\uFF08RTX 5090 \u5404 1 \u679A\uFF09" }), jsxRuntimeExports.jsx(Note, { n: 2, anchor: "roles", label: "\u5F79\u5272\u306E\u5275\u767A", children: "\u30E9\u30F3\u30CB\u30F3\u30B0\u30D0\u30C3\u30AF\u3078\u6700\u521D\u306B\u98DB\u3073\u8FBC\u3080\u306E\u306F\u30E9\u30A4\u30F3\u30DE\u30F3\uFF0880%\uFF0CMAPPO \u306F 43%\uFF09" })] }) })),
    },
    {
        id: 's15',
        chapter: '実験',
        sec: 'アブレーション',
        title: '微分と，仲間への勾配の両方が効いている',
        msg: '同じモデルでも尤度比では学べず，エージェント間の勾配を切ると戦略が消える',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.48, gap: 36, align: "start", left: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx("p", { className: "text-24 text-navy", style: { margin: 0, fontWeight: 700 }, children: "Formation: \u540C\u3058\u56FA\u5B9A\u30E2\u30C7\u30EB\u3067\u5B66\u7FD2\u5247\u3060\u3051\u5909\u3048\u308B" }), jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['学習則', '最終距離', '被覆率'], rows: ablationRows, highlightRow: 1, rowAnchors: { 0: 'row-wm', 1: 'row-bptt' } }), jsxRuntimeExports.jsx(Note, { anchor: "wm-data", children: "MAPPO-WM \u306E\u65B9\u304C\u60F3\u50CF\u306E\u30B9\u30C6\u30C3\u30D7\u6570\u306F 1.5 \u500D\uFF0E\u30C7\u30FC\u30BF\u91CF\u306E\u5DEE\u3067\u306F\u306A\u3044" })] }), right: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 590, h: 420, title: "\u4EF2\u9593\u3078\u306E\u52FE\u914D\u3092\u5207\u308B\uFF08Counterflow\uFF09", yMax: 51, yLabel: "\u5B8C\u4E86\u3057\u305F\u4E16\u754C\uFF0851 \u4E2D\uFF09", categories: gradCut.categories, series: [
                    { name: '勾配カット', values: gradCut.cut },
                    { name: 'MA-BPTT', values: gradCut.full },
                ], anchor: "cut-chart", anchors: { '2 h\n45 s 以内': 'cut-2h45', '4 h\n45 s 以内': 'cut-4h45' } }) })),
    },
    {
        id: 's16',
        chapter: '考察',
        sec: '限界',
        title: '検証はシミュレーションのみで，接触の予測が弱点',
        msg: '学習に使う長さでのモデルの誤差は数 cm．主な誤差の源は接触',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.53, gap: 36, align: "start", left: jsxRuntimeExports.jsx(BarChart, { w: 605, h: 420, title: "\u9AA8\u76E4\u4F4D\u7F6E\u306E\u4E88\u6E2C\u8AA4\u5DEE\uFF08\u4E2D\u592E\u5024\uFF09", unit: " cm", decimals: 1, yMax: 8, categories: wmError.categories, series: [{ name: '誤差', values: wmError.values }], anchors: { 'Counterflow\nH=1 s': 'err-counterflow', 'Football\n13v13, H=2 s': 'err-football13' } }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(Bullets, { size: 26, items: [
                        { text: '結果はすべてシミュレーション．実機での検証はこれから', anchor: 'lim-sim' },
                        { text: '密な接触はモデル化が難しい（強い接触の 1 s 後に 6.3 cm）', anchor: 'lim-contact' },
                        { text: 'さらに多い人数や，回避の弱いコントローラでは難しくなる', anchor: 'lim-scale' },
                    ] }) }) })),
    },
    {
        id: 's17',
        chapter: 'まとめ',
        sec: 'まとめ',
        title: 'MA-BPTT のまとめ',
        msg: '想像の中で練習し，クレジットを微分で求めると，報酬だけから協調が生まれる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(KeyPoints, { columns: 2, points: [
                { title: '1 体のモデルを複製', text: 'N 個つないでチームを想像．2,000 体まで同じモデル', anchor: 'kp-model' },
                { title: '微分でクレジット', text: '仲間の探索ノイズのない勾配を，1 回の逆伝播で全員分', tone: 'accent', anchor: 'kp-credit' },
                { title: '報酬だけから協調', text: '3 タスクで MAPPO を短い学習時間で上回り，待ち列や分業が生まれた', n: 1, anchor: 'kp-coop' },
                { title: '限界', text: '検証はシミュレーションのみ．密な接触のモデル化が課題', n: 1, anchor: 'kp-limit' },
            ] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
