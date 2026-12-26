import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const episodeSeconds = {
    categories: ['LIBERO', 'Meta-World', 'ManiSkill 3', 'RoboTwin 2.0', 'RoboPaint', 'RoboLab-120', 'RoboDojo'],
    values: [46.4, 112.1, 152.0, 209.0, 416.5, 737.0, 946.8],
};
const mainAverage = {
    categories: ['学習前', 'PEAR', 'PyRUA-\nCoder', 'RUA-R1', 'GPT-6\nAstra'],
    values: [19.9, 48.1, 71.9, 80.0, 85.7],
};
const perBenchmark = [
    ['LIBERO', '13.0', '88.5', '89.0'],
    ['LIBERO-PRO', '15.0', '80.6', '88.3'],
    ['RoboTwin 2.0', '26.1', '57.1', '75.9'],
    ['RoboDojo', '3.0', '34.1', '13.7'],
];
const oodDrop = {
    categories: ['1 種類', '2 種類', '5 種類'],
    values: [6.4, 1.2, 0.7],
};
const averageBySims = [
    ['学習前', '19.9'],
    ['1 種類（LIBERO）', '67.3'],
    ['2 種類', '68.6'],
    ['5 種類', '71.4'],
    ['7 種類（RUA-R1）', '80.0'],
];
const stage2Effect = [
    ['4 つの平均', '71.4', '80.0'],
    ['RoboTwin 2.0', '51.4', '75.9'],
    ['RoboUniverse', '23.0', '34.0'],
];
const emptyGraspRecovery = {
    categories: ['1 種類', '2 種類', '5 種類', '7 種類'],
    values: [60.6, 67.3, 73.4, 81.4],
};
const realRobot = [
    ['引き出しを開ける（成功回数）', '3 / 10', '8 / 10', '9 / 10'],
    ['カップを重ねる（成功回数）', '2 / 10', '10 / 10', '10 / 10'],
    ['黄色い物を皿に集める（3 回の平均時間）', '96.0 秒', '67.5 秒', '207.3 秒'],
];

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,Note,PaperFigure,Pipeline,ProjectVideo,Row,Stack,Stat,Step,Svg,SvgBox,SymbolLegend,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'RUA-R1 の解説' };
function CameraView({ x, camX, shifted }) {
    const hitX = camX + 130;
    const learnedX = 330;
    return (jsxRuntimeExports.jsxs("g", { transform: `translate(${x} 0)`, children: [jsxRuntimeExports.jsx("rect", { x: 0, y: 0, width: 570, height: 286, rx: 12, fill: palette.soft }), jsxRuntimeExports.jsx("text", { x: 24, y: 34, fontSize: 22, fontWeight: 700, fill: palette.navy, children: shifted ? 'カメラが動いたとき' : '学習中（カメラは固定）' }), jsxRuntimeExports.jsx("line", { x1: 40, y1: 236, x2: 530, y2: 236, stroke: palette.ink, strokeWidth: 4 }), jsxRuntimeExports.jsx("rect", { x: camX - 26, y: 54, width: 52, height: 32, rx: 6, fill: palette.navy }), jsxRuntimeExports.jsx("circle", { cx: camX + 6, cy: 92, r: 9, fill: palette.blue }), jsxRuntimeExports.jsx("text", { x: camX - 38, y: 78, fontSize: 20, textAnchor: "end", fill: palette.ink, children: "\u30AB\u30E1\u30E9" }), jsxRuntimeExports.jsx("line", { x1: camX + 6, y1: 100, x2: hitX, y2: 196, stroke: palette.blue, strokeWidth: 3, strokeDasharray: "8 6" }), jsxRuntimeExports.jsx("text", { x: camX + 82, y: 134, fontSize: 20, fill: palette.blue, children: "\u753B\u7D20 u" }), jsxRuntimeExports.jsx("rect", { x: hitX - 20, y: 196, width: 40, height: 40, rx: 4, fill: palette.blue }), shifted ? (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("rect", { x: learnedX - 22, y: 194, width: 44, height: 42, rx: 4, fill: "none", stroke: palette.accent, strokeWidth: 3, strokeDasharray: "6 5" }), jsxRuntimeExports.jsx("text", { x: learnedX, y: 268, fontSize: 20, textAnchor: "middle", fill: palette.accent, children: "\u899A\u3048\u305F\u4F4D\u7F6E" }), jsxRuntimeExports.jsx("text", { x: hitX, y: 268, fontSize: 20, textAnchor: "middle", fill: palette.ink, children: "\u5B9F\u969B\u306E\u7269" })] })) : (jsxRuntimeExports.jsx("text", { x: hitX, y: 268, fontSize: 20, textAnchor: "middle", fill: palette.ink, children: "\u753B\u7D20 u \u306A\u3089\uFF0C\u3044\u3064\u3082\u3053\u3053" }))] }));
}
function GroupRow({ y, wins, label, result, keep }) {
    return (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("text", { x: 0, y: y + 7, fontSize: 20, fill: palette.ink, children: label }), Array.from({ length: 8 }, (_, k) => (jsxRuntimeExports.jsx("circle", { cx: 132 + k * 32, cy: y, r: 12, fill: k < wins ? palette.blue : palette.white, stroke: palette.blue, strokeWidth: 3 }, k))), jsxRuntimeExports.jsx("text", { x: 390, y: y + 7, fontSize: 20, fontWeight: 700, fill: keep ? palette.accent : palette.ink, children: result })] }));
}
function PolicyBox({ x, sub, label, accent = false }) {
    return (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx("rect", { x: x, y: 20, width: 280, height: 96, rx: 12, fill: accent ? palette.fillAccent : palette.fillBlue, stroke: accent ? palette.accent : palette.blue, strokeWidth: 2 }), jsxRuntimeExports.jsxs("text", { x: x + 140, y: 58, fontSize: 28, textAnchor: "middle", fill: palette.ink, children: [jsxRuntimeExports.jsx("tspan", { fontStyle: "italic", children: "\u03C0" }), jsxRuntimeExports.jsx("tspan", { dy: 7, fontSize: 20, children: sub })] }), jsxRuntimeExports.jsx("text", { x: x + 140, y: 98, fontSize: 20, textAnchor: "middle", fill: palette.ink, children: label })] }));
}
const slides = [
    {
        id: 's01',
        kind: 'cover',
        chapter: '論文解説',
        title: 'RUA-R1: 7 種類のシミュレータで育てるロボットユースエージェント',
        msg: 'デモなしの強化学習だけで，未知の環境と実機に移す',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Zhexuan Xu \u307B\u304B\uFF0CarXiv:2612.41437\uFF082026 \u5E74 12 \u6708\uFF09" }),
    },
    {
        id: 's02',
        chapter: '背景',
        sec: 'RUA とは',
        title: 'VLM がツールを呼んでロボットを動かす',
        msg: 'ロボットユースエージェント（Robot-use agent，RUA）は，結果を見て次の一手を決める',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 230, children: [jsxRuntimeExports.jsx(SvgBox, { x: 20, y: 30, w: 230, h: 96, label: "\u89B3\u6E2C", sub: "\u753B\u50CF\u3068\u8155\u306E\u72B6\u614B", anchor: "obs" }), jsxRuntimeExports.jsx(Arrow, { x1: 258, y1: 78, x2: 322, y2: 78 }), jsxRuntimeExports.jsx(SvgBox, { x: 330, y: 30, w: 230, h: 96, label: "VLM \u304C\u63A8\u8AD6", tone: "accent", anchor: "vlm" }), jsxRuntimeExports.jsx(Arrow, { x1: 568, y1: 78, x2: 632, y2: 78 }), jsxRuntimeExports.jsx(SvgBox, { x: 640, y: 30, w: 230, h: 96, label: "\u30C4\u30FC\u30EB\u547C\u3073\u51FA\u3057", sub: "\u8A08\u6E2C\u307E\u305F\u306F\u52D5\u4F5C", tone: "blue", anchor: "tool" }), jsxRuntimeExports.jsx(Arrow, { x1: 878, y1: 78, x2: 942, y2: 78 }), jsxRuntimeExports.jsx(SvgBox, { x: 950, y: 30, w: 214, h: 96, label: "\u30ED\u30DC\u30C3\u30C8", sub: "\u7D50\u679C\u3092\u8FD4\u3059" }), jsxRuntimeExports.jsx("path", { d: "M 1057 134 L 1057 188 L 135 188", fill: "none", stroke: palette.navy, strokeWidth: 3 }), jsxRuntimeExports.jsx(Arrow, { x1: 135, y1: 188, x2: 135, y2: 134, anchor: "loop" }), jsxRuntimeExports.jsx("text", { x: 596, y: 220, fontSize: 20, textAnchor: "middle", fill: palette.ink, children: "1 \u30BF\u30FC\u30F3\u3054\u3068\u306B\u7E70\u308A\u8FD4\u3059" })] }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 2, numbered: false, points: [
                            { title: 'デモで教える（SFT）', text: '新しいタスクのたびに，軌道の収集と確認が必要になりやすい', anchor: 'sft' },
                            { title: 'デモなしのオンライン RL', text: 'シミュレータが成否を判定できれば，自分の試行から学べる', tone: 'accent', anchor: 'rl' },
                        ] }) })] })),
    },
    {
        id: 's03',
        chapter: '背景',
        sec: '課題',
        title: '環境が 1 つだけだと近道を覚えてしまう',
        msg: '画像の座標を机の位置へ直接対応させる近道は，カメラが動くと外れる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 318, children: [jsxRuntimeExports.jsx("g", { "data-anchor": "fixed-cam", children: jsxRuntimeExports.jsx(CameraView, { x: 0, camX: 200, shifted: false }) }), jsxRuntimeExports.jsx(Step, { as: "g", n: 1, anchor: "moved-cam", children: jsxRuntimeExports.jsx(CameraView, { x: 614, camX: 320, shifted: true }) }), jsxRuntimeExports.jsx("text", { x: 1180, y: 312, fontSize: 18, textAnchor: "end", fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "position", children: "PRIME \u306F 1 \u3064\u306E\u5353\u4E0A\u74B0\u5883\u3067\u30BF\u30B9\u30AF\u3092\u5897\u3084\u3057\uFF0C\u3053\u306E\u8AD6\u6587\u306F\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u305D\u306E\u3082\u306E\u3092\u5897\u3084\u3057\u305F" })] })),
    },
    {
        id: 's04',
        chapter: '手法',
        sec: '全体像',
        title: '7 種類のシミュレータで 1 つのポリシーを学習',
        msg: 'Qwen3.8-27B を，デモなしのオンライン RL だけで 200 ステップ更新する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Row, { justify: "center", children: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid01", w: 1040, h: 336, caption: "\u5B66\u7FD2\u306B\u4F7F\u3046\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u306E\u4F8B\uFF08\u5DE6\u304B\u3089\u7247\u8155\uFF0C\u53CC\u8155\uFF0C\u7D75\u7B46\uFF09", anchor: "sims" }) }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 3, points: [
                            { title: 'RUA-Harness', text: '座標とツールをそろえる', anchor: 'harness' },
                            { title: 'DAGPO', text: '試行の成否から学ぶ', anchor: 'dagpo' },
                            { title: 'RUA-Infra', text: '試行を偏りなく集める', anchor: 'infra' },
                        ] }) })] })),
    },
    {
        id: 's05',
        chapter: '手法',
        sec: '多様性が効く条件',
        title: '近道が負ける条件を不等式で表す',
        msg: '近道の失敗率が，測って動くポリシーの失敗率と手間の合計を上回ればよい',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "cond", size: 36, tex: String.raw `@1 \;>\; @2 + @3`, terms: [
                        { tex: String.raw `\mathcal{B}(\tilde{P}_{\mathrm{batch}})`, label: '近道だけで動くポリシーの，最小の失敗率', step: 0 },
                        { tex: String.raw `\varepsilon_{\mathrm{act}}`, label: '3D の位置を測って動くポリシーの失敗率', step: 1 },
                        { tex: String.raw `\eta_{\mathrm{perc}}`, label: '考える手間で減る報酬', step: 2 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: String.raw `\tilde{P}_{\mathrm{batch}}`, label: '学習バッチに入るシミュレータの内訳' },
                    ] }), jsxRuntimeExports.jsx(Step, { n: 2, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 3, numbered: false, points: [
                            { title: '多様なシミュレータ', text: '左辺（近道の失敗率）を上げる', tone: 'accent', anchor: 'raise-left' },
                            { title: 'RUA-Harness', text: '右辺（失敗率と手間）を下げる', anchor: 'lower-right' },
                            { title: 'RUA-Infra', text: 'バッチの内訳の偏りを防ぐ', anchor: 'keep-batch' },
                        ] }) }), jsxRuntimeExports.jsx(Callout, { n: 3, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "prop-read", children: "\u3069\u3061\u3089\u306E\u5831\u916C\u304C\u9AD8\u3044\u304B\u306E\u6BD4\u8F03\u3067\uFF0CRL \u304C\u6E2C\u308B\u5074\u3078\u9032\u3080\u4FDD\u8A3C\u3067\u306F\u306A\u3044" })] })),
    },
    {
        id: 's06',
        chapter: '手法',
        sec: 'RUA-Harness（計測）',
        title: '物の位置は VLM ではなくツールが測る',
        msg: 'VLM は，いつ何を測るかと，測った値の使い方だけを学べばよい',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Pipeline, { height: 130, steps: [
                        { label: '言葉で指定', sub: '例: red cube', anchor: 'prompt' },
                        { label: 'SAM 3', sub: '領域を切り出す', tone: 'blue', anchor: 'sam' },
                        { label: '深度で 3D に戻す', sub: 'カメラの校正値を使う', tone: 'blue', anchor: 'unproject' },
                        { label: '3D の位置', sub: '台座基準，cm 単位', tone: 'accent', anchor: 'xyz' },
                    ] }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.64, gap: 32, align: "center", left: jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsxs(Stack, { gap: 14, children: [jsxRuntimeExports.jsx(Equation, { anchor: "frame", tex: String.raw `p^{\mathrm{can}} = \htmlData{anchor=frame-r}{R_{\mathrm{base}}^{\top}}\big(\htmlData{anchor=frame-p}{p^{\mathrm{world}}} - \htmlData{anchor=frame-o}{o_{\mathrm{base}}}\big)` }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                                        { tex: String.raw `p^{\mathrm{can}}`, label: '台座基準の位置' },
                                        { tex: String.raw `p^{\mathrm{world}}`, label: '世界座標の位置' },
                                        { tex: String.raw `R_{\mathrm{base}},\ o_{\mathrm{base}}`, label: '台座の向きと位置（⊤ は転置）' },
                                    ] })] }) }), right: jsxRuntimeExports.jsx(Stat, { n: 2, value: "4.1 \u2192 19.9%", label: "Harness \u3092\u4ED8\u3051\u305F\u3060\u3051\u306E\u5E73\u5747\u6210\u529F\u7387", sub: "\u5B66\u7FD2\u306A\u3057\uFF0C4 \u30D9\u30F3\u30C1\u30DE\u30FC\u30AF", tone: "accent", anchor: "cold-start" }) })] })),
    },
    {
        id: 's07',
        chapter: '手法',
        sec: 'RUA-Harness（動作）',
        title: '最大 4 つの動作を 1 回の呼び出しで実行する',
        msg: '移動の失敗なら中断し，つかめた合図なら続ける',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 404, children: [jsxRuntimeExports.jsx("text", { x: 20, y: 30, fontSize: 22, fontWeight: 700, fill: palette.navy, children: "execute_actions \u3092 1 \u56DE\u547C\u3076\u3068\uFF0C\u9806\u306B\u5B9F\u884C\u3059\u308B" }), jsxRuntimeExports.jsx(SvgBox, { x: 20, y: 52, w: 240, h: 100, label: "\u8FD1\u3065\u304F", sub: "move_to", tone: "blue", anchor: "act-approach" }), jsxRuntimeExports.jsx(Arrow, { x1: 268, y1: 102, x2: 312, y2: 102 }), jsxRuntimeExports.jsx(SvgBox, { x: 320, y: 52, w: 240, h: 100, label: "\u4E0B\u964D", sub: "move_to", tone: "blue", anchor: "act-descend" }), jsxRuntimeExports.jsx(Arrow, { x1: 568, y1: 102, x2: 612, y2: 102 }), jsxRuntimeExports.jsx(SvgBox, { x: 620, y: 52, w: 240, h: 100, label: "\u3064\u304B\u3080", sub: "set_gripper", tone: "accent", anchor: "act-grasp" }), jsxRuntimeExports.jsx(Arrow, { x1: 868, y1: 102, x2: 912, y2: 102 }), jsxRuntimeExports.jsx(SvgBox, { x: 920, y: 52, w: 240, h: 100, label: "\u6301\u3061\u4E0A\u3052\u308B", sub: "move_to", tone: "blue", anchor: "act-lift" }), jsxRuntimeExports.jsx(Arrow, { n: 1, x1: 440, y1: 160, x2: 320, y2: 258, color: palette.navy, dashed: true }), jsxRuntimeExports.jsx(SvgBox, { n: 1, x: 60, y: 266, w: 480, h: 130, label: "\u79FB\u52D5\u304C\u9014\u4E2D\u3067\u6B62\u307E\u3063\u305F", sub: "\u6B8B\u308A\u306E\u52D5\u4F5C\u3092\u4E2D\u65AD\u3057\uFF0CVLM \u304C\u8003\u3048\u76F4\u3059", anchor: "stop" }), jsxRuntimeExports.jsx(Arrow, { n: 2, x1: 740, y1: 160, x2: 860, y2: 258, color: palette.accent }), jsxRuntimeExports.jsx(SvgBox, { n: 2, x: 644, y: 266, w: 480, h: 130, label: "\u30B0\u30EA\u30C3\u30D1\u30FC\u304C\u7269\u306B\u5F53\u305F\u3063\u3066\u6B62\u307E\u3063\u305F", sub: "\u3064\u304B\u3081\u305F\u5408\u56F3\u3068\u307F\u306A\u3057\uFF0C\u6301\u3061\u4E0A\u3052\u306B\u9032\u3080", tone: "accent", anchor: "continue" })] })),
    },
    {
        id: 's08',
        chapter: '手法',
        sec: 'DAGPO（報酬）',
        title: '報酬はタスクの得点から考えすぎの罰を引く',
        msg: '同じ課題を 8 回試し，平均より良かった試行を強める',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "reward", tex: String.raw `R_i = \max\big(0,\; @1 - \beta\, @2\big)`, terms: [
                        { tex: String.raw `R_{\mathrm{task}}(\tau_i)`, label: '試行 i の得点（0〜1）．シミュレータが判定する', step: 0 },
                        { tex: String.raw `\Phi_i`, label: '一番長く考えたターンが，トークン数の目安を超えた割合（0〜1）', step: 1 },
                    ] }), jsxRuntimeExports.jsx(Equation, { n: 2, anchor: "adv", label: "\u30A2\u30C9\u30D0\u30F3\u30C6\u30FC\u30B8: \u30B0\u30EB\u30FC\u30D7\u306E\u5E73\u5747\u3068\u306E\u5DEE\uFF0E\u8A08\u6E2C\u306B\u3082\u52D5\u4F5C\u306B\u3082\u540C\u3058\u5024\u3092\u914D\u308B", tex: String.raw `A_i = R_i - \frac{1}{G}\sum_{m=1}^{G} R_m` }), jsxRuntimeExports.jsx(Note, { children: "G = 8\uFF0C\u03B2 = 0.15\uFF0C\u76EE\u5B89 3,072 \u30C8\u30FC\u30AF\u30F3\uFF0E8,192 \u30C8\u30FC\u30AF\u30F3\u3067\u6253\u3061\u5207\u308A\uFF0CR = \u22120.1" })] })),
    },
    {
        id: 's09',
        chapter: '手法',
        sec: 'DAGPO（出題）',
        title: '成否が分かれる難しさのタスクを多く出す',
        msg: '全部成功でも全部失敗でも試行に差がなく，学習に使えない',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.46, gap: 36, left: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsxs(Svg, { w: 528, h: 190, children: [jsxRuntimeExports.jsx("g", { "data-anchor": "all-fail", children: jsxRuntimeExports.jsx(GroupRow, { y: 30, wins: 0, label: "\u5168\u90E8\u5931\u6557", result: "\u6368\u3066\u308B", keep: false }) }), jsxRuntimeExports.jsx("g", { "data-anchor": "mixed", children: jsxRuntimeExports.jsx(GroupRow, { y: 92, wins: 3, label: "\u6DF7\u3056\u308B", result: "\u5B66\u7FD2\u306B\u4F7F\u3046", keep: true }) }), jsxRuntimeExports.jsx("g", { "data-anchor": "all-win", children: jsxRuntimeExports.jsx(GroupRow, { y: 154, wins: 8, label: "\u5168\u90E8\u6210\u529F", result: "\u6368\u3066\u308B", keep: false }) })] }), jsxRuntimeExports.jsx(Step, { n: 2, anchor: "frontier", children: jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                                jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "Stage 1" }), "\uFF081\u301C65 \u30B9\u30C6\u30C3\u30D7\uFF09: 5 \u7A2E\u985E\u3067\u5747\u7B49\u306B\u51FA\u984C"] }),
                                jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "Stage 2" }), "\uFF0866\u301C200\uFF09: 7 \u7A2E\u985E\u3067\uFF0C\u6210\u529F\u7387 0.10\u301C0.85 \u306E\u30BF\u30B9\u30AF\u3092\u91CD\u70B9\u7684\u306B\u51FA\u984C"] }),
                            ] }) })] }), right: jsxRuntimeExports.jsx(PaperFigure, { n: 1, fig: "fig15", w: 600, h: 490, crop: [0, 0, 0.475, 1], caption: "\u6368\u3066\u305F\u30B0\u30EB\u30FC\u30D7\u306E\u5272\u5408", regions: { 'drop-uniform': [0.17, 0.42, 0.15, 0.1], 'drop-frontier': [0.18, 0.59, 0.28, 0.08] } }) })),
    },
    {
        id: 's10',
        chapter: '手法',
        sec: 'DAGPO（非同期の補正）',
        title: '古い試行のずれを 2 つの比に分けて補正する',
        msg: '試行を集めてから更新までのずれと，更新中のずれを別々に抑える',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 120, children: [jsxRuntimeExports.jsx("g", { "data-anchor": "pi-behav", children: jsxRuntimeExports.jsx(PolicyBox, { x: 20, sub: "behav", label: "\u8A66\u884C\u3092\u96C6\u3081\u305F\u3068\u304D" }) }), jsxRuntimeExports.jsx(Arrow, { x1: 310, y1: 68, x2: 442, y2: 68 }), jsxRuntimeExports.jsx("text", { x: 376, y: 52, fontSize: 26, fontStyle: "italic", textAnchor: "middle", fill: palette.navy, children: "w" }), jsxRuntimeExports.jsx("g", { "data-anchor": "pi-recomp", children: jsxRuntimeExports.jsx(PolicyBox, { x: 452, sub: "recomp", label: "\u66F4\u65B0\u306E\u76F4\u524D" }) }), jsxRuntimeExports.jsx(Arrow, { x1: 742, y1: 68, x2: 874, y2: 68 }), jsxRuntimeExports.jsx("text", { x: 808, y: 52, fontSize: 26, fontStyle: "italic", textAnchor: "middle", fill: palette.navy, children: "r" }), jsxRuntimeExports.jsx("g", { "data-anchor": "pi-theta", children: jsxRuntimeExports.jsx(PolicyBox, { x: 884, sub: "\u03B8", label: "\u66F4\u65B0\u306E\u9014\u4E2D", accent: true }) })] }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 32, left: jsxRuntimeExports.jsx(Equation, { n: 1, anchor: "ratio-w", label: "0.2\u301C5.0 \u306E\u5916\u306F\u9664\u304D\uFF0C2.0 \u3067\u982D\u6253\u3061", tex: String.raw `w_{j,t} = \frac{\pi_{\mathrm{recomp}}(y_{j,t}\mid x_{j,<t})}{\pi_{\mathrm{behav}}(y_{j,t}\mid x_{j,<t})}` }), right: jsxRuntimeExports.jsx(Equation, { n: 2, anchor: "ratio-r", label: "0.80\u301C1.28 \u3067\u30AF\u30EA\u30C3\u30D7\u3059\u308B", tex: String.raw `r_{j,t}(\theta) = \frac{\pi_{\theta}(y_{j,t}\mid x_{j,<t})}{\pi_{\mathrm{recomp}}(y_{j,t}\mid x_{j,<t})}` }) }), jsxRuntimeExports.jsx(Note, { label: "\u8A18\u53F7", children: "y \u306F\u5C65\u6B74 j \u306E t \u756A\u76EE\u306E\u30C8\u30FC\u30AF\u30F3\uFF0Cx \u306F\u305D\u306E\u76F4\u524D\u307E\u3067\u306E\u6587\u8108" }), jsxRuntimeExports.jsx(Callout, { n: 3, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "safety", children: "\u9664\u5916\u3082\u982D\u6253\u3061\u3082\uFF0C\u304B\u304B\u3063\u305F\u30C8\u30FC\u30AF\u30F3\u306F 0.035% \u672A\u6E80\uFF0E\u5B89\u5168\u88C5\u7F6E\u306B\u8FD1\u3044" })] })),
    },
    {
        id: 's11',
        chapter: '手法',
        sec: 'RUA-Infra',
        title: '所要時間が 20 倍違っても内訳を保つ',
        msg: '速いシミュレータだけでバッチが埋まらないように，種類ごとに枠を決める',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.54, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { horizontal: true, w: 620, h: 480, title: "1 \u8A66\u884C\u306E\u6240\u8981\u6642\u9593\uFF08\u4E2D\u592E\u5024\uFF09", unit: " \u79D2", decimals: 1, yMax: 1200, categories: episodeSeconds.categories, series: [{ name: '中央値', values: episodeSeconds.values }], highlight: ['LIBERO', 'RoboDojo'], anchors: { LIBERO: 'bar-libero', RoboDojo: 'bar-dojo' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                                { text: '終わった試行から，すぐに枠を空ける', anchor: 'slot' },
                                { text: 'たまりすぎた種類は，新しい投入を止める', anchor: 'brake' },
                                { text: '種類ごとの下限と上限を守ってバッチを組む', anchor: 'quota' },
                            ] }) }), jsxRuntimeExports.jsx(Stat, { n: 2, value: "11,000 GPU \u6642\u9593", label: "\u5B66\u7FD2\u5168\u4F53\u306E\u8A08\u7B97\u91CF\uFF08H100\uFF09", sub: "\u5148\u884C\u7814\u7A76 PEAR \u306E 4.5 \u5206\u306E 1", anchor: "compute" }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "days", children: "8 \u57FA\u306E\u30B5\u30FC\u30D0\u30FC 1 \u53F0\u306A\u3089 57 \u65E5\u304B\u304B\u308B" })] }) })),
    },
    {
        id: 's12',
        chapter: '実験',
        sec: '主結果',
        title: '4 ベンチマークの平均は 19.9% から 80.0% へ',
        msg: '27B のオープンなモデルが，GPT-6 Astra の 85.7% に近づいた',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.47, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 540, h: 480, title: "4 \u30D9\u30F3\u30C1\u30DE\u30FC\u30AF\u306E\u5E73\u5747\u6210\u529F\u7387", unit: "%", decimals: 1, yMax: 100, categories: mainAverage.categories, series: [{ name: '平均成功率', values: mainAverage.values }], highlight: "RUA-R1", anchors: { '学習前': 'bar-base', 'PyRUA-\nCoder': 'bar-coder', 'RUA-R1': 'bar-ours', 'GPT-6\nAstra': 'bar-gpt' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 24, columns: ['成功率（%）', '学習前', 'PyRUA-Coder', 'RUA-R1'], rows: perBenchmark, rowAnchors: { 0: 'row-libero', 1: 'row-pro', 3: 'row-dojo' } }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read-libero", children: "LIBERO \u306E\u521D\u671F\u72B6\u614B\u306F\u5B66\u7FD2\u306B\u3082\u5165\u308B\uFF0E\u6C4E\u5316\u306F LIBERO-PRO \u3067\u898B\u308B" })] }) })),
    },
    {
        id: 's13',
        chapter: '実験',
        sec: 'シミュレータの種類',
        title: '種類を足すと条件の変化に強くなる',
        msg: 'LIBERO の同じ 1,500 シーンに，ほかのシミュレータを足して比べる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsx(BarChart, { w: 560, h: 480, title: "LIBERO-PRO \u3067\u306E\u4F4E\u4E0B\u5E45\uFF08\u30DD\u30A4\u30F3\u30C8\uFF09", decimals: 1, yMax: 8, categories: oodDrop.categories, series: [{ name: '低下幅', values: oodDrop.values }], highlight: ['2 種類', '5 種類'], anchors: { '1 種類': 'drop-1', '2 種類': 'drop-2', '5 種類': 'drop-5' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 24, columns: ['学習したシミュレータ', '4 つの平均（%）'], rows: averageBySims, highlightRow: 4, rowAnchors: { 0: 'avg-base', 1: 'avg-1', 4: 'avg-7' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read-47", children: "\u4F38\u3073 60.1 \u30DD\u30A4\u30F3\u30C8\u306E\u3046\u3061\uFF0C47.4 \u306F LIBERO 1 \u7A2E\u985E\u306E RL \u3067\u51FA\u3066\u3044\u308B" })] }) })),
    },
    {
        id: 's14',
        chapter: '実験',
        sec: 'サンプル効率',
        title: 'LIBERO の試行は 2.3 分の 1 で足りる',
        msg: 'ほかのシミュレータで得た経験が，LIBERO の成功率も押し上げる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.69, gap: 28, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig7", w: 800, h: 480, crop: [0, 0, 0.652, 1], caption: "LIBERO \u306E\u6210\u529F\u7387\uFF08\u5DE6: \u66F4\u65B0\u30B9\u30C6\u30C3\u30D7\uFF0C\u53F3: LIBERO \u306E\u8A66\u884C\u6570\uFF09", regions: { 'reach-1': [0.592, 0.28, 0.035, 0.09], 'reach-5': [0.45, 0.28, 0.035, 0.09], 'step-5': [0.297, 0.28, 0.022, 0.09] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Stat, { value: "24.9k \u672C", label: "85% \u306B\u5C4A\u304F\u307E\u3067\u306E LIBERO \u306E\u8A66\u884C", sub: "5 \u7A2E\u985E\u306E\u5834\u5408\uFF0E1 \u7A2E\u985E\u3067\u306F 57.3k \u672C", tone: "accent", anchor: "eps" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read-total", children: "\u5168\u7A2E\u985E\u306E\u5408\u8A08\u3067\u306F\u7D04 67.5k \u672C\u3067\uFF0C\u7DCF\u6570\u306F\u5897\u3048\u3066\u3044\u308B" })] }) })),
    },
    {
        id: 's15',
        chapter: '実験',
        sec: '頭打ちと Stage 2',
        title: '5 種類のまま続けると 71.4% で止まる',
        msg: 'シミュレータと出題を広げた Stage 2 で，再び伸び始める',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.46, gap: 36, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig7", w: 526, h: 490, crop: [0.656, 0, 0.344, 1], caption: "\u7834\u7DDA: 5 \u7A2E\u985E\u306E\u307E\u307E\uFF0C\u5B9F\u7DDA: 7 \u7A2E\u985E", regions: { 'line-5': [0.81, 0.39, 0.09, 0.08], 'line-7': [0.955, 0.32, 0.04, 0.09] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['成功率（%）', 'Stage 2 なし', 'RUA-R1'], rows: stage2Effect, rowAnchors: { 1: 'row-twin', 2: 'row-univ' } }), jsxRuntimeExports.jsx(Note, { n: 1, children: "Stage 2 \u306A\u3057: 5 \u7A2E\u985E\u3067 130 \u30B9\u30C6\u30C3\u30D7\uFF0ERoboUniverse \u3060\u3051 65 \u30B9\u30C6\u30C3\u30D7" }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "read-next", children: "5 \u7A2E\u985E\u306E\u307E\u307E\u51FA\u984C\u3060\u3051\u3092\u66FF\u3048\u308C\u3070\uFF0C\u7A2E\u985E\u306E\u52B9\u679C\u3092\u5207\u308A\u5206\u3051\u3089\u308C\u308B" })] }) })),
    },
    {
        id: 's16',
        chapter: '実験',
        sec: '失敗からの回復',
        title: 'つかみ損ねても向きを変えてつかみ直す',
        msg: '空振りした後に成功まで立て直す割合は，種類が多いほど高い',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(Row, { gap: 24, align: "start", children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid04", w: 370, h: 370, caption: "\u6700\u521D: \u3064\u304B\u307F\u640D\u306D\u308B", anchor: "miss" }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid05", w: 370, h: 370, caption: "\u5F8C\u3067: 90 \u5EA6\u56DE\u3057\u3066\u6301\u3061\u4E0A\u3052\u308B", anchor: "lift" }), jsxRuntimeExports.jsx(BarChart, { n: 1, w: 396, h: 440, title: "\u7A7A\u632F\u308A\u5F8C\u306E\u6700\u7D42\u6210\u529F\u7387", unit: "%", decimals: 1, yMax: 100, categories: emptyGraspRecovery.categories, series: [{ name: '成功率', values: emptyGraspRecovery.values }], highlight: "7 \u7A2E\u985E", anchors: { '1 種類': 'rec-1', '7 種類': 'rec-7' } })] })),
    },
    {
        id: 's17',
        chapter: '実験',
        sec: '実機',
        title: 'シミュレータだけの学習で実機が動く',
        msg: '実機のデモも追加の学習もなしで，4 種類のロボットに移した',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 22, align: "start", justify: "center", children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid13", w: 376, h: 272, from: 60, to: 150, caption: "\u30EB\u30FC\u30D3\u30C3\u30AF\u30AD\u30E5\u30FC\u30D6", anchor: "cube" }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid09", w: 376, h: 272, from: 50, to: 82, caption: "\u30DA\u30B0\u306E\u5DEE\u3057\u8FBC\u307F", anchor: "peg" }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid23", w: 376, h: 272, from: 5, to: 65, caption: "\u9EC4\u8272\u3044\u7269\u3092\u76BF\u306B\u96C6\u3081\u308B", anchor: "yellow" })] }), jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['タスク', '学習前', 'RUA-R1', 'GPT-6 Astra'], rows: realRobot, style: { width: '100%' }, align: ['left', 'right', 'right', 'right'], rowAnchors: { 0: 'row-drawer', 1: 'row-cups', 2: 'row-time' } })] })),
    },
    {
        id: 's18',
        chapter: 'まとめ',
        sec: '要点と課題',
        title: '環境の種類を増やすと汎化の伸び方が変わる',
        msg: '計測と動作のツールをそろえ，多様なシミュレータで RL を回す',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.52, gap: 36, left: jsxRuntimeExports.jsx(KeyPoints, { columns: 1, stepped: true, points: [
                    { title: '学習', text: '計測と動作のツールをそろえ，7 種類のシミュレータでデモなしに 1 つのポリシーを学習', anchor: 'sum-train' },
                    { title: '効果', text: '条件が変わっても成功率が落ちにくく，つかみ損ねても立て直しやすい', tone: 'accent', anchor: 'sum-effect' },
                    { title: '課題', text: '対象は平行グリッパーのアーム．報酬はシミュレータの成否判定に頼る', anchor: 'sum-limit' },
                ] }), right: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid26", w: 532, h: 370, from: 60, to: 103, loop: false, caption: "\u5B9F\u6A5F\u3067\u300CRUA-R1\u300D\u3068\u66F8\u304F\u69D8\u5B50", anchor: "writing" }) })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
