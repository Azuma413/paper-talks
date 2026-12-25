import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const paradigm = {
    categories: ['精密作業', '長時間の作業', 'Open'],
    trained: [43.0, 57.8, 24.1],
    llm: [12.7, 21.5, 34.4],
};
const latency = [
    { label: 'ガードの判定', value: '0.006 ms', ms: 0.006, anchor: 'lat-guard' },
    { label: 'コントローラー', value: '1.8 ms', ms: 1.8, anchor: 'lat-ctrl' },
    { label: '制御周期', value: '40 ms', ms: 40, anchor: 'lat-period' },
    { label: 'LLM の判断', value: '34.2 s', ms: 34200, anchor: 'lat-llm' },
];
const shield = {
    categories: ['シールドなし', '旧: 速度と\n加速度も制限', '現行:\n拒否だけ'],
    values: [46.4, 17.1, 47.2],
};
const fastByDim = {
    categories: ['汎化', '精密', '長時間', '記憶', 'Open', '平均'],
    vla: [35.09, 34.35, 57.84, 33.33, 9.12, 33.95],
    fast: [36.69, 37.02, 59.81, 47.89, 16.54, 39.59],
};
const taskGain = [
    ['数に合わせてボタンを押す', '0.67', '88.00'],
    ['式の空欄を埋める', '0.00', '46.00'],
    ['最大の数を並べる', '11.40', '25.30'],
    ['ボールを花瓶に注ぐ', '45.33', '58.00'],
];
const ladder = {
    robodojoCategories: ['VLA\n単体', 'LLM が\n直接操作＊', '固定\nスキル†', 'コード\nのみ†', 'Fast'],
    osworldCategories: ['GUI モデル\n単体', 'LLM が\n直接操作', 'コード\nのみ', 'Fast'],
    robodojo: [41.6, 2.99, 28.2, 10.7, 46.0],
    osworld: [46.4, 34.0, 56.6, 59.4],
};
const survival = { categories: ['反射なし', '人が書いた木', '育てた木'], values: [0, 23, 39] };
const swap = [
    ['VLA 単体', '41.6', '0'],
    ['＋ DeepSeek V4.1 Flash', '46.0', '0.006'],
    ['＋ Grok 4.7', '43.0', '0.110'],
    ['＋ Qwen3.5', '28.9', '0.077'],
];
const library = {
    categories: ['トーストを焼く', 'ボタンを押す', '名前で選んで\n持ち上げる', '平均'],
    weak: [16.2, 0.0, 60.0, 25.4],
    lib: [52.5, 0.0, 70.0, 40.8],
    full: [57.5, 100.0, 70.0, 75.8],
};
const maxByDim = {
    categories: ['汎化', '精密', '長時間', '記憶', '4 分野の平均'],
    fast: [36.69, 37.02, 59.81, 47.89, 45.35],
    max: [67.57, 72.22, 74.12, 74.55, 72.12],
    human: [90.05, 68.06, 83.63, 75.25, 79.25],
};

const { Arrow,BarChart,Bullets,Callout,Em,EquationBreakdown,KeyPoints,Note,PaperFigure,Pipeline,ProjectVideo,Stack,Step,Svg,SvgBox,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'The Harness の解説' };
const logX = (ms) => 40 + ((Math.log10(ms) + 3) / 8) * 1100;
const timeline = [
    { label: 'LLM 7 s', s: 7, fill: palette.navy, text: palette.white, anchor: 'tl-llm1' },
    { label: 'コード 12 s', s: 12, fill: palette.fillBlue, text: palette.ink, anchor: 'tl-code' },
    { label: 'LLM 21 s', s: 21, fill: palette.navy, text: palette.white, anchor: 'tl-llm2' },
    { label: 'VLA が動く 21 s', s: 21, fill: palette.fillAccent, text: palette.ink, anchor: 'tl-vla' },
];
const PX_PER_S = 1184 / 61;
const slides = [
    {
        id: 's01', kind: 'cover', chapter: '論文解説',
        title: 'The Harness: LLM がコードを書いて，ロボットも PC も動かす',
        msg: 'コードで足りない動きは VLA に，素早い反応はガードに任せる',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Sihan Xu \u307B\u304B\uFF08arXiv:2612.39739\uFF0C2026 \u5E74 12 \u6708\uFF09" }),
    },
    {
        id: 's02', chapter: '背景', sec: '2 つの流儀',
        title: 'VLA と LLM は得意な作業が逆になる',
        msg: '精密・長時間の作業は学習済みポリシー，Open は LLM の直接操作が強い',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 36, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 690, h: 450, title: "RoboDojo \u306E\u5F97\u70B9\uFF08Score\uFF09", yMax: 80, decimals: 1, categories: paradigm.categories, series: [{ name: '学習済みポリシーの最高値', values: paradigm.trained }, { name: 'LLM の直接操作', values: paradigm.llm }], anchors: { '精密作業': 'bar-prec', '長時間の作業': 'bar-long', Open: 'bar-open' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { tone: "blue", children: "\u5B66\u7FD2\u6E08\u307F\u30DD\u30EA\u30B7\u30FC" }), ": \u89B3\u6E2C\u304B\u3089\u884C\u52D5\u3092\u76F4\u63A5\u51FA\u3059\uFF0EVLA \u306A\u3069"] }), anchor: 'way-vla' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "LLM \u306E\u76F4\u63A5\u64CD\u4F5C" }), ": 1 \u624B\u3054\u3068\u306B LLM \u304C\u624B\u5148\u306E\u76EE\u6A19\u3092\u9078\u3076"] }), anchor: 'way-llm' },
                        ] }), jsxRuntimeExports.jsx(Note, { n: 1, anchor: "open-note", label: "Open", children: "\u8A00\u8449\u306E\u6307\u793A\u3092\u8AAD\u307F\u89E3\u304F\uFF0C\u81EA\u7531\u5EA6\u306E\u9AD8\u3044\u30BF\u30B9\u30AF\u7FA4" })] }) })),
    },
    {
        id: 's03', chapter: '背景', sec: 'LLM の呼び方',
        title: 'LLM をいつ呼ぶかで 4 通りに分かれる',
        msg: 'The Harness は，イベントが起きたときだけ LLM を呼ぶ',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 1184, h: 380, align: "center", crop: [0.195, 0.02, 0.8, 0.635], caption: "\u5E2F\u306F\u5224\u65AD\u306E\u62C5\u5F53\u3092\u6642\u9593\u9806\u306B\u793A\u3059\uFF08\u9ED2: LLM\uFF0C\u7070: \u30B3\u30FC\u30C9\uFF0C\u70B9: \u5B66\u7FD2\u6E08\u307F\u30DD\u30EA\u30B7\u30FC\uFF09", regions: { 'fig-a': [0.2, 0.04, 0.19, 0.6], 'fig-b': [0.4, 0.04, 0.185, 0.6], 'fig-c': [0.597, 0.04, 0.183, 0.6], 'fig-d': [0.79, 0.04, 0.195, 0.6] }, reveal: [{ n: 1, r: [0.59, 0, 0.41, 1] }] }), jsxRuntimeExports.jsx(Table, { columns: ['', '(a) ポリシーだけ', '(b) LLM が直接操作', '(c) LLM がスキルを選ぶ', '(d) The Harness'], fontSize: 20, align: ['left', 'center', 'center', 'center', 'center'], rows: [['LLM を呼ぶ', 'なし', '1 手ごと', 'スキルごと', jsxRuntimeExports.jsx(Em, { anchor: "call-event", children: "\u30A4\u30D9\u30F3\u30C8\u6642\u3060\u3051" }, "d")]] })] })),
    },
    {
        id: 's04', chapter: '手法', sec: '全体像',
        title: 'LLM が 3 つの層の中身を書く',
        msg: '考える層，動かす層，反応する層の下に，固定のシールドを置く',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 312, children: [jsxRuntimeExports.jsx(SvgBox, { x: 2, y: 2, w: 800, h: 70, label: "\u9AD8\u30EC\u30D9\u30EB\u5C64\uFF08LLM\uFF09", sub: "\u6307\u793A\u3068\u753B\u50CF\u3092\u8AAD\u307F\uFF0C\u30D7\u30ED\u30B0\u30E9\u30E0\u3092\u66F8\u3044\u3066\uFF0C\u7D50\u679C\u3092\u78BA\u304B\u3081\u308B", tone: "accent", anchor: "layer-high" }), jsxRuntimeExports.jsx(SvgBox, { x: 2, y: 81, w: 800, h: 70, label: "\u4F4E\u30EC\u30D9\u30EB\u5C64\uFF08\u30D7\u30ED\u30B0\u30E9\u30E0\uFF09", sub: "\u691C\u51FA\u30FB\u628A\u6301\u8A08\u753B\u30FBVLA\u30FBGUI \u30E2\u30C7\u30EB\u306A\u3069\u3092\u30B9\u30AD\u30EB\u3068\u3057\u3066\u547C\u3076", tone: "blue", n: 1, anchor: "layer-low" }), jsxRuntimeExports.jsx(SvgBox, { x: 2, y: 160, w: 800, h: 70, label: "\u53CD\u5FDC\u5C64\uFF08\u30AC\u30FC\u30C9\u3068\u30B3\u30F3\u30C8\u30ED\u30FC\u30E9\u30FC\uFF09", sub: "LLM \u3092\u547C\u3070\u305A\u306B\uFF0C\u6BCE\u30B9\u30C6\u30C3\u30D7\u52D5\u304F", tone: "blue", n: 2, anchor: "layer-react" }), jsxRuntimeExports.jsx(SvgBox, { x: 2, y: 239, w: 800, h: 70, label: "\u30B7\u30FC\u30EB\u30C9", sub: "\u3059\u3079\u3066\u306E\u30B3\u30DE\u30F3\u30C9\u3092\u691C\u67FB\u3057\uFF0C\u6C7A\u307E\u308A\u306B\u53CD\u3059\u308B\u3082\u306E\u3092\u62D2\u5426\u3059\u308B", n: 2, anchor: "layer-shield" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, fx: "fade", anchor: "by-llm", children: [jsxRuntimeExports.jsx("path", { d: "M818,6 H838 V226 H818", fill: "none", stroke: palette.accentMark, strokeWidth: 4 }), jsxRuntimeExports.jsx("text", { x: 858, y: 124, fontSize: 24, fontWeight: 700, fill: palette.accent, children: "LLM \u304C\u66F8\u3044\u3066\u52D5\u304B\u3059" })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, fx: "fade", children: [jsxRuntimeExports.jsx("path", { d: "M818,243 H838 V305 H818", fill: "none", stroke: palette.navy, strokeWidth: 4 }), jsxRuntimeExports.jsx("text", { x: 858, y: 282, fontSize: 24, fontWeight: 700, fill: palette.navy, children: "\u56FA\u5B9A\uFF08LLM \u306F\u5909\u66F4\u3067\u304D\u306A\u3044\uFF09" })] })] }), jsxRuntimeExports.jsx(Callout, { n: 3, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "insight", children: "\u65B0\u3057\u3044\u306E\u306F\u5C64\u306E\u5206\u3051\u65B9\u3067\u306F\u306A\u304F\uFF0C\u5C64\u306E\u4E2D\u8EAB\u3092 LLM \u304C\u66F8\u304F\u3053\u3068" })] })),
    },
    {
        id: 's05', chapter: '手法', sec: 'スキルの実行単位',
        title: 'スキルは時間と範囲を区切って動かす',
        msg: '止まった理由は必ずイベントとして返り，次の判断に使われる',
        steps: 4,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "exec", size: 40, tex: String.raw `e = (\,@1,\; @2,\; @3\,)`, terms: [
                        { tex: String.raw `\sigma,\ \theta`, label: 'σ: 動かすスキル，θ: その引数', step: 1 },
                        { tex: String.raw `T,\ \Omega`, label: 'T: 制限時間（秒），Ω: 影響を与えてよい範囲', step: 2 },
                        { tex: String.raw `\varphi`, label: 'φ: 満たされたら終わる条件', step: 3 },
                    ] }), jsxRuntimeExports.jsx(Pipeline, { height: 150, steps: [
                        { label: 'スキルを実行', sub: 'e の約束で動く', tone: 'blue', n: 3 },
                        { label: 'イベント', sub: '完了・時間切れ・範囲外など', n: 3, anchor: 'event' },
                        { label: 'ハンドラ', sub: 'コードで対処', tone: 'blue', n: 4, anchor: 'handler' },
                        { label: 'LLM', sub: '解決できないときだけ', tone: 'accent', n: 4, anchor: 'escalate' },
                    ] }), jsxRuntimeExports.jsx(Note, { children: "\u7BC4\u56F2 \u03A9 \u306E\u4F8B: \u30ED\u30DC\u30C3\u30C8\u306F\u4F5C\u696D\u9818\u57DF\uFF0C\u30D1\u30BD\u30B3\u30F3\u306F\u30A2\u30D7\u30EA\u3084\u30D5\u30A9\u30EB\u30C0\u30FC" })] })),
    },
    {
        id: 's06', chapter: '手法', sec: '実行例',
        title: '数字を並べるタスクを 2 回の呼び出しで解く',
        msg: '数字を読むのは LLM，ブロックを並べるのは VLA',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 32, align: "center", left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig3", w: 700, h: 325, crop: [0.044, 0.09, 0.891, 0.342], caption: "\u30D6\u30ED\u30C3\u30AF\u3092\u52D5\u304B\u3059\u5148\u3068\uFF0C\u7F6E\u3044\u305F\u6642\u523B", regions: { digits: [0.17, 0.165, 0.13, 0.15], pads: [0.32, 0.185, 0.335, 0.075] } }), right: jsxRuntimeExports.jsx(KeyPoints, { columns: 1, points: [
                            { title: '1 回目: 読み取る', text: '数字を読み，位置を調べるコードを書く', anchor: 'call-1' },
                            { title: '2 回目: 任せる', text: '並べる動作を VLA に渡す', tone: 'accent', n: 1, anchor: 'call-2' },
                        ] }) }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 112, n: 2, anchor: "timeline", children: [timeline.map((b, k) => {
                            const x = timeline.slice(0, k).reduce((a, c) => a + c.s, 0) * PX_PER_S;
                            return (jsxRuntimeExports.jsxs("g", { "data-anchor": b.anchor, children: [jsxRuntimeExports.jsx("rect", { x: x + 2, y: 4, width: b.s * PX_PER_S - 4, height: 44, rx: 6, fill: b.fill, stroke: palette.navy, strokeWidth: 1.5 }), jsxRuntimeExports.jsx("text", { x: x + (b.s * PX_PER_S) / 2, y: 33, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: b.text, children: b.label })] }, k));
                        }), jsxRuntimeExports.jsxs("g", { "data-anchor": "wait", children: [jsxRuntimeExports.jsx("path", { d: `M4,60 V70 H${40 * PX_PER_S - 4} V60`, fill: "none", stroke: palette.accentMark, strokeWidth: 3 }), jsxRuntimeExports.jsx("text", { x: 20 * PX_PER_S, y: 98, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.accent, children: "\u52D5\u304D\u51FA\u3059\u307E\u3067 40 \u79D2\uFF08LLM \u306E\u8FD4\u4E8B\u3092\u5F85\u3064\u9593\uFF0C\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u306F\u505C\u6B62\uFF09" })] })] })] })),
    },
    {
        id: 's07', chapter: '手法', sec: '役割の振り分け',
        title: 'コードと VLA のどちらで動かすかを決める',
        msg: '指示や文字を読み解く作業はコード，それ以外は VLA が最後まで動かす',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 322, children: [jsxRuntimeExports.jsx(SvgBox, { x: 2, y: 115, w: 210, h: 96, label: "\u6307\u793A\u6587", sub: "\uFF0B\u30AB\u30E1\u30E9\u753B\u50CF" }), jsxRuntimeExports.jsx(Arrow, { x1: 216, y1: 163, x2: 262, y2: 163 }), jsxRuntimeExports.jsx(SvgBox, { x: 270, y: 105, w: 310, h: 116, label: "VLA \u304C\u8AAD\u3081\u306A\u3044\u4F5C\u696D\u304B\uFF1F", sub: "\u6570\u30FB\u5F0F\u30FB\u540D\u524D\u30FB\u7A2E\u985E\u306E\u8AAD\u307F\u53D6\u308A", anchor: "judge" }), jsxRuntimeExports.jsx(Arrow, { x1: 586, y1: 140, x2: 672, y2: 84 }), jsxRuntimeExports.jsx("text", { x: 610, y: 92, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.accent, children: "\u306F\u3044" }), jsxRuntimeExports.jsx(SvgBox, { x: 680, y: 8, w: 504, h: 130, label: "\u30B3\u30FC\u30C9\u3067\u52D5\u304B\u3059", sub: "\u56DE\u6570\u3092\u6570\u3048\u3066\u62BC\u3059\uFF0C\u5F0F\u306E\u7A7A\u6B04\u3092\u57CB\u3081\u308B\uFF0C\u7A2E\u985E\u3067\u4ED5\u5206\u3051\u308B", tone: "accent", anchor: "lane-code" }), jsxRuntimeExports.jsx(Arrow, { x1: 586, y1: 186, x2: 672, y2: 242, n: 1 }), jsxRuntimeExports.jsx(Step, { as: "g", n: 1, fx: "fade", children: jsxRuntimeExports.jsx("text", { x: 606, y: 246, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.navy, children: "\u3044\u3044\u3048" }) }), jsxRuntimeExports.jsx(SvgBox, { x: 680, y: 188, w: 504, h: 130, label: "VLA \u306B\u4EFB\u305B\u308B", sub: "\u30A8\u30D4\u30BD\u30FC\u30C9\u306E\u7D42\u308F\u308A\u307E\u3067 VLA \u304C\u52D5\u304B\u3059", tone: "blue", n: 1, anchor: "lane-vla" })] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "insight", children: "\u30ED\u30DC\u30C3\u30C8\u306E\u5F97\u70B9\u306B\u306F\uFF0C\u4EBA\u304C\u66F8\u3044\u305F\u632F\u308A\u5206\u3051\u30EB\u30FC\u30EB\u306E\u826F\u3055\u3082\u5165\u3063\u3066\u3044\u308B" })] })),
    },
    {
        id: 's08', chapter: '手法', sec: '反応層',
        title: '反応層は LLM の返事を待たない',
        msg: 'ガードの判定は 0.006 ms，LLM の判断は中央値で 34.2 秒',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { columns: ['LLM が書くコード', '働き'], fontSize: 22, colWidths: [430, 754], rows: [
                        ['when(条件, 動作)', '条件を満たしたら，止める・イベントを出す'],
                        ['watch(信号, 下限, 上限)', '信号が範囲を外れたら，イベントを出す'],
                        ['run_controller(関数, 周期)', '物体を追いかけるなどの制御ループを回す'],
                    ], rowAnchors: { 0: 'api-when', 1: 'api-watch', 2: 'api-ctrl' } }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 184, n: 1, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 24, fontSize: 20, fontWeight: 700, fill: palette.navy, children: "1 \u56DE\u306B\u304B\u304B\u308B\u6642\u9593\uFF08\u5BFE\u6570\u8EF8\uFF09" }), jsxRuntimeExports.jsx("line", { x1: 20, x2: 1164, y1: 130, y2: 130, stroke: palette.navy, strokeWidth: 3 }), [-3, -1, 1, 3, 5].map(p => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("line", { x1: logX(10 ** p), x2: logX(10 ** p), y1: 122, y2: 138, stroke: palette.navy, strokeWidth: 2 }), jsxRuntimeExports.jsx("text", { x: logX(10 ** p), y: 166, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: ['0.001 ms', '0.1 ms', '10 ms', '1 s', '100 s'][(p + 3) / 2] })] }, p))), latency.map((d, k) => (jsxRuntimeExports.jsxs("g", { "data-anchor": d.anchor, children: [jsxRuntimeExports.jsx("circle", { cx: logX(d.ms), cy: 130, r: 11, fill: k === 0 ? palette.accentMark : palette.blue }), jsxRuntimeExports.jsx("text", { x: logX(d.ms), y: 74, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.ink, children: d.label }), jsxRuntimeExports.jsx("text", { x: logX(d.ms), y: 102, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: d.value })] }, k)))] })] })),
    },
    {
        id: 's09', chapter: '手法', sec: 'シールド',
        title: 'シールドは命令を直さず，拒否だけする',
        msg: '速度と加速度まで制限すると，VLA の得点は 46.4 から 17.1 に落ちた',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.52, gap: 36, align: "center", left: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 600, h: 370, title: "VLA\uFF08G0.5\uFF09\u5358\u4F53\u306E\u5F97\u70B9\uFF0C\u958B\u767A\u7528 7 \u30BF\u30B9\u30AF", yMax: 60, decimals: 1, categories: shield.categories, series: [{ name: '得点', values: shield.values }], highlight: '現行:\n拒否だけ', anchors: { 'シールドなし': 'bar-none', '旧: 速度と\n加速度も制限': 'bar-old', '現行:\n拒否だけ': 'bar-now' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx("div", { className: "text-22 text-navy", style: { fontWeight: 700 }, children: "\u62D2\u5426\u3059\u308B\u547D\u4EE4" }), jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                                    { text: '関節の限界を超える命令', anchor: 'rule-joint' },
                                    { text: '作業領域の外に出る命令', anchor: 'rule-space' },
                                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["1 \u30B9\u30C6\u30C3\u30D7\u3067 ", jsxRuntimeExports.jsx(Em, { children: "0.3 rad" }), " \u3092\u8D85\u3048\u308B\u95A2\u7BC0\u306E\u52D5\u304D"] }), anchor: 'rule-jump' },
                                ] }), jsxRuntimeExports.jsx(Note, { children: "\u3069\u308C\u304B\u306B\u5F53\u305F\u308C\u3070\u5B9F\u884C\u3092\u6B62\u3081\uFF0C\u7406\u7531\u3092\u30A4\u30D9\u30F3\u30C8\u3067\u8FD4\u3059" })] }) }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "insight", children: "0.3 rad \u00D7 25 Hz = 7.5 rad/s \u307E\u3067\u901A\u308B\u306E\u3067\uFF0C\u901F\u5EA6\u306E\u5B89\u5168\u306F\u4FDD\u8A3C\u3057\u306A\u3044" })] })),
    },
    {
        id: 's10', chapter: '実験', sec: '設定',
        title: '評価するのは Fast と Max の 2 構成',
        msg: 'Fast は LLM と VLA を使い，Max は実行時にどちらも使わない',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { columns: ['', 'Fast', 'Max'], fontSize: 24, align: ['left', 'left', 'left'], colWidths: [250, 440, 494], rows: [
                        ['実行時の LLM', 'DeepSeek V4.1 Flash', 'なし'],
                        ['VLA', 'Simate-beta', 'なし'],
                        ['プログラム', jsxRuntimeExports.jsx("span", { "data-anchor": "fast-prog", children: "LLM \u304C\u305D\u306E\u5834\u3067\u66F8\u304F" }, "f"), jsxRuntimeExports.jsx(Step, { n: 1, as: "span", fx: "fade", anchor: "max-prog", children: "\u4E8B\u524D\u306B\u4F5C\u308A\uFF0C\u51CD\u7D50\u3057\u3066\u3042\u308B" }, "m")],
                        ['範囲', '全 42 タスク', 'Open を除く 34 タスク'],
                    ] }), jsxRuntimeExports.jsx(Step, { n: 2, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 2, numbered: false, points: [
                            { title: 'RoboDojo', text: '双腕ロボットのシミュレーション', anchor: 'bench-robot' },
                            { title: 'OSWorld', text: 'デスクトップ操作 361 タスク', anchor: 'bench-pc' },
                        ] }) })] })),
    },
    {
        id: 's11', chapter: '実験', sec: 'Fast の結果',
        title: 'Fast は VLA 単体より 5.64 点高い',
        msg: '平均は 33.95 から 39.59．42 タスクのうち 12 が上がり，30 は同じ',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.617, gap: 24, align: "start", left: jsxRuntimeExports.jsx(BarChart, { w: 716, h: 375, title: "RoboDojo \u306E\u5F97\u70B9\uFF08Score\uFF09", yMax: 80, decimals: 1, categories: fastByDim.categories, highlight: "\u5E73\u5747", series: [{ name: 'VLA 単体', values: fastByDim.vla }, { name: 'Fast', values: fastByDim.fast }], anchors: { '平均': 'bar-avg', '記憶': 'bar-mem' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(Table, { n: 1, columns: ['伸びたタスク', 'VLA', 'Fast'], fontSize: 20, rows: taskGain, highlightRow: [0, 1], rowAnchors: { 0: 'row-press', 1: 'row-eq' } }), jsxRuntimeExports.jsx(Note, { label: "\u8CBB\u7528", anchor: "cost", children: "1 \u30A8\u30D4\u30BD\u30FC\u30C9 0.006 \u30C9\u30EB\uFF08GPU \u306F\u5225\uFF09" })] }) }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "insight", children: "\u540C\u3058\u3060\u3063\u305F 30 \u30BF\u30B9\u30AF\u306F\uFF0CVLA \u306E\u516C\u958B\u5024\u3068\u5C0F\u6570\u7B2C 2 \u4F4D\u307E\u3067\u4E00\u81F4\u3057\u3066\u3044\u308B" })] })),
    },
    {
        id: 's12', chapter: '実験', sec: '層ごとの比較',
        title: 'どの層が得点を支えているか',
        msg: 'ロボットでは VLA，パソコンではコードが得点の大半を支える',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.52, gap: 32, align: "start", left: jsxRuntimeExports.jsx(BarChart, { w: 598, h: 330, title: "RoboDojo \u306E\u5F97\u70B9\uFF088 \u30BF\u30B9\u30AF\uFF0C\uFF0A\u5168 42\uFF0C\u202064 \u56DE\uFF09", yMax: 80, decimals: 1, categories: ladder.robodojoCategories, series: [{ name: '得点', values: ladder.robodojo }], highlight: "Fast", anchors: { 'コード\nのみ†': 'rd-code', 'VLA\n単体': 'rd-vla', Fast: 'rd-fast' } }), right: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 550, h: 330, title: "OSWorld \u306E\u6210\u529F\u7387\uFF08%\uFF09", yMax: 80, decimals: 1, categories: ladder.osworldCategories, series: [{ name: '成功率', values: ladder.osworld }], highlight: "Fast", anchors: { 'コード\nのみ': 'os-code', 'GUI モデル\n単体': 'os-gui', Fast: 'os-fast' } }) }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "insight", children: "RoboDojo \u3067\u306F\u30AC\u30FC\u30C9\u304C\u4F7F\u308F\u308C\u305A\uFF0C\u53CD\u5FDC\u5C64\u306E\u52B9\u679C\u306F\u6E2C\u308C\u3066\u3044\u306A\u3044" })] })),
    },
    {
        id: 's13', chapter: '実験', sec: 'Minecraft',
        title: '止まらないゲームで反応層を試す',
        msg: '練習で育てた反射の木を使うと，危険な場面で 50 回中 39 回生き残った',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, align: "start", left: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig7", w: 572, h: 264, crop: [0.661, 0.137, 0.32, 0.245], caption: "\u30C9\u30E9\u30B4\u30F3\u3068\u306E\u6226\u95D8\u3068\u6483\u7834", regions: { slain: [0.824, 0.14, 0.153, 0.19] } }), jsxRuntimeExports.jsx(Note, { anchor: "mc-run", children: "\u30AF\u30EA\u30A2\u306F 1 \u56DE\u306E\u6311\u6226\u3067 46 \u5206 02 \u79D2\uFF0C\u6B7B\u4EA1 0\uFF0ELLM \u306F Claude Fable 5.2" })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(BarChart, { n: 1, w: 572, h: 350, title: "\u5371\u967A\u306A\u5834\u9762 50 \u56DE\u3067\u306E\u751F\u5B58\u6570", yMax: 50, decimals: 0, unit: " \u56DE", categories: survival.categories, series: [{ name: '生存', values: survival.values }], highlight: "\u80B2\u3066\u305F\u6728", anchors: { '反射なし': 'sv-none', '人が書いた木': 'sv-hand', '育てた木': 'sv-grown' } }), jsxRuntimeExports.jsx(Note, { n: 1, anchor: "lava", children: "\u6EB6\u5CA9\u30FB\u843D\u4E0B\u30FB\u6EBA\u308C\u30FB\u6575\u30FB\u30C9\u30E9\u30B4\u30F3\u306E\u606F\u304C\u5404 10 \u56DE\uFF0E\u6EB6\u5CA9\u306F\u3069\u306E\u6728\u3067\u3082 0 \u56DE" })] }) })),
    },
    {
        id: 's14', chapter: '実験', sec: '部品の差し替え',
        title: 'LLM を替えても動くが，得点は変わる',
        msg: '差し替えは設定ファイル 1 つで済み，ハーネス本体は変えない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, align: "center", left: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Note, { label: "\u8FFD\u52A0\u306E\u624B\u9593", anchor: "one-file", children: "LLM\u30FBVLA\u30FB\u30ED\u30DC\u30C3\u30C8\u306F\uFF0C\u3069\u308C\u3082\u30D5\u30A1\u30A4\u30EB 1 \u3064" }), jsxRuntimeExports.jsx(Table, { columns: ['構成（8 タスク）', '得点', '費用（ドル）'], fontSize: 22, rows: swap, highlightRow: 1, rowAnchors: { 0: 'swap-vla', 1: 'swap-ds', 3: 'swap-qwen' } }), jsxRuntimeExports.jsx(Note, { n: 1, children: "Grok \u3068 Qwen \u306F 64 \u30A8\u30D4\u30BD\u30FC\u30C9\u306E\u5024" })] }), right: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid02", w: 572, h: 400, caption: "\u516C\u958B\u30BD\u30D5\u30C8\u306E\u7D39\u4ECB\u6620\u50CF\uFF08\u5B9F\u9A13\u306E\u8A18\u9332\u3067\u306F\u306A\u3044\uFF09", anchor: "demo" }) })),
    },
    {
        id: 's15', chapter: '実験', sec: '過去の失敗からの学習',
        title: '失敗の記録から学べたのはメモ 1 つ',
        msg: '弱い構成と Fast の差は，平均で 31% 縮まった',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.7, gap: 28, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 808, h: 375, title: "\u521D\u3081\u3066\u898B\u308B\u914D\u7F6E 20 \u500B\u3067\u306E\u5F97\u70B9\uFF08Score\uFF09", yMax: 100, decimals: 1, categories: library.categories, series: [{ name: '弱い構成', values: library.weak }, { name: 'Fast', values: library.full }, { name: '弱い構成＋メモ', values: library.lib }], anchors: { 'トーストを焼く': 'lib-toast', 'ボタンを押す': 'lib-press', '平均': 'lib-avg' } }), right: jsxRuntimeExports.jsx(KeyPoints, { columns: 1, numbered: false, points: [
                            { title: '残ったメモ', text: '差し込み作業は，早めに VLA に任せる', tone: 'accent', anchor: 'memo' },
                        ] }) }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "insight", children: "Fast \u306E\u4F38\u3073\u306E\u7D04\u534A\u5206\u306F\uFF0C\u4EBA\u304C\u66F8\u3044\u305F\u30DC\u30BF\u30F3\u306E\u30EB\u30FC\u30EB\u304B\u3089\u6765\u3066\u3044\u308B" })] })),
    },
    {
        id: 's16', chapter: '実験', sec: 'Max の結果',
        title: 'Max は人の遠隔操作に近い得点を出す',
        msg: '34 タスクの平均は 72.12 点．人の遠隔操作は 79.25 点',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(BarChart, { w: 1184, h: 324, title: "RoboDojo \u306E\u5F97\u70B9\uFF08Score\uFF0COpen \u3092\u9664\u304F 34 \u30BF\u30B9\u30AF\uFF09", yMax: 100, decimals: 1, categories: maxByDim.categories, highlight: "4 \u5206\u91CE\u306E\u5E73\u5747", series: [{ name: '人の遠隔操作', values: maxByDim.human }, { name: 'Fast', values: maxByDim.fast }, { name: 'Max', values: maxByDim.max }], anchors: { '精密': 'mx-prec', '4 分野の平均': 'mx-avg' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "insight", children: "VLA \u306A\u3057\u306E\u30B3\u30FC\u30C9\u306F\uFF0C\u4F5C\u308A\u8FBC\u307F\u306E\u91CF\u3067\u5F97\u70B9\u304C\u5927\u304D\u304F\u5909\u308F\u308A\u305D\u3046\u3060" })] })),
    },
    {
        id: 's17', chapter: 'まとめ', sec: '要点',
        title: 'まとめ: 効いた層は場面ごとに違う',
        msg: 'LLM は 1 手ずつ操作せず，3 つの層のプログラムを書く',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 2, points: [
                        { title: 'ロボット: VLA が主役', text: 'VLA を外すと 46.0 点が 10.7 点に落ちる', anchor: 'sum-robot' },
                        { title: 'パソコン: コードが主役', text: 'GUI モデルなしでも成功率 56.6%', anchor: 'sum-pc' },
                        { title: 'ゲーム: 反応層が効く', text: '生存は 50 回中 0 回から 39 回へ', anchor: 'sum-game' },
                        { title: '人が書いたルールの重み', text: '失敗からの学習で縮んだ差は 31%', tone: 'accent', anchor: 'sum-rule' },
                    ] }), jsxRuntimeExports.jsx(Note, { label: "\u6B8B\u308B\u8AB2\u984C", anchor: "sum-limit", children: "\u5B9F\u6A5F\u3067\u306E\u691C\u8A3C\uFF0CMax \u306E Open \u3068\u8907\u6570 seed \u3067\u306E\u8A55\u4FA1" })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
