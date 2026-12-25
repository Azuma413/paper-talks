import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const scaleRows = [
    ['パラメータ数', '0.2〜0.5M', '2.5M'],
    ['層の数', '2〜3 層', '6 層'],
    ['リプレイバッファ', '1M', '10M'],
    ['更新の頻度', '1 遷移あたり多数', '1024 遷移につき 2 回'],
];
const setupRows = [
    ['GPU シミュレータ', '25（うち高次元 10）', 'PPO，FastTD3'],
    ['CPU シミュレータ', '40（環境は 1 つ）', 'XQC，SimbaV2 など'],
    ['画像入力', '8', 'DrQ-v2，MR.Q'],
    ['実機', 'G1 の平地と階段', 'PPO'],
];
const rewardRows = [
    ['胴体の傾き', '−52', '−2'],
    ['行動の変化率', '−0.5', '−0.01'],
    ['途中終了のペナルティ', 'なし', '−200'],
    ['生存ボーナス', '1.0', 'なし'],
];

const { Arrow,BarChart,Bullets,Callout,Em,EquationBreakdown,KeyPoints,Note,PaperFigure,Pipeline,ProjectImage,ProjectVideo,Row,Stat,Step,Svg,SvgBox,SymbolLegend,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'FlashSAC の解説' };
const stairs = (values, x0, y0, dx, amp) => values.map((v, i) => {
    const y = y0 - v * amp;
    return `${i === 0 ? 'M' : 'L'}${x0 + i * dx},${y} L${x0 + (i + 1) * dx},${y}`;
}).join(' ');
const iid = [0.6, -0.7, 0.3, -0.4, 0.9, -0.2, -0.8, 0.5, -0.5, 0.7, 0.1, -0.9, 0.4, -0.3, 0.8, -0.6];
const repeated = [0.6, -0.7, -0.7, 0.3, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, -0.4, -0.4, 0.5, -0.8, -0.8, -0.8];
const slides = [
    {
        id: 's01',
        kind: 'cover',
        chapter: '論文解説',
        title: 'FlashSAC: 速くて安定した off-policy 強化学習',
        msg: '高次元のロボット制御で，学習時間と最終性能の両方で PPO を上回る',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Donghu Kim, Youngdo Lee, Minho Park \u307B\u304B\uFF08arXiv:2604.04539\uFF09" }),
    },
    {
        id: 's02',
        chapter: '背景',
        sec: 'PPO の得意・不得意',
        title: 'PPO はどこで苦しくなるか',
        msg: '状態と行動の次元が上がると，新しいデータだけで学ぶのは難しくなる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid08", w: 560, h: 390, caption: "Franka \u3067\u7ACB\u65B9\u4F53\u3092\u6301\u3061\u4E0A\u3052\u308B", anchor: "low-video" }), jsxRuntimeExports.jsx(Bullets, { size: 24, items: [{ text: jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "\u884C\u52D5 8 \u6B21\u5143: \u96C6\u3081\u76F4\u3057\u3067\u8DB3\u308A\u308B" }), anchor: 'low' }] })] }), right: jsxRuntimeExports.jsxs(Step, { n: 1, style: { display: 'flex', flexDirection: 'column', gap: 20 }, children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid14", w: 560, h: 390, caption: "Shadow Hand \u3067\u7ACB\u65B9\u4F53\u3092\u56DE\u3059", anchor: "high-video" }), jsxRuntimeExports.jsx(Bullets, { size: 24, items: [{ text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u884C\u52D5 20 \u6B21\u5143: ", jsxRuntimeExports.jsx(Em, { children: "\u30C7\u30FC\u30BF\u304C\u8DB3\u308A\u306A\u304F\u306A\u308B" })] }), anchor: 'high' }] })] }) })),
    },
    {
        id: 's03',
        chapter: '背景',
        sec: 'off-policy の課題',
        title: 'off-policy はなぜ遅く，不安定なのか',
        msg: 'クリティックが自分の予測をターゲットに使うため，誤差が積み重なる',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "bellman", size: 36, tex: String.raw `\mathcal{L}_Q=\mathbb{E}_{(s,a,r,s')\sim\mathcal{D}}\Big[\big(@1-@2\big)^2\Big]`, terms: [
                        { tex: String.raw `Q_\theta(s,a)`, label: '今の状態と行動の価値の予測', step: 1 },
                        { tex: String.raw `\big(r+\gamma\,Q_\theta(s',a')\big)`, label: 'ターゲット．次の状態の予測を含む', step: 2 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: String.raw `\mathcal{D}`, label: 'リプレイバッファ' },
                        { tex: String.raw `r,\ \gamma`, label: '報酬と割引率' },
                        { tex: "s',a'", label: '次の状態と行動' },
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 3, anchor: "error", children: "\u66F4\u65B0\u3092\u5897\u3084\u3059\u307B\u3069\uFF0C\u5B66\u7FD2\u304C\u9045\u304F\u306A\u308A\uFF0C\u8AA4\u5DEE\u3082\u7A4D\u307F\u91CD\u306A\u308B" })] })),
    },
    {
        id: 's04',
        chapter: '背景',
        sec: '先行研究',
        title: '速さと安定性は別々に研究されてきた',
        msg: 'FlashSAC は，大きなネットワークと少ない更新を両立させる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 410, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 10, w: 540, h: 96, label: "\u901F\u3055\u306E\u6D41\u308C", sub: "FastTD3\uFF0CFastSAC", tone: "blue", anchor: "fast" }), jsxRuntimeExports.jsx("text", { x: 270, y: 150, textAnchor: "middle", fontSize: 24, fill: palette.ink, children: "\u4E26\u5217\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u3067\u5927\u91CF\u306B\u96C6\u3081\u308B" }), jsxRuntimeExports.jsx("g", { "data-anchor": "fast-limit", children: jsxRuntimeExports.jsx("text", { x: 270, y: 190, textAnchor: "middle", fontSize: 24, fontWeight: 700, fill: palette.accent, children: "\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u306F\u7D04 0.2M \u3068\u5C0F\u3055\u3044" }) }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx(SvgBox, { x: 644, y: 10, w: 540, h: 96, label: "\u5B89\u5B9A\u6027\u306E\u6D41\u308C", sub: "SimbaV2\uFF0CXQC", tone: "blue", n: 1, anchor: "stable" }), jsxRuntimeExports.jsx("text", { x: 914, y: 150, textAnchor: "middle", fontSize: 24, fill: palette.ink, children: "\u30CE\u30EB\u30E0\u3092\u6291\u3048\u3066\u5927\u304D\u306A\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u3092\u4F7F\u3046" }), jsxRuntimeExports.jsx("g", { "data-anchor": "stable-limit", children: jsxRuntimeExports.jsx("text", { x: 914, y: 190, textAnchor: "middle", fontSize: 24, fontWeight: 700, fill: palette.accent, children: "\u53CE\u675F\u307E\u3067\u306E\u66F4\u65B0\u56DE\u6570\u304C\u5897\u3048\u308B" }) })] }), jsxRuntimeExports.jsx(Arrow, { x1: 270, y1: 210, x2: 400, y2: 272, n: 2 }), jsxRuntimeExports.jsx(Arrow, { x1: 914, y1: 210, x2: 784, y2: 272, n: 2 }), jsxRuntimeExports.jsx(SvgBox, { x: 262, y: 285, w: 660, h: 115, label: "FlashSAC", sub: "\u5927\u304D\u306A\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u3092\uFF0C\u5C11\u306A\u3044\u66F4\u65B0\u3067\u5B66\u7FD2\u3059\u308B", tone: "accent", n: 2, anchor: "flash" })] })),
    },
    {
        id: 's05',
        chapter: '手法',
        sec: '全体像',
        title: 'FlashSAC の全体像',
        msg: 'SAC を土台に，高速化・安定化・探索の 3 つを組み合わせる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Pipeline, { height: 170, steps: [
                        { label: '並列環境', sub: '1024 個', anchor: 'envs' },
                        { label: 'リプレイバッファ', sub: '最大 10M 遷移', tone: 'blue', anchor: 'buffer' },
                        { label: 'バッチ', sub: '2048 遷移', anchor: 'batch' },
                        { label: 'アクターとクリティック', sub: '2.5M パラメータ', tone: 'accent', anchor: 'nets' },
                    ] }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                            { title: '高速化', text: '更新を減らし，モデルとバッチを大きくする', anchor: 'k-fast' },
                            { title: '安定化', text: '重み・特徴・勾配のノルムを抑える', anchor: 'k-stable' },
                            { title: '探索', text: '広い範囲の状態と行動のデータを集める', anchor: 'k-explore' },
                        ] }) }), jsxRuntimeExports.jsx(Note, { children: "\u6570\u5024\u306F GPU \u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u7528\u306E\u8A2D\u5B9A" })] })),
    },
    {
        id: 's06',
        chapter: '手法',
        sec: '高速化',
        title: '更新を減らし，モデルとバッチを大きくする',
        msg: '新しい遷移 1024 件につき，勾配更新は 2 回だけ',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { columns: ['', '一般的な off-policy', 'FlashSAC'], rows: scaleRows, fontSize: 26, align: ['left', 'center', 'center'], colWidths: [300, 420, 464], rowAnchors: { 0: 'row-net', 3: 'row-utd' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reuse", children: "1 \u3064\u306E\u9077\u79FB\u304C\u5B66\u7FD2\u306B\u4F7F\u308F\u308C\u308B\u306E\u306F\uFF0C\u5E73\u5747\u3067 4 \u56DE\u3060\u3051" })] })),
    },
    {
        id: 's07',
        chapter: '手法',
        sec: '高速化',
        title: '大きくして更新を減らすと本当に速いか',
        msg: '幅は 256〜512，更新は 1024 件につき 2〜4 回のあたりが速い',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig8", w: 560, h: 435, crop: [0.411, 0, 0.196, 1], align: "center", anchor: "width", caption: "\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u306E\u5E45\uFF08\u7E26\u8EF8: \u30B9\u30B3\u30A2\uFF09" }), right: jsxRuntimeExports.jsx(PaperFigure, { n: 1, fig: "fig8", w: 560, h: 435, crop: [0.804, 0, 0.196, 1], align: "center", anchor: "utd", caption: "\u9077\u79FB 1 \u4EF6\u3042\u305F\u308A\u306E\u66F4\u65B0\u56DE\u6570\uFF08\u7E26\u8EF8: \u30B9\u30B3\u30A2\uFF09" }) }), jsxRuntimeExports.jsx(Note, { children: "IsaacLab \u306E 4 \u30BF\u30B9\u30AF\u306E\u96C6\u8A08\uFF0E\u592A\u5B57\u304C FlashSAC \u306E\u65E2\u5B9A\u5024" })] })),
    },
    {
        id: 's08',
        chapter: '手法',
        sec: '安定化',
        title: 'ネットワークの中で特徴の大きさを抑える',
        msg: '正規化を各所に入れ，大きなクリティックでも学習を安定させる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 1184, h: 345, align: "center", caption: "\u30A2\u30AF\u30BF\u30FC\u3068\u30AF\u30EA\u30C6\u30A3\u30C3\u30AF\u306B\u5171\u901A\u306E\u69CB\u9020", regions: {
                        block: [0.212, 0.08, 0.533, 0.92],
                        'bn-1': [0.318, 0.165, 0.078, 0.75],
                        'bn-2': [0.561, 0.165, 0.078, 0.75],
                        rms: [0.836, 0.165, 0.078, 0.75],
                    } }), jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                        { title: 'BatchNorm', text: 'ReLU の前で特徴をそろえる', n: 1, anchor: 'k-bn' },
                        { title: 'RMSNorm', text: 'サンプルごとの大きさを抑える', n: 2, anchor: 'k-rms' },
                        { title: '重みの正規化', text: '更新のたびにノルム 1 へ戻す', n: 2, anchor: 'k-wn' },
                    ] })] })),
    },
    {
        id: 's09',
        chapter: '手法',
        sec: '安定化',
        title: '報酬を割ってリターンを範囲に収める',
        msg: '分布型クリティックの範囲 −5〜5 から，リターンがはみ出しにくくなる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "scale", size: 36, tex: String.raw `\bar r_t=\frac{r_t}{\max\Big(@1,\;@2\Big)}`, terms: [
                        { tex: String.raw `(\sigma_{t,G}^2+\epsilon)^{1/2}`, label: '割引リターンのばらつき', step: 1 },
                        { tex: String.raw `G_{t,\max}/G_{\max}`, label: 'これまでの最大リターンと，範囲の上限の比', step: 2 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: String.raw `r_t,\ \bar r_t`, label: '元の報酬と，縮めた報酬' },
                        { tex: String.raw `\sigma_{t,G}^2,\ \epsilon`, label: '割引リターンの分散と，ゼロ割りを防ぐ小さな定数' },
                        { tex: String.raw `G_{t,\max},\ G_{\max}`, label: 'これまでの最大リターンと，範囲の上限（5）' },
                    ] }), jsxRuntimeExports.jsx(Note, { anchor: "bins", children: "Q \u5024\u306F\uFF0C\u22125\u301C5 \u306B\u7B49\u9593\u9694\u3067\u7F6E\u3044\u305F 101 \u500B\u306E\u30D3\u30F3\u306E\u78BA\u7387\u5206\u5E03\u3067\u8868\u3059" })] })),
    },
    {
        id: 's10',
        chapter: '手法',
        sec: '安定化',
        title: 'どの部品がスコアを伸ばしたか',
        msg: '部品がそろうと，勾配ノルムが抑えられ，スコアも上がる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 24, align: "start", children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig9", w: 400, h: 370, crop: [0, 0, 0.18, 1], caption: "\u6B63\u898F\u5316\u30B9\u30B3\u30A2", anchor: "score" }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig9", w: 400, h: 370, crop: [0.522, 0, 0.178, 1], caption: "\u52FE\u914D\u30CE\u30EB\u30E0", anchor: "grad" }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig9", w: 325, h: 370, crop: [0.873, 0.08, 0.127, 0.75], caption: "\u4E0A\u304B\u3089\u9806\u306B\u8DB3\u3057\u3066\u3044\u304F", anchor: "legend" })] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "best-part", children: "\u79FB\u690D\u3059\u308B\u306A\u3089\uFF0C\u5206\u5E03\u578B\u30AF\u30EA\u30C6\u30A3\u30C3\u30AF\u3068\u5831\u916C\u306E\u30B9\u30B1\u30FC\u30EA\u30F3\u30B0\u304B\u3089" })] })),
    },
    {
        id: 's11',
        chapter: '手法',
        sec: '探索',
        title: '探索の強さを全タスクで共通にする',
        msg: '行動の標準偏差で目標を決めれば，ロボットごとの調整が要らない',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "entropy", size: 38, tex: String.raw `\bar{\mathcal H}=\tfrac12\,@1\,\log\big(2\pi e\,@2\big)`, terms: [
                        { tex: String.raw `|\mathcal A|`, label: '行動の次元数．目標が次元に比例する', step: 1 },
                        { tex: String.raw `\sigma_{\mathrm{tgt}}^2`, label: '目標の標準偏差の 2 乗．大きいほどばらつく', step: 2 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: String.raw `\bar{\mathcal H}`, label: 'エントロピーの目標値' },
                        { tex: String.raw `\sigma_{\mathrm{tgt}}`, label: '行動の標準偏差の目標' },
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 2, anchor: "sigma", children: "\u5168\u30BF\u30B9\u30AF\u3067\u6A19\u6E96\u504F\u5DEE\u306E\u76EE\u6A19\u3092 0.15 \u306B\u56FA\u5B9A\u3059\u308B" })] })),
    },
    {
        id: 's12',
        chapter: '手法',
        sec: '探索',
        title: 'Noise Repetition で大きく動いてみる',
        msg: '同じノイズを数ステップ続けると，収束が速くなる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.52, gap: 36, left: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 590, h: 390, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 24, fontSize: 22, fontWeight: 700, fill: palette.ink, children: "\u6BCE\u30B9\u30C6\u30C3\u30D7\u5F15\u304D\u76F4\u3059" }), jsxRuntimeExports.jsx("line", { x1: 0, y1: 100, x2: 576, y2: 100, stroke: palette.line, strokeWidth: 2, strokeDasharray: "6 6" }), jsxRuntimeExports.jsx("g", { "data-anchor": "iid", children: jsxRuntimeExports.jsx("path", { d: stairs(iid, 0, 100, 36, 55), fill: "none", stroke: palette.navy, strokeWidth: 4 }) }), jsxRuntimeExports.jsx("text", { x: 0, y: 214, fontSize: 22, fontWeight: 700, fill: palette.accent, children: "k \u30B9\u30C6\u30C3\u30D7\u56FA\u5B9A\u3059\u308B\uFF08Noise Repetition\uFF09" }), jsxRuntimeExports.jsx("line", { x1: 0, y1: 290, x2: 576, y2: 290, stroke: palette.line, strokeWidth: 2, strokeDasharray: "6 6" }), jsxRuntimeExports.jsx("g", { "data-anchor": "repeat", children: jsxRuntimeExports.jsx("path", { d: stairs(repeated, 0, 290, 36, 55), fill: "none", stroke: palette.accentMark, strokeWidth: 5 }) }), jsxRuntimeExports.jsx("text", { x: 576, y: 376, textAnchor: "end", fontSize: 20, fill: palette.ink, children: "\u6642\u9593\u30B9\u30C6\u30C3\u30D7 \u2192" })] }), jsxRuntimeExports.jsx(Note, { children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09\uFF0Ek \u306E\u4E0A\u9650\u306F 16" })] }), right: jsxRuntimeExports.jsx(PaperFigure, { n: 1, fig: "fig10", w: 530, h: 470, crop: [0.52, 0, 0.48, 1], caption: "\u7E70\u308A\u8FD4\u3057\u306E\u6709\u7121\u306B\u3088\u308B\u30B9\u30B3\u30A2\u306E\u5DEE", anchor: "noise-result" }) })),
    },
    {
        id: 's13',
        chapter: '実験',
        sec: '設定',
        title: 'どんなタスクで，何と比べたか',
        msg: '60 以上のタスクを，シミュレータの種類ごとに共通の設定で学習する',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { columns: ['設定', 'タスク', '主な比較相手'], rows: setupRows, fontSize: 26, align: ['left', 'left', 'left'], colWidths: [330, 460, 394], rowAnchors: { 0: 'row-gpu', 1: 'row-cpu', 2: 'row-vision', 3: 'row-real' } }), jsxRuntimeExports.jsx(Note, { anchor: "steps-note", children: "GPU \u3067\u306E\u5B66\u7FD2\u91CF\u306F\uFF0CPPO \u304C 200M\uFF0C\u307B\u304B\u306F 50M \u30B9\u30C6\u30C3\u30D7" })] })),
    },
    {
        id: 's14',
        chapter: '実験',
        sec: 'GPU シミュレータ',
        title: '高次元のタスクで PPO との差が開く',
        msg: 'FlashSAC は，より短い時間で，より高いスコアに達する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 28, align: "start", children: [jsxRuntimeExports.jsx(ProjectImage, { id: "img02", w: 706, h: 360, caption: "\u9AD8\u6B21\u5143 10 \u30BF\u30B9\u30AF\u306E\u5E73\u5747\uFF08\u6A2A\u8EF8: \u8A08\u7B97\u6642\u9593\uFF09", anchor: "high-curve" }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid17", w: 450, h: 360, caption: "\u4E0D\u6574\u5730\u3092\u6B69\u304F G1", anchor: "g1-rough" })] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "norm", children: "IsaacLab \u306E\u30B9\u30B3\u30A2 1 \u306F\uFF0CFlashSAC \u81EA\u8EAB\u3092\u9577\u304F\u5B66\u7FD2\u3055\u305B\u305F\u5024" })] })),
    },
    {
        id: 's15',
        chapter: '実験',
        sec: 'CPU シミュレータ',
        title: '環境が 1 つだけでも強いか',
        msg: 'サンプル効率に特化した手法と比べても，同等以上のスコアになる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 40, align: "start", children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig4", w: 480, h: 330, crop: [0.212, 0, 0.194, 0.87], align: "center", caption: "DMC \u306E\u30D2\u30E5\u30FC\u30DE\u30CE\u30A4\u30C9\u6B69\u884C", anchor: "walk" }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig4", w: 480, h: 330, crop: [0.607, 0, 0.194, 0.87], align: "center", caption: "HumanoidBench \u306E H1 \u8D70\u884C", anchor: "h1run" })] }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig4", w: 1060, h: 76, crop: [0.155, 0.9, 0.7, 0.1], anchor: "cpu-legend" }), jsxRuntimeExports.jsx(Note, { n: 1, label: "\u6761\u4EF6", anchor: "cpu-utd", children: "CPU \u306E\u8A2D\u5B9A\u3067\u306F\uFF0C1 \u30B9\u30C6\u30C3\u30D7\u306B\u3064\u304D\u66F4\u65B0 1 \u56DE\uFF0C\u30D0\u30C3\u30C1\u306F 512" })] })),
    },
    {
        id: 's16',
        chapter: '実験',
        sec: 'Sim2Real',
        title: '実機のヒューマノイドを歩かせる',
        msg: '追加学習なしで実機に載せ，平地も階段も歩く',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid24", w: 560, h: 335, caption: "\u5E73\u5730\u306E\u6B69\u884C", anchor: "flat-video" }), jsxRuntimeExports.jsx(Stat, { value: "\u7D04 20 \u5206", label: "\u5E73\u5730\u306E\u5B66\u7FD2\u6642\u9593", sub: "PPO \u306F\u7D04 3 \u6642\u9593", tone: "accent", anchor: "flat-time" })] }), right: jsxRuntimeExports.jsxs(Step, { n: 1, style: { display: 'flex', flexDirection: 'column', gap: 20 }, children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid27", w: 560, h: 335, caption: "\u9AD8\u3055 15 cm \u306E\u968E\u6BB5", anchor: "stair-video" }), jsxRuntimeExports.jsx(Stat, { value: "\u7D04 4 \u6642\u9593", label: "\u968E\u6BB5\u306E\u5B66\u7FD2\u6642\u9593", sub: "PPO \u306F\u7D04 20 \u6642\u9593", tone: "accent", anchor: "stair-time" })] }) })),
    },
    {
        id: 's17',
        chapter: '実験',
        sec: 'Sim2Real',
        title: '実機の比較で報酬はそろっているか',
        msg: '報酬の項はほぼ共通だが，付録の表では重みが手法ごとに違う',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { columns: ['報酬の項（表 14 の抜粋）', 'FlashSAC', 'PPO'], rows: rewardRows, fontSize: 26, align: ['left', 'center', 'center'], colWidths: [584, 300, 300], rowAnchors: { 0: 'row-torso', 1: 'row-rate', 2: 'row-term' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "swap", children: "\u5831\u916C\u3092\u5165\u308C\u66FF\u3048\u3066\u5B66\u7FD2\u3059\u308C\u3070\uFF0C\u30A2\u30EB\u30B4\u30EA\u30BA\u30E0\u3060\u3051\u306E\u5DEE\u304C\u5206\u304B\u308B" })] })),
    },
    {
        id: 's18',
        chapter: 'まとめ',
        sec: '要点',
        title: 'まとめ',
        msg: '少ない更新と大きなモデルを，ノルムの制約で両立させた',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.54, gap: 40, left: jsxRuntimeExports.jsx(Bullets, { stepped: true, size: 30, gap: 40, items: [
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u9AD8\u901F\u5316" }), ": \u66F4\u65B0\u3092\u6E1B\u3089\u3057\uFF0C\u30E2\u30C7\u30EB\u3068\u30D0\u30C3\u30C1\u3092\u5927\u304D\u304F\u3059\u308B"] }), anchor: 'sum-fast' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u5B89\u5B9A\u5316" }), ": \u91CD\u307F\u30FB\u7279\u5FB4\u30FB\u52FE\u914D\u306E\u30CE\u30EB\u30E0\u3092\u6291\u3048\u308B"] }), anchor: 'sum-stable' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u7D50\u679C" }), ": \u9AD8\u6B21\u5143\u306E\u30BF\u30B9\u30AF\u3067 PPO \u3092\u5927\u304D\u304F\u4E0A\u56DE\u308B"] }), anchor: 'sum-result' },
                ] }), right: jsxRuntimeExports.jsx(BarChart, { n: 2, w: 520, h: 440, title: "\u5B9F\u6A5F\u306E\u5E73\u5730\u6B69\u884C\u306B\u5FC5\u8981\u306A\u5B66\u7FD2\u6642\u9593\uFF08\u7D04\uFF09", unit: "\u5206", yMax: 200, categories: ['PPO', 'FlashSAC'], series: [{ name: '学習時間', values: [180, 20] }], highlight: "FlashSAC", anchors: { FlashSAC: 'sum-time' } }) })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
