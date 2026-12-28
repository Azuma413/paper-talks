import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-CCa6l-z9.js';

const ABLATION_CATS = ['未来予測\nなし', 'RGB', '動き', 'RGB\n＋深度', 'RGB\n＋動き', '3 つ\n全部'];
const ABLATION_HEAD_ONLY = [1.8, 3.47, 3.43, 3.39, 3.49, 3.51];
const ABLATION_HEAD_LORA = [3.74, 4.39, 4.12, 4.46, 4.51, 4.51];
const BRANCH_CATS = ['1 つのモデルを共有\n（MWMs）', '2 本の枝\n（RynnWorld-4D 風）'];
const BRANCH_HEAD_ONLY = [3.49, 3.42];
const BRANCH_HEAD_LORA = [4.51, 3.78];
const DECODER_CATS = ['L1 回帰', 'アクション\nディフュージョン', '256 ビンの\n分類'];
const DECODER_LAST = [3.99, 4.2, 4.51];
const CALVIN_ROWS = [
    ['MMaDA-VLA', 'あり', 'RGB', '89.7%', '4.78'],
    ['MAST-VLA', 'なし', 'RGB-D', '84.7%', '4.65'],
    ['SLIM', 'なし', 'RGB', '80.2%', '4.56'],
    ['MWMs', 'なし', 'RGB', '83.0%', '4.63'],
    ['MWMs-Plus', 'なし', 'RGB', '88.5%', '4.74'],
];
const PLUS_ROWS = [
    ['16,000 ステップ', '4.628', '4.706', '4.743', '4.692'],
    ['最終チェックポイント', '4.629', '4.636', '4.708', '4.658'],
    ['検証誤差が最小', '4.584', '4.068', '4.631', '4.428'],
];
const DENOISE_STEPS = [1, 2, 4, 8, 16, 32];
const CALVIN_RGB = [0.204, 0.128, 0.095, 0.09, 0.088, 0.093];
const CALVIN_ALL = [0.168, 0.09, 0.076, 0.075, 0.075, 0.077];
const DROID_RGB = [0.271, 0.201, 0.177, 0.166, 0.152, 0.155];
const DROID_ALL = [0.2, 0.153, 0.13, 0.121, 0.123, 0.126];
const PACKING_ROWS = [
    ['① りんご', '9/10', '9/10'],
    ['② オレンジ', '4/9', '8/9'],
    ['③ バナナ', '2/4', '7/8'],
    ['④ キウイ', '2/2', '5/7'],
    ['⑤ ぶどう', '0/2', '4/5'],
    ['かごに入った数', '17/50', '33/50'],
];
const REAL_ROWS = [
    ['鍋をコンロに置けた', '0/10', '1/10', '3/10'],
    ['整列：平均誤差（cm）', '5.19', '3.87', '4.74'],
    ['整列：2 cm 以内の数', '28/50', '29/50', '32/50'],
    ['整列：全部 2 cm 以内', '0/10', '2/10', '0/10'],
];

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,LineChart,Note,PaperFigure,Pipeline,ProjectVideo,Row,Stack,Stat,Step,Svg,SvgBox,SymbolLegend,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'Motion World Models（MWMs）の解説' };
function HueWheel() {
    const c = 115;
    const dirs = Array.from({ length: 12 }, (_, k) => k * 30);
    return (jsxRuntimeExports.jsx(Svg, { w: 230, h: 230, anchor: "hue-wheel", children: dirs.map(deg => {
            const a = (deg * Math.PI) / 180;
            return (jsxRuntimeExports.jsx(Arrow, { x1: c + 26 * Math.cos(a), y1: c + 26 * Math.sin(a), x2: c + 104 * Math.cos(a), y2: c + 104 * Math.sin(a), color: `hsl(${deg}, 85%, 48%)`, width: 9, head: 24 }, deg));
        }) }));
}
const slides = [
    {
        id: 's01', kind: 'cover', chapter: '論文解説',
        title: 'Motion World Models for Robot Control',
        msg: 'RGB・動き・深度を 1 枚に並べて予測し，ロボットを動かす',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Xiang Li, Yichi Zhang, Kanchana Ranasinghe, Ryan Burgert, Michael S. Ryoo\uFF08arXiv 2026\uFF09" }),
    },
    {
        id: 's02', chapter: '背景', sec: '映像の予測と制御',
        title: '未来の映像の予測を，どう制御に使うか',
        msg: 'RGB だけを予測すると，動きと奥行きは見た目から間接的に学ぶしかない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.36, gap: 44, align: "center", left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 410, h: 480, crop: [0.02, 0.02, 0.285, 0.49], caption: "RGB \u3060\u3051\u3092\u4E88\u6E2C\u3059\u308B\u30EF\u30FC\u30EB\u30C9\u30E2\u30C7\u30EB", regions: { 'rgb-wm': [0.05, 0.16, 0.23, 0.115], 'rgb-future': [0.1, 0.31, 0.135, 0.15] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 26, children: [jsxRuntimeExports.jsx(Bullets, { size: 28, gap: 20, items: [
                            { text: '未来の映像を予測し，行動を決める手がかりにする', anchor: 'use' },
                            { text: '動画の事前学習から，見た目と時間変化の知識を引き継げる', anchor: 'prior' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["RGB \u3060\u3051\u3067\u306F\uFF0C", jsxRuntimeExports.jsx(Em, { children: "\u52D5\u304D" }), "\u3068", jsxRuntimeExports.jsx(Em, { children: "\u5965\u884C\u304D" }), "\u304C\u660E\u793A\u3055\u308C\u306A\u3044"] }), n: 1, anchor: 'gap' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 1, anchor: "question", title: "\u3053\u306E\u8AD6\u6587\u306E\u554F\u3044", children: "\u52D5\u304D\u3068\u6DF1\u5EA6\u3082\u4E00\u7DD2\u306B\u4E88\u6E2C\u3055\u305B\u305F\u3089\uFF0C\u5236\u5FA1\u306F\u826F\u304F\u306A\u308B\u304B\uFF1F" })] }) })),
    },
    {
        id: 's03', chapter: '背景', sec: '同時期の手法',
        title: '予測する種類ごとに枝を足すと何が起きるか',
        msg: 'RynnWorld-4D は RGB・動き・深度に専用の枝を持ち，モデルもデータも大きい',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.63, gap: 36, align: "center", left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 720, h: 440, crop: [0.315, 0.002, 0.685, 0.508], caption: "RynnWorld-4D \u306E\u69CB\u9020", regions: { branches: [0.53, 0.03, 0.216, 0.42], cross: [0.55, 0.14, 0.21, 0.05] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Stat, { n: 1, value: "+9.82B", label: "\u8DB3\u3057\u305F\u30D1\u30E9\u30E1\u30FC\u30BF", sub: "\u5143\u306E\u52D5\u753B\u30E2\u30C7\u30EB\u306F 5B", anchor: "params" }), jsxRuntimeExports.jsx(Stat, { n: 1, value: "254.4M", label: "\u5B66\u7FD2\u306B\u4F7F\u3063\u305F\u30D5\u30EC\u30FC\u30E0", sub: "\u7701\u304F\u3068\u4E88\u6E2C\u304C\u5927\u304D\u304F\u60AA\u5316", anchor: "frames" })] }) })),
    },
    {
        id: 's04', chapter: '手法', sec: '全体像',
        title: 'MWMs は 2 段階で学習する',
        msg: '動画モデル本体は固定し，学習するのは LoRA と Action Expert だけ',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 412, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 24, fontSize: 22, fontWeight: 700, fill: palette.navy, children: "\u6BB5\u968E 1\uFF1A\u672A\u6765\u306E\u4E88\u6E2C" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 70, w: 250, h: 110, label: "\u4ECA\u306E RGB\uFF0B\u6307\u793A\u6587", sub: "\u52D5\u304D\u3068\u6DF1\u5EA6\u306F\u5165\u529B\u3057\u306A\u3044", anchor: "input" }), jsxRuntimeExports.jsx(Arrow, { x1: 260, y1: 125, x2: 338, y2: 125 }), jsxRuntimeExports.jsx("rect", { x: 348, y: 44, width: 470, height: 164, rx: 14, fill: palette.soft, stroke: palette.navy, strokeWidth: 2, strokeDasharray: "8 6" }), jsxRuntimeExports.jsx("text", { x: 583, y: 72, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.navy, children: "Motion Dreamer" }), jsxRuntimeExports.jsx(SvgBox, { x: 368, y: 88, w: 236, h: 100, label: "Wan2.2-TI2V-5B", sub: "\u672C\u4F53\u306F\u56FA\u5B9A", tone: "blue", anchor: "base" }), jsxRuntimeExports.jsx(SvgBox, { x: 624, y: 88, w: 174, h: 100, label: "LoRA \u03C6", sub: "\u5B66\u7FD2\u3059\u308B", tone: "accent", anchor: "lora" }), jsxRuntimeExports.jsx(Arrow, { x1: 828, y1: 125, x2: 906, y2: 125 }), jsxRuntimeExports.jsx(SvgBox, { x: 916, y: 70, w: 268, h: 110, label: "RGB\u30FB\u52D5\u304D\u30FB\u6DF1\u5EA6", sub: "\u672A\u6765\u306E\u52D5\u753B\u3068\u3057\u3066\u4E88\u6E2C", anchor: "future" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 270, fontSize: 22, fontWeight: 700, fill: palette.navy, children: "\u6BB5\u968E 2\uFF1A\u884C\u52D5\u306E\u4E88\u6E2C" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 300, w: 250, h: 100, label: "\u30ED\u30DC\u30C3\u30C8\u306E\u72B6\u614B", sub: "\u95A2\u7BC0\u89D2\u306A\u3069" }), jsxRuntimeExports.jsx(Arrow, { x1: 260, y1: 350, x2: 338, y2: 350 }), jsxRuntimeExports.jsx(SvgBox, { x: 348, y: 300, w: 470, h: 100, label: "Action Expert \u03B8", sub: "\u5B66\u7FD2\u3059\u308B\uFF08LoRA \u03C6 \u3082\u7D9A\u3051\u3066\u66F4\u65B0\uFF09", tone: "accent", anchor: "expert" }), jsxRuntimeExports.jsx(Arrow, { x1: 583, y1: 212, x2: 583, y2: 292, anchor: "feature" }), jsxRuntimeExports.jsx("text", { x: 600, y: 260, fontSize: 20, fill: palette.ink, children: "\u5185\u90E8\u7279\u5FB4\uFF08\u8A08\u7B97\u306F 1 \u56DE\uFF09" }), jsxRuntimeExports.jsx(Arrow, { x1: 828, y1: 350, x2: 906, y2: 350 }), jsxRuntimeExports.jsx(SvgBox, { x: 916, y: 300, w: 268, h: 100, label: "\u884C\u52D5\u30C1\u30E3\u30F3\u30AF", sub: "17 \u30B9\u30C6\u30C3\u30D7\u5206", anchor: "action" }), jsxRuntimeExports.jsx("text", { x: 1184, y: 260, textAnchor: "end", fontSize: 20, fontWeight: 700, fill: palette.accent, "data-anchor": "no-video", children: "\u5B9F\u884C\u6642\u306B\u52D5\u753B\u306F\u751F\u6210\u3057\u306A\u3044" })] })] }) })),
    },
    {
        id: 's05', chapter: '手法', sec: 'View tiling',
        title: 'View tiling：3 種類の予測を 1 枚に並べる',
        msg: 'カメラと種類の組ごとにタイルを割り当て，1 本の動画として予測する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 1000, h: 366, align: "center", style: { alignSelf: 'center' }, crop: [0, 0.535, 1, 0.43], caption: "\u5165\u529B\u306F RGB \u3060\u3051\uFF0C\u51FA\u529B\u306F\u5168\u90E8\u306E\u30BF\u30A4\u30EB", regions: {
                        'in-rgb': [0.045, 0.595, 0.28, 0.11], 'in-zero': [0.045, 0.705, 0.28, 0.21],
                        'out-grid': [0.632, 0.57, 0.29, 0.33], model: [0.373, 0.59, 0.21, 0.225],
                    } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u8DB3\u3057\u305F\u306E\u306F\u65B0\u3057\u3044\u69CB\u9020\u3067\u306F\u306A\u304F\uFF0C\u52D5\u304D\u3068\u6DF1\u5EA6\u3092\u8F09\u305B\u308B\u753B\u50CF\u306E\u4E26\u3079\u65B9" })] })),
    },
    {
        id: 's06', chapter: '手法', sec: '予測の対象',
        title: '動きと深度も，3 チャンネルの画像にする',
        msg: '動きは向きを色相で，大きさを彩度と明度で表し，深度は明暗で表す',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.42, gap: 36, align: "center", left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 480, h: 470, crop: [0.683, 0.0, 0.317, 0.592], caption: "\u5B66\u7FD2\u306B\u4F7F\u3046\u6B63\u89E3\u306E\u4F8B\uFF08DROID\uFF09", regions: { 't-rgb': [0.693, 0.073, 0.278, 0.16], 't-motion': [0.693, 0.24, 0.278, 0.162], 't-depth': [0.693, 0.408, 0.278, 0.163] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Bullets, { size: 24, gap: 12, items: [
                            { text: '動き：RAFT で推定し，HSV の色に変換', anchor: 'b-motion' },
                            { text: '深度：記録があれば使い，なければ Video Depth Anything で推定', anchor: 'b-depth' },
                        ] }), jsxRuntimeExports.jsxs(Row, { gap: 24, align: "center", children: [jsxRuntimeExports.jsxs(Stack, { gap: 14, align: "center", children: [jsxRuntimeExports.jsx(HueWheel, {}), jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 18 }, children: "\u5411\u304D\u3068\u8272\u306E\u5BFE\u5FDC\uFF08\u6982\u5FF5\u56F3\uFF09" })] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", style: { width: 380 }, children: "\u5927\u304D\u3055\u306F\u30D5\u30EC\u30FC\u30E0\u3054\u3068\u306E\u6B63\u898F\u5316\uFF0E\u901F\u3055\u306E\u7D76\u5BFE\u5024\u306F\u6B8B\u3089\u306A\u3044" })] })] }) })),
    },
    {
        id: 's07', chapter: '手法', sec: '予測の例',
        title: '予測した未来と，実際の映像を見比べる',
        msg: '赤いブロックを右へ回す場面で，12 ステップ先までを予測',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Row, { justify: "center", children: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid06", w: 860, h: 376, caption: "\u5DE6\u304B\u3089\uFF0C\u4ECA\u306E\u89B3\u6E2C\uFF0C3 \u7A2E\u985E\u306E\u4E88\u6E2C\uFF0C\u52D5\u304D\u306E\u5411\u304D\uFF0C\u5B9F\u969B\u306E\u6620\u50CF", anchor: "video" }) }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u6BB5\u968E 1 \u306E\u30E2\u30C7\u30EB\u306E\u4E88\u6E2C\u3067\uFF0C\u672C\u756A\u306E\u30DD\u30EA\u30B7\u30FC\u304C\u63CF\u304F\u672A\u6765\u3067\u306F\u306A\u3044" })] })),
    },
    {
        id: 's08', chapter: '手法', sec: 'Action Expert',
        title: 'Action Expert は行動を分類で選ぶ',
        msg: '行動の各次元を 256 個のビンに分け，17 ステップ分をまとめて予測する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 40, align: "center", left: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsxs(Svg, { w: 628, h: 372, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 0, w: 216, h: 78, label: "\u8A00\u8A9E L", sub: "16 \u30C8\u30FC\u30AF\u30F3", anchor: "tok-l" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 98, w: 216, h: 78, label: "\u52D5\u753B\u30E2\u30C7\u30EB\u306E\u7279\u5FB4 F", sub: "480 \u30C8\u30FC\u30AF\u30F3", tone: "blue", anchor: "tok-f" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 196, w: 216, h: 78, label: "\u30ED\u30DC\u30C3\u30C8\u306E\u72B6\u614B S", sub: "1 \u30C8\u30FC\u30AF\u30F3", anchor: "tok-s" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 294, w: 216, h: 78, label: "\u30AF\u30A8\u30EA Q", sub: "17 \u500B\uFF08\u5B66\u7FD2\u3059\u308B\uFF09", tone: "accent", anchor: "tok-q" }), [39, 137, 235, 333].map(y => jsxRuntimeExports.jsx(Arrow, { x1: 222, y1: y, x2: 258, y2: y }, y)), jsxRuntimeExports.jsx(SvgBox, { x: 264, y: 0, w: 164, h: 372, label: "Transformer", sub: "6 \u5C64", tone: "blue", anchor: "tf" }), jsxRuntimeExports.jsx(Arrow, { x1: 433, y1: 186, x2: 468, y2: 186 }), jsxRuntimeExports.jsx("rect", { x: 474, y: 60, width: 154, height: 252, rx: 12, fill: palette.white, stroke: palette.accentMark, strokeWidth: 2, "data-anchor": "bins" }), jsxRuntimeExports.jsx("text", { x: 551, y: 92, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.ink, children: "\u30D3\u30F3\u306E\u78BA\u7387" }), [18, 34, 62, 120, 78, 40, 22].map((v, k) => (jsxRuntimeExports.jsx("rect", { x: 489 + k * 18, y: 262 - v, width: 14, height: v, rx: 2, fill: v === 120 ? palette.accentMark : '#a9bcdf' }, k))), jsxRuntimeExports.jsx("text", { x: 551, y: 294, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "256 \u30D3\u30F3\u00D7\u6B21\u5143" })] }), jsxRuntimeExports.jsx(Note, { children: "F \u3068 S \u306F\u6642\u523B t \u306E\u5024\uFF0E\u68D2\u306E\u5F62\u306F\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }), right: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 500, h: 440, title: "\u884C\u52D5\u306E\u51FA\u3057\u65B9\u306E\u6BD4\u8F03\uFF08CALVIN\uFF0C\u6E80\u70B9 5\uFF09", yMin: 0, yMax: 5, decimals: 2, categories: DECODER_CATS, series: [{ name: '平均成功数', values: DECODER_LAST }], highlight: DECODER_CATS[2], anchors: { [DECODER_CATS[2]]: 'bar-disc' } }) })),
    },
    {
        id: 's09', chapter: '手法', sec: 'MWMs-Plus',
        title: 'MWMs-Plus：画像がずれても同じ行動を出す',
        msg: '別々にずらした 2 つの観測で，行動の分布をそろえる損失を足す',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 140, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 34, w: 190, h: 72, label: "\u540C\u3058\u89B3\u6E2C" }), jsxRuntimeExports.jsx(Arrow, { x1: 198, y1: 58, x2: 272, y2: 32 }), jsxRuntimeExports.jsx(Arrow, { x1: 198, y1: 82, x2: 272, y2: 108 }), jsxRuntimeExports.jsx(SvgBox, { x: 280, y: 0, w: 270, h: 62, label: "\u305A\u3089\u3057\u305F\u753B\u50CF 1", tone: "blue", anchor: "shift1" }), jsxRuntimeExports.jsx(SvgBox, { x: 280, y: 78, w: 270, h: 62, label: "\u305A\u3089\u3057\u305F\u753B\u50CF 2", tone: "blue", anchor: "shift2" }), jsxRuntimeExports.jsx(Arrow, { x1: 558, y1: 31, x2: 632, y2: 31 }), jsxRuntimeExports.jsx(Arrow, { x1: 558, y1: 109, x2: 632, y2: 109 }), jsxRuntimeExports.jsx(SvgBox, { x: 640, y: 0, w: 230, h: 62, label: "\u884C\u52D5\u306E\u5206\u5E03 1", anchor: "dist1" }), jsxRuntimeExports.jsx(SvgBox, { x: 640, y: 78, w: 230, h: 62, label: "\u884C\u52D5\u306E\u5206\u5E03 2", anchor: "dist2" }), jsxRuntimeExports.jsx(Arrow, { x1: 878, y1: 31, x2: 952, y2: 58 }), jsxRuntimeExports.jsx(Arrow, { x1: 878, y1: 109, x2: 952, y2: 82 }), jsxRuntimeExports.jsx(SvgBox, { x: 960, y: 34, w: 224, h: 72, label: "\u8FD1\u3065\u3051\u308B", tone: "accent", anchor: "align" })] }), jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "plus", size: 32, tex: String.raw `\mathcal{L}_{\mathrm{Plus}} = @1 + \lambda\, @2`, terms: [
                        { tex: String.raw `\tfrac{1}{2}\bigl(\mathcal{L}_{\mathrm{CE}}^{(1)}+\mathcal{L}_{\mathrm{CE}}^{(2)}\bigr)`, label: '2 つの観測それぞれで，デモの行動のビンを当てる', step: 1 },
                        { tex: String.raw `\mathcal{L}_{\mathrm{cons}}`, label: '2 つの行動の分布の食い違いを小さくする（λ = 1）', step: 2 },
                    ] }), jsxRuntimeExports.jsxs(Row, { gap: 28, align: "center", children: [jsxRuntimeExports.jsx(Equation, { n: 2, anchor: "cons", size: 28, tex: String.raw `\mathcal{L}_{\mathrm{cons}}=\frac{1}{2HA}\sum_{h,d,j}D_{\mathrm{KL}}\!\left(p_{t,h,d}^{(j)}\,\|\,p_{t,h,d}^{(3-j)}\right)`, style: { width: 600 } }), jsxRuntimeExports.jsx(Step, { n: 2, children: jsxRuntimeExports.jsx(SymbolLegend, { items: [
                                    { tex: String.raw `p_{t,h,d}^{(j)}`, label: '観測 j から出したビンの分布' },
                                    { tex: String.raw `h,\ d`, label: 'チャンク内の位置，行動の次元' },
                                    { tex: String.raw `H,\ A`, label: 'チャンクの長さ，次元の数' },
                                ] }) })] })] })),
    },
    {
        id: 's10', chapter: '実験', sec: 'CALVIN',
        title: 'CALVIN ABC→D で平均 4.74 タスク',
        msg: '追加データなし・RGB だけの手法の中で最も高い',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Pipeline, { height: 104, steps: [
                        { label: '環境 A・B・C で学習', anchor: 'train' },
                        { label: '未知の環境 D で実行', sub: '5 つの指示を順に', anchor: 'test' },
                        { label: '平均成功数', sub: '1,000 回，満点 5', tone: 'blue', anchor: 'score' },
                    ] }), jsxRuntimeExports.jsx(Table, { n: 1, columns: ['手法', '追加データ', '画像の入力', '5 連続の成功率', '平均成功数'], rows: CALVIN_ROWS, align: ['left', 'center', 'center', 'right', 'right'], highlightRow: [3, 4], rowAnchors: { 0: 'row-mmada', 2: 'row-slim', 4: 'row-plus' }, colWidths: [300, 190, 200, 260, 234], fontSize: 24 })] })),
    },
    {
        id: 's11', chapter: '実験', sec: 'CALVIN',
        title: '4.74 は，どのチェックポイントの数字か',
        msg: '主表に載っているのは，評価した中で最も良かったチェックポイント',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { columns: ['選び方', 'シード 1', 'シード 2', 'シード 3', '平均'], rows: PLUS_ROWS, align: ['left', 'right', 'right', 'right', 'right'], rowAnchors: { 0: 'row-16k', 1: 'row-last', 2: 'row-val' }, highlightRow: 1, colWidths: [384, 200, 200, 200, 200], fontSize: 26 }), jsxRuntimeExports.jsx(Note, { children: "\u4E3B\u8868\u306F\u30B7\u30FC\u30C9 3 \u306E 4.743" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u518D\u5B66\u7FD2\u306E\u76EE\u5B89\u306F\uFF0C\u6700\u7D42\u30C1\u30A7\u30C3\u30AF\u30DD\u30A4\u30F3\u30C8\u306E\u5E73\u5747 4.66" })] })),
    },
    {
        id: 's12', chapter: '実験', sec: 'アブレーション',
        title: '何がスコアを押し上げたのか',
        msg: '未来予測の学習と，LoRA を行動の損失でも更新することの両方が効く',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.68, gap: 32, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 780, h: 480, title: "\u4E88\u6E2C\u306E\u5BFE\u8C61\u3068\u5E73\u5747\u6210\u529F\u6570\uFF08CALVIN\uFF0C\u6700\u7D42\u30C1\u30A7\u30C3\u30AF\u30DD\u30A4\u30F3\u30C8\uFF0C3 \u30B7\u30FC\u30C9\u5E73\u5747\uFF09", yMin: 0, yMax: 5, decimals: 2, categories: ABLATION_CATS, series: [
                    { name: 'Action Expert だけ学習', values: ABLATION_HEAD_ONLY },
                    { name: 'LoRA も一緒に学習', values: ABLATION_HEAD_LORA },
                ], anchors: { [ABLATION_CATS[0]]: 'bar-none', [ABLATION_CATS[1]]: 'bar-rgb', [ABLATION_CATS[5]]: 'bar-all' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Stat, { n: 1, value: "\u7D04 +1.0", label: "LoRA \u3082\u4E00\u7DD2\u306B\u5B66\u7FD2", sub: "3 \u3064\u5168\u90E8\u3092\u4E88\u6E2C\u3059\u308B\u5834\u5408", tone: "accent", anchor: "stat-joint" }), jsxRuntimeExports.jsx(Stat, { n: 1, value: "\u7D04 +0.13", label: "\u52D5\u304D\u3068\u6DF1\u5EA6\u3092\u8FFD\u52A0", sub: "RGB \u3060\u3051\u306E\u4E88\u6E2C\u3068\u306E\u5DEE", anchor: "stat-modal" })] }) })),
    },
    {
        id: 's13', chapter: '実験', sec: 'アブレーション',
        title: '枝を分けるのと，1 つを共有するのを比べる',
        msg: 'RGB と動きを予測する条件では，共有のほうがスコアが高い',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.52, gap: 40, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 590, h: 470, title: "\u5E73\u5747\u6210\u529F\u6570\uFF08CALVIN\uFF0C\u6700\u7D42\u30C1\u30A7\u30C3\u30AF\u30DD\u30A4\u30F3\u30C8\uFF09", yMin: 0, yMax: 5, decimals: 2, categories: BRANCH_CATS, series: [
                    { name: 'Action Expert だけ学習', values: BRANCH_HEAD_ONLY },
                    { name: 'LoRA も一緒に学習', values: BRANCH_HEAD_LORA },
                ], anchors: { [BRANCH_CATS[0]]: 'bar-shared', [BRANCH_CATS[1]]: 'bar-dual' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 26, children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            '予測の対象はどちらも RGB と動き',
                            { text: '2 本の枝は Wan の重みを共有し，LoRA は枝ごとに別', anchor: 'dual-cond' },
                            { text: '学習データは CALVIN だけ', anchor: 'data-cond' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u5927\u898F\u6A21\u306A\u4E8B\u524D\u5B66\u7FD2\u304C\u306A\u3044\u6761\u4EF6\u306A\u3089\uFF0C\u5171\u6709\u304C\u6709\u5229" })] }) })),
    },
    {
        id: 's14', chapter: '実験', sec: '予測の質',
        title: '動きと深度を足すと，RGB の予測も良くなる',
        msg: '3 つ全部の 4 ステップの復元が，RGB だけの 16 ステップを上回る',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 44, children: [jsxRuntimeExports.jsx(LineChart, { w: 570, h: 380, title: "CALVIN", yLabel: "DreamSim\uFF08\u4F4E\u3044\u307B\u3069\u826F\u3044\uFF09", xLabel: "\u5FA9\u5143\u306E\u30B9\u30C6\u30C3\u30D7\u6570\uFF08\u5BFE\u6570\u8EF8\uFF09", yMin: 0, yMax: 0.3, decimals: 3, logX: true, yTicks: [0, 0.1, 0.2, 0.3], x: DENOISE_STEPS, highlight: "3 \u3064\u5168\u90E8", series: [
                                { name: 'RGB のみ', values: CALVIN_RGB, anchor: 'c-rgb' }, { name: '3 つ全部', values: CALVIN_ALL, anchor: 'c-all' }
                            ] }), jsxRuntimeExports.jsx(LineChart, { n: 1, w: 570, h: 380, title: "DROID\uFF08\u5B9F\u30ED\u30DC\u30C3\u30C8\u306E\u30C7\u30FC\u30BF\uFF09", yLabel: "DreamSim\uFF08\u4F4E\u3044\u307B\u3069\u826F\u3044\uFF09", xLabel: "\u5FA9\u5143\u306E\u30B9\u30C6\u30C3\u30D7\u6570\uFF08\u5BFE\u6570\u8EF8\uFF09", yMin: 0, yMax: 0.3, decimals: 3, logX: true, yTicks: [0, 0.1, 0.2, 0.3], x: DENOISE_STEPS, highlight: "3 \u3064\u5168\u90E8", anchor: "droid", series: [
                                { name: 'RGB のみ', values: DROID_RGB }, { name: '3 つ全部', values: DROID_ALL }
                            ] })] }), jsxRuntimeExports.jsx(Note, { children: "16 \u30D5\u30EC\u30FC\u30E0\u5148\u307E\u3067\u306E\u5E73\u5747\uFF0E\u7DDA\u306E\u53F3\u7AEF\u306E\u6570\u5B57\u306F 32 \u30B9\u30C6\u30C3\u30D7\u306E\u5024" })] })),
    },
    {
        id: 's15', chapter: '実験', sec: '実機',
        title: '実機 1：果物を順番にかごへ入れる',
        msg: '同じデモで学習した RGB だけのモデルの 17 個に対し，MWMs は 33 個',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 32, align: "center", children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid01", w: 620, h: 376, from: 46.5, to: 77, caption: "\u308A\u3093\u3054\u3092\u304B\u3054\u3078\u5165\u308C\u308B\u52D5\u4F5C\uFF08\u7B49\u500D\u901F\uFF09", anchor: "video" }), jsxRuntimeExports.jsx("div", { style: { width: 512 }, children: jsxRuntimeExports.jsx(Table, { columns: ['成功 / 挑戦', 'RGB のみ', 'MWMs'], rows: PACKING_ROWS, align: ['left', 'right', 'right'], highlightRow: 5, rowAnchors: { 1: 'row-orange', 5: 'row-total' }, fontSize: 22 }) })] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u6311\u6226\u3057\u305F\u56DE\u6570\u3067\u5272\u308B\u3068\uFF0C\u6210\u529F\u7387\u306F 63% \u3068 85%" })] })),
    },
    {
        id: 's16', chapter: '実験', sec: '実機',
        title: '実機 2：両腕の鍋運びと，果物の整列',
        msg: '鍋運びは 10 回中 3 回，整列は指標によって順位が入れ替わる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 32, align: "center", children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid01", w: 560, h: 372, from: 2, to: 31, caption: "\u4E21\u8155\u3067\u934B\u3092\u30B3\u30F3\u30ED\u3078\u79FB\u3059\uFF08\u7B49\u500D\u901F\uFF09", anchor: "video" }), jsxRuntimeExports.jsx("div", { style: { width: 592 }, children: jsxRuntimeExports.jsx(Table, { columns: ['評価', 'RGB のみ', 'π0.5', 'MWMs'], rows: REAL_ROWS, align: ['left', 'right', 'right', 'right'], rowAnchors: { 0: 'row-pot', 1: 'row-err' }, colWidths: [262, 118, 100, 112], fontSize: 22 }) })] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u52D5\u304D\u3068\u6DF1\u5EA6\u304C\u52B9\u3044\u305F\u6839\u62E0\u306F\uFF0C\u934B\u904B\u3073\u3088\u308A\u679C\u7269\u306E\u304B\u3054\u5165\u308C\u304C\u5F37\u3044" })] })),
    },
    {
        id: 's17', chapter: 'まとめ', sec: '限界と次の実験',
        title: 'まだ切り分けられていないこと',
        msg: 'Plus の工夫は，3 つ全部を予測するモデルでしか試されていない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.62, gap: 36, align: "center", left: jsxRuntimeExports.jsxs(Svg, { w: 700, h: 306, children: [jsxRuntimeExports.jsx("text", { x: 330, y: 28, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.navy, children: "\u57FA\u672C\u7248" }), jsxRuntimeExports.jsx("text", { x: 580, y: 28, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.navy, children: "Plus \u306E\u5DE5\u592B\u3042\u308A" }), jsxRuntimeExports.jsx("text", { x: 0, y: 114, fontSize: 22, fontWeight: 700, fill: palette.navy, children: "RGB \u306E\u307F" }), jsxRuntimeExports.jsx("text", { x: 0, y: 240, fontSize: 22, fontWeight: 700, fill: palette.navy, children: "RGB\uFF0B\u52D5\u304D" }), jsxRuntimeExports.jsx("text", { x: 0, y: 270, fontSize: 22, fontWeight: 700, fill: palette.navy, children: "\uFF0B\u6DF1\u5EA6" }), jsxRuntimeExports.jsx(SvgBox, { x: 215, y: 50, w: 230, h: 112, label: "4.385", sub: "\u00B1 0.063", anchor: "cell-rgb" }), jsxRuntimeExports.jsx(SvgBox, { x: 215, y: 190, w: 230, h: 112, label: "4.512", sub: "\u00B1 0.067", tone: "blue", anchor: "cell-all" }), jsxRuntimeExports.jsx(SvgBox, { x: 465, y: 190, w: 230, h: 112, label: "4.658", sub: "\u00B1 0.044", tone: "blue", anchor: "cell-plus" }), jsxRuntimeExports.jsx(SvgBox, { x: 465, y: 50, w: 230, h: 112, label: "\uFF1F", sub: "\u8AD6\u6587\u306B\u8A18\u8F09\u306A\u3057", tone: "accent", anchor: "cell-blank" })] }), right: jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: '実機で試したのは基本版だけ', anchor: 'lim-real' },
                            '実機は 1 タスクにつき 10 回',
                            '制御のシミュレーションは CALVIN だけ',
                        ] }) }), jsxRuntimeExports.jsx(Note, { children: "CALVIN \u306E\u5E73\u5747\u6210\u529F\u6570\uFF08\u6700\u7D42\u30C1\u30A7\u30C3\u30AF\u30DD\u30A4\u30F3\u30C8\uFF0C3 \u30B7\u30FC\u30C9\uFF09" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u6B21\u306F\uFF0CRGB \u3060\u3051\u306E\u30E2\u30C7\u30EB\u306B Plus \u306E\u5DE5\u592B\u3092\u5165\u308C\u3066\u6BD4\u3079\u305F\u3044" })] })),
    },
    {
        id: 's18', chapter: 'まとめ', sec: '要点',
        title: 'MWMs のまとめ',
        msg: '画像の並べ方で動きと深度を足し，予測モデルごと行動に合わせて学習する',
        steps: 0,
        body: () => (jsxRuntimeExports.jsxs(Stack, { gap: 44, children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                        { title: '1 枚に並べる', text: 'RGB・動き・深度を並べ，1 つの動画モデルで予測する', anchor: 'k1' },
                        { title: '学習し続ける', text: 'LoRA を行動の損失でも更新すると，CALVIN のスコアが大きく上がる', tone: 'accent', anchor: 'k2' },
                        { title: '実機でも上回る', text: '3 タスクとも RGB だけのモデルより良い．鍋運びは 3/10', anchor: 'k3' },
                    ] }), jsxRuntimeExports.jsx(Pipeline, { height: 130, steps: [
                        { label: '今の RGB＋指示文' },
                        { label: 'Motion Dreamer', sub: '本体は固定', tone: 'blue' },
                        { label: 'Action Expert', sub: '内部特徴から分類', tone: 'accent' },
                        { label: '行動チャンク' },
                    ] })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
