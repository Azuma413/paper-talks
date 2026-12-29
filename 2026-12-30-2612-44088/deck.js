import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-CCa6l-z9.js';

const MODELS = ['ACT', 'GR00T N1.7', 'π0.5', 'Xiaomi-\nRobotics-1'];
const XIAOMI = 'Xiaomi-\nRobotics-1';
const benchmarkRows = [
    ['BEHAVIOR 2026（台車型）', '✗', '100', '20K', '352'],
    ['SIMPLE', '✗', '16', '1.1K', '8'],
    ['HumanoidBench', '✓', '27', '0', '—'],
    ['HumanoidArena', '✓', '7', '1.4K', '12'],
    ['BEHAVIOR Humanoid', '✓', '50', '10K', '58'],
];
const skillTags = {
    names: ['歩行', '両手操作', 'Whole-body', 'Long-horizon'],
    counts: [37, 34, 28, 20],
};
const multiAverage = [12.8, 11.8, 26.7, 32.2];
const multiByScene = [
    ['ACT', '21.0', '4.5', '13.0'],
    ['GR00T N1.7', '15.5', '9.0', '11.0'],
    ['π0.5', '34.5', '22.0', '23.5'],
    ['Xiaomi-Robotics-1', '35.5', '26.5', '34.5'],
];
const byTag = {
    act: [22.7, 8.0, 11.4, 2.1],
    groot: [16.8, 10.0, 15.7, 1.4],
    pi: [35.9, 26.0, 20.7, 18.6],
    xiaomi: [40.9, 25.0, 36.4, 19.3],
};
const single15 = [10.0, 9.0, 16.3, 14.3];
const multi15 = [13.3, 10.7, 31.7, 33.3];
const egoOnly = [16.0, 23.0, 31.0, 18.0];
const egoWrist = [23.0, 11.0, 35.0, 28.0];
const flipStages = ['点火', 'ヘラを持つ', '裏返す', '焼き上がり'];
const flipFull = [20, 15, 12, 12];
const flipSub = [19, 16, 4, 4];
const problem0 = [14.0, 14.0, 25.0, 23.0];
const problem1 = [2.0, 9.0, 5.0, 14.0];
const agentRows = [
    ['レジ', '10.0%', '25.0%', '18.6%'],
    ['ホチキス', '0.0%', '0.0%', '7.1%'],
    ['パティ', '0.0%', '0.0%', '1.3%'],
];
const realRows = [
    ['かご入れ', '60% → 3/10 回', '60% → 2/10 回'],
    ['ごみ箱', '50% → 0/2 回', '40% → 0/4 回'],
    ['引き出し', '55% → 0/4 回', '50% → 0/2 回'],
];

const { Arrow,BarChart,Callout,EquationBreakdown,KeyPoints,LineChart,Note,PaperFigure,Pipeline,ProjectVideo,Row,Stack,Stat,Step,Svg,SvgBox,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'BEHAVIOR Humanoid の解説' };
const mealSteps = [
    ['冷蔵庫', 'を開く'], ['弁当を', '取る'], ['冷蔵庫', 'を閉める'], ['レンジへ', '移動'],
    ['レンジ', 'を開く'], ['弁当を', '入れる'], ['レンジ', 'を閉める'], ['弁当を', '温める'],
    ['レンジ', 'を開く'], ['弁当を', '出す'], ['レンジ', 'を閉める'], ['台に', '置く'],
];
const MealChain = () => (jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 122, n: 3, anchor: "meal-chain", children: [mealSteps.map(([a, b], i) => {
            const x = i * 99;
            const done = i < 2;
            const stop = i === 2;
            return (jsxRuntimeExports.jsxs("g", { ...(stop ? { 'data-anchor': 'meal-stop' } : {}), children: [jsxRuntimeExports.jsx("rect", { x: x + 2, y: 34, width: 90, height: 76, rx: 8, fill: done ? palette.fillBlue : stop ? palette.fillAccent : palette.white, stroke: done ? palette.blue : stop ? palette.accentMark : palette.line, strokeWidth: stop ? 3 : 2, strokeDasharray: done || stop ? undefined : '6 5' }), jsxRuntimeExports.jsx("text", { x: x + 47, y: 67, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: a }), jsxRuntimeExports.jsx("text", { x: x + 47, y: 93, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: b })] }, i));
        }), jsxRuntimeExports.jsx("text", { x: 96, y: 22, textAnchor: "middle", fontSize: 18, fontWeight: 700, fill: palette.blue, children: "\u7D42\u3048\u305F\u6BB5\u968E k\u1D62 = 2" }), jsxRuntimeExports.jsx("text", { x: 245, y: 22, textAnchor: "middle", fontSize: 18, fontWeight: 700, fill: palette.accent, children: "\u9589\u3081\u5FD8\u308C" }), jsxRuntimeExports.jsx("text", { x: 740, y: 22, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u7DCF\u6570 N = 12\uFF0E\u5148\u306B\u9032\u3081\u3066\u3082\uFF0C\u6249\u3092\u9589\u3081\u308B\u307E\u3067\u6570\u3048\u306A\u3044" })] }));
const cupsWide = [[40, 30], [120, 60], [205, 34], [75, 112], [170, 125], [222, 92]];
const cupsFront = [[42, 122], [92, 134], [140, 118], [188, 133], [226, 120]];
const RegionFigure = () => (jsxRuntimeExports.jsxs(Svg, { w: 560, h: 300, children: [jsxRuntimeExports.jsxs("g", { "data-anchor": "bddl-region", children: [jsxRuntimeExports.jsx("text", { x: 128, y: 24, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.navy, children: "BDDL" }), jsxRuntimeExports.jsx("rect", { x: 2, y: 40, width: 252, height: 160, rx: 10, fill: palette.fillBlue, stroke: palette.navy, strokeWidth: 3 }), cupsWide.map(([x, y], i) => jsxRuntimeExports.jsx("circle", { cx: x + 2, cy: y + 40, r: 11, fill: palette.blue }, i)), jsxRuntimeExports.jsx("text", { x: 128, y: 236, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "(ontop cup table)" }), jsxRuntimeExports.jsx("text", { x: 128, y: 270, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u30C6\u30FC\u30D6\u30EB\u306E\u4E0A\u306E\u3069\u3053\u304B" })] }), jsxRuntimeExports.jsxs("g", { "data-anchor": "bhddl-region", children: [jsxRuntimeExports.jsx("text", { x: 430, y: 24, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.accent, children: "BHDDL" }), jsxRuntimeExports.jsx("rect", { x: 304, y: 40, width: 252, height: 160, rx: 10, fill: palette.white, stroke: palette.navy, strokeWidth: 3 }), jsxRuntimeExports.jsx("rect", { x: 307, y: 140, width: 246, height: 57, rx: 8, fill: palette.fillAccent, stroke: palette.accentMark, strokeWidth: 2, strokeDasharray: "7 5" }), cupsFront.map(([x, y], i) => jsxRuntimeExports.jsx("circle", { cx: x + 296, cy: y + 43, r: 11, fill: palette.accentMark }, i)), jsxRuntimeExports.jsx("text", { x: 430, y: 236, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "(ontop (front) cup table)" }), jsxRuntimeExports.jsx("text", { x: 430, y: 270, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u30C6\u30FC\u30D6\u30EB\u306E\u624B\u524D\u5074\u3060\u3051" })] })] }));
const PairFigure = () => (jsxRuntimeExports.jsxs(Svg, { w: 560, h: 300, n: 1, anchor: "or-pairs", children: [[1, 2, 3, 4, 5].map((i) => {
            const chosen = i === 2;
            return (jsxRuntimeExports.jsx("line", { x1: i * 100 - 2, y1: 102, x2: (6 - i) * 100 - 2, y2: 196, stroke: chosen ? palette.accentMark : palette.line, strokeWidth: chosen ? 5 : 2, strokeDasharray: chosen ? undefined : '6 5' }, i));
        }), [1, 2, 3, 4, 5].map((i) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("rect", { x: i * 100 - 42, y: 48, width: 80, height: 54, rx: 8, fill: i === 2 ? palette.fillAccent : palette.white, stroke: i === 2 ? palette.accentMark : palette.navy, strokeWidth: 2 }), jsxRuntimeExports.jsxs("text", { x: i * 100 - 2, y: 82, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: ["\u673A ", i] }), jsxRuntimeExports.jsx("rect", { x: i * 100 - 42, y: 196, width: 80, height: 54, rx: 8, fill: i === 4 ? palette.fillAccent : palette.white, stroke: i === 4 ? palette.accentMark : palette.navy, strokeWidth: 2 }), jsxRuntimeExports.jsxs("text", { x: i * 100 - 2, y: 230, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: ["\u53F0 ", i] })] }, i))), jsxRuntimeExports.jsx("text", { x: 198, y: 32, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.accent, children: "\u5DE5\u5177\u3068\u30ED\u30DC\u30C3\u30C8" }), jsxRuntimeExports.jsx("text", { x: 398, y: 280, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.accent, children: "\u5DE5\u5177\u7BB1" })] }));
const SharedControl = () => (jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 400, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 24, fontSize: 22, fontWeight: 700, fill: palette.navy, children: "\u9060\u9694\u64CD\u4F5C\uFF08\u30C7\u30E2\u53CE\u96C6\uFF09" }), jsxRuntimeExports.jsx(SvgBox, { x: 2, y: 38, w: 238, h: 92, label: "\u4EBA\u306E\u5168\u8EAB\u306E\u52D5\u304D", sub: "PICO\uFF0C\u624B\uFF0C\u8DB3\u9996 100 Hz", anchor: "teleop-input" }), jsxRuntimeExports.jsx(Arrow, { x1: 246, y1: 84, x2: 300, y2: 84 }), jsxRuntimeExports.jsx(SvgBox, { x: 306, y: 38, w: 220, h: 92, label: "SONIC \u30A8\u30F3\u30B3\u30FC\u30C0", tone: "blue", anchor: "sonic-encoder" }), jsxRuntimeExports.jsx(Arrow, { x1: 532, y1: 92, x2: 592, y2: 158 }), jsxRuntimeExports.jsxs("g", { "data-anchor": "demo-record", children: [jsxRuntimeExports.jsx("text", { x: 598, y: 62, fontSize: 20, fill: palette.ink, children: "\u30C7\u30E2\u306B\u306F\uFF0C\u30C8\u30FC\u30AF\u30F3\u3092\u884C\u52D5\u3068\u3057\u3066\u8A18\u9332\u3059\u308B" }), jsxRuntimeExports.jsx("text", { x: 598, y: 92, fontSize: 20, fontWeight: 700, fill: palette.navy, children: "\u6210\u529F\u3057\u305F\u56DE\u3060\u3051\u3092 1 \u30BF\u30B9\u30AF 200 \u672C\uFF0C\u8A08\u7D04 161 \u6642\u9593" })] }), jsxRuntimeExports.jsx(SvgBox, { x: 598, y: 140, w: 168, h: 104, label: "\u30C8\u30FC\u30AF\u30F3", sub: "64 \u6B21\u5143", tone: "accent", anchor: "token" }), jsxRuntimeExports.jsx(Arrow, { x1: 772, y1: 192, x2: 812, y2: 192 }), jsxRuntimeExports.jsx(SvgBox, { x: 818, y: 140, w: 168, h: 104, label: "\u30C7\u30B3\u30FC\u30C0", sub: "SONIC 50 Hz", tone: "blue", anchor: "sonic-decoder" }), jsxRuntimeExports.jsx(Arrow, { x1: 992, y1: 192, x2: 1022, y2: 192 }), jsxRuntimeExports.jsx(SvgBox, { x: 1028, y: 140, w: 154, h: 104, label: "MuJoCo", sub: "\u95A2\u7BC0\u76EE\u6A19\u3067\u99C6\u52D5", anchor: "mujoco" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 246, fontSize: 22, fontWeight: 700, fill: palette.accent, children: "\u30DD\u30EA\u30B7\u30FC\u306E\u5B9F\u884C" }), jsxRuntimeExports.jsx(SvgBox, { x: 2, y: 260, w: 238, h: 92, label: "\u30AB\u30E1\u30E9\u753B\u50CF", sub: "\u982D\u3068\u4E21\u624B\u9996\uFF0C\u95A2\u7BC0\u89D2", anchor: "policy-input" }), jsxRuntimeExports.jsx(Arrow, { x1: 246, y1: 306, x2: 300, y2: 306 }), jsxRuntimeExports.jsx(SvgBox, { x: 306, y: 260, w: 220, h: 92, label: "\u30DD\u30EA\u30B7\u30FC", sub: "\u30C8\u30FC\u30AF\u30F3\u3092\u4E88\u6E2C", tone: "accent", anchor: "policy" }), jsxRuntimeExports.jsx(Arrow, { x1: 532, y1: 298, x2: 592, y2: 228 }), jsxRuntimeExports.jsx("path", { d: "M 1105 250 L 1105 388 L 121 388 L 121 372", fill: "none", stroke: palette.navy, strokeWidth: 3, strokeDasharray: "8 6" }), jsxRuntimeExports.jsx("path", { d: "M 121 356 L 113 372 L 129 372 Z", fill: palette.navy }), jsxRuntimeExports.jsx("text", { x: 850, y: 372, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "Isaac Sim \u3067\u63CF\u753B\u3057\u305F\u753B\u50CF\u3092\u89B3\u6E2C\u306B\u623B\u3059" })] })] }));
const ActionBar = () => (jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 96, children: [jsxRuntimeExports.jsx("rect", { x: 2, y: 8, width: 1180, height: 52, rx: 6, fill: palette.white, stroke: palette.line, strokeWidth: 2 }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, fx: "fade", children: [jsxRuntimeExports.jsx("rect", { x: 2, y: 8, width: 944, height: 52, fill: palette.fillAccent, stroke: palette.accentMark, strokeWidth: 3 }), jsxRuntimeExports.jsx("text", { x: 474, y: 42, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.ink, children: "z\u209C \u5168\u8EAB\u306E\u30C8\u30FC\u30AF\u30F3 64" })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, fx: "fade", children: [jsxRuntimeExports.jsx("rect", { x: 946, y: 8, width: 206, height: 52, fill: palette.fillBlue, stroke: palette.blue, strokeWidth: 2 }), jsxRuntimeExports.jsx("text", { x: 1049, y: 42, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "h\u209C \u624B 7 + 7" })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 3, fx: "fade", children: [jsxRuntimeExports.jsx("rect", { x: 1152, y: 8, width: 30, height: 52, fill: palette.soft, stroke: palette.navy, strokeWidth: 2 }), jsxRuntimeExports.jsx("text", { x: 1182, y: 86, textAnchor: "end", fontSize: 20, fill: palette.ink, children: "n\u209C \u9996 2" })] })] }));
const slides = [
    {
        id: 's01',
        kind: 'cover',
        chapter: '論文解説',
        title: 'BEHAVIOR Humanoid: ヒューマノイドの全身タスクを測る',
        msg: '50 種類の日常タスクと 10,000 本の全身デモを備えたシミュレーションベンチマーク',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Pengyu Mo \u307B\u304B\u3000arXiv:2612.44088\uFF082026 \u5E74 12 \u6708\uFF09" }),
    },
    {
        id: 's02',
        chapter: '背景',
        sec: '全身タスク',
        title: '手だけでは終わらない作業を測りたい',
        msg: '日常の作業には，足や姿勢の変化まで使う全身の協調が要る',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 40, children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid51", w: 572, h: 350, from: 3, to: 10, caption: "\u8DB3\u3067\u30DA\u30C0\u30EB\u3092\u8E0F\u307F\uFF0C\u4E21\u624B\u306E\u3054\u307F\u3092\u6368\u3066\u308B", anchor: "vid-pedal" }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid47", w: 572, h: 350, from: 3, to: 10, caption: "\u304A\u3082\u3061\u3083\u3092\u5E8A\u306E\u7BB1\u3078\u7247\u4ED8\u3051\u308B", anchor: "vid-toys" })] }), jsxRuntimeExports.jsx(Callout, { n: 1, anchor: "question", title: "\u3053\u306E\u8AD6\u6587\u306E\u554F\u3044", children: "\u4ECA\u306E\u30DD\u30EA\u30B7\u30FC\u306F\uFF0C\u5168\u8EAB\u3092\u4F7F\u3046\u591A\u6BB5\u968E\u306E\u30BF\u30B9\u30AF\u3092\u3069\u3053\u307E\u3067\u3053\u306A\u305B\u308B\u304B\uFF1F" })] })),
    },
    {
        id: 's03',
        chapter: '背景',
        sec: '既存ベンチマーク',
        title: '既存のベンチマークには何が足りないか',
        msg: '全身を使うタスク，その数，人のデモの 3 つがそろったものがなかった',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['ベンチマーク', '全身', 'タスク', 'デモ', '長さ（秒）'], rows: benchmarkRows, align: ['left', 'center', 'right', 'right', 'right'], highlightRow: 4, style: { width: '100%' }, rowAnchors: { 0: 'row-challenge', 1: 'row-simple', 2: 'row-bench', 3: 'row-arena', 4: 'row-ours' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u4F5C\u696D\u3092\u9577\u304F\u3059\u308B\u3088\u308A\uFF0C\u8DB3\u307E\u3067\u4F7F\u3046\u52D5\u304D\u3078\u5E83\u3052\u305F" })] })),
    },
    {
        id: 's04',
        chapter: '全体像',
        sec: '構成',
        title: 'BEHAVIOR Humanoid の全体像',
        msg: 'タスクの定義，デモの収集，ポリシーの評価を同じ環境でつなぐ',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Pipeline, { height: 150, steps: [
                        { label: 'タスクを定義', sub: 'BHDDL', tone: 'accent', n: 0, anchor: 'pipe-bhddl' },
                        { label: '遠隔操作', sub: 'Unitree G1', tone: 'blue', n: 1, anchor: 'pipe-teleop' },
                        { label: '全身デモ', sub: '10,000 本', n: 1, anchor: 'pipe-demo' },
                        { label: '学習', sub: '模倣学習', n: 2, anchor: 'pipe-train' },
                        { label: '評価', sub: '成功率と進捗', tone: 'accent', n: 2, anchor: 'pipe-eval' },
                    ] }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 1184, h: 310, align: "center", crop: [0.025, 0.143, 0.316, 0.122], caption: "\u5168\u5DE5\u7A0B\u3067\u5171\u901A\u306E\u571F\u53F0: \u7269\u7406\u306F MuJoCo\uFF0C\u63CF\u753B\u306F Isaac Sim\uFF0C\u5168\u8EAB\u5236\u5FA1\u306F SONIC", anchor: "base" })] })),
    },
    {
        id: 's05',
        chapter: '全体像',
        sec: 'タスク',
        title: '5 つのシーンに 10 タスクずつ，計 50 タスク',
        msg: '歩行と両手操作が多く，28 タスクは手・胴・足の協調が要る',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 572, h: 450, crop: [0.368, 0.667, 0.264, 0.291], caption: "5 \u3064\u306E\u30B7\u30FC\u30F3", anchor: "scenes" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid15", w: 572, h: 236, caption: "\u8DB3\u3092\u4F7F\u3046\u30BF\u30B9\u30AF\u306E\u4F8B: \u7BB1\u3092\u8E74\u3063\u3066\u67A0\u306B\u5165\u308C\u308B", anchor: "vid-kick" }), jsxRuntimeExports.jsx(BarChart, { w: 572, h: 210, horizontal: true, title: "\u30BF\u30B0\u3054\u3068\u306E\u30BF\u30B9\u30AF\u6570", yMax: 50, decimals: 0, categories: skillTags.names, series: [{ name: 'タスク数', values: skillTags.counts }], highlight: "Whole-body", anchors: { '歩行': 'tag-walk', '両手操作': 'tag-bimanual', 'Whole-body': 'tag-whole' } })] }) })),
    },
    {
        id: 's06',
        chapter: '手法',
        sec: 'BHDDL の初期条件',
        title: '初期条件のばらつきを狙って作る',
        msg: 'サブ述語で置き場所を絞り，or で配置の組を 1 つ選ぶ',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx("p", { className: "text-24", style: { margin: 0, fontWeight: 700 }, children: "\u30B5\u30D6\u8FF0\u8A9E: \u7F6E\u304F\u7BC4\u56F2\u3092\u7D5E\u308B" }), jsxRuntimeExports.jsx(RegionFigure, {})] }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx("p", { className: "text-24", style: { margin: 0, fontWeight: 700 }, children: "or: \u914D\u7F6E\u306E\u7D44\u3092\u9078\u3076\uFF08\u5DE5\u5177\u306E\u7247\u4ED8\u3051\uFF09" }), jsxRuntimeExports.jsx(PairFigure, {})] }) }) }), jsxRuntimeExports.jsx(Note, { children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09\uFF0E\u53F3\u306F\u4ED8\u9332\u306E Task 46 \u306E\u8A18\u8FF0\u3092\u3082\u3068\u306B\u4F5C\u6210" })] })),
    },
    {
        id: 's07',
        chapter: '手法',
        sec: 'BHDDL のゴール',
        title: '進捗は先頭から何段階終えたかで数える',
        msg: '順番のあるサブステージで，最終状態に残らない途中の行動も評価する',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "progress", size: 30, tex: String.raw `\text{平均進捗} = \frac{1}{M}\sum_{i=1}^{M} \frac{@1}{@2}`, terms: [
                        { tex: String.raw `k_i`, label: '先頭から順に終えた段階だけを数える', step: 1 },
                        { tex: String.raw `N`, label: '段階の総数．kᵢ = N なら成功（M は試行の数）', step: 2 },
                    ] }), jsxRuntimeExports.jsx(MealChain, {}), jsxRuntimeExports.jsx(Callout, { n: 3, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u9032\u6357\u306F\u4F5C\u696D\u306E\u91CF\u3088\u308A\uFF0C\u6700\u521D\u306B\u3064\u307E\u305A\u3044\u305F\u5834\u6240\u3092\u8868\u3059" })] })),
    },
    {
        id: 's08',
        chapter: '手法',
        sec: '全身制御',
        title: '人の操作とポリシーを同じトークンでつなぐ',
        msg: '人の動きを変換したトークンを，ポリシーが画像から予測する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(SharedControl, {})),
    },
    {
        id: 's09',
        chapter: '手法',
        sec: '行動空間',
        title: 'ポリシーは何を出力するか',
        msg: '80 次元の行動のうち 64 次元が，全身の動きを表すトークン',
        steps: 4,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "action", size: 34, tex: String.raw `a_t = \big[\, @1,\; @2,\; @3 \,\big] \in \mathbb{R}^{80}`, terms: [
                        { tex: String.raw `z_t`, label: '全身のモーショントークン（64 次元）', step: 1 },
                        { tex: String.raw `h_t`, label: '左右の手の目標（7 次元 × 2）', step: 2 },
                        { tex: String.raw `n_t`, label: '首の目標（2 次元）', step: 3 },
                    ] }), jsxRuntimeExports.jsx(ActionBar, {}), jsxRuntimeExports.jsx(Callout, { n: 4, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u4EBA\u306F\u540C\u3058\u30C7\u30B3\u30FC\u30C0\u3067\u6210\u529F\u3057\u3066\u3044\u308B\u306E\u3067\uFF0C\u5931\u6557\u306F\u307E\u305A\u30C8\u30FC\u30AF\u30F3\u3092\u4E88\u6E2C\u3059\u308B\u5074\u306E\u554F\u984C" })] })),
    },
    {
        id: 's10',
        chapter: '実験',
        sec: '評価の設定',
        title: '4 つのポリシーを 30 タスクで比べる',
        msg: '1 タスク 20 回ずつ試し，成功率と平均進捗を測る',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.64, gap: 36, left: jsxRuntimeExports.jsx(Table, { fontSize: 24, columns: ['ポリシー', '種類', '学習する部分'], rows: [
                            ['ACT', '模倣学習', '全体'],
                            ['GR00T N1.7', 'VLA', '射影層と行動ヘッド'],
                            ['π0.5', 'VLA', '全体'],
                            ['Xiaomi-Robotics-1', 'VLA', 'ほぼ全体'],
                        ], align: ['left', 'left', 'left'], rowAnchors: { 0: 'row-act', 1: 'row-groot' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(Stat, { value: "30 / 50", label: "\u8A55\u4FA1\u3057\u305F\u30BF\u30B9\u30AF", sub: "\u5BB6\u3068\u5009\u5EAB\u306F\u5BFE\u8C61\u5916", anchor: "stat-tasks" }), jsxRuntimeExports.jsx(Stat, { n: 1, value: "20 \u56DE", label: "1 \u30BF\u30B9\u30AF\u306E\u8A66\u884C", anchor: "stat-trials" })] }) }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u30C1\u30A7\u30C3\u30AF\u30DD\u30A4\u30F3\u30C8\u3082\u540C\u3058\u8A66\u884C\u3067\u9078\u3076\u306E\u3067\uFF0C\u6210\u529F\u7387\u306F\u9AD8\u3081\u306B\u51FA\u3084\u3059\u3044" })] })),
    },
    {
        id: 's11',
        chapter: '実験',
        sec: 'マルチタスク学習',
        title: '首位のポリシーでも成功は 3 回に 1 回',
        msg: 'Xiaomi-Robotics-1 が全シーンで 1 位だが，平均成功率は 32.2%',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsx(BarChart, { w: 572, h: 460, title: "30 \u30BF\u30B9\u30AF\u306E\u5E73\u5747\u6210\u529F\u7387", unit: "%", yMax: 100, categories: MODELS, series: [{ name: '成功率', values: multiAverage }], highlight: XIAOMI, anchors: { [XIAOMI]: 'bar-xiaomi' } }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['成功率（%）', 'レストラン', 'オフィス', 'スーパー'], rows: multiByScene, highlightRow: 3, best: [null, 'max', 'max', 'max'], anchor: "scene-table" }), jsxRuntimeExports.jsx(Note, { label: "\u30AA\u30D5\u30A3\u30B9", anchor: "office-note", children: "\u5168\u8EAB\u306E\u5354\u8ABF\u3068\u9577\u3044\u624B\u9806\u306E\u4E21\u65B9\u304C\u8981\u308B 7 \u30BF\u30B9\u30AF\u306E\u3046\u3061\uFF0C5 \u3064\u304C\u3053\u3053\u306B\u3042\u308B" })] }) }) })),
    },
    {
        id: 's12',
        chapter: '実験',
        sec: 'タスクの性質',
        title: 'どんなタスクで成功率が落ちるか',
        msg: '全身の協調と長い手順が重なると，4 つのポリシーすべてで最も低い',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(BarChart, { w: 1184, h: 306, title: "\u30BF\u30B0\u306E\u7D44\u307F\u5408\u308F\u305B\u3068\u6210\u529F\u7387\uFF08\u30DE\u30EB\u30C1\u30BF\u30B9\u30AF\uFF0C%\uFF09", yMax: 50, decimals: 1, categories: ['どちらもなし（11 タスク）', 'Long-horizon（5 タスク）', 'Whole-body（7 タスク）', '両方（7 タスク）'], series: [
                        { name: 'π0.5', values: byTag.pi },
                        { name: 'Xiaomi', values: byTag.xiaomi },
                        { name: 'GR00T', values: byTag.groot },
                        { name: 'ACT', values: byTag.act },
                    ], highlight: "\u4E21\u65B9\uFF087 \u30BF\u30B9\u30AF\uFF09", anchors: { '両方（7 タスク）': 'group-both', 'Whole-body（7 タスク）': 'group-whole' } }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Row, { gap: 36, align: "center", children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['両方の 7 タスクの内訳', '4 ポリシーの成功', '率'], rows: [['道具を使う 3 タスク', '4 / 240', '1.7%'], ['ほかの 4 タスク', '54 / 320', '16.9%']], align: ['left', 'right', 'right'], highlightRow: 0, rowAnchors: { 0: 'row-tool', 1: 'row-rest' } }), jsxRuntimeExports.jsx(Callout, { tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u5168\u8EAB\uFF0C\u9577\u3044\u624B\u9806\uFF0C\u9053\u5177\u306E 3 \u3064\u304C\u91CD\u306A\u308B\u3068\u96E3\u3057\u3044" })] }) })] })),
    },
    {
        id: 's13',
        chapter: '実験',
        sec: '学習データの効果',
        title: 'ほかのタスクのデモを混ぜると伸びるか',
        msg: 'π0.5 と Xiaomi-Robotics-1 は約 2 倍に伸び，ACT と GR00T の伸びは小さい',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.56, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 640, h: 480, title: "\u540C\u3058 15 \u30BF\u30B9\u30AF\u306E\u5E73\u5747\u6210\u529F\u7387\uFF08%\uFF09", yMax: 50, decimals: 1, categories: MODELS, series: [{ name: 'シングルタスク', values: single15 }, { name: 'マルチタスク', values: multi15 }], anchors: { 'π0.5': 'group-pi', [XIAOMI]: 'group-xiaomi' } }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['π0.5 の学習計画', 'シングル', 'マルチ'], rows: [['対象タスクを学ぶ回数', '20 周', '6 周'], ['学ぶデモの延べ本数', '4,000', '12,000']], rowAnchors: { 0: 'row-epoch', 1: 'row-volume' } }), jsxRuntimeExports.jsx(Callout, { tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u4F38\u3073\u306E\u7406\u7531\u304C\u591A\u69D8\u6027\u304B\u5B66\u7FD2\u91CF\u304B\u306F\uFF0C\u307E\u3060\u5207\u308A\u5206\u3051\u3089\u308C\u3066\u3044\u306A\u3044" })] }) }) })),
    },
    {
        id: 's14',
        chapter: '実験',
        sec: 'アブレーション',
        title: '手元の映像と次の手順の指示は効くか',
        msg: '手首カメラは 3 つのポリシーで効くが，手順の指示の効果は一貫しない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsx(BarChart, { w: 572, h: 440, title: "\u624B\u9996\u30AB\u30E1\u30E9\u306E\u6709\u7121\uFF085 \u30BF\u30B9\u30AF\uFF09", unit: "%", yMax: 50, decimals: 0, categories: MODELS, series: [{ name: '頭のみ', values: egoOnly }, { name: '頭＋手首', values: egoWrist }], anchors: { 'GR00T N1.7': 'cam-groot', [XIAOMI]: 'cam-xiaomi' } }), right: jsxRuntimeExports.jsx(LineChart, { n: 1, w: 572, h: 440, title: "\u30D1\u30C6\u30A3\u3092\u8FD4\u3059\u30BF\u30B9\u30AF\u3067\u5C4A\u3044\u305F\u6BB5\u968E\uFF08\u03C00.5\uFF09", unit: " \u56DE", yMin: 0, yMax: 20, decimals: 0, x: flipStages, yLabel: "20 \u56DE\u4E2D\u306E\u8A66\u884C\u6570", series: [
                    { name: '全体の指示', values: flipFull, anchor: 'line-full' },
                    { name: '手順の指示', values: flipSub, anchor: 'line-sub' },
                ], anchor: "flip-chart" }) })),
    },
    {
        id: 's15',
        chapter: '実験',
        sec: '汎化',
        title: '未知の照明や見た目に耐えられるか',
        msg: '成功率は全ポリシーで下がり，首位だった π0.5 は 25% から 5% になる',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.58, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 650, h: 440, title: "\u540C\u3058 5 \u30BF\u30B9\u30AF\u306E\u5E73\u5747\u6210\u529F\u7387\uFF08\u30B7\u30F3\u30B0\u30EB\u30BF\u30B9\u30AF\uFF09", unit: "%", yMax: 50, decimals: 0, categories: MODELS, series: [{ name: '学習時の条件', values: problem0 }, { name: '未知の条件', values: problem1 }], anchors: { 'π0.5': 'ood-pi', [XIAOMI]: 'ood-xiaomi' } }), right: jsxRuntimeExports.jsx(KeyPoints, { columns: 1, points: [
                    { title: '学習時の条件（Problem 0）', text: '照明は固定．物体の位置やテクスチャは変わる' },
                    { title: '未知の条件（Problem 1）', text: '照明とテクスチャを変え，一部は物体も新しくする', tone: 'accent', anchor: 'cond-ood' },
                    { title: '公開の範囲', text: '未知の条件のファイルは非公開', anchor: 'cond-release' },
                ] }) })),
    },
    {
        id: 's16',
        chapter: '実験',
        sec: 'エージェント',
        title: 'GPT-6.3 Astra に全身を操作させる',
        msg: 'テストの成功は Vanilla が 60 回中 2 回，RAX が 60 回中 5 回',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.52, gap: 36, left: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Table, { fontSize: 24, columns: ['タスク', 'Vanilla', 'RAX', 'RAX の探索中'], rows: agentRows, rowAnchors: { 0: 'row-checkout' }, anchor: "agent-table" }), jsxRuntimeExports.jsx(Note, { children: "\u5404 20 \u56DE\uFF0E\u63A2\u7D22\u4E2D\u306E\u5024\u306F\u30C6\u30B9\u30C8\u5916\uFF0E\u52D5\u753B\u306F\u30BF\u30B9\u30AF\u306E\u7D39\u4ECB\u3067\uFF0C\u5B9F\u884C\u7D50\u679C\u3067\u306F\u306A\u3044" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u30EC\u30B8\u306E 25% \u306F\uFF0C\u30DE\u30EB\u30C1\u30BF\u30B9\u30AF\u3067\u5B66\u7FD2\u3057\u305F Xiaomi-Robotics-1 \u3068\u540C\u3058" })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid36", w: 530, h: 236, caption: "\u30EC\u30B8\u306E\u30BF\u30B9\u30AF", anchor: "vid-checkout" }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid11", w: 530, h: 236, caption: "\u30DB\u30C1\u30AD\u30B9\u3092\u62FE\u3046\u30BF\u30B9\u30AF", anchor: "vid-stapler" })] }) })),
    },
    {
        id: 's17',
        chapter: '実験',
        sec: 'Sim-to-real',
        title: '実機の G1 にそのまま移せるか',
        msg: '最後までできたのはかご入れだけで，つかんだ後の動作で止まる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.52, gap: 32, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig10", w: 598, h: 420, crop: [0.066, 0.055, 0.93, 0.935], caption: "\u4E0A\u304C\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\uFF0C\u4E0B\u304C\u5B9F\u6A5F", regions: { 'fig-basket': [0.066, 0.53, 0.31, 0.455], 'fig-bin': [0.376, 0.525, 0.32, 0.465], 'fig-drawer': [0.696, 0.54, 0.3, 0.435] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['タスク', 'GR00T N1.7', 'Xiaomi-Robotics-1'], rows: realRows, align: ['left', 'right', 'right'], rowAnchors: { 0: 'row-basket', 1: 'row-bin', 2: 'row-drawer' } }), jsxRuntimeExports.jsx(Note, { children: "\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u306E\u6210\u529F\u7387 \u2192 \u5B9F\u6A5F\u306E\u6210\u529F\u56DE\u6570" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "0% \u306F 2\u301C4 \u56DE\u3060\u3051\u306E\u5024\u306A\u306E\u3067\uFF0C12 \u56DE\u306E\u5931\u6557\u3092\u307E\u3068\u3081\u3066\u8AAD\u3080" })] }) })),
    },
    {
        id: 's18',
        chapter: 'まとめ',
        title: 'まとめ',
        msg: '全身を使う多段階のタスクは，今のポリシーにはまだ難しい',
        steps: 3,
        body: () => (jsxRuntimeExports.jsx(KeyPoints, { columns: 2, stepped: true, points: [
                { title: 'ベンチマーク', text: '50 タスクと 10,000 本のデモ．順番のある段階で進捗を測る', anchor: 'sum-bench' },
                { title: 'マルチタスク学習', text: '全ポリシーで伸びるが，首位の成功率は 32.2%', anchor: 'sum-multi' },
                { title: '止まる場所', text: '物をつかんだ後に，道具を使う所や運ぶ所で止まる', tone: 'accent', anchor: 'sum-stop' },
                { title: '限界', text: '手は開閉だけで，動きは SONIC が出せる範囲に限られる', anchor: 'sum-limit' },
            ] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
