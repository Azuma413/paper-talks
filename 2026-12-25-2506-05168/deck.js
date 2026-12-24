import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const REAL_STEP = { openLoop: 23, asap: 55, as: 80, agOod: 80 };
const ABLATION = { full: 80, noSeq: 71, noTransform: 61, noGrasp: 64, asap: 55 };
const ASSEMBLIES = ['Beam', 'Plumber\nBlock', 'Car', 'Gamepad', 'Cooling\nManifold', 'Duct', 'Stool'];
const SIM_AS = [99.12, 97.46, 70.12, 88.87, 95.02, 96.58, 76.66];
const SIM_AG = [98.83, 81.64, 60.55, 71.48, 89.06, 89.84, 58.59];
const MULTI_AS = [15, 81, 95];
const MULTI_ASAP = [0, 5, 57];

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,Note,PaperFigure,Pipeline,Place,ProjectImage,ProjectVideo,Stack,Stat,Step,Svg,SymbolLegend,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'Fabrica（双腕での多部品組み立て）の解説' };
function Node({ x, y, label }) {
    return (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("circle", { cx: x, cy: y, r: 30, fill: palette.white, stroke: palette.navy, strokeWidth: 3 }), jsxRuntimeExports.jsx("text", { x: x, y: y + 8, textAnchor: "middle", fontSize: 24, fontWeight: 700, fill: palette.ink, children: label })] }));
}
function Insertion({ x, y, angle }) {
    return (jsxRuntimeExports.jsxs("g", { transform: `translate(${x} ${y}) rotate(${angle})`, children: [jsxRuntimeExports.jsx("path", { d: "M -46 8 H -13 V 40 H 13 V 8 H 46 V 56 H -46 Z", fill: palette.fillBlue, stroke: palette.navy, strokeWidth: 3 }), jsxRuntimeExports.jsx("rect", { x: -10, y: -76, width: 20, height: 48, fill: palette.fillAccent, stroke: palette.accent, strokeWidth: 3 }), jsxRuntimeExports.jsx("line", { x1: 0, y1: -24, x2: 0, y2: 0, stroke: palette.accent, strokeWidth: 3 }), jsxRuntimeExports.jsx("path", { d: "M -7 -4 L 0 8 L 7 -4 Z", fill: palette.accent })] }));
}
const BENCH = [
    ['Beam', 5, 86], ['Plumber Block', 5, 242], ['Car', 6, 414], ['Gamepad', 6, 574],
    ['Cooling Manifold', 7, 764], ['Duct', 8, 940], ['Stool', 9, 1099],
];
const slides = [
    {
        id: 's01', kind: 'cover', chapter: '論文解説',
        title: 'Fabrica: 計画と強化学習で多部品を組み立てる双腕ロボット',
        msg: 'CAD データから，順番・把持・フィクスチャ・挿入までを自動化する',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Tian et al., CoRL 2025\uFF08arXiv:2506.05168\uFF09" }),
    },
    {
        id: 's02', chapter: '背景', sec: '問題設定', steps: 1,
        title: '多部品の組み立ては何が難しいか',
        msg: '挿す向きも押さえる場所も，ステップごとに変わる',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 36, align: "center", left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid07", w: 696, h: 460, caption: "\u5B9F\u6A5F\u3067 Stool \u3092\u7D44\u307F\u7ACB\u3066\u308B\u69D8\u5B50\uFF08\u65E9\u9001\u308A\uFF09", anchor: "stool-video" }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 1, points: [
                        { title: '計画', text: '順番・把持・動作を合わせた大きな探索空間', anchor: 'plan' },
                        { title: '制御', text: '位置のずれと，多様な部品形状への対応', anchor: 'control' },
                    ] }) }) })),
    },
    {
        id: 's03', chapter: '背景', sec: '既存研究', steps: 1,
        title: '計画の研究と挿入の研究は分かれていた',
        msg: 'Fabrica は計画と挿入ポリシーを 1 つのシステムにつなぐ',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { fontSize: 24, columns: ['研究の流れ', '得意なこと', '残る課題'], align: ['left', 'left', 'left'], rows: [
                        ['組み立て順の計画', '複雑な部品の順番と経路', '実行時のずれに弱い'],
                        ['挿入の強化学習', '高精度な挿入', '上からの挿入と固定の把持が中心'],
                    ], rowAnchors: { 0: 'row-plan', 1: 'row-rl' } }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(Pipeline, { height: 110, steps: [
                            { label: '計画', sub: '順番・把持・経路' },
                            { label: '座標変換', sub: '横向き → 上から', tone: 'accent', anchor: 'transform' },
                            { label: '挿入ポリシー', sub: '強化学習', tone: 'blue' },
                        ] }) }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u300C\u4E0A\u304B\u3089\u306E\u633F\u5165\u300D\u3068\u3044\u3046\u524D\u63D0\u306F\u6368\u3066\u305A\uFF0C\u554F\u984C\u306E\u307B\u3046\u3092\u524D\u63D0\u306B\u5408\u308F\u305B\u305F" })] })),
    },
    {
        id: 's04', chapter: '手法', sec: '全体像', steps: 1,
        title: 'メッシュから実機の組み立てまでの流れ',
        msg: '移動は計画どおりに動かし，挿入だけをポリシーに任せる',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Pipeline, { height: 120, steps: [
                        { label: '入力', sub: 'メッシュ・機材の設定', anchor: 'input' },
                        { label: '計画', sub: '順番・把持・動作', tone: 'blue', anchor: 'planner' },
                        { label: '学習', sub: '挿入ポリシー', tone: 'accent', anchor: 'learn' },
                        { label: '実機で実行', sub: '計画とポリシーを交互に', anchor: 'real' },
                    ] }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 36, align: "center", left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid03", w: 640, h: 350, caption: "\u8A08\u753B\u3057\u305F\u7D44\u307F\u7ACB\u3066\uFF08\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\uFF0C3 \u7A2E\u985E\u306E\u8155\uFF09" }), right: jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u90E8\u54C1\u306E\u591A\u304F\u306F\u65E2\u5B58\u624B\u6CD5\uFF0E\u65B0\u3057\u3044\u306E\u306F\uFF0C\u5F8C\u6BB5\u306E\u5236\u5FA1\u304C\u5B89\u5B9A\u3059\u308B\u9806\u756A\u3068\u628A\u6301\u3092\u9078\u3076\u6240" }) })] })),
    },
    {
        id: 's05', chapter: '手法', sec: '計画の定式化', steps: 2,
        title: '計画は何を最適化しているか',
        msg: '制約を満たす中で，最も安定する順番・把持・動作を選ぶ',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "obj", size: 30, tex: String.raw `\min_{\phi,\sigma,\pi}\ E\big(\Phi_{i=1}^{n}\, @1\big)\quad \text{s.t.}\quad @2`, terms: [
                        { tex: String.raw `\vec f(\phi_{1:i},\sigma_{i-1:i},\pi_i)`, label: 'ステップ i の良さを並べたベクトル', step: 1 },
                        { tex: String.raw `C_{\mathrm{prec}}\le 0,\ C_{\mathrm{kin}}=0,\ C_{\mathrm{col}}\le 0`, label: '部品の順番・運動学・衝突の制約', step: 2 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: String.raw `\phi`, label: '組む部品と押さえる部品の順番' },
                        { tex: String.raw `\sigma,\ \pi`, label: '各ステップの把持，ロボットの動作' },
                        { tex: String.raw `\Phi,\ E`, label: '全ステップの集約，スカラーへの変換' },
                    ] }), jsxRuntimeExports.jsx(Step, { n: 2, anchor: "stages", children: jsxRuntimeExports.jsx(Pipeline, { height: 90, steps: [
                            { label: '優先関係' }, { label: '把持の絞り込み' }, { label: '順番と把持', tone: 'accent' }, { label: 'フィクスチャ' }, { label: '動作' },
                        ] }) })] })),
    },
    {
        id: 's06', chapter: '手法', sec: '計画 1: 優先関係', steps: 1,
        title: '外せる順から組む順の制約を作る',
        msg: '完成品を分解しながら，先に組むべき部品を割り出す',
        body: () => (jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: jsxRuntimeExports.jsxs(Svg, { w: 1100, h: 446, children: [jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("text", { x: 20, y: 86, fontSize: 22, fontWeight: 700, fill: palette.navy, children: "Tier 1" }), jsxRuntimeExports.jsx("text", { x: 20, y: 236, fontSize: 22, fontWeight: 700, fill: palette.navy, children: "Tier 2" }), jsxRuntimeExports.jsx("text", { x: 20, y: 382, fontSize: 22, fontWeight: 700, fill: palette.navy, children: "Tier 3" })] }), jsxRuntimeExports.jsx("g", { "data-anchor": "tier1", children: [230, 430].map((x, i) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("rect", { x: x - 60, y: 66, width: 120, height: 28, fill: palette.fillAccent, stroke: palette.accent, strokeWidth: 3, transform: `rotate(-25 ${x} 80)` }), jsxRuntimeExports.jsx("text", { x: x + 80, y: 90, fontSize: 22, fill: palette.ink, children: i === 0 ? 'o₁' : 'o₂' })] }, x))) }), jsxRuntimeExports.jsx("g", { "data-anchor": "tier2", children: [230, 430].map((x, i) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("rect", { x: x - 16, y: 180, width: 32, height: 100, fill: palette.fillBlue, stroke: palette.blue, strokeWidth: 3 }), jsxRuntimeExports.jsx("text", { x: x + 30, y: 238, fontSize: 22, fill: palette.ink, children: i === 0 ? 'o₃' : 'o₄' })] }, x))) }), jsxRuntimeExports.jsxs("g", { "data-anchor": "tier3", children: [jsxRuntimeExports.jsx("rect", { x: 150, y: 358, width: 360, height: 34, fill: palette.soft, stroke: palette.navy, strokeWidth: 3 }), jsxRuntimeExports.jsx("text", { x: 526, y: 383, fontSize: 22, fill: palette.ink, children: "o\u2085" })] }), jsxRuntimeExports.jsx(Arrow, { x1: 230, y1: 170, x2: 230, y2: 118, dashed: true, n: 1, color: palette.accent, anchor: "blocked" }), jsxRuntimeExports.jsx(Arrow, { x1: 430, y1: 170, x2: 430, y2: 118, dashed: true, n: 1, color: palette.accent }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, anchor: "graph", children: [jsxRuntimeExports.jsx(Arrow, { x1: 830, y1: 336, x2: 775, y2: 253 }), jsxRuntimeExports.jsx(Arrow, { x1: 860, y1: 336, x2: 915, y2: 253 }), jsxRuntimeExports.jsx(Arrow, { x1: 755, y1: 196, x2: 755, y2: 120, anchor: "edge" }), jsxRuntimeExports.jsx(Arrow, { x1: 935, y1: 196, x2: 935, y2: 120 }), jsxRuntimeExports.jsx(Node, { x: 845, y: 362, label: "5" }), jsxRuntimeExports.jsx(Node, { x: 755, y: 228, label: "3" }), jsxRuntimeExports.jsx(Node, { x: 935, y: 228, label: "4" }), jsxRuntimeExports.jsx(Node, { x: 755, y: 86, label: "1" }), jsxRuntimeExports.jsx(Node, { x: 935, y: 86, label: "2" }), jsxRuntimeExports.jsx("text", { x: 990, y: 150, fontSize: 20, fill: palette.ink, children: "\u77E2\u5370\u306E\u5143\u3092" }), jsxRuntimeExports.jsx("text", { x: 990, y: 178, fontSize: 20, fill: palette.ink, children: "\u5148\u306B\u7D44\u3080" }), jsxRuntimeExports.jsx("text", { x: 845, y: 28, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.navy, children: "\u512A\u5148\u95A2\u4FC2\u30B0\u30E9\u30D5" })] }), jsxRuntimeExports.jsx("text", { x: 330, y: 28, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.navy, children: "\u4E0A\u304B\u3089\u9806\u306B\u5916\u3059" }), jsxRuntimeExports.jsx("text", { x: 20, y: 438, fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09\uFF0E\u8AD6\u6587 Sec. 3.1 \u306E\u56F3\u3092\u3082\u3068\u306B\u4F5C\u6210" })] }) })),
    },
    {
        id: 's07', chapter: '手法', sec: '計画 2: 把持の絞り込み', steps: 1,
        title: '使える把持の組だけを先に残す',
        msg: '衝突の計算を先に済ませ，後の探索で使い回す',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.67, gap: 28, align: "center", left: jsxRuntimeExports.jsx(ProjectImage, { id: "img03", w: 780, h: 480, caption: "\u4E21\u8155\u306E\u628A\u6301\u3092\u7D5E\u308A\u8FBC\u3080\u6D41\u308C", anchor: "filter-fig" }), right: jsxRuntimeExports.jsx(Bullets, { size: 24, gap: 22, items: [
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u633F\u3059\u8155" }), ": \u90E8\u54C1\u3092\u5916\u3059\u7D4C\u8DEF\u3067\u885D\u7A81\u3092\u8ABF\u3079\u308B"] }), anchor: 'assemble' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u62BC\u3055\u3048\u308B\u8155" }), ": \u4ED6\u306E\u90E8\u54C1\u3092\u5916\u3059\u9593\u306E\u885D\u7A81\u3092\u8A18\u9332\u3059\u308B"] }), anchor: 'hold' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u4E21\u8155\u306E\u7D44" }), ": \u8155\u3069\u3046\u3057\u304C\u885D\u7A81\u3059\u308B\u7D44\u3092\u9664\u304F"] }), n: 1, anchor: 'pair' },
                ] }) })),
    },
    {
        id: 's08', chapter: '手法', sec: '計画 3: 順番と把持', steps: 1,
        title: '順番と把持を 1 つの木で同時に選ぶ',
        msg: '累積スコアが最もよい列を動的計画法で求める',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.45, gap: 32, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "figu3", w: 516, h: 490, crop: [0.21, 0.22, 0.47, 0.56], caption: "\u7DD1\u304C\u9078\u3070\u308C\u305F\u5217", align: "center", regions: { assemble: [0.36, 0.235, 0.31, 0.08], hold: [0.36, 0.395, 0.31, 0.08], best: [0.45, 0.24, 0.21, 0.5] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['評価', '内容', '向き'], align: ['left', 'left', 'center'], rows: [
                            ['f₁', '支えになる部品を押さえた数', '多く'],
                            ['f₂', '押さえる把持の切り替え', '少なく'],
                            ['f₃', '挿す把持にかかるトルク', '小さく'],
                            ['f₄', '押さえる把持の接触の広さ', '広く'],
                        ], rowAnchors: { 0: 'f1', 1: 'f2', 2: 'f3', 3: 'f4' } }), jsxRuntimeExports.jsx(Note, { n: 1, anchor: "runtime", children: "f\u2081 \u304B\u3089\u9806\u306B\u512A\u5148\uFF0E\u8A08\u753B\u5168\u4F53\u306F 1 \u88FD\u54C1\u3042\u305F\u308A 173\u301C593 \u79D2" })] }) })),
    },
    {
        id: 's09', chapter: '手法', sec: '計画 4: フィクスチャ', steps: 1,
        title: '把持に合わせて部品置き場も自動で設計する',
        msg: '真上からつかめば，持ち替えずにそのまま組み付けられる',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig3", w: 1184, h: 215, crop: [0, 0.53, 1, 0.47], caption: "\u81EA\u52D5\u751F\u6210\u3055\u308C\u305F\u30D5\u30A3\u30AF\u30B9\u30C1\u30E3\uFF08\u7070\u8272\u306E\u53F0\uFF09", anchor: "fixtures" }), jsxRuntimeExports.jsx(Pipeline, { height: 120, steps: [
                        { label: '計画した把持', sub: '組み付け時の向き' },
                        { label: '部品を回す', sub: '真上からつかむ向き', tone: 'blue', anchor: 'rotate' },
                        { label: '平面に詰める', sub: '面積を小さく', anchor: 'pack' },
                        { label: '型を掘る', sub: '部品形状のくぼみ' },
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u30AB\u30E1\u30E9\u306A\u3057\u3067\u52D5\u3051\u308B\u306E\u306F\uFF0C\u30D5\u30A3\u30AF\u30B9\u30C1\u30E3\u304C\u90E8\u54C1\u306E\u4F4D\u7F6E\u3092\u6C7A\u3081\u3066\u3044\u308B\u304B\u3089" })] })),
    },
    {
        id: 's10', chapter: '手法', sec: '学習 1: 座標変換', steps: 2,
        title: 'どの向きの挿入も上からの挿入に直す',
        msg: '挿入経路を基準にした座標では，学ぶ動きが 1 種類になる',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.48, gap: 36, left: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsxs(Svg, { w: 550, h: 400, children: [jsxRuntimeExports.jsx("text", { x: 100, y: 26, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.navy, children: "\u30EF\u30FC\u30EB\u30C9\u5EA7\u6A19" }), jsxRuntimeExports.jsx("text", { x: 440, y: 26, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.navy, children: "\u7D4C\u8DEF\u57FA\u6E96\u306E\u5EA7\u6A19" }), jsxRuntimeExports.jsxs("g", { "data-anchor": "world", children: [jsxRuntimeExports.jsx(Insertion, { x: 95, y: 110, angle: 90 }), jsxRuntimeExports.jsx(Insertion, { x: 105, y: 225, angle: -90 }), jsxRuntimeExports.jsx(Insertion, { x: 115, y: 328, angle: -40 })] }), jsxRuntimeExports.jsx(Arrow, { x1: 215, y1: 215, x2: 340, y2: 215 }), jsxRuntimeExports.jsx("text", { x: 275, y: 198, textAnchor: "middle", fontSize: 24, fontWeight: 700, fill: palette.ink, children: "T" }), jsxRuntimeExports.jsx("g", { "data-anchor": "task", children: jsxRuntimeExports.jsx(Insertion, { x: 440, y: 220, angle: 0 }) })] }), jsxRuntimeExports.jsx(Note, { children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Equation, { n: 1, size: 28, anchor: "eq-origin", label: "\u633F\u3059\u524D\u306E\u4F4D\u7F6E\u3092\u539F\u70B9\u306B\u7F6E\u304F", tex: String.raw `\mathbf T(p_d)=(0,0,0)` }), jsxRuntimeExports.jsx(Equation, { n: 1, size: 26, anchor: "eq-down", label: "\u7D44\u307F\u4ED8\u3051\u4F4D\u7F6E\u306F\uFF0C\u5FC5\u305A\u771F\u4E0B\u306B\u6765\u308B", tex: String.raw `\mathbf T(p_d)-\mathbf T(p_a)=(0,0,\lVert p_d-p_a\rVert)` }), jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u89B3\u6E2C: \u5909\u63DB\u5F8C\u306E\u90E8\u54C1\u306E", jsxRuntimeExports.jsx(Em, { children: "\u4F4D\u7F6E" })] }), n: 2, anchor: 'obs' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u884C\u52D5: \u4F4D\u7F6E\u306E", jsxRuntimeExports.jsx(Em, { children: "\u5909\u5316\u91CF" }), "\uFF08\u5411\u304D\u306F\u542B\u3081\u306A\u3044\uFF09"] }), n: 2, anchor: 'act' },
                        ] })] }) })),
    },
    {
        id: 's11', chapter: '手法', sec: '学習 2: 行動と報酬', steps: 3,
        title: '計画があるから学習は簡単にできる',
        msg: 'ポリシーは補正だけを学び，報酬はゴールまでの距離だけ',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 2, stepped: true, points: [
                        { title: '残差行動', text: '計画した動き ＋ ポリシーの補正', anchor: 'residual' },
                        { title: '報酬', text: 'ゴール位置までの L2 距離の符号を反転', anchor: 'reward' },
                    ] }), jsxRuntimeExports.jsx(Pipeline, { height: 96, steps: [
                        { label: '観測', sub: '部品の位置' },
                        { label: 'ポリシーの補正', tone: 'accent' },
                        { label: '計画した動きに足す', tone: 'blue' },
                        { label: '行動', sub: '位置の変化量' },
                    ] }), jsxRuntimeExports.jsx(Step, { n: 2, children: jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "plai", tex: String.raw `s^d_{t+1} = @1 \oplus @2`, terms: [
                            { tex: String.raw `s^d_t`, label: '前回の目標の状態（実測の状態ではない）', step: 2 },
                            { tex: String.raw `\Pi(o_t)`, label: '観測からポリシーが出す行動', step: 3 },
                        ] }) }), jsxRuntimeExports.jsx(Note, { n: 2, label: "PLAI", children: "\u5B9F\u6A5F\u3067\u4F7F\u3046\u884C\u52D5\u306E\u7A4D\u307F\u4E0A\u3052\u65B9\uFF0E\u2295 \u306F\u72B6\u614B\u306B\u884C\u52D5\u3092\u8DB3\u3059\u64CD\u4F5C" })] })),
    },
    {
        id: 's12', chapter: '実験', sec: '設定', steps: 1,
        title: '7 種類の製品を実機で組み立てる',
        msg: '部品は 5〜9 個．上からの挿入と横からの挿入を含む',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs("div", { style: { position: 'relative', height: 372, width: 1184 }, children: [BENCH.map(([name, parts, cx]) => (jsxRuntimeExports.jsx(Place, { x: cx - 85, y: 0, w: 170, children: jsxRuntimeExports.jsxs("div", { style: { textAlign: 'center', fontSize: 20, lineHeight: 1.3 }, children: [jsxRuntimeExports.jsx("b", { children: name }), jsxRuntimeExports.jsx("br", {}), parts, " \u90E8\u54C1"] }) }, name))), jsxRuntimeExports.jsx(Place, { x: 0, y: 60, children: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig3", w: 1184, h: 310, crop: [0, 0.08, 1, 0.92], anchor: "bench" }) })] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u96E3\u3057\u3055\u3092\u5DE6\u53F3\u3059\u308B\u300C\u306F\u3081\u5408\u3044\u306E\u9699\u9593\u300D\u306E\u6570\u5024\u306F\uFF0C\u8AD6\u6587\u306B\u66F8\u304B\u308C\u3066\u3044\u306A\u3044" })] })),
    },
    {
        id: 's13', chapter: '実験', sec: '実機: ステップ成功率', steps: 1,
        title: '挿入ステップの 80% に実機で成功した',
        msg: '計画をなぞるだけの開ループは 23% にとどまる',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.56, gap: 36, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 650, h: 480, title: "\u4ECB\u5165\u306A\u3057\u3067\u6210\u529F\u3057\u305F\u30B9\u30C6\u30C3\u30D7\uFF08\u5B9F\u6A5F\uFF09", unit: "%", yMax: 100, categories: ['開ループ', 'ASAP\n（改変版）', 'Fabrica\nAG', 'Fabrica\nAS'], series: [{ name: '成功率', values: [REAL_STEP.openLoop, REAL_STEP.asap, REAL_STEP.agOod, REAL_STEP.as] }], highlight: ['Fabrica\nAG', 'Fabrica\nAS'], anchors: { '開ループ': 'bar-open', 'Fabrica\nAG': 'bar-ag', 'Fabrica\nAS': 'bar-as' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "AS" }), ": \u88FD\u54C1\u3054\u3068\u306E\u5C02\u7528\u30DD\u30EA\u30B7\u30FC"] }), anchor: 'def-as' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "AG" }), ": \u307B\u304B\u306E 6 \u88FD\u54C1\u3067\u5B66\u7FD2\u3057\u305F\u6C4E\u7528\u30DD\u30EA\u30B7\u30FC"] }), anchor: 'def-ag' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u6311\u6226 1 \u56DE\u3069\u3046\u3057\u306A\u3089\uFF0C\u958B\u30EB\u30FC\u30D7 23% \u5BFE AS \u7D04 57%\uFF087 \u88FD\u54C1\u306E\u5E73\u5747\uFF09" })] }) })),
    },
    {
        id: 's14', chapter: '実験', sec: '汎用ポリシー', steps: 2,
        title: '学習に使っていない製品でも挿せるか',
        msg: '実機では，未知の製品でも専用ポリシーと並んだ',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.63, gap: 32, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 734, h: 480, title: "\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u306E\u6210\u529F\u30B9\u30C6\u30C3\u30D7\uFF08%\uFF0CAG \u306F\u5168\u88FD\u54C1\u3067\u5B66\u7FD2\uFF09", yMax: 100, decimals: 0, categories: ASSEMBLIES, anchor: "sim-chart", series: [{ name: 'AS（専用）', values: SIM_AS }, { name: 'AG（汎用）', values: SIM_AG }] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Stat, { n: 1, value: "80% = 80%", label: "\u5B9F\u6A5F: AS \u3068 AG \u306E\u6210\u529F\u7387", sub: "AG \u306F\u8A55\u4FA1\u3059\u308B\u88FD\u54C1\u3092\u5B66\u7FD2\u304B\u3089\u9664\u5916", tone: "accent", anchor: "real-tie" }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u5F62\u3092\u898B\u5206\u3051\u305A\uFF0C\u3069\u306E\u5F62\u306B\u3082\u52B9\u304F\u5BC4\u305B\u65B9\u3092\u899A\u3048\u305F\u3068\u898B\u308B" })] }) })),
    },
    {
        id: 's15', chapter: '実験', sec: 'アブレーション', steps: 2,
        title: '計画と座標変換はどれだけ効いたか',
        msg: '順番・把持・座標変換のどれを外しても成功率が下がる',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.56, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 650, h: 480, horizontal: true, title: "\u5B9F\u6A5F\u306E\u6210\u529F\u30B9\u30C6\u30C3\u30D7\uFF08\u5168\u88FD\u54C1\u306E\u5E73\u5747\uFF09", unit: "%", yMax: 100, categories: ['Fabrica AS', '順番の最適化なし', '把持の最適化なし', '座標変換なし', 'ASAP（改変版）'], series: [{ name: '成功率', values: [ABLATION.full, ABLATION.noSeq, ABLATION.noGrasp, ABLATION.noTransform, ABLATION.asap] }], highlight: "Fabrica AS", anchors: { '順番の最適化なし': 'bar-seq', '把持の最適化なし': 'bar-grasp', '座標変換なし': 'bar-transform', 'ASAP（改変版）': 'bar-asap' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "ASAP \u306F\u300C\u9806\u756A\u3082\u628A\u6301\u3082\u6700\u9069\u5316\u306A\u3057\u300D\u306E\u6761\u4EF6\u3068\u3057\u3066\u8AAD\u3081\u308B" }), jsxRuntimeExports.jsx(Table, { n: 2, fontSize: 24, columns: ['座標変換', 'あり', 'なし'], rows: [['Car', '80%', '20%'], ['Stool', '92%', '92%']], rowAnchors: { 0: 'row-car', 1: 'row-stool' } })] }) })),
    },
    {
        id: 's16', chapter: '実験', sec: '実機: 完走率', steps: 1,
        title: '最後まで組み上げられたのは何割か',
        msg: '介入なしでは 15%，1 回の介入で 81% まで上がる',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 32, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 696, h: 480, title: "\u4ECB\u5165\u306E\u56DE\u6570\u3068\u5B8C\u8D70\u7387\uFF08\u5B9F\u6A5F\uFF0C\u5168\u88FD\u54C1\u306E\u5E73\u5747\uFF09", unit: "%", yMax: 100, categories: ['介入 0 回', '介入 1 回', '介入 2 回'], anchors: { '介入 0 回': 'int0', '介入 1 回': 'int1', '介入 2 回': 'int2' }, series: [{ name: 'ASAP（改変版）', values: MULTI_ASAP }, { name: 'Fabrica AS', values: MULTI_AS }] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['Beam（AS）', '結果'], align: ['left', 'right'], rows: [['失敗したステップ', '3 / 12'], ['介入 0 回で完走', '0 / 3'], ['介入 1 回で完走', '3 / 3']], rowAnchors: { 0: 'beam-fail', 1: 'beam-0', 2: 'beam-1' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "Beam \u306F\uFF0C\u6BCE\u56DE\u3061\u3087\u3046\u3069 1 \u30B9\u30C6\u30C3\u30D7\u3067\u5931\u6557\u3057\u305F" })] }) })),
    },
    {
        id: 's17', chapter: '考察', sec: '失敗の分析', steps: 1,
        title: '実機ではどこで失敗するのか',
        msg: '実機のずれは，学習で想定した 3 mm より大きくなりうる',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.4, gap: 36, align: "center", left: jsxRuntimeExports.jsx(PaperFigure, { fig: "figu4", w: 460, h: 490, caption: "\u4EE3\u8868\u7684\u306A\u5931\u6557\u4F8B", regions: { 'fail-a': [0, 0, 0.5, 0.5], 'fail-b': [0.5, 0, 0.5, 0.5], 'fail-c': [0, 0.5, 0.5, 0.5], 'fail-d': [0.5, 0.5, 0.5, 0.5] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 26, children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            'a: 小さい部品が指の間で滑る',
                            'b: 組むほど誤差がたまる',
                            'c: 押さえる手が部品の邪魔をする',
                            'd: 固定されていない部品がずれる',
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u62BC\u3055\u3048\u308B\u624B\u3082\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u306B\u5165\u308C\u3066\u5B66\u7FD2\u3057\u76F4\u305B\u3070\uFF0Cc \u306E\u5F71\u97FF\u3092\u5207\u308A\u5206\u3051\u3089\u308C\u308B" })] }) })),
    },
    {
        id: 's18', chapter: 'まとめ', sec: '要点',
        title: 'Fabrica から持ち帰る 3 点',
        msg: '計画で問題を簡単にしてから，挿入だけを学習する',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                        { title: '計画', text: '順番・把持・フィクスチャを，制御が安定するように決める', anchor: 'sum-plan' },
                        { title: '学習', text: '座標変換と残差行動で，1 つのポリシーを多くの部品に使う', anchor: 'sum-learn' },
                        { title: '結果', text: 'ステップ成功率 80%，介入なしの完走は 15%', tone: 'accent', anchor: 'sum-result' },
                    ] }), jsxRuntimeExports.jsx(PaperFigure, { fig: "img1", w: 1184, h: 270, crop: [0, 0, 1, 0.335], caption: "Stool \u306E\u7D44\u307F\u7ACB\u3066\uFF08\u5B9F\u6A5F\uFF09", align: "center" })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
