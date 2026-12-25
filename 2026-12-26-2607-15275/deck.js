import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const MAIN_AVG = {
    categories: ['RoboTTT', 'GR00T\nN1.7', 'GR00T\nN1.7 Hist.', 'GDN'],
    values: [79, 42, 49, 56],
};
const SUCCESS_ROWS = [
    ['RoboTTT', '9/20', '13/20', '2/10'],
    ['GR00T N1.7', '3/20', '3/20', '0/10'],
    ['Hist.', '0/20', '8/20', '0/10'],
    ['GDN', '3/20', '8/20', '0/10'],
];
const CTX = ['128', '256', '512', '1K', '2K', '4K', '8K'];
const CTX_TTT = [31, 29, 39, 43.9, 54, 60, 71.5];
const CTX_GDN = [1, 18, 40, 35, 43, 36, 44];
const CTX_SHORT = 45.6;
const PERTURB_ROWS = [
    ['RoboTTT', '15/20', '18/20', '33/40'],
    ['GR00T N1.7', '10/20', '11/20', '21/40'],
    ['GR00T N1.7 Hist.', '3/20', '5/20', '8/40'],
    ['GDN', '13/20', '18/20', '31/40'],
];
const DAGGER = {
    categories: ['DAgger 前', '修正だけ\n（DAgger）', '失敗も文脈に\n（Distillation）'],
    ttt: [66, 73, 89],
    gdn: [44, 51, 57],
};
const ABLATION = {
    categories: ['状態トークンだけ', '＋行動トークン', '＋レジスタ（完成形）', 'MLP を線形層に', 'Action Forcing なし', 'GR00T N1.7＋レジスタ'],
    values: [45, 56, 66, 48, 2, 44],
};

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,LineChart,Note,PaperFigure,ProjectVideo,Row,Stack,Stat,Step,Svg,SvgBox,SymbolLegend,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'RoboTTT の解説' };
const SHARED = [0.8, 0.8, 0.8, 0.8, 0.8, 0.8];
const INDEP = [0.3, 0.85, 0.5, 0.15, 0.95, 0.6];
const NoiseRow = ({ levels, y, color }) => (jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: levels.map((v, i) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("rect", { x: 250 + i * 150, y: y, width: 120, height: 90, rx: 6, fill: palette.soft, stroke: palette.line }), jsxRuntimeExports.jsx("rect", { x: 250 + i * 150, y: y + 90 * (1 - v), width: 120, height: 90 * v, rx: 6, fill: color })] }, i))) }));
const RoleRow = ({ roles, y }) => (jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: roles.map((r, i) => (jsxRuntimeExports.jsx("rect", { x: 300 + i * 88, y: y, width: 76, height: 64, rx: 6, fill: r === 'ctx' ? palette.white : palette.accentMark, stroke: r === 'ctx' ? palette.blue : palette.accent, strokeWidth: 3, strokeDasharray: r === 'ctx' ? '8 5' : undefined }, i))) }));
const slides = [
    {
        id: 's01', kind: 'cover', chapter: '論文解説',
        title: 'RoboTTT: Context Scaling for Robot Policies',
        msg: 'ロボットポリシーの文脈を 8K ステップまで伸ばす',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Yunfan Jiang, Yevgen Chebotar, Ruijie Zheng, et al.\uFF08arXiv:2607.15275\uFF09" }),
    },
    {
        id: 's02', chapter: '背景', sec: '長い作業', steps: 2,
        title: '今の画像だけでは工程を見分けられない',
        msg: '似た見た目の工程が続く組み立てでは，過去の文脈が要る',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.56, gap: 36, align: "center", left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid05", w: 640, h: 430, caption: "Gear Bot \u306E\u7D44\u307F\u7ACB\u3066\uFF08RoboTTT \u306E\u81EA\u5F8B\u52D5\u4F5C\uFF09", anchor: "gearbot" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Bullets, { stepped: true, start: 0, size: 24, items: [
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u7D04 5 \u5206\uFF0C", jsxRuntimeExports.jsx(Em, { children: "10 \u5DE5\u7A0B" }), "\u306E\u7D44\u307F\u7ACB\u3066"] }), anchor: 'long' },
                            { text: '見た目が似た工程で，進み具合を取り違える', anchor: 'alias' },
                            { text: '多くの基盤モデルの入力は，今の観測か数フレーム', anchor: 'short' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 2, anchor: "question", title: "\u3053\u306E\u8AD6\u6587\u306E\u554F\u3044", children: "\u4EFB\u610F\u306B\u9577\u3044\u6587\u8108\u304B\u3089\u5B66\u3079\u308B\u30DD\u30EA\u30B7\u30FC\u3092\uFF0C\u3069\u3046\u4F5C\u308B\u304B\uFF1F" })] }) })),
    },
    {
        id: 's03', chapter: '背景', sec: '既存の履歴の持ち方', steps: 1,
        title: '履歴を長くすると何が困るのか',
        msg: '推論コストを一定に保ちながら，長い履歴を蓄える容量が要る',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { fontSize: 24, columns: ['方式', '履歴の持ち方', '長くしたとき'], align: ['left', 'left', 'left'], rows: [
                        ['短い履歴窓', '2〜8 フレーム', '窓より前は見えない'],
                        ['Transformer', 'KV cache に全履歴', '推論の遅延が伸びる'],
                        ['RNN（LSTM）', 'ベクトル', '容量が限られる'],
                        ['RoboTTT', '小さな MLP の重み', '推論コストは一定'],
                    ], style: { width: '100%' }, highlightRow: 3, rowAnchors: { 1: 'row-tf', 2: 'row-rnn', 3: 'row-ours' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "RNN \u306E\u72B6\u614B\u306E\u4E2D\u8EAB\u3092\uFF0C\u30D9\u30AF\u30C8\u30EB\u304B\u3089\u91CD\u307F\u306B\u66FF\u3048\u305F\u7814\u7A76" })] })),
    },
    {
        id: 's04', chapter: '手法', sec: '全体像', steps: 2,
        title: '時刻内は Attention，時刻間は TTT 層が処理する',
        msg: 'GR00T N1.7 の行動ヘッドに TTT 層を足し，重み W を次の時刻へ渡す',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 350, children: [[0, 1].map((c) => {
                            const x = 210 + c * 480;
                            const t = c === 0 ? 't' : 't+1';
                            return (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx(SvgBox, { x: x, y: 1, w: 290, h: 66, label: `時刻 ${t} の観測`, sub: "\u753B\u50CF\u30FB\u8A00\u8A9E\u30FB\u95A2\u7BC0\u89D2", anchor: c === 0 ? 'obs' : undefined }), jsxRuntimeExports.jsx(Arrow, { x1: x + 145, y1: 69, x2: x + 145, y2: 93 }), jsxRuntimeExports.jsx(SvgBox, { x: x, y: 95, w: 290, h: 66, label: "Attention", sub: "1 \u3064\u306E\u6642\u523B\u306E\u4E2D\u3060\u3051", tone: "blue", anchor: c === 0 ? 'attn' : undefined }), jsxRuntimeExports.jsx(Arrow, { x1: x + 145, y1: 163, x2: x + 145, y2: 187 }), jsxRuntimeExports.jsx(SvgBox, { x: x, y: 189, w: 290, h: 66, label: "TTT \u5C64", sub: "W \u3092\u66F4\u65B0\u3057\u3066\u8AAD\u307F\u51FA\u3059", tone: "accent", n: 1, anchor: c === 0 ? 'ttt' : undefined }), jsxRuntimeExports.jsx(Arrow, { x1: x + 145, y1: 257, x2: x + 145, y2: 281 }), jsxRuntimeExports.jsx(SvgBox, { x: x, y: 283, w: 290, h: 60, label: `時刻 ${t} の行動チャンク` })] }, c));
                        }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx("text", { x: 105, y: 206, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.accent, children: "W\uFF08\u6642\u523B t\u22121\uFF09" }), jsxRuntimeExports.jsx("text", { x: 595, y: 206, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.accent, children: "W\uFF08\u6642\u523B t\uFF09" }), jsxRuntimeExports.jsx("text", { x: 1082, y: 206, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.accent, children: "W\uFF08\u6642\u523B t+1\uFF09" })] }), jsxRuntimeExports.jsx(Arrow, { x1: 20, y1: 224, x2: 202, y2: 224, color: palette.accent, n: 1 }), jsxRuntimeExports.jsx(Arrow, { x1: 506, y1: 224, x2: 682, y2: 224, color: palette.accent, n: 1, anchor: "carry" }), jsxRuntimeExports.jsx(Arrow, { x1: 988, y1: 224, x2: 1170, y2: 224, color: palette.accent, n: 1 })] }), jsxRuntimeExports.jsx(Note, { n: 2, label: "\u30B2\u30FC\u30C8", anchor: "gate", children: "TTT \u5C64\u306E\u51FA\u529B\u306B tanh(\u03B1) \u3092\u639B\u3051\u3066\u8DB3\u3059\uFF0E\u03B1 \u306E\u521D\u671F\u5024\u306F 0.001" })] })),
    },
    {
        id: 's05', chapter: '手法', sec: 'TTT の更新', steps: 3,
        title: 'Fast weights は推論中も勾配降下で更新する',
        msg: 'キーからバリューを当てる小さな回帰を，時刻ごとに 1 歩だけ解く',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "upd", size: 36, tex: String.raw `W_t \leftarrow @1 - @2\, @3`, terms: [
                        { tex: String.raw `W_{t-1}`, label: '前の時刻までの履歴が入った重み', step: 1 },
                        { tex: String.raw `\eta`, label: '更新の幅．学習で決める', step: 2 },
                        { tex: String.raw `\nabla_W \big\lVert f_{W_{t-1}}(K_t) - V_t \big\rVert^2`, label: '今の観測で，キーからバリューを当てる誤差の勾配', step: 3 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: 'f_W', label: 'W を重みに持つ 2 層の MLP' },
                        { tex: 'K_t,\\ V_t', label: '時刻 t のトークンを射影したキーとバリュー' },
                    ] }), jsxRuntimeExports.jsx(Step, { n: 3, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 2, numbered: false, points: [
                            { title: '初めて見る観測', text: '誤差が大きく，W も大きく動く', tone: 'accent', anchor: 'novel' },
                            { title: 'もう当てられる観測', text: '誤差が小さく，W はほとんど動かない', anchor: 'familiar' },
                        ] }) })] })),
    },
    {
        id: 's06', chapter: '手法', sec: 'TTT の読み出し', steps: 1,
        title: '更新した重みから，今の場面に要る情報を取り出す',
        msg: '推論中に動くのは W だけで，初期値と射影は学習で決めて固定する',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Equation, { size: 36, label: "Q\u209C: \u6642\u523B t \u306E\u30C8\u30FC\u30AF\u30F3\u3092\u5C04\u5F71\u3057\u305F\u30AF\u30A8\u30EA", tex: String.raw `\htmlData{anchor=out}{O_t} = \htmlData{anchor=mlp}{f_{W_t}}(\htmlData{anchor=query}{Q_t})` }), jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 24, columns: ['量', '学習中', '推論中'], align: ['left', 'left', 'left'], rows: [
                        ['Fast weights Wₜ', '時刻ごとに更新', '時刻ごとに更新'],
                        ['初期値 W₀，Q・K・V への射影', '行動の損失で学習', '固定'],
                        ['GR00T N1.7 の元の重み', 'タスクの学習でだけ更新', '固定'],
                    ], style: { width: '100%' }, highlightRow: 0, rowAnchors: { 0: 'row-fast', 1: 'row-init' } })] })),
    },
    {
        id: 's07', chapter: '手法', sec: 'Sequence Action Forcing', steps: 2,
        title: 'ノイズの強さを行動チャンクごとに変えて学習する',
        msg: '全チャンクで同じ強さにすると，学習が不安定になる',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Equation, { size: 32, style: { marginTop: 10 }, label: "A\u209C: \u6B63\u89E3\u306E\u884C\u52D5\u30C1\u30E3\u30F3\u30AF\uFF0C\u03B5: \u30AC\u30A6\u30B9\u30CE\u30A4\u30BA\uFF0C\u03C4\u209C: 0\u301C1 \u306E\u6DF7\u305C\u5177\u5408", tex: String.raw `\tilde{A}_t = \htmlData{anchor=clean}{\tau_t A_t} + \htmlData{anchor=noise}{(1-\tau_t)\,\epsilon}` }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 250, children: [jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, anchor: "shared", children: [jsxRuntimeExports.jsx("text", { x: 0, y: 46, fontSize: 22, fontWeight: 700, fill: palette.ink, children: "\u7CFB\u5217\u3067\u5171\u901A\u306E \u03C4" }), jsxRuntimeExports.jsx("text", { x: 0, y: 76, fontSize: 20, fill: palette.ink, children: "\u4E38\u3054\u3068\u96E3\u3057\u3044\u4F8B" }), jsxRuntimeExports.jsx(NoiseRow, { levels: SHARED, y: 10, color: palette.blue })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, anchor: "indep", children: [jsxRuntimeExports.jsx("text", { x: 0, y: 176, fontSize: 22, fontWeight: 700, fill: palette.accent, children: "\u72EC\u7ACB\u306A \u03C4\u209C" }), jsxRuntimeExports.jsx("text", { x: 0, y: 206, fontSize: 20, fill: palette.ink, children: "\u96E3\u3057\u3055\u304C\u6DF7\u3056\u308B" }), jsxRuntimeExports.jsx(NoiseRow, { levels: INDEP, y: 140, color: palette.accentMark })] })] }), jsxRuntimeExports.jsx(Note, { n: 1, label: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09", children: "\u6A2A\u306F\u884C\u52D5\u30C1\u30E3\u30F3\u30AF\u306E\u4E26\u3073\uFF0C\u5857\u308A\u306E\u9AD8\u3055\u306F\u30CE\u30A4\u30BA\u306E\u5F37\u3055" })] })),
    },
    {
        id: 's08', chapter: '手法', sec: 'TBPTT', steps: 1,
        title: '勾配を区間で切り，長い系列を学習する',
        msg: '勾配は境界で止め，Fast weights の値は次の区間へ引き継ぐ',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.62, gap: 36, align: "center", left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig4", w: 720, h: 470, caption: "\u4E0A: \u52FE\u914D\u306E\u6D41\u308C\uFF0C\u4E0B: Fast weights \u306E\u66F4\u65B0", regions: { grad: [0.0, 0.14, 1.0, 0.44], stop: [0.54, 0.14, 0.24, 0.37], carry: [0.31, 0.7, 0.18, 0.12] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u52FE\u914D: ", jsxRuntimeExports.jsx(Em, { tone: "blue", children: "\u533A\u9593\u306E\u4E2D\u3060\u3051" })] }), anchor: 'b-grad' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["W \u306E\u5024: ", jsxRuntimeExports.jsx(Em, { children: "\u6700\u5F8C\u307E\u3067\u5F15\u304D\u7D99\u3050" })] }), anchor: 'b-carry' },
                            { text: 'GPU メモリは区間の長さで決まる', n: 1, anchor: 'b-mem' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u533A\u9593\u306E\u9577\u3055\u306F\u8AD6\u6587\u306B\u8A18\u8F09\u304C\u306A\u304F\uFF0C\u518D\u73FE\u3067\u306F\u307E\u305A\u8ABF\u6574\u304C\u8981\u308B" })] }) })),
    },
    {
        id: 's09', chapter: '手法', sec: '文脈の使い方', steps: 2,
        title: '文脈にするだけの時刻と，まねる時刻を分ける',
        msg: '損失をマスクした時刻は，W の更新だけに使う',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 70, children: [jsxRuntimeExports.jsxs("g", { "data-anchor": "legend-ctx", children: [jsxRuntimeExports.jsx("rect", { x: 300, y: 10, width: 48, height: 42, rx: 6, fill: palette.white, stroke: palette.blue, strokeWidth: 3, strokeDasharray: "8 5" }), jsxRuntimeExports.jsx("text", { x: 362, y: 39, fontSize: 22, fill: palette.ink, children: "W \u306E\u66F4\u65B0\u3060\u3051\uFF08\u6587\u8108\uFF09" })] }), jsxRuntimeExports.jsxs("g", { "data-anchor": "legend-tgt", children: [jsxRuntimeExports.jsx("rect", { x: 680, y: 10, width: 48, height: 42, rx: 6, fill: palette.accentMark, stroke: palette.accent, strokeWidth: 3 }), jsxRuntimeExports.jsx("text", { x: 742, y: 39, fontSize: 22, fill: palette.ink, children: "W \u306E\u66F4\u65B0\uFF0B\u884C\u52D5\u306E\u640D\u5931\uFF08\u307E\u306D\u308B\u5BFE\u8C61\uFF09" })] })] }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 300, children: [jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, anchor: "video-row", children: [jsxRuntimeExports.jsx("text", { x: 0, y: 52, fontSize: 24, fontWeight: 700, fill: palette.navy, children: "\u4EBA\u306E\u52D5\u753B\u3067\u6761\u4EF6\u4ED8\u3051" }), jsxRuntimeExports.jsx("text", { x: 472, y: 18, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u4EBA\u306E\u5B9F\u6F14\u52D5\u753B" }), jsxRuntimeExports.jsx("text", { x: 868, y: 18, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u540C\u3058\u69CB\u6210\u306E\u30ED\u30DC\u30C3\u30C8\u8ECC\u9053" }), jsxRuntimeExports.jsx(RoleRow, { y: 32, roles: ['ctx', 'ctx', 'ctx', 'ctx', 'tgt', 'tgt', 'tgt', 'tgt', 'tgt'] })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, anchor: "dagger-row", children: [jsxRuntimeExports.jsx("text", { x: 0, y: 200, fontSize: 24, fontWeight: 700, fill: palette.navy, children: "DAgger Distillation" }), jsxRuntimeExports.jsx("text", { x: 426, y: 160, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u30ED\u30DC\u30C3\u30C8\u306E\u5931\u6557" }), jsxRuntimeExports.jsx("text", { x: 646, y: 160, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u4EBA\u306E\u4FEE\u6B63" }), jsxRuntimeExports.jsx("text", { x: 822, y: 160, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u5931\u6557" }), jsxRuntimeExports.jsx("text", { x: 998, y: 160, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u4EBA\u306E\u4FEE\u6B63" }), jsxRuntimeExports.jsx(RoleRow, { y: 174, roles: ['ctx', 'ctx', 'ctx', 'tgt', 'tgt', 'ctx', 'ctx', 'tgt', 'tgt'] })] }), jsxRuntimeExports.jsx(Arrow, { x1: 300, y1: 276, x2: 1084, y2: 276 }), jsxRuntimeExports.jsx("text", { x: 1100, y: 283, fontSize: 20, fill: palette.ink, children: "\u6642\u523B" })] }), jsxRuntimeExports.jsx(Note, { label: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09", children: "\u8AD6\u6587 Fig. 6 \u3068 \u00A73.3 \u3092\u3082\u3068\u306B\u4F5C\u6210" })] })),
    },
    {
        id: 's10', chapter: '実験', sec: '設定', steps: 1,
        title: '3 つの組み立てを実機の双腕ロボットで評価する',
        msg: '1〜5 分の作業を，今の観測だけ・短い履歴・線形の再帰層と比べる',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 22, justify: "between", children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig5", w: 370, h: 265, crop: [0.336, 0.032, 0.16, 0.203], caption: "Pup Go Car: \u7D04 2 \u5206\u30FB20 \u8A66\u884C", anchor: "pup" }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig5", w: 370, h: 265, crop: [0.672, 0.303, 0.159, 0.202], caption: "Circuit: \u7D04 1 \u5206\u30FB20 \u8A66\u884C", anchor: "circuit" }), jsxRuntimeExports.jsx(PaperFigure, { fig: "fig5", w: 370, h: 265, crop: [0.5, 0.796, 0.159, 0.202], caption: "Gear Bot: \u7D04 5 \u5206\u30FB10 \u8A66\u884C", anchor: "gear" })] }), jsxRuntimeExports.jsx(Note, { label: "\u6BD4\u8F03\u624B\u6CD5", anchor: "baselines", children: "GR00T N1.7\uFF08\u4ECA\u306E\u89B3\u6E2C\u3060\u3051\uFF09\uFF0CGR00T N1.7 Hist.\uFF08\uFF0B1 \u30D5\u30EC\u30FC\u30E0\uFF09\uFF0CGDN\uFF08TTT \u5C64\u3092 Gated DeltaNet \u306B\u4EA4\u63DB\uFF09" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u30BF\u30B9\u30AF\u306E\u5B66\u7FD2\u306F\u7D04 30 \u79D2\u306E\u6587\u8108\u3060\u3051\uFF0E\u9577\u3044\u6587\u8108\u306E\u4F7F\u3044\u65B9\u306F\u4E3B\u306B\u4E8B\u524D\u5B66\u7FD2\u3067\u8EAB\u306B\u4ED8\u304F" })] })),
    },
    {
        id: 's11', chapter: '実験', sec: '主結果', steps: 2,
        title: '長い組み立てをどこまで進められたか',
        msg: 'RoboTTT は平均スコアも完遂回数も最も高い',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.47, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 540, h: 440, title: "\u9054\u6210\u5EA6\u30B9\u30B3\u30A2\uFF083 \u30BF\u30B9\u30AF\u5E73\u5747\uFF09", unit: "%", yMax: 100, categories: MAIN_AVG.categories, series: [{ name: '達成度スコア', values: MAIN_AVG.values }], highlight: "RoboTTT", anchors: { RoboTTT: 'bar-ours', 'GR00T\nN1.7': 'bar-gr00t' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['完遂回数', 'Pup Go Car', 'Circuit', 'Gear Bot'], rows: SUCCESS_ROWS, highlightRow: 0, rowAnchors: { 0: 'row-ours', 1: 'row-gr00t' } }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u5B8C\u9042\u306F 50 \u56DE\u4E2D 24 \u56DE\uFF0E79% \u306F\u5DE5\u7A0B\u306E\u9032\u307F\u5177\u5408" }), jsxRuntimeExports.jsx(Note, { children: "Hist. \u306E\u5024\u306F Fig. 7 \u304B\u3089\u8AAD\u307F\u53D6\u308A" })] }) })),
    },
    {
        id: 's12', chapter: '実験', sec: '文脈長のスケーリング', steps: 2,
        title: '事前学習の文脈を伸ばすと性能は上がるか',
        msg: 'RoboTTT は 8K まで伸び続け，GDN は伸びない',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.62, gap: 32, left: jsxRuntimeExports.jsx(LineChart, { w: 720, h: 470, title: "3 \u30BF\u30B9\u30AF\u306E\u5E73\u5747\u30B9\u30B3\u30A2", unit: "%", yMin: 0, yMax: 80, x: CTX, xLabel: "\u4E8B\u524D\u5B66\u7FD2\u306E\u6587\u8108\u9577\uFF08\u30B9\u30C6\u30C3\u30D7\uFF09", series: [
                    { name: 'RoboTTT', values: CTX_TTT, anchor: 'line-ours' },
                    { name: 'GDN', values: CTX_GDN, n: 1, anchor: 'line-gdn' },
                ], highlight: "RoboTTT", base: { y: CTX_SHORT, label: 'Hist. 45.6%' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Stat, { value: "43.9 \u2192 71.5%", label: "\u6587\u8108\u9577 1K \u2192 8K", tone: "accent", anchor: "stat" }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "1 \u56DE\u306E\u66F4\u65B0\u3067\u898B\u308B\u91CF\u304C\u534A\u5206\u306B\u306A\u3063\u3066\u3082\u4F38\u3073\u305F\uFF0C4K \u304B\u3089 8K \u306E\u5DEE\u306B\u6CE8\u76EE" }), jsxRuntimeExports.jsx(Note, { children: "Pup Go Car \u306E DAgger \u524D\u306E\u8A55\u4FA1\uFF0E\u672C\u6587\u306B\u306A\u3044\u70B9\u306F Fig. 8 \u304B\u3089\u8AAD\u307F\u53D6\u308A" })] }) })),
    },
    {
        id: 's13', chapter: '実験', sec: 'ワンショット模倣', steps: 2,
        title: '人の実演動画 1 本から組み立て方を読み取る',
        msg: 'RoboTTT は学習にない構成でも，10 回中 6 回成功した',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.57, gap: 36, align: "center", left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid10", w: 660, h: 440, caption: "\u4EBA\u306E\u5B9F\u6F14\u306B\u7D9A\u3051\u3066\uFF0C\u30ED\u30DC\u30C3\u30C8\u304C\u540C\u3058\u69CB\u6210\u3092\u7D44\u3080", anchor: "oneshot" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Row, { gap: 56, children: [jsxRuntimeExports.jsx(Stat, { value: "6/10", label: "RoboTTT", sub: "\u30B9\u30B3\u30A2 65%", tone: "accent", anchor: "ours" }), jsxRuntimeExports.jsx(Stat, { value: "0/10", label: "GDN", sub: "\u30B9\u30B3\u30A2 33%", anchor: "gdn" })] }) }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "1 \u672C\u3067\u6E08\u3080\u306E\u306F\u30C6\u30B9\u30C8\u6642\uFF0E\u5B66\u7FD2\u306B\u306F 100\u301C400 \u672C\u306E\u4EBA\u306E\u52D5\u753B\u3092\u4F7F\u3063\u3066\u3044\u308B" })] }) })),
    },
    {
        id: 's14', chapter: '実験', sec: '摂動への頑健性', steps: 2,
        title: '付けた部品を外されても，やり直せるか',
        msg: '長い文脈を持つ RoboTTT と GDN は，前の工程に戻って付け直す',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 32, align: "center", left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid09", w: 580, h: 400, caption: "\u4EBA\u304C\u5C4B\u6839\u3092\u5916\u3057\u305F\u3042\u3068\u306E RoboTTT \u306E\u52D5\u4F5C", anchor: "perturb" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['復帰した回数', '屋根', 'タイヤ', '合計'], rows: PERTURB_ROWS, highlightRow: 0, rowAnchors: { 0: 'row-ours', 1: 'row-gr00t', 3: 'row-gdn' } }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "GDN \u3068\u306E\u5DEE\u306F 2 \u56DE\uFF0ETTT \u306B\u9650\u3089\u306A\u3044\uFF0C\u9577\u3044\u6587\u8108\u306E\u52B9\u679C\u304C\u5927\u304D\u3044" })] }) })),
    },
    {
        id: 's15', chapter: '実験', sec: 'DAgger Distillation', steps: 2,
        title: '失敗を文脈に入れると，その場で立て直せる',
        msg: '同じ 100 本の DAgger データで，修正だけを学ぶより大きく伸びる',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.47, gap: 32, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid08", w: 540, h: 350, caption: "\u306D\u3058\u304B\u3089\u5916\u308C\u305F\u30C9\u30EA\u30EB\u3092\u72D9\u3044\u76F4\u3059 RoboTTT", anchor: "recover" }), right: jsxRuntimeExports.jsx(BarChart, { n: 1, w: 580, h: 350, title: "Pup Go Car \u306E\u9054\u6210\u5EA6\u30B9\u30B3\u30A2", unit: "%", yMax: 100, categories: DAGGER.categories, series: [{ name: 'GDN', values: DAGGER.gdn }, { name: 'RoboTTT', values: DAGGER.ttt }], highlight: DAGGER.categories[2], anchors: { [DAGGER.categories[1] ?? '']: 'bar-dagger', [DAGGER.categories[2] ?? '']: 'bar-distill' } }) }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u6B21\u306E\u5B9F\u9A13\u6848: \u6587\u8108\u306E\u5931\u6557\u3092\u5225\u306E\u8ECC\u9053\u306E\u5931\u6557\u306B\u5DEE\u3057\u66FF\u3048\uFF0C\u30B9\u30B3\u30A2\u304C\u843D\u3061\u308B\u304B\u3092\u898B\u308B" })] })),
    },
    {
        id: 's16', chapter: '実験', sec: 'アブレーション', steps: 1,
        title: 'どの部品が性能に効いているか',
        msg: 'TTT 層に通すトークンと，MLP の表現力がどちらも要る',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 32, left: jsxRuntimeExports.jsx(BarChart, { horizontal: true, w: 700, h: 470, title: "Pup Go Car \u306E\u9054\u6210\u5EA6\u30B9\u30B3\u30A2\uFF08DAgger \u524D\uFF09", unit: "%", yMax: 80, categories: ABLATION.categories, series: [{ name: '達成度スコア', values: ABLATION.values }], highlight: "\uFF0B\u30EC\u30B8\u30B9\u30BF\uFF08\u5B8C\u6210\u5F62\uFF09", anchors: { '状態トークンだけ': 'bar-state', '＋行動トークン': 'bar-action', '＋レジスタ（完成形）': 'bar-full', 'MLP を線形層に': 'bar-linear', 'GR00T N1.7＋レジスタ': 'bar-gr00t' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: '行動とレジスタを足すたびに伸びる', anchor: 'b-token' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["MLP \u3092\u7DDA\u5F62\u5C64\u306B\u66FF\u3048\u308B\u3068 ", jsxRuntimeExports.jsx(Em, { children: "27% \u4F4E\u4E0B" })] }), anchor: 'b-linear' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u30EC\u30B8\u30B9\u30BF\u306A\u3057\u306E GR00T N1.7 \u306F\u7D04 53%\uFF08Fig. 10\uFF09\uFF0E\u7DDA\u5F62\u5C64\u306E TTT \u306F\u3053\u308C\u306B\u5C4A\u304B\u306A\u3044" }), jsxRuntimeExports.jsx(Note, { children: "\u68D2\u306E\u5024\u306F Fig. 12 \u304B\u3089\u8AAD\u307F\u53D6\u308A" })] }) })),
    },
    {
        id: 's17', chapter: 'まとめ', sec: '要点と課題', steps: 1,
        title: 'RoboTTT のまとめ',
        msg: '履歴を重みに書き込めば，ロボットポリシーの文脈は 8K まで伸ばせる',
        body: () => (jsxRuntimeExports.jsx(KeyPoints, { columns: 2, style: { marginTop: 40, rowGap: 36 }, points: [
                { title: '履歴を重みに書き込む', text: '推論中も Fast weights を更新し，推論コストは一定', anchor: 'k1' },
                { title: '長い系列を学習する工夫', text: 'Sequence Action Forcing と TBPTT を組み合わせる', anchor: 'k2' },
                { title: '文脈長で性能が伸びる', text: '1K の 43.9% から 8K の 71.5% へ', tone: 'accent', anchor: 'k3' },
                { title: '残る課題', text: '学習コストの増加と，まだ対応できない失敗', n: 1, anchor: 'k4' },
            ] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
