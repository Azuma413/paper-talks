import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-CCa6l-z9.js';

const fastSuccess = { pear: [13.3, 17.7], fast: [46.3, 29.3] };
const fastTokens = { pear: [0.92, 1.12], fast: [0.37, 0.42] };
const liteOverall = [33.9, 72.7, 73.6, 81.4];
const robustOverall = { pear: [74.4, 62.2, 62.1], lite: [71.3, 61.3, 61.7] };
const robustPlus = { pear: [37.9, 67.5, 60.0], lite: [61.7, 65.6, 46.0] };
const mae3d = [3.11, 3.3, 2.85];
const G = 8;
const successCounts = [1, 2, 3, 4, 5, 6, 7];
const advantage = successCounts.map((m) => Math.sqrt((G - m) / m));
const boosted = advantage.map((a) => 1.35 * Math.max(a, 0.25));

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,LineChart,Note,PaperFigure,ProjectVideo,Row,Stack,Stat,Step,Svg,SvgBox,SymbolLegend,Table,Tex,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'Robota-PD の解説' };
const slides = [
    {
        id: 's01',
        kind: 'cover',
        chapter: '論文解説',
        title: 'Robota-PD: 教師をまねない特権蒸留で思考を短く，学習を安くする',
        msg: 'Compressing Reasoning and Accelerating Training in Robot-Use Agents via Privileged Distillation',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Peiran Wu, Yunze Liu, Jing Wang \u307B\u304B\u3000arXiv:2612.46308\uFF082026 \u5E74 12 \u6708\uFF09" }),
    },
    {
        id: 's02',
        chapter: '背景',
        sec: 'ロボット操作エージェント',
        title: 'VLM を制御ループの中に置いてロボットを動かす',
        msg: '画像を見て，考えて，動かす．これを 1 タスクで何ターンも繰り返す',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 250, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 40, w: 260, h: 110, label: "\u89B3\u6E2C", sub: "\u753B\u50CF\u3068\u30ED\u30DC\u30C3\u30C8\u306E\u72B6\u614B", anchor: "obs" }), jsxRuntimeExports.jsx(Arrow, { x1: 270, y1: 95, x2: 328, y2: 95 }), jsxRuntimeExports.jsx(SvgBox, { x: 338, y: 40, w: 300, h: 110, label: "VLM \u304C CoT \u3067\u8003\u3048\u308B", sub: "\u3053\u3053\u304C\u9577\u304F\u306A\u308A\u3084\u3059\u3044", tone: "accent", anchor: "cot" }), jsxRuntimeExports.jsx(Arrow, { x1: 648, y1: 95, x2: 706, y2: 95 }), jsxRuntimeExports.jsx(SvgBox, { x: 716, y: 40, w: 468, h: 110, label: "\u884C\u52D5\u3092\u51FA\u3059", sub: "\u624B\u5148\u306E\u59FF\u52E2\uFF0C\u307E\u305F\u306F\u30C4\u30FC\u30EB\u306E\u547C\u3073\u51FA\u3057", tone: "blue", anchor: "act" }), jsxRuntimeExports.jsx("path", { d: "M 950 160 L 950 212 L 130 212 L 130 172", fill: "none", stroke: palette.navy, strokeWidth: 3 }), jsxRuntimeExports.jsx("path", { d: "M 122 176 L 130 160 L 138 176 Z", fill: palette.navy }), jsxRuntimeExports.jsx("text", { x: 540, y: 200, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u52D5\u3044\u305F\u7D50\u679C\u3092\u898B\u3066\uFF0C\u6B21\u306E\u30BF\u30FC\u30F3\u3078" })] }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(KeyPoints, { columns: 2, numbered: false, points: [
                            { title: '強い外部モデルの成功例をまねる', text: '外部の教師が上限になり，失敗から立て直す練習も少ない', anchor: 'offline' },
                            { title: 'シミュレータでオンライン RL', text: '人のデモも外部の教師も使わない．先行研究は PEAR', tone: 'accent', anchor: 'online' },
                        ] }) })] })),
    },
    {
        id: 's03',
        chapter: '背景',
        sec: '残る課題',
        title: 'RL で育てたエージェントは推論も学習も重い',
        msg: '長く考えないと成功率が落ち，そこまで育てるのに 1 万 GPU 時間を超える',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.42, gap: 40, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid03", w: 480, h: 490, caption: "PEAR\uFF08xhigh effort\uFF09\u304C\u89E3\u3044\u305F\u4F8B", anchor: "pear-video" }), right: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Stat, { value: "17.3k", label: "\u3053\u306E 1 \u56DE\u3067\u4F7F\u3063\u305F\u601D\u8003\u30C8\u30FC\u30AF\u30F3", sub: "PEAR\uFF0Cxhigh effort", anchor: "tok" }), jsxRuntimeExports.jsx(Stat, { n: 1, value: "13.3%", label: "low effort \u306B\u4E0B\u3052\u305F\u3068\u304D\u306E\u6210\u529F\u7387", sub: "LIBERO 4 \u30B9\u30A4\u30FC\u30C8", tone: "accent", anchor: "low" }), jsxRuntimeExports.jsx(Stat, { n: 2, value: "20k+", label: "PEAR \u306E\u5B66\u7FD2\u306B\u304B\u304B\u3063\u305F GPU \u6642\u9593", sub: "H100 \u63DB\u7B97\uFF0CLIBERO 4 \u30B9\u30A4\u30FC\u30C8", anchor: "gpu" })] }) })),
    },
    {
        id: 's04',
        chapter: '手法',
        sec: '全体像',
        title: '教師と同じ場面から始めて，結果を比べる',
        msg: '結果が食い違ったときだけ，生徒の学習に追加の信号を入れる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 400, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 160, w: 150, h: 100, label: "\u540C\u3058\u5834\u9762", sub: "\u521D\u671F\u72B6\u614B" }), jsxRuntimeExports.jsx(Arrow, { x1: 156, y1: 195, x2: 206, y2: 126 }), jsxRuntimeExports.jsx(Arrow, { x1: 156, y1: 225, x2: 206, y2: 294 }), jsxRuntimeExports.jsx(SvgBox, { x: 214, y: 60, w: 230, h: 120, label: "\u6559\u5E2B \u00D7 8 \u672C", sub: "\u51CD\u7D50\uFF0E\u7279\u6A29\u3042\u308A", tone: "blue", anchor: "teacher" }), jsxRuntimeExports.jsx(SvgBox, { x: 214, y: 240, w: 230, h: 120, label: "\u751F\u5F92 \u00D7 8 \u672C", sub: "\u66F4\u65B0\u3059\u308B\u306E\u306F\u3053\u3061\u3089\u3060\u3051", tone: "accent", anchor: "student" }), jsxRuntimeExports.jsx(Arrow, { x1: 452, y1: 210, x2: 490, y2: 210 }), jsxRuntimeExports.jsx("text", { x: 762, y: 26, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.navy, children: "\u751F\u5F92\u304C\u6210\u529F" }), jsxRuntimeExports.jsx("text", { x: 1042, y: 26, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.navy, children: "\u751F\u5F92\u304C\u5931\u6557" }), jsxRuntimeExports.jsx("text", { x: 562, y: 118, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.navy, children: "\u6559\u5E2B\u304C 1 \u672C" }), jsxRuntimeExports.jsx("text", { x: 562, y: 146, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.navy, children: "\u3067\u3082\u6210\u529F" }), jsxRuntimeExports.jsx("text", { x: 562, y: 307, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.navy, children: "\u6559\u5E2B\u304C\u5168\u6EC5" }), jsxRuntimeExports.jsx(SvgBox, { x: 630, y: 44, w: 264, h: 160, label: "\u30BF\u30B9\u30AF\u5831\u916C\u3060\u3051" }), jsxRuntimeExports.jsx(SvgBox, { x: 910, y: 220, w: 264, h: 160, label: "\u8FFD\u52A0\u306E\u4FE1\u53F7\u306A\u3057" }), jsxRuntimeExports.jsx(SvgBox, { n: 1, x: 910, y: 44, w: 264, h: 160, label: "Trajectory \u5831\u916C", sub: "\u60DC\u3057\u3055\u306B\u5FDC\u3058\u305F\u90E8\u5206\u70B9", tone: "accent", anchor: "cell-traj" }), jsxRuntimeExports.jsx(SvgBox, { n: 2, x: 630, y: 220, w: 264, h: 160, label: "Boost", sub: "\u66F4\u65B0\u3092\u5F37\u3081\u308B", tone: "accent", anchor: "cell-boost" })] })),
    },
    {
        id: 's05',
        chapter: '手法',
        sec: '2 つの使い方',
        title: '特権を替えて，2 つのコストに使い分ける',
        msg: 'Fast は「長く考える」教師，Lite は「正解の座標が見える」教師と比べる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Table, { columns: ['', 'Robota-PD-Fast', 'Robota-PD-Lite'], fontSize: 24, rows: [
                        ['減らすもの', '推論時の思考', '学習の計算量'],
                        ['出発点', '学習済みの PEAR', 'Qwen3.8-27B'],
                        ['教師の特権', 'xhigh effort', 'シミュレータの正解'],
                        ['生徒の条件', 'low effort', 'RGB 画像'],
                    ], align: ['left', 'left', 'left'], colWidths: [260, 440, 440], highlightRow: 2, rowAnchors: { 0: 'row-cost', 2: 'row-priv', 3: 'row-student' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u6559\u5E2B\u306F\uFF0C\u307E\u306D\u308B\u76F8\u624B\u3067\u306F\u306A\u304F\uFF0C\u63A1\u70B9\u306E\u57FA\u6E96\u306B\u306A\u3063\u3066\u3044\u308B" })] })),
    },
    {
        id: 's06',
        chapter: '手法',
        sec: 'Trajectory 報酬',
        title: '失敗した生徒に，物の動かし方で部分点を付ける',
        msg: '腕の動きではなく，教師が動かした物の軌跡にどれだけ近いかを測る',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "traj", size: 30, tex: String.raw `S_{\mathrm{traj}} = \frac{1}{|\mathcal{O}_{\mathrm{act}}|}\sum_{o \in \mathcal{O}_{\mathrm{act}}}\Big((1-w_r)\,@1 + w_r\,@2\Big)\cdot @3`, terms: [
                        { tex: String.raw `s_{\mathrm{obj}}(o)`, label: '物の軌跡の近さと，目標への進み具合', step: 1 },
                        { tex: String.raw `s_{\mathrm{reach}}(o)`, label: '手先が物にどれだけ近づいたか', step: 2 },
                        { tex: String.raw `\max(0,\,1-\eta_{\mathrm{rej}}\, r_{\mathrm{rej}})`, label: '無効な呼び出しが多いほど割り引く', step: 3 },
                    ] }), jsxRuntimeExports.jsxs(Row, { gap: 36, align: "center", children: [jsxRuntimeExports.jsxs(Svg, { w: 560, h: 210, children: [jsxRuntimeExports.jsx("rect", { x: 0, y: 0, width: 560, height: 210, rx: 12, fill: palette.soft }), jsxRuntimeExports.jsx("path", { d: "M 70 150 C 90 30, 330 20, 420 140", fill: "none", stroke: palette.navy, strokeWidth: 4 }), jsxRuntimeExports.jsx("circle", { cx: 420, cy: 140, r: 9, fill: palette.navy }), jsxRuntimeExports.jsx("path", { d: "M 70 150 C 90 70, 200 50, 285 92", fill: "none", stroke: palette.accent, strokeWidth: 4, strokeDasharray: "10 7" }), jsxRuntimeExports.jsx("circle", { cx: 285, cy: 92, r: 9, fill: palette.accent }), jsxRuntimeExports.jsx("circle", { cx: 70, cy: 150, r: 11, fill: palette.white, stroke: palette.ink, strokeWidth: 3 }), jsxRuntimeExports.jsx("text", { x: 74, y: 188, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "\u7269\u306E\u521D\u671F\u4F4D\u7F6E" }), jsxRuntimeExports.jsx("text", { x: 420, y: 178, textAnchor: "middle", fontSize: 18, fill: palette.navy, children: "\u6559\u5E2B\u304C\u904B\u3093\u3060\u5148" }), jsxRuntimeExports.jsx("text", { x: 262, y: 128, textAnchor: "middle", fontSize: 18, fill: palette.accent, children: "\u751F\u5F92\u306F\u3053\u3053\u307E\u3067" }), jsxRuntimeExports.jsx("text", { x: 548, y: 24, textAnchor: "end", fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                                { tex: String.raw `\mathcal{O}_{\mathrm{act}}`, label: '教師が 2 cm より大きく動かした物' },
                                { tex: String.raw `s_{\mathrm{obj}}`, label: '軌跡の近さと，目標への進み具合' },
                                { tex: String.raw `s_{\mathrm{reach}}`, label: '手先の近づき具合' },
                                { tex: 'w_r', label: '手先の項の重み（0.20）' },
                                { tex: String.raw `r_{\mathrm{rej}}`, label: '無効だった呼び出しの割合' },
                            ] })] })] })),
    },
    {
        id: 's07',
        chapter: '手法',
        sec: 'Boost',
        title: '教師が全滅した場面での成功は，更新を強める',
        msg: 'グループ正規化で小さくなる「成功 1 回の重み」を補う',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.48, gap: 36, left: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Equation, { anchor: "eq-adv", size: 30, label: "\u6210\u529F 1 \u56DE\u306E\u30A2\u30C9\u30D0\u30F3\u30C6\u30FC\u30B8\uFF08\u7406\u60F3\u5316\u3057\u305F\u5834\u5408\uFF09", tex: String.raw `\hat{A}_i = \left(\frac{\htmlData{anchor=fail-count}{G-m}}{\htmlData{anchor=succ-count}{m}}\right)^{1/2}` }), jsxRuntimeExports.jsx(Equation, { n: 1, anchor: "eq-boost", size: 30, label: "\u6559\u5E2B\u304C\u5168\u6EC5\u3057\u305F\u5834\u9762\u3067\u6210\u529F\u3057\u305F\u3068\u304D", tex: String.raw `\tilde{A}_i = \htmlData{anchor=beta-term}{(1+\beta)}\,\max(\hat{A}_i,\ \htmlData{anchor=floor-term}{a_{\mathrm{floor}}})` }), jsxRuntimeExports.jsxs(Note, { label: "\u8A18\u53F7", children: [jsxRuntimeExports.jsx(Tex, { children: 'G' }), ": \u751F\u5F92\u306E\u672C\u6570\uFF088\uFF09\uFF0C", jsxRuntimeExports.jsx(Tex, { children: 'm' }), ": \u305D\u306E\u3046\u3061\u306E\u6210\u529F\u6570", jsxRuntimeExports.jsx("br", {}), jsxRuntimeExports.jsx(Tex, { children: String.raw `\beta` }), " = 0.35\uFF0C", jsxRuntimeExports.jsx(Tex, { children: String.raw `a_{\mathrm{floor}}` }), " = 0.25"] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u3075\u3060\u3093\u52B9\u304F\u306E\u306F\uFF0C\u4E0B\u9650\u3088\u308A 1.35 \u500D\u306E\u307B\u3046" })] }), right: jsxRuntimeExports.jsx(LineChart, { w: 590, h: 430, title: "\u6210\u529F\u6570\u3068\u30A2\u30C9\u30D0\u30F3\u30C6\u30FC\u30B8\uFF08\u5F0F\u304B\u3089\u8A08\u7B97\uFF0E\u5B9F\u6E2C\u3067\u306F\u306A\u3044\uFF09", x: successCounts, xTicks: successCounts, xLabel: "8 \u672C\u4E2D\u306E\u6210\u529F\u6570 m", yMin: 0, yMax: 4, endLabels: false, series: [
                    { name: '補正なし', values: advantage, anchor: 'line-adv' },
                    { name: 'Boost あり', values: boosted, n: 1, anchor: 'line-boost' },
                ], highlight: "Boost \u3042\u308A", base: { y: 0.25, label: '下限 0.25' }, anchor: "adv-chart" }) })),
    },
    {
        id: 's08',
        chapter: '手法',
        sec: 'Fast の報酬',
        title: 'Fast は成功を守りながら思考を短くする',
        msg: '長すぎるターンに罰則，短い成功にボーナス．成功は必ず失敗より上になる',
        steps: 3,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.52, gap: 36, left: jsxRuntimeExports.jsxs(Svg, { w: 600, h: 380, children: [jsxRuntimeExports.jsx("text", { x: 0, y: 24, fontSize: 20, fontWeight: 700, fill: palette.navy, children: "\u601D\u8003\u306E\u9577\u3055\u3068 CoT \u5831\u916C\uFF08\u6A21\u5F0F\u56F3\uFF0C\u5B9F\u6E2C\u3067\u306F\u306A\u3044\uFF09" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, fx: "fade", anchor: "penalty", children: [jsxRuntimeExports.jsx("path", { d: "M 212 172 L 517 340 L 576 340 L 576 172 Z", fill: palette.fillAccent }), jsxRuntimeExports.jsx("path", { d: "M 212 170 L 517 340 L 576 340", fill: "none", stroke: palette.accent, strokeWidth: 4 }), jsxRuntimeExports.jsx("text", { x: 290, y: 320, textAnchor: "middle", fontSize: 20, fontWeight: 700, fill: palette.accent, children: "\u7F70\u5247\uFF08\u6700\u5927 0.20\uFF09" })] }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 2, fx: "fade", anchor: "bonus", children: [jsxRuntimeExports.jsx("path", { d: "M 60 102 L 98 102 L 212 168 L 60 168 Z", fill: palette.fillBlue }), jsxRuntimeExports.jsx("path", { d: "M 60 102 L 98 102 L 212 170", fill: "none", stroke: palette.blue, strokeWidth: 4 }), jsxRuntimeExports.jsx("text", { x: 60, y: 84, fontSize: 20, fontWeight: 700, fill: palette.blue, children: "\u6210\u529F\u6642\u3060\u3051\u30DC\u30FC\u30CA\u30B9\uFF08\u6700\u5927 0.08\uFF09" })] }), jsxRuntimeExports.jsx("line", { x1: 60, y1: 170, x2: 580, y2: 170, stroke: palette.ink, strokeWidth: 3 }), jsxRuntimeExports.jsx("path", { d: "M 580 162 L 596 170 L 580 178 Z", fill: palette.ink }), [98, 212, 517].map((x) => jsxRuntimeExports.jsx("line", { x1: x, y1: 160, x2: x, y2: 180, stroke: palette.ink, strokeWidth: 3 }, x)), jsxRuntimeExports.jsx("text", { x: 98, y: 204, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "256" }), jsxRuntimeExports.jsx("text", { x: 240, y: 150, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "1,024" }), jsxRuntimeExports.jsx("text", { x: 517, y: 150, textAnchor: "middle", fontSize: 18, fill: palette.ink, children: "3,072" }), jsxRuntimeExports.jsx("text", { x: 596, y: 118, textAnchor: "end", fontSize: 18, fill: palette.ink, children: "1 \u30BF\u30FC\u30F3\u306E\u601D\u8003\u30C8\u30FC\u30AF\u30F3" })] }), right: jsxRuntimeExports.jsxs(Stack, { gap: 20, children: [jsxRuntimeExports.jsx(Equation, { anchor: "ret-fast", size: 28, label: "Fast \u306E\u30EA\u30BF\u30FC\u30F3", tex: String.raw `R_i = \htmlData{anchor=r-task}{R_{\mathrm{task}}} + \htmlData{anchor=r-traj}{\lambda_{\mathrm{traj}} S_{\mathrm{traj}}} + \htmlData{anchor=r-cot}{R_{\mathrm{cot}}}` }), jsxRuntimeExports.jsxs(Note, { label: "\u8A18\u53F7", children: [jsxRuntimeExports.jsx(Tex, { children: String.raw `R_{\mathrm{task}}` }), " \u306F\u6210\u529F 1\uFF0C\u5931\u6557 0\uFF0E\u7B2C 2 \u9805\u306F\u6559\u5E2B\u304C\u6210\u529F\u3057\u751F\u5F92\u304C\u5931\u6557\u3057\u305F\u3068\u304D\u3060\u3051"] }), jsxRuntimeExports.jsx(Equation, { n: 3, anchor: "rank", size: 28, label: "\u3069\u306E\u6210\u529F\u3082\uFF0C\u3069\u306E\u5931\u6557\u3088\u308A\u9AD8\u3044\u30EA\u30BF\u30FC\u30F3\u306B\u306A\u308B\u6761\u4EF6", tex: String.raw `\lambda_{\mathrm{pen}} + \lambda_{\mathrm{traj}} < 1` })] }) })),
    },
    {
        id: 's09',
        chapter: '手法',
        sec: 'Lite の知覚ハーネス',
        title: 'Lite は 3D の見積もりをツールで明示させる',
        msg: 'VLM が画素を指し，ハーネスは決まった幾何計算で 3D 位置に直すだけ',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 32, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig4", w: 650, h: 440, crop: [0.028, 0.505, 0.541, 0.442], caption: "locate \u3068 measure \u306E\u8A08\u7B97", regions: { 'meet-point': [0.325, 0.83, 0.045, 0.05], 'measure-box': [0.034, 0.75, 0.202, 0.19] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 18, children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "locate" }), ": 2 \u8996\u70B9\u306E\u753B\u7D20\u304B\u3089\u8996\u7DDA\u3092\u5F15\u304D\uFF0C\u4EA4\u70B9\u3092 3D \u4F4D\u7F6E\u306B\u3059\u308B"] }), anchor: 'b-locate' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "measure" }), ": \u8F2A\u90ED\u3092\u5E73\u9762\u306B\u5199\u3057\uFF0C\u5927\u304D\u3055\u3068\u3064\u304B\u3080\u5411\u304D\u3092\u51FA\u3059"] }), anchor: 'b-measure' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u6559\u5E2B\u3060\u3051\u306F\uFF0C\u5165\u529B\u304C", jsxRuntimeExports.jsx(Em, { tone: "blue", children: "\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u306E\u6B63\u89E3" }), "\u306B\u7F6E\u304D\u63DB\u308F\u308B"] }), n: 1, anchor: 'b-teacher' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u300CRGB \u3060\u3051\u300D\u3068\u3044\u3063\u3066\u3082\uFF0C\u30AB\u30E1\u30E9\u306E\u30AD\u30E3\u30EA\u30D6\u30EC\u30FC\u30B7\u30E7\u30F3\u306F\u5FC5\u8981" })] }) })),
    },
    {
        id: 's10',
        chapter: '手法',
        sec: 'Lite の学習',
        title: '別々に育ててから，教師を固定して比べる',
        msg: 'Stage 2 で固定するのは教師，更新するのは RGB だけの生徒',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 246, children: [jsxRuntimeExports.jsx("text", { x: 330, y: 26, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.navy, children: "Stage 1: \u5225\u3005\u306B RL" }), jsxRuntimeExports.jsx(SvgBox, { x: 80, y: 44, w: 500, h: 84, label: "\u6559\u5E2B\uFF08\u6B63\u89E3\u306E\u5EA7\u6A19\u304C\u898B\u3048\u308B\uFF09", sub: "\u7D04 0.6k GPU \u6642\u9593", tone: "blue", anchor: "st1-teacher" }), jsxRuntimeExports.jsx(SvgBox, { x: 80, y: 152, w: 500, h: 84, label: "\u751F\u5F92\uFF08RGB \u3060\u3051\uFF09", sub: "\u7D04 2k GPU \u6642\u9593", tone: "accent", anchor: "st1-student" }), jsxRuntimeExports.jsx(Step, { as: "g", n: 1, fx: "fade", children: jsxRuntimeExports.jsx("text", { x: 894, y: 26, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.navy, children: "Stage 2: \u7279\u6A29\u84B8\u7559" }) }), jsxRuntimeExports.jsx(Arrow, { n: 1, x1: 590, y1: 86, x2: 674, y2: 86 }), jsxRuntimeExports.jsx(Arrow, { n: 1, x1: 590, y1: 194, x2: 674, y2: 194 }), jsxRuntimeExports.jsx(SvgBox, { n: 1, x: 684, y: 44, w: 420, h: 84, label: "\u6559\u5E2B\u306F\u51CD\u7D50", sub: "\u6BD4\u3079\u308B\u57FA\u6E96\u3068\u3057\u3066\u8D70\u3089\u305B\u308B", tone: "blue", anchor: "st2-teacher" }), jsxRuntimeExports.jsx(SvgBox, { n: 1, x: 684, y: 152, w: 420, h: 84, label: "\u751F\u5F92\u3092\u7D9A\u3051\u3066\u66F4\u65B0", sub: "\u7D2F\u8A08 \u7D04 4.7k GPU \u6642\u9593", tone: "accent", anchor: "st2-student" })] }), jsxRuntimeExports.jsx(Equation, { n: 2, anchor: "ret-lite", size: 30, label: "Stage 2 \u306E\u30EA\u30BF\u30FC\u30F3\uFF08Boost \u3082 Fast \u3068\u540C\u3058\u3082\u306E\u3092\u4F7F\u3046\uFF09", tex: String.raw `R_i = R_{\mathrm{task}} + \htmlData{anchor=r-perc}{\lambda_{\mathrm{perc}} S_{\mathrm{perc}}} + \lambda_{\mathrm{traj}} S_{\mathrm{traj}}` }), jsxRuntimeExports.jsx(Step, { n: 2, children: jsxRuntimeExports.jsxs(Note, { label: "\u77E5\u899A\u5831\u916C", children: [jsxRuntimeExports.jsx(Tex, { children: String.raw `S_{\mathrm{perc}}` }), " \u306F\uFF0C\u751F\u5F92\u304C\u66F8\u3044\u305F\u753B\u7D20\u30FB\u6DF1\u5EA6\u30FB\u59FF\u52E2\u3092\u6B63\u89E3\u3068\u7167\u3089\u3057\u305F\u70B9\u6570\uFF0E\u6B63\u89E3\u306F\u63A1\u70B9\u3060\u3051\u306B\u4F7F\u3046"] }) })] })),
    },
    {
        id: 's11',
        chapter: '実験',
        sec: '設定',
        title: '何を，どの条件で評価したか',
        msg: '学習はすべてシミュレータ．実画像の評価は位置推定だけ',
        steps: 0,
        body: () => (jsxRuntimeExports.jsx(Table, { columns: ['評価', '中身', '規模'], fontSize: 26, rows: [
                ['LIBERO 3 スイート', '学習と同じ 30 タスク', '1,500 回'],
                ['4 スイート', 'Long を追加', '2,000 回'],
                ['RoboDojo', '未学習の双腕ロボット', '328 回'],
                ['LIBERO-Plus / Pro', '摂動への強さ', '10,029 / 7,999 回'],
                ['BOP YCB-Video', '実画像の 3D 位置推定', '500 組'],
            ], align: ['left', 'left', 'right'], colWidths: [380, 460, 300], rowAnchors: { 0: 'row-libero', 1: 'row-four', 2: 'row-dojo', 4: 'row-bop' } })),
    },
    {
        id: 's12',
        chapter: '実験',
        sec: 'Fast の結果',
        title: '短く考えても成功率が上がるか',
        msg: 'LIBERO で 13.3% から 46.3% に上がり，思考トークンは 2.5 分の 1',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 32, children: [jsxRuntimeExports.jsx(BarChart, { w: 576, h: 330, title: "\u6210\u529F\u7387\uFF08%\uFF0C\u3069\u3061\u3089\u3082 low effort\uFF09", yMin: 0, yMax: 60, decimals: 1, categories: ['LIBERO 4 スイート', 'RoboDojo（未学習）'], series: [{ name: 'PEAR', values: fastSuccess.pear }, { name: 'Robota-PD-Fast', values: fastSuccess.fast }], anchors: { 'LIBERO 4 スイート': 'succ-libero', 'RoboDojo（未学習）': 'succ-dojo' } }), jsxRuntimeExports.jsx(BarChart, { n: 1, w: 576, h: 330, title: "1 \u30BF\u30FC\u30F3\u306E\u601D\u8003\u30C8\u30FC\u30AF\u30F3\uFF08\u5343\uFF09", yMin: 0, yMax: 1.5, decimals: 2, categories: ['LIBERO 4 スイート', 'RoboDojo（未学習）'], series: [{ name: 'PEAR', values: fastTokens.pear }, { name: 'Robota-PD-Fast', values: fastTokens.fast }], anchors: { 'LIBERO 4 スイート': 'tok-libero', 'RoboDojo（未学習）': 'tok-dojo' } })] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u540C\u3058\u91CD\u307F\u306E PEAR \u306F\u5225\u306E\u8868\u3067 74.4%\uFF0E\u77ED\u304F\u3057\u305F\u5206\u306E\u640D\u306F\uFF0C\u307E\u3060\u6B8B\u3063\u3066\u3044\u305D\u3046" })] })),
    },
    {
        id: 's13',
        chapter: '実験',
        sec: 'Fast の実例',
        title: '同じ場面を low effort で解かせて比べる',
        msg: 'PEAR は手数を使い切って失敗し，Fast は 2.1k トークンで皿に載せた',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(Row, { gap: 30, align: "center", children: [jsxRuntimeExports.jsx(ProjectVideo, { id: "vid05", w: 390, h: 460, caption: "PEAR\uFF08low\uFF09: \u5931\u6557", anchor: "vid-pear" }), jsxRuntimeExports.jsx(ProjectVideo, { id: "vid01", w: 390, h: 460, caption: "Robota-PD-Fast\uFF08low\uFF09: \u6210\u529F", anchor: "vid-fast" }), jsxRuntimeExports.jsxs(Step, { n: 1, style: { width: 340 }, children: [jsxRuntimeExports.jsx(Table, { columns: ['', '思考の合計'], fontSize: 22, rows: [['PEAR（xhigh）', '17.3k'], ['PEAR（low）', '13.4k'], ['Fast（low）', '2.1k']], highlightRow: 2, rowAnchors: { 0: 'case-xhigh', 1: 'case-low', 2: 'case-fast' } }), jsxRuntimeExports.jsx(Note, { style: { marginTop: 20 }, children: "1 \u30A8\u30D4\u30BD\u30FC\u30C9\u306E\u4F8B\uFF0E\u96C6\u8A08\u306F\u524D\u306E\u30B9\u30E9\u30A4\u30C9" })] })] })),
    },
    {
        id: 's14',
        chapter: '実験',
        sec: 'Lite の結果',
        title: '同じ成功率まで，計算量はどれだけ減るか',
        msg: '4.7k GPU 時間で，13k 以上かけた PEAR と並ぶ',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 36, left: jsxRuntimeExports.jsx(BarChart, { w: 690, h: 470, title: "LIBERO 3 \u30B9\u30A4\u30FC\u30C8\u306E\u6210\u529F\u7387", unit: "%", yMin: 0, yMax: 100, decimals: 1, categories: ['再現版 PEAR\n4.7k', 'Robota-PD-Lite\n4.7k', 'PEAR†\n13k+', 'PEAR\n20k+'], series: [{ name: '成功率', values: liteOverall }], highlight: 'Robota-PD-Lite\n4.7k', anchors: { '再現版 PEAR\n4.7k': 'bar-repro', 'Robota-PD-Lite\n4.7k': 'bar-lite', 'PEAR†\n13k+': 'bar-pear13', 'PEAR\n20k+': 'bar-pear20' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Note, { label: "\u6A2A\u8EF8", children: "\u7D2F\u8A08\u306E GPU \u6642\u9593\uFF0E\u2020\u306F\u540C\u3058 3 \u30B9\u30A4\u30FC\u30C8\uFF0C20k+ \u306F 4 \u30B9\u30A4\u30FC\u30C8\u3067\u5B66\u7FD2" }), jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(Table, { columns: ['成功率（%）', '全体', 'Goal'], fontSize: 24, rows: [['教師（正解あり）', '72.0', '56.8'], ['Lite（RGB）', '72.7', '64.0']], highlightRow: 1, rowAnchors: { 0: 'row-teacher', 1: 'row-lite' } }) })] }) })),
    },
    {
        id: 's15',
        chapter: '実験',
        sec: 'Lite の分析',
        title: '教師と比べ始めると，生徒はどう伸びるか',
        msg: '35% 付近で頭打ちだった学習中の成功率が，Stage 2 で 70.6% まで伸びた',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 32, left: jsxRuntimeExports.jsx(PaperFigure, { fig: "fig6", w: 640, h: 470, crop: [0, 0, 0.605, 1], caption: "\u5B66\u7FD2\u4E2D\u306E\u6210\u529F\u7387", regions: { 'st1-flat': [0.225, 0.54, 0.11, 0.1], 'st2-rise': [0.335, 0.27, 0.19, 0.28], repro: [0.35, 0.53, 0.18, 0.2] } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { columns: ['学習後の評価', '成功率'], fontSize: 24, rows: [['再現版 PEAR（4.7k）', '33.9%'], ['Stage 1 の生徒（約 2k）', '46.3%'], ['Stage 2 の生徒（4.7k）', '72.7%']], highlightRow: 2, rowAnchors: { 0: 'r-repro', 1: 'r-st1', 2: 'r-st2' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u6559\u5E2B\u306A\u3057\u306E\u307E\u307E\u540C\u3058 GPU \u6642\u9593\u3092\u7D9A\u3051\u308B\u6761\u4EF6\u304C\u3042\u308C\u3070\uFF0C\u84B8\u7559\u306E\u5206\u3092\u5207\u308A\u5206\u3051\u3089\u308C\u308B" })] }) })),
    },
    {
        id: 's16',
        chapter: '実験',
        sec: '4 スイートと摂動',
        title: '条件を変えても成功率は保てるか',
        msg: '全体では PEAR とほぼ並び，初期姿勢のずれに強く，画像ノイズに弱い',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Row, { gap: 32, children: [jsxRuntimeExports.jsx(BarChart, { w: 576, h: 380, title: "\u5168\u4F53\u306E\u6210\u529F\u7387\uFF08%\uFF09", yMin: 0, yMax: 100, decimals: 1, categories: ['LIBERO', 'LIBERO-Plus', 'LIBERO-Pro'], series: [{ name: 'PEAR（20k+）', values: robustOverall.pear }, { name: 'Lite（6k+）', values: robustOverall.lite }], anchors: { LIBERO: 'all-libero', 'LIBERO-Plus': 'all-plus', 'LIBERO-Pro': 'all-pro' } }), jsxRuntimeExports.jsx(BarChart, { n: 1, w: 576, h: 380, title: "LIBERO-Plus \u306E\u6210\u529F\u7387\uFF08%\uFF0C7 \u7A2E\u985E\u304B\u3089 3 \u3064\uFF09", yMin: 0, yMax: 100, decimals: 1, categories: ['初期姿勢', 'カメラ', 'ノイズ'], series: [{ name: 'PEAR（20k+）', values: robustPlus.pear }, { name: 'Lite（6k+）', values: robustPlus.lite }], anchors: { 初期姿勢: 'plus-init', カメラ: 'plus-cam', ノイズ: 'plus-noise' } })] }), jsxRuntimeExports.jsx(Note, { n: 2, label: "4 \u30B9\u30A4\u30FC\u30C8\u306E\u8FFD\u52A0\u5B66\u7FD2", anchor: "ext", children: "40 \u30BF\u30B9\u30AF\u3067 134 \u30B9\u30C6\u30C3\u30D7\uFF0C\u7D9A\u3051\u3066\u6559\u5E2B\u304C\u89E3\u3051\u308B 34 \u30BF\u30B9\u30AF\u3067 64 \u30B9\u30C6\u30C3\u30D7" })] })),
    },
    {
        id: 's17',
        chapter: '実験',
        sec: '実画像の 3D 認識',
        title: 'シミュレータで学んだ知覚は実画像でも使えるか',
        msg: '3D 位置の平均誤差は，ベースモデルと PEAR のどちらよりも小さい',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 40, left: jsxRuntimeExports.jsx(BarChart, { w: 570, h: 460, title: "3D \u4F4D\u7F6E\u306E\u5E73\u5747\u8AA4\u5DEE\uFF08cm\uFF0CBOP YCB-Video\uFF09", yMin: 0, yMax: 4, decimals: 2, categories: ['ベース', 'PEAR', 'Robota-PD-Lite'], series: [{ name: '平均誤差', values: mae3d }], highlight: "Robota-PD-Lite", anchors: { ベース: 'err-base', PEAR: 'err-pear', 'Robota-PD-Lite': 'err-lite' } }), right: jsxRuntimeExports.jsxs(Stack, { gap: 24, children: [jsxRuntimeExports.jsx(Table, { n: 1, columns: ['深度の誤差', '平均', '中央値'], fontSize: 24, rows: [['ベース → Lite', '1.72 → 1.58 cm', '差はわずか']], rowAnchors: { 0: 'row-depth' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u3075\u3060\u3093\u306E\u7CBE\u5EA6\u3088\u308A\uFF0C\u5927\u304D\u306A\u5916\u308C\u304C\u6E1B\u3063\u305F\u3068\u8AAD\u3081\u308B" }), jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: '汎用ベンチマーク 9 種の成績は，ほぼ保たれている', n: 2, anchor: 'general' },
                            { text: '実機でロボットを動かした評価はない', n: 2, anchor: 'no-real' },
                        ] })] }) })),
    },
    {
        id: 's18',
        chapter: 'まとめ',
        sec: '要点',
        title: '教師と結果を比べて，思考も学習も軽くする',
        msg: '教師の文章はまねず，結果と物の動きだけを報酬とアドバンテージに変える',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(Stack, { gap: 40, style: { paddingTop: 16 }, children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, stepped: true, points: [
                        { title: '仕組み', text: '惜しい失敗には部分点，教師が全滅した場面の成功には強い更新', anchor: 'sum-method' },
                        { title: 'Robota-PD-Fast', text: 'low effort の成功率が 13.3% から 46.3%，思考は 2.5 分の 1', tone: 'accent', anchor: 'sum-fast' },
                        { title: 'Robota-PD-Lite', text: '4.7k GPU 時間で，13k 以上かけた PEAR と並ぶ', tone: 'accent', anchor: 'sum-lite' },
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 2, title: "\u6B8B\u308B\u8AB2\u984C", anchor: "sum-open", children: "\u753B\u50CF\u30CE\u30A4\u30BA\u306B\u5F31\u304F\uFF0C\u5B9F\u6A5F\u3067\u306E\u64CD\u4F5C\u306F\u8A55\u4FA1\u3057\u3066\u3044\u306A\u3044" })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
