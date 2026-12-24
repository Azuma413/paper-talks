import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const TASKS = ['黒板を拭く', '戸棚を開ける', '戸棚を閉める', '引き出しを開ける\n（手元が隠れる）'];
const WITHOUT_FORCE = [22, 36, 30, 30];
const WITH_FORCE = [58, 70, 72, 76];
const MEAN_GAIN = '+39.5 pt';

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,MUTED,Note,PaperFigure,Pipeline,ProjectVideo,Stack,Stat,Step,Svg,SvgBox,SymbolLegend,Table,Tex,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: '位置と力の統一ポリシー（Unified Force-Position Policy）の解説' };
const Wall = ({ x, handX, label, sub, anchor, color }) => (jsxRuntimeExports.jsxs("g", { "data-anchor": anchor, children: [jsxRuntimeExports.jsx("rect", { x: x + 250, y: 20, width: 26, height: 170, fill: palette.fillBlue, stroke: palette.navy, strokeWidth: 2 }), jsxRuntimeExports.jsx("text", { x: x + 288, y: 112, fontSize: 20, fill: palette.ink, children: "\u9ED2\u677F" }), jsxRuntimeExports.jsx("rect", { x: x + handX - 90, y: 84, width: 90, height: 42, rx: 8, fill: palette.soft, stroke: color, strokeWidth: 3 }), jsxRuntimeExports.jsx("text", { x: x + handX - 45, y: 112, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u624B\u5148" }), jsxRuntimeExports.jsx("text", { x: x + 180, y: 226, textAnchor: "middle", fontSize: 24, fontWeight: 700, fill: color, children: label }), jsxRuntimeExports.jsx("text", { x: x + 180, y: 256, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: sub })] }));
const SPRING = 'M40,130 L70,130 L82,105 L106,155 L130,105 L154,155 L178,105 L202,155 L214,130 L240,130';
const slides = [
    {
        id: 's01', kind: 'cover', chapter: '論文解説',
        title: '脚ロボットの位置制御と力制御を 1 つのポリシーで学ぶ',
        msg: 'Learning a Unified Policy for Position and Force Control in Legged Loco-Manipulation',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Peiyuan Zhi, Peiyang Li, Jianqin Yin, Baoxiong Jia, Siyuan Huang\uFF08CoRL 2025\uFF09" }),
    },
    {
        id: 's02', chapter: '背景', sec: '接触の多い作業', steps: 1,
        title: '位置だけを追うと押す強さが決まらない',
        msg: '接触の多い作業では，軌道だけでなく力の情報も要る',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 270, children: [jsxRuntimeExports.jsx(Wall, { x: 60, handX: 190, label: "\u677F\u304B\u3089\u96E2\u308C\u308B", sub: "\u63A5\u89E6\u304C\u5207\u308C\u3066\u62ED\u3051\u306A\u3044", anchor: "gap", color: palette.blue }), jsxRuntimeExports.jsx(Wall, { x: 660, handX: 248, label: "\u62BC\u3057\u8FBC\u307F\u3059\u304E\u308B", sub: "\u529B\u304C\u904E\u5927\u306B\u306A\u308B", anchor: "push", color: palette.accent }), jsxRuntimeExports.jsx(Arrow, { x1: 740, y1: 60, x2: 890, y2: 60, color: palette.accent, width: 5 }), jsxRuntimeExports.jsx("text", { x: 540, y: 40, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 2, numbered: false, points: [
                            { title: '軌道が中心のデータセット', text: '模倣学習のデータに，接触の情報が入っていない', anchor: 'dataset' },
                            { title: '力覚センサがない', text: '接触力を直接は測れないロボットが対象', tone: 'accent', anchor: 'sensor' },
                        ] }) })] })),
    },
    {
        id: 's03', chapter: '背景', sec: '関連研究', steps: 1,
        title: '力と位置の両立はどこまで研究されていたか',
        msg: '古典制御の力と位置の関係を，1 つの強化学習ポリシーに取り込む',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { fontSize: 24, colWidths: [400, 370, 414], align: ['left', 'left', 'left'], columns: ['これまでの流れ', 'できていたこと', 'この論文が変えた所'], rows: [
                        ['全身制御（WBC）と力制御', '力と位置の両立', '1 つのポリシーで学習'],
                        ['インピーダンス制御など', '力と位置の関係の定式化', '式を学習の目標値に使う'],
                        ['RL による脚ロボットの操作', '正確な位置制御', '力コマンドも入力にする'],
                    ], rowAnchors: { 0: 'row-wbc', 1: 'row-imp', 2: 'row-rl' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u65B0\u3057\u3044\u306E\u306F\u529B\u306E\u63A8\u5B9A\u3088\u308A\uFF0C\u53E4\u5178\u7684\u306A\u5F0F\u3092\u5B66\u7FD2\u76EE\u6A19\u306B\u3057\u305F\u6240" })] })),
    },
    {
        id: 's04', chapter: '手法', sec: '全体像', steps: 1,
        title: '下位で力と位置を扱い，上位で作業を学ぶ',
        msg: '下位ポリシーが推定した力を，上位の模倣学習の入力に使う',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Pipeline, { height: 170, steps: [
                        { label: '強化学習', sub: 'シミュレータ', anchor: 'rl' },
                        { label: '下位ポリシー', sub: '動作と外力の推定', tone: 'accent', anchor: 'low' },
                        { label: 'データ収集', sub: '実機の遠隔操作', n: 1, anchor: 'collect' },
                        { label: '上位ポリシー', sub: '模倣学習', tone: 'blue', n: 1, anchor: 'high' },
                    ] }), jsxRuntimeExports.jsx(KeyPoints, { columns: 2, points: [
                        { title: '前半: 下位ポリシーを作る', text: '位置と力のコマンドに従い，外からかかる力も推定する', tone: 'accent' },
                        { title: '後半: 上位ポリシーを作る', text: '画像と推定した力から，位置と力のコマンドを出す', n: 1 },
                    ] })] })),
    },
    {
        id: 's05', chapter: '手法', sec: '定式化', steps: 1,
        title: '力とずれの関係をばねの式で表す',
        msg: '手先の動きは遅いとみなし，剛性の項だけを残す',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.62, gap: 32, left: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Equation, { size: 26, label: "\u30A4\u30F3\u30D4\u30FC\u30C0\u30F3\u30B9\u5236\u5FA1\u306E\u5F0F\uFF08\u8AD6\u6587\u306E\u5F0F 1\uFF09", tex: String.raw `F=\htmlData{anchor=k-term}{K(x-x^{\mathrm{des}})}+\htmlData{anchor=d-term}{D(\dot x-\dot x^{\mathrm{des}})}+\htmlData{anchor=m-term}{M(\ddot x-\ddot x^{\mathrm{des}})}` }), jsxRuntimeExports.jsx(Equation, { n: 1, size: 34, anchor: "spring-eq", label: "\u901F\u5EA6\u3068\u52A0\u901F\u5EA6\u306E\u9805\u3092\u7701\u3044\u305F\u5F0F", tex: String.raw `F=K(x-x^{\mathrm{des}})` })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsxs(Svg, { w: 420, h: 210, children: [jsxRuntimeExports.jsx("line", { x1: 40, y1: 60, x2: 40, y2: 190, stroke: palette.navy, strokeWidth: 5 }), jsxRuntimeExports.jsx("path", { d: SPRING, fill: "none", stroke: palette.blue, strokeWidth: 4 }), jsxRuntimeExports.jsx(SvgBox, { x: 240, y: 95, w: 90, h: 70, label: "\u624B\u5148" }), jsxRuntimeExports.jsx(Arrow, { x1: 335, y1: 130, x2: 410, y2: 130, color: palette.accent, width: 5 }), jsxRuntimeExports.jsx("text", { x: 372, y: 112, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.accent, children: "\u529B F" }), jsxRuntimeExports.jsx("text", { x: 136, y: 88, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.blue, children: "\u525B\u6027 K" }), jsxRuntimeExports.jsx("text", { x: 210, y: 200, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: String.raw `x,\ x^{\mathrm{des}}`, label: '実際の位置，目標の位置' },
                            { tex: 'K', label: '剛性（ばねの硬さ）' },
                            { tex: 'D', label: '減衰' },
                            { tex: 'M', label: '等価的な質量' },
                        ] })] }) })),
    },
    {
        id: 's06', chapter: '手法', sec: '定式化', steps: 3,
        title: '位置と力を 1 つの目標位置にまとめる',
        msg: '力の過不足を位置のずれに直し，位置コマンドに足す',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "target", size: 36, tex: String.raw `x^{\mathrm{target}} = @1 + \frac{@2 + @3}{K}`, terms: [
                        { tex: String.raw `x^{\mathrm{cmd}}`, label: '位置コマンド: 力がなければ，ここが目標になる', step: 1 },
                        { tex: String.raw `F^{\mathrm{ext}}`, label: '外乱: 押された向きに目標をずらす', step: 2 },
                        { tex: String.raw `(F^{\mathrm{cmd}}-F^{\mathrm{react}})`, label: '力コマンドと反力の差: 足りない分だけ目標を先へ進める', step: 3 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: String.raw `F^{\mathrm{cmd}}`, label: '環境に加えたい力' },
                        { tex: String.raw `F^{\mathrm{react}}`, label: '環境から返る反力' },
                        { tex: 'K', label: '剛性: 大きいほど，力による目標のずれは小さい' },
                    ] })] })),
    },
    {
        id: 's07', chapter: '手法', sec: '制御モード', steps: 1,
        title: '1 本の式から 4 つの制御モードが出る',
        msg: 'どの力が働くかで，同じ式が別の制御になる',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { fontSize: 24, colWidths: [330, 400, 454], align: ['left', 'left', 'left'], columns: ['制御モード', '働く力', '目標位置'], rows: [
                        ['位置制御', 'なし', jsxRuntimeExports.jsx(Tex, { children: String.raw `x^{\mathrm{cmd}}` })],
                        ['力制御', '力コマンドと反力', jsxRuntimeExports.jsx(Tex, { children: String.raw `x^{\mathrm{cmd}}+(F^{\mathrm{cmd}}-F^{\mathrm{react}})/K` })],
                        ['インピーダンス制御', '外乱', jsxRuntimeExports.jsx(Tex, { children: String.raw `x^{\mathrm{cmd}}+F^{\mathrm{ext}}/K` })],
                        ['ハイブリッド制御', '垂直な向きだけ力コマンド', '進む向きは位置，垂直は力'],
                    ], rowAnchors: { 1: 'row-force', 2: 'row-impedance', 3: 'row-hybrid' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "K \u306F\u30B3\u30DE\u30F3\u30C9\u306B\u542B\u307E\u308C\u306A\u3044\u306E\u3067\uFF0C\u52D5\u304D\u306E\u786C\u3055\u306F\u5B66\u7FD2\u6642\u306B\u6C7A\u307E\u3063\u3066\u3044\u308B\u3068\u8AAD\u3081\u308B" })] })),
    },
    {
        id: 's08', chapter: '手法', sec: '胴体への拡張',
        title: '胴体では力を速度のずれに直す',
        msg: '押された力の分だけ，歩く速度の目標を変える',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.42, gap: 32, left: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Equation, { size: 30, label: "\u80F4\u4F53\u306E\u76EE\u6A19\u901F\u5EA6\uFF08\u8AD6\u6587\u306E\u5F0F 4\uFF09", tex: String.raw `v^{\mathrm{target}} = \htmlData{anchor=v-cmd}{v^{\mathrm{cmd}}} + \htmlData{anchor=v-force}{\frac{F_{\mathrm{base}}}{D}}` }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                            { tex: String.raw `v^{\mathrm{cmd}}`, label: '速度コマンド' },
                            { tex: String.raw `F_{\mathrm{base}}`, label: '胴体にかかる正味の力' },
                            { tex: 'D', label: '減衰' },
                        ] }), jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: '前進コマンドと力の補正が打ち消し合うと，目標の速度は 0 になる', anchor: 'cancel' },
                        ] })] }), right: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid10", w: 660, h: 440, caption: "\u524D\u9032\u30B3\u30DE\u30F3\u30C9\u4E2D\u306B\u62BC\u3059\uFF08\u4E0A: \u63D0\u6848\u624B\u6CD5\uFF0C\u4E0B: \u30D9\u30FC\u30B9\u30E9\u30A4\u30F3\uFF09", anchor: "g1-video" }) })),
    },
    {
        id: 's09', chapter: '手法', sec: 'ポリシーの構成', steps: 1,
        title: '履歴から動作と外力を同時に出す',
        msg: '推定器の出力が，実機で力覚センサの代わりになる',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.63, gap: 32, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 740, h: 470, crop: [0, 0, 0.662, 0.622], caption: "\u5F37\u5316\u5B66\u7FD2\u3067\u4F5C\u308B\u4E0B\u4F4D\u30DD\u30EA\u30B7\u30FC", regions: {
                    history: [0.034, 0.345, 0.128, 0.205], encoder: [0.18, 0.085, 0.105, 0.236], actor: [0.361, 0.136, 0.123, 0.136],
                    estimator: [0.237, 0.381, 0.123, 0.136], mse: [0.417, 0.34, 0.187, 0.217],
                } }), right: jsxRuntimeExports.jsx(Bullets, { size: 24, gap: 22, items: [
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u5165\u529B" }), ": \u904E\u53BB 32 \u30B9\u30C6\u30C3\u30D7\u306E\u72B6\u614B\u3068\u30B3\u30DE\u30F3\u30C9"] }), anchor: 'input-text' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u30A2\u30AF\u30BF\u30FC" }), ": \u95A2\u7BC0\u306E\u76EE\u6A19\u89D2\u5EA6\u3092 50 Hz \u3067\u51FA\u3059"] }), anchor: 'actor-text' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u63A8\u5B9A\u5668" }), ": \u5916\u529B\uFF0C\u624B\u5148\u306E\u4F4D\u7F6E\uFF0C\u80F4\u4F53\u306E\u901F\u5EA6\u3092\u63A8\u5B9A\u3059\u308B"] }), n: 1, anchor: 'est-text' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u6B63\u89E3" }), ": \u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u306E\u5916\u529B\uFF0E\u4E8C\u4E57\u8AA4\u5DEE\u3067\u5B66\u7FD2\u3059\u308B"] }), n: 1, anchor: 'label-text' },
                ] }) })),
    },
    {
        id: 's10', chapter: '手法', sec: '学習', steps: 2,
        title: '力の組み合わせをシミュレータで経験させる',
        msg: '力を含む目標位置に近づくほど，報酬が高くなる',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 36, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig2", w: 574, h: 420, crop: [0.468, 0.715, 0.303, 0.282], caption: "\u529B\u30B3\u30DE\u30F3\u30C9\uFF08\u9752\uFF09\u3068\u5916\u4E71\uFF08\u8D64\uFF09\u306E\u52A0\u3048\u65B9\u306E\u4F8B", regions: { sampling: [0.51, 0.74, 0.25, 0.23] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Equation, { n: 1, size: 28, label: "\u624B\u5148\u306E\u5831\u916C\uFF08\u91CD\u307F 2.0\uFF09", tex: String.raw `r=\exp\left(-\,\htmlData{anchor=reward-err}{\lVert x_{\mathrm{ee}}-x^{\mathrm{target}}\rVert}\,/\,0.5\right)` }), jsxRuntimeExports.jsxs(Note, { n: 1, label: "\u8A18\u53F7", children: [jsxRuntimeExports.jsx(Tex, { children: String.raw `x_{\mathrm{ee}}` }), " \u306F\u5B9F\u969B\u306E\u624B\u5148\u306E\u4F4D\u7F6E"] }), jsxRuntimeExports.jsx(Step, { n: 2, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 2, points: [
                                { title: '第 1 段階', text: '歩行と，全身で手を伸ばす動き', anchor: 'stage1' },
                                { title: '第 2 段階', text: '力コマンドと外乱を加える', tone: 'accent', anchor: 'stage2' },
                            ] }) })] }) })),
    },
    {
        id: 's11', chapter: '実験', sec: '実機デモ', steps: 1,
        title: '同じポリシーで支えることも耐えることもできる',
        msg: '追加の学習をせず，コマンドの与え方で動きを切り替える',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 32, left: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid06", w: 576, h: 390, from: 0, to: 13, caption: "\u529B\u5236\u5FA1\uFF08\u5DE6: \u30B3\u30DE\u30F3\u30C9 0 N\uFF0C\u53F3: 25 N\uFF09", anchor: "dumbbell" }), jsxRuntimeExports.jsx(Note, { label: "\u6761\u4EF6", children: "2.5 kg \u306E\u30C0\u30F3\u30D9\u30EB\u3092\u624B\u5148\u306B\u4ED8\u3051\u308B" })] }), right: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Stack, { gap: 16, children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid04", w: 576, h: 390, caption: "\u30A4\u30F3\u30D4\u30FC\u30C0\u30F3\u30B9\u5236\u5FA1\uFF08\u7DB1\u5F15\u304D\uFF09", anchor: "tug" }), jsxRuntimeExports.jsx(Note, { label: "\u52D5\u304D", children: "\u76EE\u6A19\u304B\u3089\u305A\u308C\u308B\u307B\u3069\u5F37\u304F\u5F15\u304D\u8FD4\u3059" })] }) }) })),
    },
    {
        id: 's12', chapter: '実験', sec: '制御の精度', steps: 1,
        title: '指示した力をどこまで正確に出せるか',
        msg: '実機の前後方向（X 軸）では，平均誤差が 10 N 以内に収まる',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.66, gap: 32, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig3", w: 780, h: 490, crop: [0.688, 0.475, 0.306, 0.45], caption: "X \u8EF8\u306E\u529B\uFF08\u9ED2: \u30B3\u30DE\u30F3\u30C9\uFF0C\u8D64: \u5B9F\u6E2C\uFF0C\u9752: \u63A8\u5B9A\uFF09", regions: { steps: [0.76, 0.52, 0.215, 0.3] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Stat, { value: "10 N \u4EE5\u5185", label: "\u529B\u306E\u5E73\u5747\u8AA4\u5DEE\uFF08\u5B9F\u6A5F\uFF09", sub: "\u624B\u5148\u306E\u4F4D\u7F6E 5 \u304B\u6240\u3067\u6E2C\u5B9A", tone: "accent", anchor: "force-err" }), jsxRuntimeExports.jsx(Stat, { n: 1, value: "0.1 m \u4EE5\u5185", label: "\u624B\u5148\u306E\u8FFD\u5F93\u8AA4\u5DEE\uFF08\u5927\u534A\uFF09", sub: "\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3", anchor: "pos-err" })] }) })),
    },
    {
        id: 's13', chapter: '実験', sec: '制御の精度', steps: 1,
        title: '横方向では推定が実測より小さく出る',
        msg: 'Y 軸は，シミュレータと実機の差が特に目立つ',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 32, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "figu4a", w: 700, h: 480, caption: "Y \u8EF8\u306E\u529B\uFF08\u00D7: \u30B3\u30DE\u30F3\u30C9\uFF0C\u8D64: \u5B9F\u6E2C\uFF0C\u9752: \u63A8\u5B9A\uFF09", regions: { right: [0.86, 0.1, 0.13, 0.28] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 24, columns: ['40 N のコマンド', '図の読み取り値'], rows: [['実測', '約 55 N'], ['推定', '約 32 N']], rowAnchors: { 0: 'measured', 1: 'estimated' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u63A8\u5B9A\u3057\u305F\u529B\u306F\uFF0C\u529B\u306E\u4E0A\u9650\u3092\u76E3\u8996\u3059\u308B\u5024\u306B\u306F\u5411\u304B\u306A\u3044" })] }) })),
    },
    {
        id: 's14', chapter: '実験', sec: '模倣学習の設定', steps: 1,
        title: '推定した力を模倣学習の入力に加える',
        msg: '上位が位置と力のコマンドを決め，下位が全身の動きに変える',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 300, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 10, w: 250, h: 76, label: "\u30AB\u30E1\u30E9\u753B\u50CF", anchor: "in-image" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 112, w: 250, h: 76, label: "\u30ED\u30DC\u30C3\u30C8\u306E\u72B6\u614B", anchor: "in-state" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 214, w: 250, h: 76, label: "\u63A8\u5B9A\u3057\u305F\u529B", tone: "accent", anchor: "in-force" }), jsxRuntimeExports.jsx(Arrow, { x1: 256, y1: 48, x2: 344, y2: 120 }), jsxRuntimeExports.jsx(Arrow, { x1: 256, y1: 150, x2: 344, y2: 150 }), jsxRuntimeExports.jsx(Arrow, { x1: 256, y1: 252, x2: 344, y2: 180 }), jsxRuntimeExports.jsx(SvgBox, { x: 352, y: 85, w: 250, h: 130, label: "\u4E0A\u4F4D\u30DD\u30EA\u30B7\u30FC", sub: "\u62E1\u6563\u30E2\u30C7\u30EB\uFF0C2 Hz", tone: "blue", anchor: "high" }), jsxRuntimeExports.jsx(Arrow, { n: 1, x1: 608, y1: 150, x2: 876, y2: 150 }), jsxRuntimeExports.jsx(Step, { as: "g", n: 1, children: jsxRuntimeExports.jsx("text", { x: 740, y: 128, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.accent, "data-anchor": "commands", children: "\u4F4D\u7F6E\u3068\u529B\u306E\u30B3\u30DE\u30F3\u30C9" }) }), jsxRuntimeExports.jsx(SvgBox, { n: 1, x: 884, y: 85, w: 300, h: 130, label: "\u4E0B\u4F4D\u30DD\u30EA\u30B7\u30FC", sub: "\u5B66\u7FD2\u6E08\u307F\uFF0C50 Hz", anchor: "low" })] }), jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['比較する条件', '下位ポリシー', '推定した力の入力', '力コマンド'], align: ['left', 'center', 'center', 'center'], rows: [['ベースライン', '同じ', 'なし', 'なし'], ['提案手法', '同じ', 'あり', 'あり']], highlightRow: 1, rowAnchors: { 0: 'row-base' } })] })),
    },
    {
        id: 's15', chapter: '実験', sec: '黒板拭き', steps: 1,
        title: '黒板拭きの間に押す力はどう推移するか',
        msg: '提案手法は，拭いている間も安定した力で押し続ける',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 32, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid08", w: 576, h: 400, caption: "\u5DE6: \u30D9\u30FC\u30B9\u30E9\u30A4\u30F3\uFF0C\u53F3: \u63D0\u6848\u624B\u6CD5", anchor: "wipe-video" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(PaperFigure, { n: 1, fig: "fig4", w: 576, h: 330, crop: [0.015, 0.325, 0.3, 0.27], caption: "\u9752\u306E\u5B9F\u7DDA: X \u8EF8\u306E\u30B3\u30DE\u30F3\u30C9\uFF0C\u9752\u306E\u7834\u7DDA: \u63A8\u5B9A", regions: { cmd: [0.17, 0.405, 0.14, 0.022], pred: [0.17, 0.35, 0.14, 0.035] } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u5DEE\u306E\u5206\u306F\uFF0C\u4F4D\u7F6E\u30B3\u30DE\u30F3\u30C9\u3067\u62BC\u3057\u8FBC\u3093\u3067\u3044\u308B\u3068\u8AAD\u3081\u308B" })] }) })),
    },
    {
        id: 's16', chapter: '実験', sec: '成功率', steps: 2,
        title: '力の情報で 4 タスクの成功率はどう変わるか',
        msg: '4 タスクすべてで，力を使うほうが 34 ポイント以上高い',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.65, gap: 32, left: jsxRuntimeExports.jsx(BarChart, { w: 760, h: 480, title: "\u5B9F\u6A5F\u3067\u306E\u6210\u529F\u7387\uFF08\u5404 50 \u56DE\uFF09", unit: "%", yMax: 100, categories: TASKS, series: [{ name: '力なし（ベースライン）', values: WITHOUT_FORCE }, { name: '力あり（提案手法）', values: WITH_FORCE }], anchors: { [TASKS[3]]: 'bar-drawer', [TASKS[1]]: 'bar-open' }, anchor: "chart" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 22, children: [jsxRuntimeExports.jsx(Stat, { n: 1, value: MEAN_GAIN, label: "\u5E73\u5747\u6210\u529F\u7387\u306E\u5DEE", sub: "29.5% \u2192 69%", tone: "accent", anchor: "gain" }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "3 mm \u306E\u62BC\u3057\u8FBC\u307F\u306F\uFF0C\u4F4D\u7F6E\u306E\u8AA4\u5DEE\u306B\u57CB\u3082\u308C\u308B\u306E\u3067\u529B\u3067\u898B\u5206\u3051\u308B" })] }) })),
    },
    {
        id: 's17', chapter: 'まとめ', sec: '限界と次の実験', steps: 1,
        title: 'まだ分からないことと次に試したいこと',
        msg: '推定の精度と，扱える接触点の数に課題が残る',
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.42, gap: 36, left: jsxRuntimeExports.jsx(Bullets, { size: 26, gap: 26, items: [
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u901F\u304F\u5909\u5316\u3059\u308B\u63A5\u89E6" }), "\u3067\u306F\u63A8\u5B9A\u306E\u7CBE\u5EA6\u304C\u843D\u3061\u308B"] }), anchor: 'limit-fast' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u4F5C\u696D\u7A7A\u9593\u306E\u7AEF" }), "\u3067\u3082\u7CBE\u5EA6\u304C\u843D\u3061\u308B"] }), anchor: 'limit-edge' },
                    { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u529B\u306E\u63A8\u5B9A\u306F\u4E3B\u306B", jsxRuntimeExports.jsx(Em, { children: "\u63A5\u89E6 1 \u70B9" }), "\u304C\u5BFE\u8C61"] }), anchor: 'limit-point' },
                ] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 24, columns: ['力の入力', '力コマンド', '実験'], align: ['center', 'center', 'left'], rows: [['なし', 'なし', '論文にある'], ['あり', 'なし', '試したい'], ['なし', 'あり', '試したい'], ['あり', 'あり', '論文にある']], highlightRow: [1, 2], rowAnchors: { 1: 'only-in', 2: 'only-out' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u7247\u65B9\u3060\u3051\u3092\u6B8B\u305B\u3070\uFF0C\u52B9\u3044\u305F\u7406\u7531\u3092\u5207\u308A\u5206\u3051\u3089\u308C\u308B" })] }) })),
    },
    {
        id: 's18', chapter: 'まとめ', sec: '要点',
        title: 'この論文の要点',
        msg: '位置と力を 1 つのポリシーで扱い，推定した力を模倣学習にも生かす',
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                        { title: '1 つの目標位置', text: 'ばねの式で，位置と力のコマンドをまとめる', anchor: 'sum1' },
                        { title: '力覚センサなし', text: '状態の履歴から外力を推定し，押す・耐える・付いていく動きを出す', anchor: 'sum2' },
                        { title: '模倣学習にも効く', text: '4 タスクの平均成功率が 39.5 ポイント上がる', tone: 'accent', anchor: 'sum3' },
                    ] }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 170, children: [jsxRuntimeExports.jsx(SvgBox, { x: 40, y: 35, w: 300, h: 100, label: "\u4F4D\u7F6E\u3068\u529B\u306E\u30B3\u30DE\u30F3\u30C9" }), jsxRuntimeExports.jsx(Arrow, { x1: 350, y1: 85, x2: 432, y2: 85 }), jsxRuntimeExports.jsx(SvgBox, { x: 442, y: 35, w: 300, h: 100, label: "\u7D71\u4E00\u30DD\u30EA\u30B7\u30FC", sub: "\u52D5\u4F5C\uFF0B\u5916\u529B\u306E\u63A8\u5B9A", tone: "accent" }), jsxRuntimeExports.jsx(Arrow, { x1: 752, y1: 85, x2: 834, y2: 85, color: MUTED }), jsxRuntimeExports.jsx(SvgBox, { x: 844, y: 35, w: 300, h: 100, label: "\u63A5\u89E6\u306E\u591A\u3044\u4F5C\u696D" })] })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
