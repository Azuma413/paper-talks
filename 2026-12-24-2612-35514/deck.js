import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const mainResult = {
    categories: ['SIMON', 'ASPIRE', 'CapAgent0\n+ WB kin.', 'Kinematic\nPlanner', 'Embodied\nSWE'],
    values: [98.4, 76.5, 24.2, 21.6, 18.1],
};
const ablation = {
    categories: ['SIMON', '提供ツールなし', 'ASPIRE（比較）', '記憶 E, S なし', 'SONIC に交換', 'シーンの順番を固定'],
    values: [98.4, 92.9, 76.5, 67.2, 56.6, 39.7],
};
const firstAttempt = {
    categories: ['記憶なし', '記憶あり\n1〜5 番目', '記憶あり\n81〜128 番目'],
    values: [20.7, 34.7, 77.3],
};
const dojo = {
    categories: ['SIMON\n48 時間', 'SIMON\n24 時間', 'Xiaomi-1\nデモ約 50 本', 'SIMON 24 時間\n（SONIC）'],
    values: [48.3, 36.6, 30.8, 19.4],
};
const realTasks = [
    ['紅茶缶をトレーへ', '9/10'],
    ['菓子袋を棚へ', '9/10'],
    ['紙くずを掃く', '5/10'],
    ['花を花瓶へ', '5/10'],
    ['冷蔵庫の缶を取る', '4/10'],
    ['本を棚へ', '4/10'],
];

const { Arrow,BarChart,Bullets,Callout,Em,EquationBreakdown,KeyPoints,Note,PaperFigure,Pipeline,ProjectVideo,Stack,Stat,Step,Svg,SvgBox,SymbolLegend,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'SIMON の解説' };
const slides = [
    {
        id: 's01', kind: 'cover', chapter: '論文解説',
        title: 'SIMON: コードを書いて全身動作を改善するヒューマノイド',
        msg: '失敗の診断からプログラムを直し，経験をファイルに残す',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Runpei Dong, Xialin He, Saurabh Gupta, C. Karen Liu\uFF082026\uFF09" }),
    },
    {
        id: 's02', chapter: '背景', sec: '階層型の全身制御',
        title: '新しいタスクのたびに動作データが要る',
        msg: 'トラッカーは進歩したが，追従させるリファレンスの用意が追いつかない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 315, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 30, w: 240, h: 110, label: "\u30BF\u30B9\u30AF\u3068\u30B7\u30FC\u30F3" }), jsxRuntimeExports.jsx(Arrow, { x1: 248, y1: 85, x2: 322, y2: 85 }), jsxRuntimeExports.jsx(SvgBox, { x: 330, y: 30, w: 290, h: 110, label: "\u52D5\u4F5C\u306E\u751F\u6210", sub: "\u4F4E\u3044\u5468\u6CE2\u6570", tone: "accent", anchor: "gen" }), jsxRuntimeExports.jsx(Arrow, { x1: 628, y1: 85, x2: 832, y2: 85 }), jsxRuntimeExports.jsx("text", { x: 730, y: 65, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u30EA\u30D5\u30A1\u30EC\u30F3\u30B9 r" }), jsxRuntimeExports.jsx(SvgBox, { x: 840, y: 30, w: 344, h: 110, label: "\u30C8\u30E9\u30C3\u30AB\u30FC", sub: "\u9AD8\u3044\u5468\u6CE2\u6570\u3067 r \u306B\u8FFD\u5F93", tone: "blue", anchor: "tracker" }), jsxRuntimeExports.jsx(Arrow, { x1: 475, y1: 217, x2: 475, y2: 150, n: 1, color: palette.accent }), jsxRuntimeExports.jsx(SvgBox, { x: 40, y: 225, w: 270, h: 80, label: "\u30C6\u30EC\u30AA\u30DA\u30EC\u30FC\u30B7\u30E7\u30F3", n: 1, anchor: "teleop" }), jsxRuntimeExports.jsx(SvgBox, { x: 340, y: 225, w: 270, h: 80, label: "\u30E2\u30FC\u30B7\u30E7\u30F3\u30AD\u30E3\u30D7\u30C1\u30E3", n: 1 }), jsxRuntimeExports.jsx(SvgBox, { x: 640, y: 225, w: 270, h: 80, label: "\u30BF\u30B9\u30AF\u5C02\u7528\u306E\u52D5\u753B", n: 1 })] }), jsxRuntimeExports.jsx(Callout, { n: 1, title: "\u3053\u306E\u8AD6\u6587\u306E\u554F\u3044", anchor: "question", children: "\u5168\u8EAB\u52D5\u4F5C\u306E\u751F\u6210\u3092\u30B3\u30FC\u30C7\u30A3\u30F3\u30B0\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u306B\u4EFB\u305B\u3089\u308C\u308B\u304B\uFF1F" })] })),
    },
    {
        id: 's03', chapter: '背景', sec: '難しさ',
        title: 'なぜ全身動作の合成は難しいのか',
        msg: '次元が高いうえに，計画どおりの姿勢でも実行すると失敗する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid01", w: 570, h: 450, caption: "\u72ED\u3044\u51FA\u5165\u53E3\u3092\u901A\u308B\u9014\u4E2D\u3067\u8EE2\u5012\u3057\u305F\u4F8B", anchor: "fall" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Stat, { value: "6 + 29 \u81EA\u7531\u5EA6", label: "\u30D9\u30FC\u30B9\u3068\u95A2\u7BC0\u3092 50 Hz \u3067\u540C\u6642\u306B\u6C7A\u3081\u308B", anchor: "dof" }), jsxRuntimeExports.jsx(Step, { n: 1, anchor: "gap", children: jsxRuntimeExports.jsx(Bullets, { items: [
                                '接触，アクチュエータの限界，追従の遅れで，実行はリファレンスからずれる',
                                jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u5FC5\u8981\u306A\u306E\u306F\u6210\u5426\u3060\u3051\u3067\u306A\u304F", jsxRuntimeExports.jsx(Em, { children: "\u305A\u308C\u306E\u539F\u56E0" })] }),
                            ] }) })] }) })),
    },
    {
        id: 's04', chapter: '手法', sec: '全体像',
        title: 'SIMON は書く・実行する・直すを繰り返す',
        msg: '更新するのはプログラムと記憶だけで，モデルの重みは変えない',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 360, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 30, w: 150, h: 110, label: "\u30BF\u30B9\u30AF x" }), jsxRuntimeExports.jsx(Arrow, { x1: 156, y1: 85, x2: 204, y2: 85 }), jsxRuntimeExports.jsx(SvgBox, { x: 210, y: 30, w: 250, h: 110, label: "SIMON", sub: "\u30B3\u30FC\u30C7\u30A3\u30F3\u30B0\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8", tone: "accent", anchor: "agent" }), jsxRuntimeExports.jsx(Arrow, { x1: 466, y1: 85, x2: 514, y2: 85 }), jsxRuntimeExports.jsx(SvgBox, { x: 520, y: 30, w: 200, h: 110, label: "\u30D7\u30ED\u30B0\u30E9\u30E0 P", sub: "Python", anchor: "program" }), jsxRuntimeExports.jsx(Arrow, { x1: 726, y1: 85, x2: 866, y2: 85 }), jsxRuntimeExports.jsx("text", { x: 796, y: 65, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "r\uFF0850 Hz\uFF09" }), jsxRuntimeExports.jsx(SvgBox, { x: 872, y: 30, w: 312, h: 110, label: "\u7269\u7406\u3067\u306E\u691C\u8A3C", sub: "HERO-S \u3067 r \u3092\u8FFD\u5F93", tone: "blue", anchor: "verify" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx("path", { d: "M 1028 148 L 1028 220 L 400 220 L 400 160", fill: "none", stroke: palette.accent, strokeWidth: 3 }), jsxRuntimeExports.jsx("path", { d: "M 400 146 L 392 162 L 408 162 Z", fill: palette.accent }), jsxRuntimeExports.jsx("text", { x: 714, y: 208, textAnchor: "middle", fontSize: 20, fill: palette.accent, "data-anchor": "diag", children: "\u7D50\u679C y \u3068\u8A3A\u65AD d\uFF08\u8ECC\u9053\u30FB\u63A5\u89E6\u529B\u30FB\u753B\u50CF\uFF09" })] }), jsxRuntimeExports.jsx(Arrow, { x1: 270, y1: 252, x2: 270, y2: 150, n: 2 }), jsxRuntimeExports.jsx(SvgBox, { x: 110, y: 260, w: 320, h: 90, label: "\u7D4C\u9A13 E\u30FB\u30B9\u30AD\u30EB S", sub: "\u6B21\u306E\u30B7\u30FC\u30F3\u3078\u5F15\u304D\u7D99\u3050\u8A18\u61B6", tone: "accent", n: 2, anchor: "memory" })] }), jsxRuntimeExports.jsx(Note, { children: "\u8AD6\u6587 Fig. 1 \u3092\u3082\u3068\u306B\u4F5C\u6210\uFF0EHERO-S \u306F\u5B66\u7FD2\u6E08\u307F\u3067\uFF0C\u91CD\u307F\u306F\u56FA\u5B9A" })] })),
    },
    {
        id: 's05', chapter: '手法', sec: '定式化',
        title: '1 回の試行を 3 つの式で表す',
        msg: '変えられるのは P だけで，実行と判定は固定されている',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "trial", tex: String.raw `@1,\qquad @2,\qquad @3`, terms: [
                        { tex: String.raw `r=\mathcal{P}(x)`, label: 'プログラムがシーンからリファレンスを作る', step: 1 },
                        { tex: String.raw `\tau=\Phi(s_0,r;\pi)`, label: 'トラッカーが物理の中で追従し，実際の軌道になる', step: 2 },
                        { tex: String.raw `y=g(\tau)\in\{0,1\}`, label: '実際の軌道でタスクの成否を判定する', step: 3 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: String.raw `x=(\ell,s_0,g)`, label: '指示文，初期シーン，成功判定' },
                        { tex: 'r', label: 'ベースの姿勢と 29 関節の目標（50 Hz）' },
                        { tex: String.raw `\pi,\ \Phi`, label: '学習済みトラッカーと物理' },
                    ] })] })),
    },
    {
        id: 's06', chapter: '手法', sec: 'プログラムの中身',
        title: '動作プログラムには何が書かれているか',
        msg: '関節角の列を直接書かず，段取り・シーンの寸法・ツールに分ける',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 1184, h: 410, align: "center", crop: [0, 0, 0.492, 0.675], caption: "\u51B7\u8535\u5EAB\u304B\u3089\u7F36\u3092\u53D6\u308B\u305F\u3081\u306B SIMON \u304C\u66F8\u3044\u305F\u30B3\u30FC\u30C9", regions: {
                        composer: [0.012, 0.14, 0.475, 0.16],
                        params: [0.012, 0.32, 0.475, 0.16],
                        tools: [0.012, 0.495, 0.475, 0.165],
                    } }), jsxRuntimeExports.jsx(Note, { children: "1 = \u6BB5\u53D6\u308A\uFF0C2 = \u30B7\u30FC\u30F3\u306E\u30D1\u30E9\u30E1\u30FC\u30BF\uFF0C3 = \u63D0\u4F9B\u30C4\u30FC\u30EB\u3068\u81EA\u4F5C\u30C4\u30FC\u30EB" })] })),
    },
    {
        id: 's07', chapter: '手法', sec: '反復',
        title: '次に直す失敗をエージェント自身が選ぶ',
        msg: '同じ原因の失敗をまとめ，数の多いものから直す（self-scheduling）',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Pipeline, { height: 160, steps: [
                        { label: '診断を読む', sub: '未解決のシーン' },
                        { label: '原因で分ける', sub: '最大の塊を選ぶ', tone: 'accent', anchor: 'cluster' },
                        { label: '仮説を立てる', sub: '結果を予測する', anchor: 'hypo' },
                        { label: '直して検証', sub: '数シーンまとめて' },
                        { label: '記録する', sub: '経験とスキル' },
                    ] }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 2, numbered: false, points: [
                            { title: '外れた仮説も残す', text: '予測と結果を記録し，同じ失敗を繰り返さない', anchor: 'refuted' },
                            { title: 'シーンごとの最良版を残す', text: '改良に失敗しても，解けたシーンは解けたまま', tone: 'accent', anchor: 'frontier' },
                        ] }) })] })),
    },
    {
        id: 's08', chapter: '手法', sec: '事例',
        title: '失敗の診断からどう動きを直したか',
        msg: 'トラッカーを変えずに，リファレンスの側で実行のずれを補う',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.67, gap: 32, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig4", w: 770, h: 480, crop: [0.105, 0, 0.895, 1], caption: "\u4E0A: \u7BB1\u306E\u8A2D\u7F6E\uFF0C\u4E0B: \u673A\u306E\u4E0B\u306E\u3057\u3083\u304C\u307F", reveal: [{ n: 1, r: [0.105, 0, 0.895, 0.405] }], regions: {
                    'crouch-before': [0.11, 0.495, 0.277, 0.41], 'crouch-after': [0.3975, 0.495, 0.277, 0.41],
                    force: [0.69, 0.43, 0.31, 0.54], 'box-after': [0.3975, 0.08, 0.277, 0.245], tilt: [0.69, 0, 0.31, 0.4],
                } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Stat, { value: "54% \u2192 86%", label: "\u3057\u3083\u304C\u307F\u306E\u6210\u529F\u7387", sub: "\u6700\u521D\u306E 13 \u2192 \u6B8B\u308A 51 \u30B7\u30FC\u30F3", tone: "accent", anchor: "stat-crouch" }), jsxRuntimeExports.jsx(Stat, { n: 1, value: "49\u00B0 \u2192 0.4\u00B0", label: "\u7BB1\u306E\u50BE\u304D", sub: "\u76F4\u7ACB\u306F 3/5 \u2192 5/5", tone: "accent", anchor: "stat-box" })] }) })),
    },
    {
        id: 's09', chapter: '手法', sec: '記憶',
        title: '何を忘れ，何を引き継ぐのか',
        msg: '検証済みの経験 E とスキル S だけを，次のシーンへ持っていく',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { fontSize: 24, columns: ['ファイル', '中身', '新しいセッションでは'], align: ['left', 'left', 'left'], colWidths: [260, 560, 320], rows: [
                        ['ログ L', '仮説，変更，結果', '消す'],
                        ['フロンティア F', 'シーンごとの最良プログラム', '消す'],
                        ['経験 E', '失敗の原因とトラッカーの限界', '引き継ぐ'],
                        ['スキル S', '使う条件が付いた Python ルーチン', '引き継ぐ'],
                    ], highlightRow: [2, 3], rowAnchors: { 0: 'row-l', 1: 'row-f', 2: 'row-e', 3: 'row-s' } }), jsxRuntimeExports.jsx(Callout, { n: 1, title: "SIMON-Gen", anchor: "gen", children: "\u305F\u307E\u3063\u305F\u30B9\u30AD\u30EB\u3092 1 \u672C\u306E Python \u306B\u56FA\u3081\uFF0CLLM \u3092\u547C\u3070\u305A\u306B\u52D5\u4F5C\u3092\u4F5C\u308B" })] })),
    },
    {
        id: 's10', chapter: '手法', sec: 'HERO-S',
        title: 'トラッカー HERO-S は何を見て動くのか',
        msg: '手先のずれに加え，ワールド座標でのベースのずれも入力する',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "heros", tex: String.raw `a_t=\pi(@1,\ @2,\ @3)`, terms: [
                        { tex: String.raw `z_t,\,o_t`, label: 'リファレンスのトークンと，ロボット自身の状態', step: 1 },
                        { tex: String.raw `\Delta\mathcal{E}_t,\,\Delta\mathcal{E}_{t-4:t}`, label: '骨盤から見た手先のずれ（現在と直近の履歴）', step: 2 },
                        { tex: String.raw `\Delta\mathcal{B}_t`, label: '0.4 秒先までのリファレンスに対するベースのずれ', step: 3 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: 'a_t', label: '29 関節の目標位置への補正' },
                        { tex: String.raw `\Delta\mathcal{E}`, label: '手先（EE）の残差' },
                        { tex: String.raw `\Delta\mathcal{B}`, label: 'ベースの残差（オドメトリから計算）' },
                    ] })] })),
    },
    {
        id: 's11', chapter: '手法', sec: 'HERO-S',
        title: '位置のずれを戻せると文字の形に歩ける',
        msg: 'ローカルなトラッカーでは，歩くほど位置のずれがたまる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 36, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid07", w: 690, h: 460, from: 6, caption: "\u4E0A: HERO-S\uFF0C\u4E0B: SONIC\uFF08\u540C\u3058\u7D4C\u8DEF\u3092\u6B69\u304F\uFF09", anchor: "far" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Stat, { value: "130 \u6642\u9593", label: "HERO-S \u306E\u5B66\u7FD2\u306B\u4F7F\u3063\u305F\u52D5\u4F5C\u30C7\u30FC\u30BF", sub: "\u968E\u6BB5\uFF0C\u6905\u5B50\uFF0C\u7BB1\u306E\u52D5\u4F5C\u3092\u542B\u3080", anchor: "hours", n: 1 }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read-scratch", children: "\u300C\u30BC\u30ED\u304B\u3089\u300D\u306F\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u306E\u77E5\u8B58\u306E\u8A71\u3067\uFF0C\u4F53\u306E\u52D5\u304B\u3057\u65B9\u306F HERO-S \u304C\u5B66\u7FD2\u6E08\u307F" })] }) })),
    },
    {
        id: 's12', chapter: '実験', sec: '主結果',
        title: '1,856 シーンのうち何割を解けたか',
        msg: '学習済みの歩行を使う ASPIRE を約 22 ポイント上回る',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.57, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 660, h: 470, title: "3 \u7CFB\u7D71\u306E\u5E73\u5747\u6210\u529F\u7387", unit: "%", yMax: 100, categories: mainResult.categories, series: [{ name: '成功率', values: mainResult.values }], highlight: "SIMON", anchors: { SIMON: 'bar-simon', ASPIRE: 'bar-aspire' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: '移動，物の把持と配置，箱の運搬', anchor: 'families' },
                            { text: '1 シーン 10 試行まで，128 シーンで 4 時間', anchor: 'budget' },
                            'シーンの形状は既知',
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read-trials", children: "98.4% \u306F 10 \u56DE\u4EE5\u5185\u306B\u89E3\u3051\u305F\u5272\u5408\uFF0E\u521D\u898B\u3067 1 \u56DE\u306A\u3089\uFF0CSIMON-Gen \u306E 91.6% \u304C\u76EE\u5B89" })] }) })),
    },
    {
        id: 's13', chapter: '実験', sec: 'アブレーション',
        title: 'どの部品を外すと解けなくなるか',
        msg: '順番の選択，トラッカー，記憶の 3 つが成功率を大きく左右する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.62, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 720, h: 470, horizontal: true, title: "4 \u6642\u9593\u3067\u306E\u6210\u529F\u7387", unit: "%", yMax: 100, categories: ablation.categories, series: [{ name: '成功率', values: ablation.values }], highlight: "SIMON", anchors: { 'シーンの順番を固定': 'bar-order', '記憶 E, S なし': 'bar-memory', 'SONIC に交換': 'bar-sonic', 'ASPIRE（比較）': 'bar-aspire', '提供ツールなし': 'bar-tools' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Stat, { value: "\u221241.8 pt", label: "HERO-S \u3092 SONIC \u306B\u4EA4\u63DB", anchor: "stat-sonic" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read-tracker", children: "SONIC \u7248\u306F ASPIRE \u306B\u5C4A\u304B\u306A\u3044\uFF0E\u52DD\u3066\u305F\u306E\u306F\uFF0C\u30B3\u30FC\u30C9\u3068 HERO-S \u306E\u7D44\u307F\u5408\u308F\u305B" })] }) })),
    },
    {
        id: 's14', chapter: '実験', sec: '記憶の効果',
        title: '記憶があると初回の試行から解けるのか',
        msg: '解いたシーンが増えるほど，新しいシーンを 1 回目で解けるようになる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.52, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 600, h: 470, title: "\u64CD\u4F5C\u30BF\u30B9\u30AF\u306E\u521D\u56DE\u6210\u529F\u7387", unit: "%", yMax: 100, categories: firstAttempt.categories, series: [{ name: '初回成功率', values: firstAttempt.values }], highlight: '記憶あり\n81〜128 番目', anchors: { '記憶なし': 'bar-iso', '記憶あり\n1〜5 番目': 'bar-early', '記憶あり\n81〜128 番目': 'bar-late' } }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['机の下を這うタスク', '試行の合計'], rows: [['教訓の文章だけ引き継ぐ', '811'], ['引き継ぎなし（元の動作あり）', '478']], rowAnchors: { 0: 'row-text', 1: 'row-empty' } }), jsxRuntimeExports.jsx(Callout, { tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read-next", children: "\u6B21\u306F\uFF0C\u7D4C\u9A13 E \u3068\u30B9\u30AD\u30EB S \u3092\u5225\u3005\u306B\u5916\u3057\u3066\uFF0C\u3069\u3061\u3089\u304C\u52B9\u304F\u304B\u3092\u898B\u305F\u3044" })] }) }) })),
    },
    {
        id: 's15', chapter: '実験', sec: '公開ベンチマーク',
        title: 'シーンの形状を渡さなくても解けるか',
        msg: 'デモなしで，デモ約 50 本の方策の最高値を上回った',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.57, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 660, h: 470, title: "HumanoidDojo \u306E\u6210\u529F\u7387", unit: "%", yMax: 60, categories: dojo.categories, series: [{ name: '成功率', values: dojo.values }], highlight: 'SIMON\n48 時間', anchors: { 'SIMON\n48 時間': 'bar-48', 'Xiaomi-1\nデモ約 50 本': 'bar-xiaomi', 'SIMON 24 時間\n（SONIC）': 'bar-dojo-sonic' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Note, { label: "\u6761\u4EF6", children: "HERO-S \u306F\u5185\u90E8\u3067\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u306E\u9AA8\u76E4\u59FF\u52E2\u3092\u4F7F\u3046\uFF0ESONIC \u7248\u306F\u4F7F\u308F\u306A\u3044" }), jsxRuntimeExports.jsx(Stat, { n: 1, value: "$24K\u301C28K", label: "48 \u6642\u9593\u306E\u63A2\u7D22\u306B\u304B\u304B\u3063\u305F API \u6599\u91D1", anchor: "cost" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read-cost", children: "\u30C7\u30E2\u96C6\u3081\u306E\u624B\u9593\u304C\uFF0C\u63A2\u7D22\u306E\u8A08\u7B97\u8CBB\u7528\u306B\u7F6E\u304D\u63DB\u308F\u3063\u3066\u3044\u308B" })] }) })),
    },
    {
        id: 's16', chapter: '応用', sec: 'Sim-to-Real',
        title: '合成した動作で実機のポリシーを学習する',
        msg: '頭部の深度画像で動く SIMON Planner が，実機で 60 回中 53 回成功',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Pipeline, { height: 96, steps: [
                        { label: 'SIMON-Gen' },
                        { label: '約 60 万エピソード', anchor: 'episodes' },
                        { label: 'SIMON Planner', tone: 'accent', anchor: 'planner' },
                        { label: 'HERO-S', tone: 'blue' },
                    ] }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.52, gap: 32, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid40", w: 600, h: 380, from: 4, caption: "\u5E8A\u306E\u7BB1\u3092\u6301\u3061\u4E0A\u3052\u3066\u30C6\u30FC\u30D6\u30EB\u3078\uFF08\u5B9F\u6A5F\uFF09", anchor: "box-real" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['評価', '成功率'], rows: [['シミュレーション全体', '59.2%'], ['実機（移動と箱）', '53/60']], rowAnchors: { 0: 'row-sim', 1: 'row-real' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read-scope", children: "\u5B9F\u6A5F\u306E\u8A55\u4FA1\u306B\u306F\uFF0C\u82E6\u624B\u306A\u72ED\u3044\u9699\u9593\u3068\u5C0F\u7269\u306E\u628A\u6301\u304C\u5165\u3063\u3066\u3044\u306A\u3044" })] }) })] })),
    },
    {
        id: 's17', chapter: '応用', sec: '実機での学習',
        title: 'シミュレータなしで実機だけで学べるか',
        msg: '各タスク 10 回の試行の中で直し，6 タスク平均 60% で最後まで成功',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 32, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid32", w: 640, h: 440, from: 5, caption: "\u83D3\u5B50\u888B\u3092\u540C\u3058\u7A2E\u985E\u306E\u5217\u306B\u7F6E\u304F\uFF089 \u56DE\u76EE\u306E\u8A66\u884C\uFF09", anchor: "snack" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(Table, { fontSize: 20, columns: ['タスク', '最後まで成功'], rows: realTasks, rowAnchors: { 1: 'row-snack', 4: 'row-fridge' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read-avg", children: "60% \u306F\u5B66\u7FD2\u306E\u9014\u4E2D\u3082\u542B\u3080\u5E73\u5747\u3067\uFF0C\u5B66\u3073\u7D42\u3048\u305F\u5F8C\u306E\u6210\u529F\u7387\u3067\u306F\u306A\u3044" })] }) })),
    },
    {
        id: 's18', chapter: 'まとめ', sec: '要点',
        title: 'SIMON から何が分かったか',
        msg: '全身動作をコードで書けば，実行の診断から直して再利用できる',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 2, points: [
                        { title: 'コードで動作を作る', text: '実行の診断から，原因の場所を直す', anchor: 'sum-code' },
                        { title: '記憶を引き継ぐ', text: '重みは変えず，初回成功率が 34.7% から 77.3% へ', anchor: 'sum-memory' },
                        { title: 'トラッカーが支える', text: 'SONIC に替えると 98.4% から 56.6% へ下がる', anchor: 'sum-tracker', tone: 'accent' },
                        { title: '残る課題', text: '深度カメラの視野，素早い動き，API の待ち時間', anchor: 'sum-limit' },
                    ] }), jsxRuntimeExports.jsx(Note, { children: "\u8AD6\u6587\u306B\u306F\u30E2\u30FC\u30B7\u30E7\u30F3\u30EA\u30BF\u30FC\u30B2\u30C6\u30A3\u30F3\u30B0\u3078\u306E\u5FDC\u7528\u3082\u3042\u308B" })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
