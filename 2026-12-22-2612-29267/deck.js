import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const formationCoverage = [1, 14, 93];
const scaleAgents = [10, 100, 2000];
const scaleMappo = [100, 13, 1];
const scaleOurs = [100, 96, 93];
const within45 = [0, 73, 93];
const mappo60 = [0, 9, 58];
const cutWorlds = [0, 46];
const fullWorlds = [48, 48];
const footballGain = [8.19, 2.68];
const linemenFirst = [43, 80];

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,LineChart,Note,PaperFigure,Pipeline,ProjectVideo,Row,Stack,Stat,Step,Svg,SvgBox,SymbolLegend,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'MA-BPTT の解説' };
const slides = [
    {
        id: 's01',
        kind: 'cover',
        chapter: '論文解説',
        title: 'MA-BPTT: 微分可能なワールドモデルでマルチエージェント強化学習を大規模化する',
        msg: 'チームのリターンを微分して，2,000 体のポリシーを学習する',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Chuye Hong, Qiayuan Liao, Koushil Sreenath\uFF08UC Berkeley\uFF09" }),
    },
    {
        id: 's02',
        chapter: '背景',
        sec: '3 つの課題',
        title: 'ヒューマノイドのチームで何を解くのか',
        msg: '3 つの課題で，人数・接触・役割分担の難しさを別々に調べる',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 32, children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 373, h: 290, crop: [0.02, 0.08, 0.27, 0.39], anchor: "fig-formation", caption: "Formation" }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 373, h: 290, crop: [0.612, 0.13, 0.168, 0.24], anchor: "fig-counterflow", caption: "Counterflow" }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 373, h: 290, crop: [0.595, 0.667, 0.215, 0.3], anchor: "fig-football", caption: "Football" })] }), jsxRuntimeExports.jsx(KeyPoints, { columns: 3, numbered: false, points: [
                        { title: '人数', text: '2,000 体で文字の形に並ぶ', anchor: 'kp-scale' },
                        { title: '接触', text: '30 体ずつが幅 1.6 m の開口部で行き違う', anchor: 'kp-contact' },
                        { title: '役割分担', text: '13 体が別々のポリシーで守る', anchor: 'kp-role' },
                    ] })] })),
    },
    {
        id: 's03',
        chapter: '背景',
        sec: 'モデルフリーの課題',
        title: 'モデルフリーの MARL は何が重いのか',
        msg: 'シミュレーションが遅く，誰の行動が効いたかの推定もノイズが大きい',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.42, gap: 40, left: jsxRuntimeExports.jsx(KeyPoints, { columns: 1, stepped: true, points: [
                    { title: 'シミュレーション', text: '人数と接触が増えるほど遅くなる', anchor: 'cost-sim' },
                    { title: 'クレジットの推定', text: '全員の行動を 1 つのアドバンテージで重み付けする', tone: 'accent', anchor: 'cost-credit' },
                ] }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Svg, { w: 650, h: 390, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 10, w: 210, h: 80, label: "\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8 1", sub: "\u884C\u52D5\uFF0B\u30CE\u30A4\u30BA" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 130, w: 210, h: 80, label: "\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8 2", sub: "\u884C\u52D5\uFF0B\u30CE\u30A4\u30BA" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 250, w: 210, h: 80, label: "\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8 N", sub: "\u884C\u52D5\uFF0B\u30CE\u30A4\u30BA" }), jsxRuntimeExports.jsx(Arrow, { x1: 215, y1: 50, x2: 295, y2: 145 }), jsxRuntimeExports.jsx(Arrow, { x1: 215, y1: 170, x2: 295, y2: 170 }), jsxRuntimeExports.jsx(Arrow, { x1: 215, y1: 290, x2: 295, y2: 195 }), jsxRuntimeExports.jsx(SvgBox, { x: 300, y: 125, w: 150, h: 90, label: "\u30C1\u30FC\u30E0\u306E", sub: "\u30EA\u30BF\u30FC\u30F3" }), jsxRuntimeExports.jsx(Arrow, { x1: 455, y1: 170, x2: 495, y2: 170 }), jsxRuntimeExports.jsx(SvgBox, { x: 500, y: 115, w: 145, h: 110, label: "\u540C\u3058\u91CD\u307F", sub: "\u5168\u54E1\u306B\u914D\u308B", tone: "accent", anchor: "same-weight" }), jsxRuntimeExports.jsx("text", { x: 325, y: 375, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }) }) })),
    },
    {
        id: 's04',
        chapter: '背景',
        sec: '関連研究',
        title: 'モデルを学習して微分した例はなかったのか',
        msg: '学習したモデルの微分は，チーム全体で 1 つのモデルを使う少人数の例だけだった',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { fontSize: 26, style: { width: '100%' }, columns: ['研究の例', '使うモデル', 'クレジット'], align: ['left', 'left', 'left'], rows: [
                        ['MAMBA など', '学習したモデルでデータを生成', '推定'],
                        ['粒子・点質量の研究', '手書きのダイナミクス', '微分'],
                        ['MA-Dreamer，SHAC++', 'チーム全体で 1 つの学習モデル', '微分'],
                        ['MA-BPTT', '1 体の学習モデルを N 体に複製', '微分'],
                    ], highlightRow: 3, rowAnchors: { 0: 'row-mamba', 1: 'row-hand', 2: 'row-shac', 3: 'row-ours' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u5909\u3048\u305F\u306E\u306F\u300C\u30C1\u30FC\u30E0\u306E\u30E2\u30C7\u30EB\u306F\u30C1\u30FC\u30E0\u5168\u4F53\u3067\u5B66\u3076\u300D\u3068\u3044\u3046\u524D\u63D0" })] })),
    },
    {
        id: 's05',
        chapter: '手法',
        sec: '全体像',
        title: 'MA-BPTT はどう学習するのか',
        msg: '集めて，想像して，微分する．ポリシーの更新にはシミュレータを使わない',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Pipeline, { stepped: true, height: 170, steps: [
                        { label: '1. Collect', sub: 'シミュレータで収集', anchor: 'collect' },
                        { label: '2. Imagine', sub: '1 体のモデルを複製', tone: 'blue', anchor: 'imagine' },
                        { label: '3. Differentiate', sub: 'リターンを逆伝播', tone: 'accent', anchor: 'differentiate' },
                    ] }), jsxRuntimeExports.jsx(Bullets, { stepped: true, size: 26, items: [
                        '遷移データと，チームの開始状態をバッファに入れる',
                        'N 体のロールアウトを，1 回のバッチ計算で進める',
                        { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u6642\u9593\u65B9\u5411\u3068\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u9593\u306B\u52FE\u914D\u3092\u6D41\u3057\uFF0C", jsxRuntimeExports.jsx(Em, { children: "\u30DD\u30EA\u30B7\u30FC\u3092\u66F4\u65B0" }), "\u3059\u308B"] }), anchor: 'update' },
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "1 \u4F53\u306E BPTT \u306F\u65E2\u77E5\u306E\u90E8\u54C1\u3067\uFF0C\u65B0\u3057\u3044\u306E\u306F\u8907\u88FD\u3057\u3066\u30C1\u30FC\u30E0\u306B\u3064\u306A\u3044\u3060\u6240" })] })),
    },
    {
        id: 's06',
        chapter: '手法',
        sec: '前向き計算',
        title: '想像の 1 ステップで何が起きるか',
        msg: '1 体のモデルを全員で共有し，仲間の影響は予測した状態から計算する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.56, gap: 32, align: "center", left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 645, h: 420, crop: [0.2235, 0.51, 0.3465, 0.4], caption: "1 \u4F53\u5206\u306E\u8A08\u7B97\u306E\u6D41\u308C", regions: {
                    policy: [0.283, 0.63, 0.05, 0.09],
                    controller: [0.364, 0.63, 0.045, 0.09],
                    model: [0.437, 0.63, 0.055, 0.09],
                } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Equation, { n: 1, size: 28, label: "1 \u4F53\u5206\u306E\u30EF\u30FC\u30EB\u30C9\u30E2\u30C7\u30EB", tex: String.raw `\hat{\boldsymbol s}_{i,k+1} = f_\omega\big(\htmlData{anchor=eq-state}{\hat{\boldsymbol s}_{i,k}},\ \htmlData{anchor=eq-action}{a_{i,k}},\ \xi_i,\ \htmlData{anchor=eq-contact}{\mathcal G_{i,k}}\big)` }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(SymbolLegend, { items: [
                                { tex: String.raw `\hat{\boldsymbol s}`, label: '予測した全身の状態' },
                                { tex: 'a', label: '関節目標' },
                                { tex: String.raw `\xi`, label: '物理パラメータ' },
                                { tex: String.raw `\mathcal G`, label: '近くの仲間と壁の配置' },
                            ] }) })] }) })),
    },
    {
        id: 's07',
        chapter: '手法',
        sec: '目的関数',
        title: '想像の中で何を最大化するのか',
        msg: '短いロールアウトの報酬に，その先の価値をクリティックで足す',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "ret", tex: String.raw `\hat J(\theta) = \mathbb E\big[\,@1 + @2\,\big]`, terms: [
                        { tex: String.raw `\textstyle\sum_{t=0}^{H-1}\gamma^t\,\hat c_t\,\hat r_{t+1}`, label: 'H ステップ分のチーム報酬', step: 1 },
                        { tex: String.raw `\gamma^H\,\hat c_H\,V_\psi(\hat S_H)`, label: 'H ステップより先の価値', step: 2 },
                    ] }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.4, gap: 36, align: "center", left: jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: String.raw `\hat r`, label: '想像の中のチーム報酬' },
                            { tex: String.raw `\hat c_t`, label: '転倒の確率で下がる重み' },
                            { tex: String.raw `\hat S_H`, label: 'H ステップ後の状態' },
                            { tex: String.raw `\gamma`, label: '割引率' },
                        ] }), right: jsxRuntimeExports.jsxs(Svg, { w: 670, h: 190, children: [jsxRuntimeExports.jsx(SvgBox, { n: 1, x: 0, y: 20, w: 110, h: 80, label: "\u5831\u916C", sub: "1" }), jsxRuntimeExports.jsx(SvgBox, { n: 1, x: 130, y: 20, w: 110, h: 80, label: "\u5831\u916C", sub: "2" }), jsxRuntimeExports.jsx(SvgBox, { n: 1, x: 260, y: 20, w: 110, h: 80, label: "\u5831\u916C", sub: "H" }), jsxRuntimeExports.jsx(Arrow, { n: 2, x1: 378, y1: 60, x2: 432, y2: 60, dashed: true }), jsxRuntimeExports.jsx(SvgBox, { n: 2, x: 440, y: 20, w: 225, h: 80, label: "\u30AF\u30EA\u30C6\u30A3\u30C3\u30AF V", sub: "\u305D\u306E\u5148\u306E\u4FA1\u5024", tone: "accent" }), jsxRuntimeExports.jsx(Step, { as: "g", n: 1, children: jsxRuntimeExports.jsx("text", { x: 185, y: 135, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u60F3\u50CF\u3059\u308B\u30ED\u30FC\u30EB\u30A2\u30A6\u30C8" }) }), jsxRuntimeExports.jsx("text", { x: 335, y: 178, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }) }), jsxRuntimeExports.jsx(Note, { n: 2, label: "\u30AF\u30EA\u30C6\u30A3\u30C3\u30AF\u306E\u52B9\u679C", anchor: "critic-effect", children: "Counterflow \u306E 45 \u79D2\u4EE5\u5185\u306E\u5B8C\u4E86\u306F\uFF0C\u306A\u3057\u3067 0/24\uFF0C\u3042\u308A\u3067 17/24\uFF08\u30E2\u30C7\u30EB\u306F\u56FA\u5B9A\uFF09" })] })),
    },
    {
        id: 's08',
        chapter: '手法',
        sec: '後ろ向き計算',
        title: '自分の行動の貢献をどう計算するか',
        msg: '自分の未来と仲間の未来の両方を通して，リターンを微分する',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 574, h: 460, crop: [0.58, 0.11, 0.255, 0.5], caption: "\u52FE\u914D\u304C\u623B\u308B\u7D4C\u8DEF\uFF08\u9752: \u81EA\u5206\uFF0C\u6A59: \u4EF2\u9593\uFF09", regions: { 'path-own': [0.63, 0.355, 0.19, 0.07], 'path-mate': [0.63, 0.48, 0.2, 0.07] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Equation, { size: 28, anchor: "credit", label: "\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8 j \u306E\u30AF\u30EC\u30B8\u30C3\u30C8", tex: String.raw `\frac{d\hat J}{du_{j,t}} = \sum_{\tau=t+1}^{H}\big[\,A_\tau + B_\tau\,\big]` }), jsxRuntimeExports.jsx(Equation, { n: 1, size: 26, anchor: "own", label: "\u81EA\u5206\u306E\u672A\u6765\u3092\u901A\u308B\u9805", tex: String.raw `A_\tau = \frac{\partial \hat J}{\partial \hat{\boldsymbol s}_{j,\tau}}\,\frac{d\hat{\boldsymbol s}_{j,\tau}}{du_{j,t}}` }), jsxRuntimeExports.jsx(Equation, { n: 2, size: 26, anchor: "mates", label: "\u4EF2\u9593\u306E\u672A\u6765\u3092\u901A\u308B\u9805", tex: String.raw `B_\tau = \sum_{i\neq j}\frac{\partial \hat J}{\partial \hat{\boldsymbol s}_{i,\tau}}\,\frac{d\hat{\boldsymbol s}_{i,\tau}}{du_{j,t}}` })] }) })),
    },
    {
        id: 's09',
        chapter: '手法',
        sec: '推定との違い',
        title: 'サンプルからの推定では何が混ざるのか',
        msg: '尤度比の推定には，自分と仲間の探索ノイズが乗る',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "lr", size: 30, tex: String.raw `\tfrac{1}{\sigma}\,\epsilon_j\big(R-b(S)\big) = @1 + @2 + @3`, terms: [
                        { tex: 'g_j', label: '知りたいクレジット', step: 1 },
                        { tex: String.raw `(\epsilon_j\epsilon_j^\top - I)\,g_j`, label: '自分の探索ノイズ', step: 2 },
                        { tex: String.raw `\epsilon_j\textstyle\sum_{i\neq j}\epsilon_i^\top g_i`, label: '仲間の探索ノイズ', step: 3 },
                    ] }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.4, gap: 36, align: "center", left: jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: 'R', label: 'サンプルしたリターン' },
                            { tex: 'b(S)', label: '状態だけのベースライン' },
                            { tex: String.raw `\epsilon`, label: '探索ノイズ' },
                            { tex: String.raw `\sigma`, label: '探索の幅' },
                        ] }), right: jsxRuntimeExports.jsxs(Svg, { w: 670, h: 210, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 52, fontSize: 22, fontWeight: 700, fill: palette.ink, children: "\u63A8\u5B9A" }), jsxRuntimeExports.jsx(SvgBox, { n: 1, x: 70, y: 10, w: 120, h: 68, label: "\u4FE1\u53F7", tone: "blue" }), jsxRuntimeExports.jsx(SvgBox, { n: 2, x: 200, y: 10, w: 190, h: 68, label: "\u81EA\u5206\u306E\u30CE\u30A4\u30BA" }), jsxRuntimeExports.jsx(SvgBox, { n: 3, x: 400, y: 10, w: 265, h: 68, label: "\u4EF2\u9593\u306E\u30CE\u30A4\u30BA", tone: "accent" }), jsxRuntimeExports.jsx(Step, { as: "g", n: 3, children: jsxRuntimeExports.jsx("text", { x: 0, y: 142, fontSize: 22, fontWeight: 700, fill: palette.ink, children: "\u5FAE\u5206" }) }), jsxRuntimeExports.jsx(SvgBox, { n: 3, x: 70, y: 100, w: 120, h: 68, label: "\u4FE1\u53F7", tone: "blue" }), jsxRuntimeExports.jsx(SvgBox, { n: 3, x: 200, y: 100, w: 190, h: 68, label: "\u30E2\u30C7\u30EB\u306E\u8AA4\u5DEE" }), jsxRuntimeExports.jsx("text", { x: 335, y: 200, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }) }), jsxRuntimeExports.jsx(Callout, { n: 3, anchor: "snr", children: "\u63A8\u5B9A\u306E SN \u6BD4\u306F\uFF0C\u4EBA\u6570 N \u306E\u5E73\u65B9\u6839\u306B\u53CD\u6BD4\u4F8B\u3057\u3066\u843D\u3061\u308B" })] })),
    },
    {
        id: 's10',
        chapter: '実験',
        sec: '設定',
        title: '課題ごとに何を固定し，何を更新するか',
        msg: '接触や技の結果など，予測が難しい部分だけを学習中に更新する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { fontSize: 26, style: { width: '100%' }, columns: ['課題', '想像の長さ', 'クリティック', '更新するモデル'], align: ['left', 'left', 'left', 'left'], rows: [
                        ['Formation', '0.5 秒', 'なし', 'なし'],
                        ['Counterflow', '1 秒', 'あり', '接触'],
                        ['Football', '2 秒', 'あり', 'キャッチ，タックル'],
                    ], rowAnchors: { 0: 'row-formation', 1: 'row-counterflow', 2: 'row-football' } }), jsxRuntimeExports.jsx(Note, { label: "\u6BD4\u8F03\u76F8\u624B", anchor: "baseline", children: "MAPPO\uFF08\u89B3\u6E2C\u30FB\u5831\u916C\u306F\u540C\u3058\uFF0C\u5B66\u7FD2\u6642\u9593\u306F\u540C\u3058\u304B\u9577\u3044\uFF09" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u4E8B\u524D\u5B66\u7FD2\u306F\u5B66\u7FD2\u6642\u9593\u306B\u5165\u3089\u306A\u3044\u306E\u3067\uFF0C\u5225\u306B\u898B\u8FBC\u3080" })] })),
    },
    {
        id: 's11',
        chapter: '実験',
        sec: 'Formation',
        title: '2,000 体で文字を作れるか',
        msg: '同じ 2 時間の学習で，MA-BPTT は文字の 93% を埋めた',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.56, gap: 36, left: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid01", w: 640, h: 420, anchor: "video", caption: "MA-BPTT \u304C SUPER MIMIC \u3092\u4F5C\u308B\u69D8\u5B50\uFF08\u65E9\u9001\u308A\uFF09" }), jsxRuntimeExports.jsx(Note, { label: "\u9332\u753B\u306E\u6761\u4EF6", children: "\u76EE\u6A19\u70B9\u306E\u898B\u3048\u308B\u7BC4\u56F2\u306F 20 m\uFF08\u5B66\u7FD2\u6642\u306F 10 m\uFF09" })] }), right: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 500, h: 440, title: "\u30AB\u30D0\u30FC\u7387\uFF08\u5B66\u7FD2 2 \u6642\u9593\uFF09", unit: "%", yMax: 100, categories: ['MAPPO\nチーム報酬', 'MAPPO\n個別報酬', 'MA-BPTT'], series: [{ name: 'カバー率', values: formationCoverage }], highlight: "MA-BPTT", anchors: { 'MA-BPTT': 'bar-ours', 'MAPPO\nチーム報酬': 'bar-mappo', 'MAPPO\n個別報酬': 'bar-split' } }) })),
    },
    {
        id: 's12',
        chapter: '実験',
        sec: 'Formation の人数',
        title: 'MAPPO の 1% は何を意味するのか',
        msg: 'MAPPO も 10 体なら文字を埋められるが，100 体で大きく崩れる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 36, left: jsxRuntimeExports.jsx(LineChart, { w: 690, h: 450, title: "\u4EBA\u6570\u3068\u30AB\u30D0\u30FC\u7387", unit: "%", yMin: 0, yMax: 100, logX: true, x: scaleAgents, xTicks: scaleAgents, xLabel: "\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u306E\u6570\uFF08\u5BFE\u6570\u8EF8\uFF09", series: [
                    { name: 'MA-BPTT', values: scaleOurs, anchor: 'line-ours' },
                    { name: 'MAPPO', values: scaleMappo, anchor: 'line-mappo' },
                ], highlight: "MA-BPTT" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Note, { label: "\u6761\u4EF6", children: "\u3069\u3061\u3089\u3082\u30C1\u30FC\u30E0\u5831\u916C\uFF0E10 \u4F53\u3068 100 \u4F53\u306F\u5B66\u7FD2\u304C\u5404 1 \u56DE" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "1% \u306F\uFF0C\u8AB2\u984C\u306E\u96E3\u3057\u3055\u3088\u308A\u4EBA\u6570\u306E\u5F71\u97FF\u3092\u793A\u3059\u6570\u5B57" })] }) })),
    },
    {
        id: 's13',
        chapter: '実験',
        sec: 'Counterflow の戦略',
        title: '狭い開口部をどう行き違うのか',
        msg: '待つ側は回りながら列を作り，開口部ではレーンに分かれる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 36, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid02", w: 690, h: 460, anchor: "video", caption: "\u5DE6: MA-BPTT\uFF0C\u53F3: MAPPO\uFF08\u5B66\u7FD2 2 \u6642\u9593\uFF0C6 \u500D\u901F\uFF09" }), right: jsxRuntimeExports.jsx(Bullets, { stepped: true, size: 26, gap: 24, items: [
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u5165\u308C\u306A\u3044\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u306F\u8107\u3067", jsxRuntimeExports.jsx(Em, { children: "\u56DE\u308A\u306A\u304C\u3089\u5F85\u3064" })] }), anchor: 'queue' },
                    { text: '開口部の通り方は 2 通り', sub: ['4 シード: 2 本のレーンで同時に行き違う', '1 シード: まとまって交互に通る'], anchor: 'lanes' },
                ] }) })),
    },
    {
        id: 's14',
        chapter: '実験',
        sec: 'Counterflow の結果',
        title: '60 体全員が時間内に通れるか',
        msg: '45 秒以内の完了は MA-BPTT が 4 時間の学習で 93%，MAPPO は 8 時間でも 0%',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsx(BarChart, { w: 560, h: 350, title: "45 \u79D2\u4EE5\u5185\u306B\u5168\u54E1\u304C\u901A\u904E", unit: "%", yMax: 100, categories: ['MAPPO\n8 時間', 'MA-BPTT\n2 時間', 'MA-BPTT\n4 時間'], series: [{ name: '完了率', values: within45 }], highlight: ['MA-BPTT\n2 時間', 'MA-BPTT\n4 時間'], anchors: { 'MAPPO\n8 時間': 'bar-mappo', 'MA-BPTT\n2 時間': 'bar-ours2', 'MA-BPTT\n4 時間': 'bar-ours4' } }), right: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 560, h: 350, title: "MAPPO \u304C 60 \u79D2\u4EE5\u5185\u306B\u5168\u54E1\u901A\u904E", unit: "%", yMax: 100, categories: ['2 時間', '4 時間', '8 時間'], series: [{ name: '完了率', values: mappo60 }], highlight: "MA-BPTT", anchors: { '8 時間': 'bar-mappo60' } }) }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u5DEE\u306F\u300C\u901A\u308C\u308B\u304B\u300D\u3060\u3051\u3067\u306A\u304F\u300C\u3069\u308C\u3060\u3051\u901F\u304F\u6D41\u305B\u308B\u304B\u300D\u306B\u3082\u51FA\u3066\u3044\u308B" })] })),
    },
    {
        id: 's15',
        chapter: '実験',
        sec: 'Football の結果',
        title: '13 体の守備はどこまで止められるか',
        msg: '進まれる距離は MAPPO の 8.19 m に対して 2.68 m',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.56, gap: 36, left: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid03", w: 640, h: 420, loop: true, anchor: "video", caption: "\u540C\u3058\u653B\u6483\u3078\u306E\u5B88\u5099\uFF08\u5DE6: MA-BPTT\uFF0C\u53F3: MAPPO\uFF09" }), jsxRuntimeExports.jsx(Note, { label: "\u9332\u753B\u306E\u6761\u4EF6", children: "MA-BPTT \u306F\u4EE5\u524D\u306E\u7248\u306E\u5B88\u5099\uFF0E\u53F3\u306E\u6570\u5024\u306F\u73FE\u5728\u306E\u7248" })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(BarChart, { n: 1, w: 500, h: 330, title: "1 \u30D7\u30EC\u30FC\u3067\u9032\u307E\u308C\u305F\u8DDD\u96E2\uFF08\u4F4E\u3044\u307B\u3069\u3088\u3044\uFF09", unit: " m", yMin: 0, yMax: 10, decimals: 2, categories: ['MAPPO', 'MA-BPTT'], series: [{ name: '距離', values: footballGain }], highlight: "MA-BPTT", anchors: { 'MA-BPTT': 'bar-ours', MAPPO: 'bar-mappo' } }), jsxRuntimeExports.jsx(Note, { n: 1, label: "\u5B66\u7FD2\u6642\u9593", anchor: "hours", children: "MA-BPTT 1.9 \u6642\u9593\uFF0CMAPPO 6.8 \u6642\u9593" })] }) })),
    },
    {
        id: 's16',
        chapter: '実験',
        sec: 'Football の役割',
        title: '分業はどこから生まれたのか',
        msg: '役割を教わらなくても，ラインの選手が真っ先にランを止めに行く',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.54, gap: 36, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig5", w: 620, h: 400, crop: [0.006, 0.486, 0.988, 0.36], caption: "\u30E9\u30F3\u3078\u306E\u5B88\u5099\u306E\u4F8B\uFF08\u6570\u5B57\u306F\u98DB\u3073\u8FBC\u3093\u3060\u9806\uFF09", regions: { 'dive-first': [0.37, 0.61, 0.16, 0.08] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsxs(Row, { gap: 20, children: [jsxRuntimeExports.jsx(Stat, { value: `${linemenFirst[1]}%`, label: "MA-BPTT", tone: "accent", anchor: "stat-ours" }), jsxRuntimeExports.jsx(Stat, { value: `${linemenFirst[0]}%`, label: "MAPPO", anchor: "stat-mappo" })] }), jsxRuntimeExports.jsx(Note, { label: "\u6570\u5B57\u306E\u610F\u5473", children: "\u30E9\u30F3\u30CB\u30F3\u30B0\u30D0\u30C3\u30AF\u304C\u8D70\u3063\u305F\u3068\u304D\uFF0C\u30E9\u30A4\u30F3\u306E\u9078\u624B\u304C\u6700\u521D\u306B\u98DB\u3073\u8FBC\u3093\u3060\u5272\u5408" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u958B\u59CB\u4F4D\u7F6E\u306F\u30DD\u30B8\u30B7\u30E7\u30F3\u3069\u304A\u308A\u306A\u306E\u3067\uFF0C\u5206\u696D\u306E\u4E00\u90E8\u306F\u521D\u671F\u914D\u7F6E\u3067\u6C7A\u307E\u308B" })] }) })),
    },
    {
        id: 's17',
        chapter: '実験',
        sec: 'アブレーション',
        title: '本当に微分が効いているのか',
        msg: '同じモデルの中でも推定では学べず，仲間への勾配を切ると速い戦略が消える',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx("p", { className: "text-24", style: { margin: 0, fontWeight: 700 }, children: "\u5FAE\u5206\u3092\u63A8\u5B9A\u306B\u66FF\u3048\u308B\uFF08Formation\uFF09" }), jsxRuntimeExports.jsx(Table, { fontSize: 26, style: { width: '100%' }, columns: ['同じモデルで学習', 'カバー率'], rows: [['MAPPO（推定）', '1〜4%'], ['MA-BPTT（微分）', '91〜96%']], highlightRow: 1, rowAnchors: { 0: 'row-wm', 1: 'row-ours' } }), jsxRuntimeExports.jsx(Note, { label: "\u6761\u4EF6", children: "\u30E2\u30C7\u30EB\u306F\u56FA\u5B9A\uFF0C\u5B66\u7FD2 2 \u6642\u9593\uFF0C3 \u30B7\u30FC\u30C9" })] }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(BarChart, { w: 560, h: 360, title: "\u4EF2\u9593\u3078\u306E\u52FE\u914D\u3092\u5207\u308B\uFF08Counterflow\uFF0C\u5B66\u7FD2 4 \u6642\u9593\uFF09", yMax: 60, yLabel: "\u5B8C\u4E86\u6570\uFF0851 \u56DE\u4E2D\uFF09", categories: ['45 秒以内', '60 秒以内'], series: [{ name: '勾配を切る', values: cutWorlds }, { name: 'MA-BPTT', values: fullWorlds }], anchors: { '45 秒以内': 'cut-45', '60 秒以内': 'cut-60' } }) }) }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u6B21\u306F Football \u3067\u4EF2\u9593\u3078\u306E\u52FE\u914D\u3092\u5207\u308A\uFF0C\u5206\u696D\u304C\u6B8B\u308B\u304B\u3092\u898B\u305F\u3044" })] })),
    },
    {
        id: 's18',
        chapter: 'まとめ',
        sec: '要点と限界',
        title: 'MA-BPTT から持ち帰ること',
        msg: 'チームのモデルを 1 体から組み立てると，クレジットを微分で計算できる',
        body: () => (jsxRuntimeExports.jsx(KeyPoints, { columns: 2, points: [
                { title: '1 体のモデルを複製', text: '人数が変わっても同じワールドモデルでチームを想像できる', anchor: 'sum-model' },
                { title: 'クレジットを微分', text: '仲間の未来への影響を含み，仲間の探索ノイズを含まない', tone: 'accent', anchor: 'sum-credit' },
                { title: '3 課題で MAPPO を上回る', text: '人数，接触，役割分担のどの課題でも，学習時間は同じか短い', anchor: 'sum-result' },
                { title: '限界', text: '結果はすべてシミュレーションで，密な接触のモデル化は難しい', anchor: 'sum-limit' },
            ] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
