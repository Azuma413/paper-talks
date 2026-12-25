import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const METHODS = ['PHC', 'GMR', 'VideoMimic', 'OmniRetarget'];
const OBJ = {
    penetrationDuration: [0.68, 0.83, 0.6, 0.0],
    penetrationDepthCm: ['5.11', '8.50', '7.48', '1.34'],
    contact: ['0.96', '0.99', '0.77', '0.96'],
};
const SUCCESS = [
    { name: 'PHC', values: [71.28, 52.63] },
    { name: 'GMR', values: [50.83, 78.94] },
    { name: 'VideoMimic', values: [3.85, 51.75] },
    { name: 'OmniRetarget', values: [82.2, 94.73] },
];
const AUG = { full: '79.1%', nominal: '82.2%' };

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,Note,PaperFigure,ProjectVideo,Row,Stack,Stat,Step,Svg,SvgBox,SymbolLegend,Table,Tex,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'OmniRetarget の解説' };
function LaplacianSketch() {
    const box = [[250, 90], [370, 90], [250, 210], [370, 210]];
    const mean = [310, 150];
    const near = [170, 150];
    const far = [50, 290];
    return (jsxRuntimeExports.jsxs(Svg, { w: 520, h: 350, children: [jsxRuntimeExports.jsx("rect", { x: 250, y: 90, width: 120, height: 120, fill: palette.soft, stroke: palette.line, strokeWidth: 2 }), box.map(([x, y], i) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("line", { x1: near[0], y1: near[1], x2: x, y2: y, stroke: palette.line, strokeWidth: 2 }), jsxRuntimeExports.jsx("circle", { cx: x, cy: y, r: 9, fill: palette.green })] }, i))), jsxRuntimeExports.jsx("text", { x: 310, y: 62, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u96A3\u306E\u70B9\uFF08\u7BB1\u306E\u8868\u9762\uFF09" }), jsxRuntimeExports.jsx("circle", { cx: near[0], cy: near[1], r: 12, fill: palette.blue }), jsxRuntimeExports.jsx("text", { x: 150, y: 122, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u624B\u306E\u70B9" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, fx: "fade", anchor: "lap-arrow", children: [jsxRuntimeExports.jsx(Arrow, { x1: mean[0], y1: mean[1], x2: near[0] + 18, y2: near[1], color: palette.accentMark, width: 5 }), jsxRuntimeExports.jsx("circle", { cx: mean[0], cy: mean[1], r: 8, fill: palette.accentMark }), jsxRuntimeExports.jsx("text", { x: 330, y: 156, fontSize: 20, fill: palette.accent, children: "\u5E73\u5747" })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, fx: "fade", anchor: "lap-far", children: [jsxRuntimeExports.jsx(Arrow, { x1: mean[0], y1: mean[1], x2: far[0] + 16, y2: far[1] - 9, color: palette.red, width: 4, dashed: true }), jsxRuntimeExports.jsx("circle", { cx: far[0], cy: far[1], r: 12, fill: "none", stroke: palette.blue, strokeWidth: 4 }), jsxRuntimeExports.jsx("text", { x: 80, y: 318, fontSize: 20, fill: palette.ink, children: "\u624B\u3060\u3051\u96E2\u308C\u308B\u3068\uFF0C\u305A\u308C\u304C\u5927\u304D\u304F\u5909\u308F\u308B" })] })] }));
}
function AugSketch() {
    const Person = ({ x, y, r }) => (jsxRuntimeExports.jsxs("g", { transform: `translate(${x} ${y}) rotate(${r})`, children: [jsxRuntimeExports.jsx("ellipse", { cx: -22, cy: 0, rx: 10, ry: 20, fill: palette.navy }), jsxRuntimeExports.jsx("ellipse", { cx: 22, cy: 0, rx: 10, ry: 20, fill: palette.navy }), jsxRuntimeExports.jsx("ellipse", { cx: 0, cy: 0, rx: 42, ry: 13, fill: palette.fillBlue, stroke: palette.blue, strokeWidth: 3 })] }));
    return (jsxRuntimeExports.jsxs(Svg, { w: 520, h: 370, children: [jsxRuntimeExports.jsxs("g", { "data-anchor": "aug-rigid", children: [jsxRuntimeExports.jsx("text", { x: 10, y: 26, fontSize: 20, fontWeight: 700, fill: palette.ink, children: "\u7BB1\u306B\u5408\u308F\u305B\u308B\u3060\u3051: \u8DB3\u3054\u3068\u56DE\u308A\u8FBC\u3080" }), jsxRuntimeExports.jsx("rect", { x: 90, y: 50, width: 60, height: 60, fill: "none", stroke: palette.line, strokeWidth: 3, strokeDasharray: "7 6" }), jsxRuntimeExports.jsxs("g", { transform: "rotate(35 330 80)", children: [jsxRuntimeExports.jsx("rect", { x: 300, y: 50, width: 60, height: 60, fill: palette.fillAccent, stroke: palette.accentMark, strokeWidth: 3 }), jsxRuntimeExports.jsx(Person, { x: 330, y: 142, r: 0 })] }), jsxRuntimeExports.jsx(Person, { x: 120, y: 142, r: 0 }), jsxRuntimeExports.jsx(Arrow, { x1: 175, y1: 100, x2: 250, y2: 100 })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, fx: "fade", anchor: "aug-fixed", children: [jsxRuntimeExports.jsx("text", { x: 10, y: 218, fontSize: 20, fontWeight: 700, fill: palette.accent, children: "\u4E0B\u534A\u8EAB\u3092\u5BC4\u305B\u308B: \u8DB3\u306F\u305D\u306E\u307E\u307E\uFF0C\u8155\u304C\u4F38\u3073\u308B" }), jsxRuntimeExports.jsx("rect", { x: 90, y: 240, width: 60, height: 60, fill: "none", stroke: palette.line, strokeWidth: 3, strokeDasharray: "7 6" }), jsxRuntimeExports.jsx(Person, { x: 120, y: 335, r: 0 }), jsxRuntimeExports.jsx(Arrow, { x1: 175, y1: 290, x2: 250, y2: 290 }), jsxRuntimeExports.jsx("g", { transform: "rotate(35 380 268)", children: jsxRuntimeExports.jsx("rect", { x: 350, y: 238, width: 60, height: 60, fill: palette.fillAccent, stroke: palette.accentMark, strokeWidth: 3 }) }), jsxRuntimeExports.jsx("line", { x1: 292, y1: 330, x2: 344, y2: 280, stroke: palette.blue, strokeWidth: 6 }), jsxRuntimeExports.jsx("line", { x1: 368, y1: 330, x2: 404, y2: 302, stroke: palette.blue, strokeWidth: 6 }), jsxRuntimeExports.jsx(Person, { x: 330, y: 335, r: 0 })] })] }));
}
const slides = [
    {
        id: 's01', kind: 'cover', chapter: '論文解説',
        title: 'OmniRetarget: 人の動きを接触ごとヒューマノイドに移す',
        msg: '物や地形との位置関係を保つリターゲティングとデータ拡張',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Lujie Yang \u307B\u304B\uFF08arXiv:2509.26633v3\uFF0CICRA 2026 \u53D7\u8CDE\u8AD6\u6587\uFF09" }),
    },
    {
        id: 's02', chapter: '導入', sec: '実機の動作',
        title: '人の動きから 30 秒の動作を学ぶ',
        msg: '椅子を運び，踏み台にして登り，飛び降りて転がる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.63, gap: 32, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid01", w: 720, h: 470, caption: "\u5B9F\u6A5F\u306E Unitree G1 \u306B\u3088\u308B\u4E00\u7D9A\u304D\u306E\u52D5\u4F5C", anchor: "demo" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Stat, { value: "\u7D04 30 \u79D2", label: "\u4E00\u7D9A\u304D\u306E\u52D5\u4F5C\u306E\u9577\u3055", anchor: "len" }), jsxRuntimeExports.jsx(Stat, { value: "4.6 kg", label: "\u904B\u3076\u6905\u5B50\u306E\u91CD\u3055" }), jsxRuntimeExports.jsx(Callout, { n: 1, title: "\u30DD\u30EA\u30B7\u30FC\u306E\u5165\u529B", anchor: "input", children: "\u56FA\u6709\u53D7\u5BB9\u611F\u899A\u3068\u30EA\u30D5\u30A1\u30EC\u30F3\u30B9\u306E\u52D5\u304D\u3060\u3051" })] }) })),
    },
    {
        id: 's03', chapter: '背景', sec: 'リターゲティング',
        title: '体格の差がリファレンスを崩す',
        msg: 'キーポイントを合わせるだけでは，手が箱にめり込み，足が滑る',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.53, gap: 36, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig6", w: 620, h: 490, caption: "\u540C\u3058\u5834\u9762\u306E\u30EA\u30BF\u30FC\u30B2\u30C6\u30A3\u30F3\u30B0\u7D50\u679C", regions: { phc: [0, 0, 0.5, 0.5], gmr: [0.5, 0, 0.5, 0.5], videomimic: [0, 0.5, 0.5, 0.5], ours: [0.5, 0.5, 0.5, 0.5] } }), right: jsxRuntimeExports.jsx(Bullets, { size: 24, gap: 22, items: [
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u30A8\u30F3\u30DC\u30C7\u30A3\u30E1\u30F3\u30C8\u30AE\u30E3\u30C3\u30D7" }), ": \u4EBA\u3068\u30ED\u30DC\u30C3\u30C8\u306F\u4F53\u578B\u3082\u95A2\u7BC0\u306E\u81EA\u7531\u5EA6\u3082\u9055\u3046"] }), anchor: 'gap' },
                    { text: jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "\u7269\u4F53\u3068\u306E\u95A2\u4FC2\u304C\u5D29\u308C\u308B: \u624B\u306E\u3081\u308A\u8FBC\u307F\uFF0C\u624B\u304C\u96E2\u308C\u308B" }), n: 1, anchor: 'artifact' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u30D5\u30C3\u30C8\u30B9\u30B1\u30FC\u30C6\u30A3\u30F3\u30B0" }), ": \u63A5\u5730\u3057\u3066\u3044\u308B\u306F\u305A\u306E\u8DB3\u304C\u6ED1\u308B"] }), n: 2, anchor: 'skate' },
                ] }) })),
    },
    {
        id: 's04', chapter: '背景', sec: '位置づけ',
        title: 'リファレンスの粗さをどこで直すか',
        msg: '報酬で補うのではなく，リファレンスを作る段階で直す',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 300, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 24, fontSize: 22, fontWeight: 700, fill: palette.ink, children: "\u3053\u308C\u307E\u3067" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 40, w: 240, h: 84, label: "\u4EBA\u306E\u52D5\u304D" }), jsxRuntimeExports.jsx(Arrow, { x1: 250, y1: 82, x2: 320, y2: 82 }), jsxRuntimeExports.jsx(SvgBox, { x: 330, y: 40, w: 340, h: 84, label: "\u7C97\u3044\u30EA\u30D5\u30A1\u30EC\u30F3\u30B9", sub: "\u3081\u308A\u8FBC\u307F\u30FB\u6ED1\u308A\u304C\u6B8B\u308B" }), jsxRuntimeExports.jsx(Arrow, { x1: 680, y1: 82, x2: 750, y2: 82 }), jsxRuntimeExports.jsx(SvgBox, { x: 760, y: 40, w: 420, h: 84, label: "\u624B\u4F5C\u696D\u306E\u4FEE\u6B63\uFF0C\u5831\u916C\u306E\u8FFD\u52A0", sub: "\u63A5\u89E6\u30FB\u6ED1\u308A\u30FB\u6EDE\u7A7A\u6642\u9593\u306E\u6B63\u5247\u5316", anchor: "old-fix" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 184, fontSize: 22, fontWeight: 700, fill: palette.accent, children: "OmniRetarget" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 200, w: 240, h: 84, label: "\u4EBA\u306E\u52D5\u304D" }), jsxRuntimeExports.jsx(Arrow, { x1: 250, y1: 242, x2: 320, y2: 242 }), jsxRuntimeExports.jsx(SvgBox, { x: 330, y: 200, w: 340, h: 84, label: "\u63A5\u89E6\u3092\u4FDD\u3064\u6700\u9069\u5316", sub: "\u3053\u3053\u3067\u7C97\u3055\u3092\u53D6\u308A\u9664\u304F", tone: "accent", anchor: "new-fix" }), jsxRuntimeExports.jsx(Arrow, { x1: 680, y1: 242, x2: 750, y2: 242 }), jsxRuntimeExports.jsx(SvgBox, { x: 760, y: 200, w: 420, h: 84, label: "\u6700\u5C0F\u9650\u306E\u5831\u916C\u3067\u5B66\u7FD2", tone: "blue" })] })] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "position", children: "\u300C\u304D\u308C\u3044\u306A\u30EA\u30D5\u30A1\u30EC\u30F3\u30B9\u3068\u6700\u5C0F\u9650\u306E\u5831\u916C\u300D\u3092\uFF0C\u7269\u3084\u5730\u5F62\u306B\u89E6\u308B\u52D5\u304D\u307E\u3067\u5E83\u3052\u305F\u8AD6\u6587" })] })),
    },
    {
        id: 's05', chapter: '手法', sec: '全体像',
        title: 'OmniRetarget の全体像',
        msg: '前段の最適化でリファレンスを作り，後段の強化学習で追わせる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(PaperFigure, { fig: "fig1", w: 1090, h: 455, align: "center", caption: "\u5DE6\u306E 3 \u3064\u304C\u30EA\u30D5\u30A1\u30EC\u30F3\u30B9\u306E\u751F\u6210\uFF0C\u53F3\u306E 2 \u3064\u304C\u5B66\u7FD2\u3068\u5B9F\u6A5F", reveal: [{ n: 1, r: [0.392, 0, 0.608, 1] }], regions: { human: [0, 0, 0.147, 1], mesh: [0.152, 0, 0.237, 1], aug: [0.393, 0, 0.24, 1], rl: [0.638, 0, 0.195, 1], real: [0.838, 0, 0.162, 1] } })),
    },
    {
        id: 's06', chapter: '手法', sec: 'インタラクションメッシュ',
        title: '体と物の位置関係をどう表すか',
        msg: '体，物，地形の点をつなぎ，1 つのメッシュとして扱う',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.47, gap: 36, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig8", w: 540, h: 490, caption: "\u30ED\u30DC\u30C3\u30C8\u5074\uFF08\u5DE6\uFF09\u3068\u4EBA\u5074\uFF08\u53F3\uFF09\u306E\u30E1\u30C3\u30B7\u30E5", regions: { 'robot-mesh': [0.03, 0.2, 0.48, 0.78], 'human-mesh': [0.49, 0.01, 0.5, 0.98], 'box-points': [0.04, 0.37, 0.24, 0.29] } }), right: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "\u9752: \u4F53\u306E\u30AD\u30FC\u30DD\u30A4\u30F3\u30C8\uFF0C\u7DD1: \u7BB1\u306E\u8868\u9762\u306E\u70B9" }), anchor: 'points' },
                            { text: jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "\u30C9\u30ED\u30CD\u30FC\u56DB\u9762\u4F53\u5206\u5272\u3067\u70B9\u3069\u3046\u3057\u3092\u3064\u306A\u3050" }), anchor: 'delaunay' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u7269\u3068\u5730\u5F62\u306E\u8868\u9762\u306F\uFF0C\u4F53\u3088\u308A", jsxRuntimeExports.jsx(Em, { children: "\u5BC6\u306B" }), "\u70B9\u3092\u53D6\u308B"] }), anchor: 'dense' },
                        ] }), jsxRuntimeExports.jsx(Table, { n: 1, anchor: "imma", fontSize: 22, columns: ['メッシュなどで扱うもの', 'IMMA', '本手法'], align: ['left', 'center', 'center'], rows: [['体の部位どうしの関係', '✓', '✓'], ['物・地形との関係', '✗', '✓'], ['関節角度・速度の制約', '✗', '✓']] })] }) })),
    },
    {
        id: 's07', chapter: '手法', sec: 'ラプラシアン座標',
        title: 'メッシュの形をラプラシアン座標で測る',
        msg: '各点を「隣の点の平均からのずれ」で表す',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.46, gap: 36, left: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(LaplacianSketch, {}), jsxRuntimeExports.jsx(Note, { children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Equation, { n: 1, size: 30, anchor: "lap-eq", label: "\u70B9 i \u306E\u30E9\u30D7\u30E9\u30B7\u30A2\u30F3\u5EA7\u6A19\uFF08\u5F0F 1\uFF09", tex: String.raw `L(p_{t,i})=\htmlData{anchor=lap-p}{p_{t,i}}-\htmlData{anchor=lap-mean}{\sum_{j\in\mathcal{N}(i)}w_{ij}\,p_{t,j}}` }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(SymbolLegend, { items: [
                                { tex: String.raw `p_{t,i}`, label: 'フレーム t での点 i の位置' },
                                { tex: String.raw `\mathcal{N}(i)`, label: '点 i とつながる隣の点' },
                                { tex: String.raw `w_{ij}`, label: jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "\u91CD\u307F\uFF0E\u4E00\u5F8B\u306B 1 / \u96A3\u306E\u70B9\u306E\u6570" }) },
                            ] }) })] }) })),
    },
    {
        id: 's08', chapter: '手法', sec: '目的関数',
        title: 'ロボットの姿勢を決める目的関数',
        msg: 'メッシュの変形と，前のフレームからの急な変化を小さくする',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "obj", size: 32, tex: String.raw `q_t^\star=\arg\min_{q_t}\; @1 + @2`, terms: [
                        { tex: String.raw `\sum_i\lVert L(p^{\mathrm{source}}_{t,i})-L(p^{\mathrm{target}}_{t,i}(q_t))\rVert^2`, label: '変形エネルギー: 人側とロボット側でメッシュの形をそろえる', step: 1 },
                        { tex: String.raw `\lVert q_t-q_{t-1}\rVert_Q^2`, label: '時間方向の滑らかさ: 前のフレームの姿勢から離れすぎない', step: 2 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: 'q_t', label: '胴体の位置と向き，全関節の角度' },
                        { tex: String.raw `p^{\mathrm{source}},\,p^{\mathrm{target}}`, label: '人側の点，ロボット側の点（物と地形の点も含む）' },
                        { tex: 'Q', label: '滑らかさの重み行列' },
                    ] })] })),
    },
    {
        id: 's09', chapter: '手法', sec: 'ハード制約',
        title: 'ありえない動きをハード制約で禁じる',
        msg: 'ペナルティで減らすのではなく，満たすべき条件として課す',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { fontSize: 24, columns: ['防ぎたいこと', '制約', '意味'], align: ['left', 'left', 'left'], rowAnchors: { 0: 'c-col', 1: 'c-joint', 2: 'c-vel', 3: 'c-foot' }, rows: [
                        ['めり込み', jsxRuntimeExports.jsx(Tex, { children: String.raw `\phi_j(q_t)\ge 0` }, "a"), '衝突しうる組 j の符号付き距離が 0 以上'],
                        ['可動域の超過', jsxRuntimeExports.jsx(Tex, { children: String.raw `q_{\min}\le q_t\le q_{\max}` }, "b"), '関節角度の下限と上限'],
                        ['速すぎる動き', jsxRuntimeExports.jsx(Tex, { children: String.raw `v_{\min}dt\le q_t-q_{t-1}\le v_{\max}dt` }, "c"), '1 フレームの変化量の下限と上限'],
                        ['足の滑り', jsxRuntimeExports.jsx(Tex, { children: String.raw `p^F_t=p^F_{t-1}` }, "d"), '接地中の足の位置を固定'],
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u304D\u65B9", anchor: "solver", children: "1 \u30D5\u30EC\u30FC\u30E0\u305A\u3064\uFF0C\u5236\u7D04\u3092\u7DDA\u5F62\u8FD1\u4F3C\u3057\u305F\u5C0F\u3055\u306A\u6700\u9069\u5316\u3092\u6700\u5927 10 \u56DE\u7E70\u308A\u8FD4\u3059" })] })),
    },
    {
        id: 's10', chapter: '手法', sec: 'データ拡張',
        title: '箱の向きを変えても同じ関係を保つ',
        msg: '箱を基準にした座標なら，箱を回しても値が変わらない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.36, gap: 44, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig7", w: 400, h: 490, caption: "\u7BB1\u3092 180\u00B0 \u56DE\u3057\u305F\u3068\u304D", regions: { lw: [0, 0.83, 1, 0.085], lo: [0, 0.915, 1, 0.085] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Bullets, { size: 26, gap: 20, items: [
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u4EBA\u5074\u306E\u30E1\u30C3\u30B7\u30E5\u306F", jsxRuntimeExports.jsx(Em, { children: "\u56FA\u5B9A" }), "\u3057\u305F\u307E\u307E"] }), anchor: 'fixed' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u7BB1\u306E\u4F4D\u7F6E\u30FB\u5411\u304D\u30FB\u5927\u304D\u3055\uFF0C\u53F0\u306E\u9AD8\u3055\u3092\u5909\u3048\u3066", jsxRuntimeExports.jsx(Em, { children: "\u89E3\u304D\u76F4\u3059" })] }), anchor: 'resolve' },
                        ] }), jsxRuntimeExports.jsx(Table, { fontSize: 24, n: 1, columns: ['測り方', '回す前', '回した後'], align: ['left', 'center', 'center'], highlightRow: 1, rowAnchors: { 0: 'row-w', 1: 'row-o' }, rows: [['世界座標', '(0, 1)', '(0, −1)'], ['箱の座標', '(0, 1)', '(0, 1)']] })] }) })),
    },
    {
        id: 's11', chapter: '手法', sec: 'データ拡張',
        title: '全身が箱ごと動くだけの拡張を防ぐ',
        msg: '下半身を元の軌道に寄せ，上半身に新しい動きを作らせる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.46, gap: 36, left: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(AugSketch, {}), jsxRuntimeExports.jsx(Note, { children: "\u4E0A\u304B\u3089\u898B\u305F\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Equation, { n: 1, size: 32, anchor: "w-cost", label: "\u30B3\u30B9\u30C8: \u5143\u306E\u8ECC\u9053\u304B\u3089\u306E\u5DEE\uFF08\u5F0F 4\uFF09", tex: String.raw `\lVert q_t-\bar q_t^\star\rVert_W` }), jsxRuntimeExports.jsx(Equation, { n: 2, size: 32, anchor: "foot-init", label: "\u5236\u7D04: \u6700\u521D\u306E\u8DB3\u306E\u4F4D\u7F6E\u3092\u305D\u308D\u3048\u308B\uFF08\u5F0F 5\uFF09", tex: String.raw `p_0^F=\bar p_0^{F\star}` }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(SymbolLegend, { items: [
                                { tex: String.raw `\bar q_t^\star`, label: '拡張する前の軌道の姿勢' },
                                { tex: 'W', label: '重み行列（下半身を大きくする）' },
                            ] }) })] }) })),
    },
    {
        id: 's12', chapter: '手法', sec: '強化学習',
        title: '強化学習の報酬は 5 項目だけ',
        msg: 'リファレンスがきれいなので，粗さを補う報酬を足さない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.56, gap: 36, left: jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['報酬の項', '役割'], align: ['left', 'left'], anchor: "rewards", rows: [
                            ['体のトラッキング', '位置・向き・速度を追う'],
                            ['物体のトラッキング', '位置・向きを追う'],
                            ['行動の変化率', '急な変化を抑える'],
                            ['関節の限界', '可動域を守る'],
                            ['自己衝突', '体どうしの衝突を抑える'],
                        ] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Stat, { value: "4 \u9805\u76EE", label: "\u30ED\u30DC\u30C3\u30C8\u306E\u30C9\u30E1\u30A4\u30F3\u30E9\u30F3\u30C0\u30E0\u5316" }), jsxRuntimeExports.jsx(Note, { label: "\u91CD\u307F", children: "BeyondMimic \u3068\u540C\u3058" })] }) }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "blind", children: "\u7BB1\u306E\u5834\u6240\u304C\u5909\u308F\u308C\u3070\uFF0C\u305D\u308C\u306B\u5408\u3046\u30EA\u30D5\u30A1\u30EC\u30F3\u30B9\u304C\u8981\u308B" })] })),
    },
    {
        id: 's13', chapter: '実験', sec: 'リファレンスの質',
        title: 'めり込みはどこまで減ったか',
        msg: '接触を保ったまま，めり込む時間がほぼなくなる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 570, h: 480, title: "\u3081\u308A\u8FBC\u3093\u3067\u3044\u305F\u6642\u9593\u306E\u5272\u5408\uFF08\u7BB1\u3092\u904B\u3076\u52D5\u4F5C\uFF09", yMin: 0, yMax: 1, decimals: 2, yLabel: "\u8ECC\u9053\u306E\u9577\u3055\u306B\u5BFE\u3059\u308B\u5272\u5408", categories: METHODS, series: [{ name: '割合', values: OBJ.penetrationDuration }], highlight: "OmniRetarget", anchors: { OmniRetarget: 'pen-ours', GMR: 'pen-gmr' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['手法', '最大の深さ (cm)', '接触の維持'], highlightRow: 3, rowAnchors: { 1: 'q-gmr', 3: 'q-ours' }, best: [null, 'min', 'max'], rows: METHODS.map((m, i) => [m, OBJ.penetrationDepthCm[i] ?? '', OBJ.contact[i] ?? '']) }), jsxRuntimeExports.jsx(Note, { children: "Table II \u306E\u5E73\u5747\u5024\uFF0E\u63A5\u89E6\u306E\u7DAD\u6301\u306F 1 \u304C\u6700\u826F" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "pair", children: "\u63A5\u89E6\u306E\u7DAD\u6301\u306F\uFF0C\u3081\u308A\u8FBC\u307F\u3068\u30BB\u30C3\u30C8\u3067\u898B\u308B" })] }) })),
    },
    {
        id: 's14', chapter: '実験', sec: '学習の成功率',
        title: 'リファレンスの質は成功率に効くか',
        msg: '学習の設定が同じでも，箱と地形の両方で成功率が最も高い',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.58, gap: 32, left: jsxRuntimeExports.jsx("div", { "data-anchor": "success", children: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(BarChart, { w: 660, h: 240, horizontal: true, title: "\u7BB1\u3092\u904B\u3076\u52D5\u4F5C\u306E\u6210\u529F\u7387\uFF08\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\uFF09", unit: "%", yMin: 0, yMax: 100, decimals: 1, categories: METHODS, series: [{ name: '成功率', values: SUCCESS.map((s) => s.values[0] ?? null) }], highlight: "OmniRetarget", anchor: "succ-box" }), jsxRuntimeExports.jsx(BarChart, { w: 660, h: 240, horizontal: true, title: "\u5730\u5F62\u3092\u767B\u308B\u52D5\u4F5C\u306E\u6210\u529F\u7387\uFF08\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\uFF09", unit: "%", yMin: 0, yMax: 100, decimals: 1, categories: METHODS, series: [{ name: '成功率', values: SUCCESS.map((s) => s.values[1] ?? null) }], highlight: "OmniRetarget", anchor: "succ-terrain" })] }) }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Note, { label: "\u6210\u529F\u306E\u5224\u5B9A", children: "\u5B66\u7FD2\u306E\u6253\u3061\u5207\u308A\u6761\u4EF6\u306B\u304B\u304B\u3089\u305A\uFF0C\u52D5\u4F5C\u3092\u8FFD\u3044\u7D9A\u3051\u3089\u308C\u305F\u304B" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "motions", children: "\u5730\u5F62\u306E\u5DEE\u306F\uFF0C19 \u52D5\u4F5C\u306E\u3046\u3061 18 \u3068 15 \u306E\u9055\u3044" }), "          "] }) })),
    },
    {
        id: 's15', chapter: '実験', sec: 'データ拡張',
        title: '1 つの動作から高さ違いの動作を作る',
        msg: '台の高さを変えて解き直した動作も，実機で登れる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 40, justify: "center", children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid28", w: 500, h: 345, caption: "\u62E1\u5F35: 0.56 m\uFF08\u5143\u306E\u52D5\u4F5C\u306F 0.70 m\uFF09", anchor: "low" }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid30", w: 500, h: 345, caption: "\u62E1\u5F35: 0.84 m\uFF08\u5143\u306E\u52D5\u4F5C\u306F 0.70 m\uFF09", anchor: "high" })] }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Row, { gap: 24, align: "stretch", children: [jsxRuntimeExports.jsx(Stat, { value: AUG.nominal, label: "\u5143\u306E\u52D5\u4F5C\u3060\u3051\u3067\u8A55\u4FA1\uFF08\u8868 II \u306E\u7BB1\u306E\u52D5\u4F5C\u3068\u540C\u3058\u5024\uFF09", style: { flex: 1 } }), jsxRuntimeExports.jsx(Stat, { value: AUG.full, label: "\u62E1\u5F35\u30C7\u30FC\u30BF\u3067\u5B66\u7FD2\u30FB\u8A55\u4FA1", tone: "accent", anchor: "aug-rate", style: { flex: 1 } }), jsxRuntimeExports.jsx(Callout, { tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "aug-note", style: { flex: 1.5 }, children: "\u5B66\u7FD2\u306B\u4F7F\u3063\u305F\u914D\u7F6E\u3067\u306E\u6210\u529F\u7387\u3068\u3057\u3066\u8AAD\u3080" })] }) })] })),
    },
    {
        id: 's16', chapter: '実験', sec: '激しい動作',
        title: '壁を蹴る宙返りを実機で試す',
        msg: '約 0.5 秒で回り切り，5 回中 5 回成功した',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 32, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid02", w: 690, h: 470, caption: "\u5B9F\u6A5F\u306E\u5B99\u8FD4\u308A\uFF080.25 \u500D\u901F\u306E\u5834\u9762\u3092\u542B\u3080\uFF09", anchor: "flip" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsxs(Row, { gap: 16, children: [jsxRuntimeExports.jsx(Stat, { value: "5 / 5", label: "\u5B9F\u6A5F\u3067\u306E\u6210\u529F", tone: "accent", anchor: "five", style: { flex: 1 } }), jsxRuntimeExports.jsx(Stat, { value: "15 rad/s", label: "\u6700\u5927\u306E\u89D2\u901F\u5EA6", style: { flex: 1.3 } })] }), jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, anchor: "flip-setting", columns: ['学習の設定', 'ほかの動作', '宙返り'], rows: [['手足の位置の許容誤差', '0.25 m', '0.5 m'], ['足の向きの報酬', 'あり', 'なし']] })] }) })),
    },
    {
        id: 's17', chapter: 'まとめ', sec: '課題',
        title: '残された課題と次に確かめたいこと',
        msg: '著者は，軌道全体の最適化とカリキュラム学習を挙げている',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                        { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u30CE\u30A4\u30BA\u306E\u591A\u3044\u52D5\u753B\u306E\u30C7\u30FC\u30BF \u2192 ", jsxRuntimeExports.jsx(Em, { children: "\u8ECC\u9053\u5168\u4F53" }), "\u306E\u6700\u9069\u5316"] }), anchor: 'lim-frame' },
                        { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u767B\u308C\u306A\u304B\u3063\u305F 1 \u52D5\u4F5C \u2192 ", jsxRuntimeExports.jsx(Em, { children: "\u30AB\u30EA\u30AD\u30E5\u30E9\u30E0\u5B66\u7FD2" })] }), anchor: 'lim-curr' },
                    ] }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Table, { fontSize: 24, anchor: "grid", columns: ['比較された組み合わせ', 'めり込み・滑りの制約なし', 'ハード制約あり'], align: ['left', 'center', 'center'], rowAnchors: { 0: 'grid-key', 1: 'grid-mesh' }, rows: [['キーポイントを合わせる', 'PHC，GMR', '比較なし'], ['メッシュの形を保つ', '比較なし', 'OmniRetarget']] }), jsxRuntimeExports.jsx(Callout, { tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "next", children: "\u300C\u6BD4\u8F03\u306A\u3057\u300D\u3092\u8A66\u305B\u3070\uFF0C\u3069\u3061\u3089\u304C\u52B9\u3044\u305F\u304B\u3092\u5207\u308A\u5206\u3051\u3089\u308C\u308B" })] }) })] })),
    },
    {
        id: 's18', chapter: 'まとめ', sec: '要点',
        title: 'OmniRetarget のまとめ',
        msg: 'リファレンスを作る段階で接触を保てば，学習は簡素で済む',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                        { title: '接触を保つ', text: '体，物，地形をつないだメッシュの変形を抑える', anchor: 'sum1' },
                        { title: '粗さを防ぐ', text: 'めり込みと足の滑りをハード制約で防ぐ', anchor: 'sum2' },
                        { title: '学習を簡素に', text: '5 項目の報酬で学び，実機へゼロショットで移す', tone: 'accent', anchor: 'sum3' },
                    ] }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig5", w: 1000, h: 190, align: "center", crop: [0, 0, 1, 0.495], caption: "\u5B9F\u6A5F\u3067\u306E\u58C1\u3092\u8E74\u308B\u5B99\u8FD4\u308A" }), jsxRuntimeExports.jsx(Callout, { title: "\u6301\u3061\u5E30\u308A\u305F\u3044\u3053\u3068", anchor: "takeaway", children: "\u5831\u916C\u3092\u8DB3\u3059\u524D\u306B\uFF0C\u30EA\u30D5\u30A1\u30EC\u30F3\u30B9\u306E\u3081\u308A\u8FBC\u307F\u3068\u6ED1\u308A\u3092\u78BA\u304B\u3081\u308B" })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
