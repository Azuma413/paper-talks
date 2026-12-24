import { _ as __siteDeck0, j as jsxRuntimeExports, c as clientExports, D as Deck } from '../shared/engine-BJfuR3_c.js';

const benchCategories = [
    'LIBERO\n(87 倍)', 'LIBERO-Plus\n(143 倍)', 'Meta-World\n(31 倍)', 'RoboTwin 通常\n(162 倍)', 'RoboTwin 変化\n(162 倍)', 'DexJoCo\n(118 倍)',
];
const benchOurs = [97.3, 86.1, 91.7, 86.3, 83.7, 64.3];
const benchRef = [97.2, 85.7, 91.8, 86.1, 85.1, 63.7];
const plusCategories = ['カメラ', '指示文', 'ノイズ', '初期姿勢', '照明', '背景', '配置'];
const plusOurs = [100.0, 100.0, 100.0, 67.2, 94.1, 61.3, 73.5];
const plusPi05 = [75.4, 85.6, 89.7, 77.5, 96.9, 94.6, 85.7];
const ablation = [69.1, 69.9, 79.0, 86.1];
const factorized = [88.8, 92.4, 91.9, 93.0, 92.8];
const lambdas = [0.5, 1, 2, 4, 8];
const effRank = [146.9, 122.2, 92.1, 69.1, 54.9];
const sweepSuccess = [92.3, 92.0, 91.5, 90.8, 91.7];
const pcaOriginal = [103, 108];
const pca32 = [73, 113];
const realRows = [
    ['未来予測なし', '58%（29/50）', '64%（32/50）'],
    ['Roll-JEPA', '68%（34/50）', '76%（38/50）'],
];

const { Arrow,BarChart,Bullets,Callout,Em,Equation,EquationBreakdown,KeyPoints,LineChart,Note,PaperFigure,ProjectVideo,Step,Svg,SvgBox,SymbolLegend,Table,TwoColumn,palette } = Object.assign({}, __siteDeck0);
const meta$1 = { title: 'Roll-JEPA の解説' };
const slides = [
    {
        id: 's01',
        kind: 'cover',
        chapter: '論文解説',
        title: 'Roll-JEPA: 制御に要る情報を残して表現を圧縮する',
        msg: '未来予測で捨て，行動の教師信号で残す',
        body: () => jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "Fan Yang \u307B\u304B\uFF0CarXiv:2612.37438" }),
    },
    {
        id: 's02',
        chapter: '背景',
        sec: '模倣学習の手がかり',
        title: 'ポリシーは画像の何を手がかりにするか',
        msg: 'デモの中でだけ行動と相関する手がかりに頼ると，環境が変わったときに失敗する',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 312, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 115, w: 230, h: 100, label: "\u30AB\u30E1\u30E9\u753B\u50CF" }), jsxRuntimeExports.jsx(Arrow, { x1: 240, y1: 145, x2: 400, y2: 75 }), jsxRuntimeExports.jsx(Arrow, { x1: 240, y1: 185, x2: 400, y2: 255 }), jsxRuntimeExports.jsx(SvgBox, { x: 410, y: 25, w: 330, h: 100, label: "\u7269\u4F53\u3068\u624B\u5148\u306E\u305A\u308C", sub: "\u884C\u52D5\u3092\u6C7A\u3081\u308B\u60C5\u5831", tone: "accent", anchor: "cue-good" }), jsxRuntimeExports.jsx(SvgBox, { x: 410, y: 205, w: 330, h: 100, label: "\u80CC\u666F\u306E\u8272", sub: "\u30C7\u30E2\u306E\u4E2D\u3067\u76F8\u95A2\u3059\u308B\u3060\u3051", anchor: "cue-bad" }), jsxRuntimeExports.jsx(Arrow, { x1: 750, y1: 75, x2: 940, y2: 145, color: palette.accent }), jsxRuntimeExports.jsx(Arrow, { x1: 750, y1: 255, x2: 940, y2: 185, dashed: true }), jsxRuntimeExports.jsx(SvgBox, { x: 950, y: 115, w: 234, h: 100, label: "\u884C\u52D5", tone: "blue" }), jsxRuntimeExports.jsx("text", { x: 1180, y: 300, textAnchor: "end", fontSize: 20, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }), jsxRuntimeExports.jsx(Callout, { n: 1, anchor: "question", title: "\u3053\u306E\u8AD6\u6587\u306E\u554F\u3044", children: "\u5236\u5FA1\u306B\u8981\u308B\u60C5\u5831\u3060\u3051\u306E\u30B3\u30F3\u30D1\u30AF\u30C8\u306A\u8868\u73FE\u3092\u5B66\u3079\u3070\uFF0C\u5C0F\u3055\u306A\u30DD\u30EA\u30B7\u30FC\u3067\u3082\u6C4E\u5316\u3059\u308B\u304B\uFF1F" })] })),
    },
    {
        id: 's03',
        chapter: '背景',
        sec: 'JEPA と表現の崩壊',
        title: '表現の崩壊を何で防ぐか',
        msg: 'Roll-JEPA は専用の仕掛けを使わず，行動の教師信号で崩壊を防ぐ',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.33, gap: 32, left: jsxRuntimeExports.jsxs(Svg, { w: 370, h: 320, anchor: "collapse", children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 20, w: 130, h: 70, label: "\u753B\u50CF A" }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 120, w: 130, h: 70, label: "\u753B\u50CF B" }), jsxRuntimeExports.jsx(Arrow, { x1: 138, y1: 55, x2: 222, y2: 95 }), jsxRuntimeExports.jsx(Arrow, { x1: 138, y1: 155, x2: 222, y2: 115 }), jsxRuntimeExports.jsx(SvgBox, { x: 230, y: 65, w: 140, h: 80, label: "\u540C\u3058\u5B9A\u6570", tone: "accent" }), jsxRuntimeExports.jsx("text", { x: 0, y: 240, fontSize: 20, fill: palette.ink, children: "\u4E88\u6E2C\u306F\u5FC5\u305A\u5F53\u305F\u308B\u304C" }), jsxRuntimeExports.jsx("text", { x: 0, y: 270, fontSize: 20, fill: palette.ink, children: "\u753B\u50CF\u3092\u533A\u5225\u3067\u304D\u306A\u3044\uFF08\u5D29\u58CA\uFF09" }), jsxRuntimeExports.jsx("text", { x: 0, y: 305, fontSize: 18, fill: palette.ink, children: "\u6982\u5FF5\u56F3\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u3044\uFF09" })] }), right: jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['防ぎ方', '予測の目標になる表現の扱い'], rows: [
                            ['エンコーダの固定', '学習しない'],
                            ['stop-gradient', '予測損失の勾配を止める'],
                            ['EMA', '重みの移動平均で作る'],
                            ['明示的な正則化', '表現の分布を制約する'],
                            ['Roll-JEPA', '予測損失と行動損失で学習'],
                        ], highlightRow: 4, rowAnchors: { 0: 'row-frozen', 1: 'row-stop', 2: 'row-ema', 3: 'row-reg', 4: 'row-ours' } }) }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u65B0\u3057\u3044\u306E\u306F\uFF0C\u4E88\u6E2C\u306E\u76EE\u6A19\u306B\u306A\u308B\u672A\u6765\u306E\u8868\u73FE\u307E\u3067\u884C\u52D5\u3067\u76F4\u63A5\u6559\u3048\u308B\u6240" })] })),
    },
    {
        id: 's04',
        chapter: '手法',
        sec: '全体像',
        title: '3 つの部品を 2 つの損失で同時に学習する',
        msg: '現在と未来の両方の表現に，行動損失と潜在損失の勾配が届く',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 420, children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 350, w: 260, h: 66, label: "\u73FE\u5728\u306E\u753B\u50CF o\u209C" }), jsxRuntimeExports.jsx(SvgBox, { x: 924, y: 350, w: 260, h: 66, label: "\u672A\u6765\u306E\u753B\u50CF o\u209C\u208A\u2095" }), jsxRuntimeExports.jsx(Arrow, { x1: 130, y1: 346, x2: 130, y2: 314 }), jsxRuntimeExports.jsx(Arrow, { x1: 1054, y1: 346, x2: 1054, y2: 314 }), jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 244, w: 260, h: 66, label: "\u30A8\u30F3\u30B3\u30FC\u30C0", tone: "blue", anchor: "enc-now" }), jsxRuntimeExports.jsx(SvgBox, { x: 924, y: 244, w: 260, h: 66, label: "\u30A8\u30F3\u30B3\u30FC\u30C0", tone: "blue", anchor: "enc-next" }), jsxRuntimeExports.jsx(Arrow, { x1: 130, y1: 240, x2: 130, y2: 208 }), jsxRuntimeExports.jsx(Arrow, { x1: 1054, y1: 240, x2: 1054, y2: 208 }), jsxRuntimeExports.jsx(SvgBox, { x: 50, y: 144, w: 160, h: 60, label: "z\u209C", anchor: "z-now" }), jsxRuntimeExports.jsx(SvgBox, { x: 974, y: 144, w: 160, h: 60, label: "z\u209C\u208A\u2095", anchor: "z-next" }), jsxRuntimeExports.jsx("text", { x: 592, y: 284, textAnchor: "middle", fontSize: 20, fill: palette.ink, children: "\u5DE6\u53F3\u306E\u30A8\u30F3\u30B3\u30FC\u30C0\u3068\u30A2\u30AF\u30B7\u30E7\u30F3\u30D8\u30C3\u30C9\u306F\u91CD\u307F\u3092\u5171\u6709" }), jsxRuntimeExports.jsx(Arrow, { n: 1, x1: 130, y1: 140, x2: 130, y2: 106 }), jsxRuntimeExports.jsx(Arrow, { n: 1, x1: 1054, y1: 140, x2: 1054, y2: 106 }), jsxRuntimeExports.jsx(SvgBox, { n: 1, x: 0, y: 36, w: 260, h: 66, label: "\u30A2\u30AF\u30B7\u30E7\u30F3\u30D8\u30C3\u30C9", tone: "blue", anchor: "head-now" }), jsxRuntimeExports.jsx(SvgBox, { n: 1, x: 924, y: 36, w: 260, h: 66, label: "\u30A2\u30AF\u30B7\u30E7\u30F3\u30D8\u30C3\u30C9", tone: "blue", anchor: "head-next" }), jsxRuntimeExports.jsxs(Step, { as: "g", n: 1, children: [jsxRuntimeExports.jsx("text", { x: 130, y: 24, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.blue, children: "\u884C\u52D5\u640D\u5931" }), jsxRuntimeExports.jsx("text", { x: 1054, y: 24, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.blue, children: "\u884C\u52D5\u640D\u5931" })] }), jsxRuntimeExports.jsx(SvgBox, { n: 2, x: 400, y: 36, w: 260, h: 60, label: "\u9593\u306E\u884C\u52D5 A\u209C" }), jsxRuntimeExports.jsx(Arrow, { n: 2, x1: 530, y1: 100, x2: 530, y2: 130 }), jsxRuntimeExports.jsx(Arrow, { n: 2, x1: 218, y1: 174, x2: 392, y2: 174 }), jsxRuntimeExports.jsx(SvgBox, { n: 2, x: 400, y: 136, w: 260, h: 76, label: "\u6F5C\u5728\u4E88\u6E2C\u5668 P", tone: "accent", anchor: "predictor" }), jsxRuntimeExports.jsx(Arrow, { n: 2, x1: 668, y1: 174, x2: 966, y2: 174, dashed: true, color: palette.accent }), jsxRuntimeExports.jsx(Step, { as: "g", n: 2, children: jsxRuntimeExports.jsx("text", { x: 817, y: 158, textAnchor: "middle", fontSize: 22, fontWeight: 700, fill: palette.accent, children: "\u6F5C\u5728\u640D\u5931" }) }), jsxRuntimeExports.jsx(SvgBox, { n: 3, x: 352, y: 334, w: 480, h: 82, label: "\u63A8\u8AD6: \u4E88\u6E2C\u5668\u3092\u6368\u3066\u3066\u7D04 20M", sub: "\u56FA\u5B9A\u3059\u308B\u90E8\u54C1\u306F\u306A\u304F\uFF0C3 \u3064\u3068\u3082\u5B66\u7FD2\u3059\u308B", tone: "accent", anchor: "inference" })] })),
    },
    {
        id: 's05',
        chapter: '手法',
        sec: '行動損失',
        title: '行動損失で制御に要る区別を残す',
        msg: '現在と未来の両方の表現から，続く行動チャンクを予測させる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "act", tex: String.raw `\mathcal{L}_{\mathrm{act}} = @1 + \lambda_{\mathrm{next}}\, @2`, terms: [
                        { tex: String.raw `\ell_t`, label: '現在の表現から予測した行動の誤差', step: 1 },
                        { tex: String.raw `\ell_{t+h}`, label: '未来の表現から予測した行動の誤差（重み λ は標準で 1）', step: 2 },
                    ] }), jsxRuntimeExports.jsx(Equation, { n: 1, anchor: "l1", size: 28, label: "h \u30B9\u30C6\u30C3\u30D7\uFF0Cd\u2090 \u6B21\u5143\u306E\u884C\u52D5\u306E\u5E73\u5747\u7D76\u5BFE\u8AA4\u5DEE\uFF08s \u306F t \u307E\u305F\u306F t+h\uFF09", tex: String.raw `\ell_s = \frac{1}{h d_a}\sum_{j=0}^{h-1}\bigl\lVert \widehat{A}_s[j] - a_{s+j}\bigr\rVert_1` }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: String.raw `\widehat{A}_s`, label: '表現と文脈から予測した行動チャンク' },
                        { tex: String.raw `a_{s+j}`, label: 'エキスパートの行動' },
                    ] })] })),
    },
    {
        id: 's06',
        chapter: '手法',
        sec: '時間方向の分解',
        title: '未来の表現を 4 回に分けて予測する',
        msg: '同じ予測器を短い行動ブロックごとにくり返し使う',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Equation, { anchor: "update", tex: String.raw `\htmlData{anchor=u-next}{u_{i+1}} = P_\psi(\htmlData{anchor=u-now}{u_i},\, \htmlData{anchor=block}{B_i}),\qquad u_0 = z_t`, label: "u\u1D62: \u9014\u4E2D\u306E\u8868\u73FE\uFF0CB\u1D62: k \u30B9\u30C6\u30C3\u30D7\u5206\u306E\u884C\u52D5\uFF0CP: \u5171\u6709\u306E\u4E88\u6E2C\u5668\uFF08MLP\uFF09" }), jsxRuntimeExports.jsxs(Svg, { w: 1184, h: 230, n: 1, anchor: "chain", children: [jsxRuntimeExports.jsx(SvgBox, { x: 0, y: 20, w: 100, h: 76, label: "z\u209C", tone: "blue" }), [0, 1, 2, 3].map((i) => (jsxRuntimeExports.jsxs("g", { children: [jsxRuntimeExports.jsx(Arrow, { x1: 106 + i * 270, y1: 58, x2: 142 + i * 270, y2: 58 }), jsxRuntimeExports.jsx(SvgBox, { x: 148 + i * 270, y: 20, w: 82, h: 76, label: "P", tone: "accent" }), jsxRuntimeExports.jsx(Arrow, { x1: 236 + i * 270, y1: 58, x2: 268 + i * 270, y2: 58 }), jsxRuntimeExports.jsx(SvgBox, { x: 274 + i * 270, y: 20, w: 96, h: 76, label: ['u₁', 'u₂', 'u₃', 'u₄'][i] ?? '', tone: i === 3 ? 'blue' : 'plain', anchor: `u${i + 1}` }), jsxRuntimeExports.jsx(Arrow, { x1: 189 + i * 270, y1: 146, x2: 189 + i * 270, y2: 104 }), jsxRuntimeExports.jsx(SvgBox, { x: 119 + i * 270, y: 150, w: 140, h: 70, label: ['B₀', 'B₁', 'B₂', 'B₃'][i] ?? '', sub: "4 \u30B9\u30C6\u30C3\u30D7" })] }, i)))] }), jsxRuntimeExports.jsx(Note, { n: 2, anchor: "only-last", label: "\u640D\u5931", children: "\u6700\u5F8C\u306E u\u2084 \u3060\u3051\u306B\u304B\u3051\u308B\uFF0E\u9014\u4E2D\u306E\u753B\u50CF\u306F\u30A8\u30F3\u30B3\u30FC\u30C9\u3057\u306A\u3044\uFF08LIBERO: h = 16\uFF0Cn = 4\uFF0Ck = 4\uFF09" })] })),
    },
    {
        id: 's07',
        chapter: '手法',
        sec: '潜在損失',
        title: '予測しにくい変化を表現から落とす',
        msg: '目標側にも勾配を流すので，エンコーダ自身が予測しやすい表現へ変わる',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "fut", tex: String.raw `\mathcal{L}_{\mathrm{future}} = \frac{1}{d}\bigl\lVert @1 - @2 \bigr\rVert_2^2`, terms: [
                        { tex: String.raw `\widehat{z}_{t+h}`, label: '予測した未来の表現（u₄）', step: 1 },
                        { tex: String.raw `z_{t+h}`, label: '未来の画像をエンコードした表現（目標）', step: 2 },
                    ] }), jsxRuntimeExports.jsx(KeyPoints, { columns: 2, stepped: true, start: 1, numbered: false, points: [
                        { title: '予測の側へ流れる勾配', text: '行動で表現がどう変わるかを，予測器とエンコーダが学ぶ', anchor: 'grad-pred' },
                        { title: '目標の側へ流れる勾配', text: '予測しにくい変化を，エンコーダが表現から落とす（暗黙の圧縮）', tone: 'accent', anchor: 'grad-target' },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [{ tex: 'd', label: '表現の次元（カメラ 1 台につき 384）' }] })] })),
    },
    {
        id: 's08',
        chapter: '手法',
        sec: '全体の損失',
        title: '縮める力と残す力を釣り合わせる',
        msg: '未来予測が表現の広がりを縮め，行動損失が制御に要る広がりを保つ',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Equation, { anchor: "total", tex: String.raw `\mathcal{L} = \htmlData{anchor=term-act}{\mathcal{L}_{\mathrm{act}}} + \htmlData{anchor=term-lambda}{\lambda_{\mathrm{future}}}\, \htmlData{anchor=term-future}{\mathcal{L}_{\mathrm{future}}}` }), jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 32, align: "center", left: jsxRuntimeExports.jsx(PaperFigure, { n: 1, fig: "fig2", w: 630, h: 350, crop: [0.255, 0.51, 0.49, 0.48], caption: "BC\uFF08\u5DE6\uFF09\u3068 Roll-JEPA\uFF08\u53F3\uFF09\u306E\u8868\u73FE\u306E\u5E83\u304C\u308A", regions: { 'ball-bc': [0.28, 0.58, 0.15, 0.27], 'ball-ours': [0.575, 0.58, 0.15, 0.27] } }), right: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Step, { n: 1, children: jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                                        { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { children: "\u672A\u6765\u4E88\u6E2C" }), ": \u4E88\u6E2C\u3057\u306B\u304F\u3044\u5909\u5316\u3092\u6291\u3048\u308B"] }), anchor: 'force-future' },
                                        { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Em, { tone: "blue", children: "\u884C\u52D5\u640D\u5931" }), ": \u5236\u5FA1\u306B\u8981\u308B\u7279\u5FB4\u3092\u6B8B\u3059"] }), anchor: 'force-act' },
                                    ] }) }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "next-exp", children: "\u672A\u6765\u5074\u306E\u884C\u52D5\u640D\u5931\u3060\u3051\u3092\u5916\u3057\u3066\u5D29\u58CA\u3059\u308B\u304B\u3092\u898B\u305F\u3044" })] }) })] })),
    },
    {
        id: 's09',
        chapter: '手法',
        sec: '理論',
        title: '崩壊が最適にならない条件',
        msg: '画像を見る利益が予測の損失を上回れば，定数のエンコーダは最適にならない',
        steps: 3,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(EquationBreakdown, { anchor: "cond", tex: String.raw `@1 \;>\; \lambda_{\mathrm{future}}\, @2`, terms: [
                        { tex: String.raw `\mathcal{A}_{\mathrm{ctx}} - \mathcal{A}`, label: '画像を使うことで減る行動損失', step: 1 },
                        { tex: String.raw `\mathcal{P}`, label: '未来の表現を予測する損失の期待値', step: 2 },
                    ] }), jsxRuntimeExports.jsx(SymbolLegend, { items: [
                        { tex: String.raw `\mathcal{A}_{\mathrm{ctx}}`, label: '画像なし（タスクと関節の情報だけ）で達成できる行動損失の下限' },
                        { tex: String.raw `\mathcal{A}`, label: '画像も使うモデルの行動損失の期待値' },
                    ] }), jsxRuntimeExports.jsx(Callout, { n: 3, anchor: "caveat", title: "\u8A00\u3048\u308B\u3053\u3068\u306E\u7BC4\u56F2", children: "\u640D\u5931\u306E\u6700\u9069\u89E3\u306B\u3064\u3044\u3066\u306E\u6761\u4EF6\u3067\uFF0C\u52FE\u914D\u964D\u4E0B\u304C\u305D\u3053\u3078\u5C4A\u304F\u3053\u3068\u306F\u4FDD\u8A3C\u3057\u306A\u3044" })] })),
    },
    {
        id: 's10',
        chapter: '実験',
        sec: 'ベンチマーク',
        title: '小さなポリシーはどこまで通用するか',
        msg: '30 倍以上大きい比較相手と，ほぼ同じ成功率に届く',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(BarChart, { w: 1184, h: 285, title: "\u6210\u529F\u7387\uFF08%\uFF09\uFF0E\u62EC\u5F27\u5185\u306F\uFF0C\u6BD4\u8F03\u76F8\u624B\u306E\u30D1\u30E9\u30E1\u30FC\u30BF\u6570\u304C Roll-JEPA \u306E\u4F55\u500D\u304B", yMax: 100, decimals: 1, categories: benchCategories, series: [{ name: '比較相手', values: benchRef }, { name: 'Roll-JEPA', values: benchOurs }], anchors: { 'LIBERO\n(87 倍)': 'bench-libero' }, anchor: "bench" }), jsxRuntimeExports.jsx(Note, { children: "Roll-JEPA \u306F 23\u301C28M \u30D1\u30E9\u30E1\u30FC\u30BF\uFF0E\u6BD4\u8F03\u76F8\u624B\u306F\u8AD6\u6587 Fig. 1 \u306E\u9078\u629E" }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u8A00\u8A9E\u306E\u6307\u793A\u3092\u8AAD\u307E\u305A\uFF0C\u6C7A\u307E\u3063\u305F\u30BF\u30B9\u30AF\u306E\u4E2D\u3067\u4E26\u3093\u3060\u7D50\u679C\u3068\u8AAD\u3080" })] })),
    },
    {
        id: 's11',
        chapter: '実験',
        sec: 'LIBERO-Plus',
        title: '環境の変化への強さを種類別に見る',
        msg: '総合では π₀.₅ と並ぶが，得意な変化と苦手な変化がはっきり分かれる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(BarChart, { w: 1184, h: 340, title: "\u5909\u5316\u306E\u7A2E\u985E\u3054\u3068\u306E\u6210\u529F\u7387\uFF08%\uFF09", yMax: 100, decimals: 1, categories: plusCategories, series: [{ name: 'π₀.₅（総合 85.7%）', values: plusPi05 }, { name: 'Roll-JEPA + 画像拡張（総合 86.1%）', values: plusOurs }], anchors: { 'カメラ': 'cat-camera', '指示文': 'cat-lang', '初期姿勢': 'cat-robot', '照明': 'cat-light', '背景': 'cat-bg', '配置': 'cat-layout' } }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u521D\u671F\u59FF\u52E2\u30FB\u7167\u660E\u30FB\u80CC\u666F\u30FB\u914D\u7F6E\u306E 5,293 \u8A66\u884C\u306B\u7D5E\u3063\u305F 73.6% \u306E\u307B\u3046\u3092\u898B\u305F\u3044" })] })),
    },
    {
        id: 's12',
        chapter: '実験',
        sec: 'アブレーション',
        title: '効いているのは目標側への勾配',
        msg: '目標側の勾配を止めると，未来予測を足した効果がほぼ消える',
        steps: 2,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 36, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 690, h: 470, title: "LIBERO-Plus \u306E\u6210\u529F\u7387", unit: "%", yMax: 100, decimals: 1, categories: ['未来予測\nなし', '目標側の\n勾配を停止', 'Roll-JEPA', 'Roll-JEPA\n+ 画像拡張'], series: [{ name: '成功率', values: ablation }], highlight: "Roll-JEPA", anchors: { '未来予測\nなし': 'bar-none', '目標側の\n勾配を停止': 'bar-stop', 'Roll-JEPA': 'bar-ours', 'Roll-JEPA\n+ 画像拡張': 'bar-aug' } }), right: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(Bullets, { size: 24, items: [
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u672A\u6765\u4E88\u6E2C\u3067\u5897\u3048\u305F\u6210\u529F\u306F ", jsxRuntimeExports.jsx(Em, { children: "994 \u56DE" }), "\uFF0810,030 \u8A66\u884C\uFF09"] }), anchor: 'gain-full' },
                            { text: jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: ["\u76EE\u6A19\u5074\u306E\u52FE\u914D\u3092\u6B62\u3081\u308B\u3068 ", jsxRuntimeExports.jsx(Em, { children: "76 \u56DE" })] }), n: 1, anchor: 'gain-stop' },
                        ] }), jsxRuntimeExports.jsx(Callout, { n: 2, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u305A\u3063\u3068\u6620\u308B\u80CC\u666F\u306F\u4E88\u6E2C\u3067\u304D\u308B\u306E\u3067\uFF0C\u4E88\u6E2C\u640D\u5931\u3060\u3051\u3067\u306F\u6D88\u3048\u306B\u304F\u3044" }), jsxRuntimeExports.jsx(Note, { children: "\u5B66\u7FD2\u306F\u5404\u8A2D\u5B9A 1 \u30B7\u30FC\u30C9\uFF0E\u753B\u50CF\u62E1\u5F35\u3042\u308A\u306F 48 \u30A8\u30DD\u30C3\u30AF\uFF0844 \u30A8\u30DD\u30C3\u30AF\u3067\u306F 83.2%\uFF09" })] }) })),
    },
    {
        id: 's13',
        chapter: '実験',
        sec: '予測の分け方',
        title: '予測を分ける効果はどれくらいか',
        msg: '伸びの大半は未来予測そのもので，4 回に分ける効果は長いタスクに集まる',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.6, gap: 36, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 690, h: 470, title: "LIBERO 40 \u30BF\u30B9\u30AF\u306E\u5E73\u5747\u6210\u529F\u7387\uFF08ViT\uFF09", unit: "%", yMax: 100, decimals: 1, categories: ['未来予測\nなし', '1 回\n(直接)', '2 回', '4 回\n(標準)', '8 回'], series: [{ name: '成功率', values: factorized }], highlight: '4 回\n(標準)', anchors: { '未来予測\nなし': 'bar-none', '1 回\n(直接)': 'bar-one', '4 回\n(標準)': 'bar-four' } }), right: jsxRuntimeExports.jsxs(Step, { n: 1, children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['1 回 → 4 回の差', 'ポイント', '95% 区間'], rows: [['全 40 タスク', '+0.58', '[−0.55, 1.90]'], ['LIBERO-10', '+4.27', '[0.33, 9.13]']], rowAnchors: { 0: 'row-all', 1: 'row-long' } }), jsxRuntimeExports.jsx(Callout, { tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", style: { marginTop: 24 }, children: "\u4F38\u3073\u306E\u7D04 86% \u306F\uFF0C1 \u56DE\u306E\u76F4\u63A5\u4E88\u6E2C\u3067\u3082\u5F97\u3089\u308C\u3066\u3044\u308B" })] }) })),
    },
    {
        id: 's14',
        chapter: '実験',
        sec: '圧縮の度合い',
        title: '圧縮を強めると成功率はどうなるか',
        msg: '有効ランクが 146.9 から 54.9 に下がっても，成功率は 92.3% から 91.7% とほぼ同じ',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 32, left: jsxRuntimeExports.jsx(LineChart, { w: 576, h: 320, title: "\u8868\u73FE\u306E\u6709\u52B9\u30E9\u30F3\u30AF\uFF08ResNet-18\uFF09", yMin: 0, yMax: 160, logX: true, xTicks: lambdas, decimals: 1, x: lambdas, xLabel: "\u672A\u6765\u4E88\u6E2C\u306E\u91CD\u307F \u03BB", endLabels: false, series: [{ name: '有効ランク', values: effRank, anchor: 'line-rank' }], highlight: "\u6709\u52B9\u30E9\u30F3\u30AF" }), right: jsxRuntimeExports.jsx(LineChart, { n: 1, w: 576, h: 320, title: "LIBERO \u306E\u6210\u529F\u7387", unit: "%", yMin: 0, yMax: 100, logX: true, xTicks: lambdas, decimals: 1, x: lambdas, xLabel: "\u672A\u6765\u4E88\u6E2C\u306E\u91CD\u307F \u03BB", endLabels: false, series: [{ name: '成功率', values: sweepSuccess, anchor: 'line-success' }], highlight: "\u6210\u529F\u7387" }) }), jsxRuntimeExports.jsx(Callout, { n: 1, tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", children: "\u30E9\u30F3\u30AF\u306E\u4F4E\u3055\u3092\u6210\u529F\u7387\u306E\u76EE\u5B89\u306B\u306F\u3057\u306B\u304F\u3044" })] })),
    },
    {
        id: 's15',
        chapter: '実験',
        sec: '低次元での制御',
        title: '32 次元に絞っても制御できるか',
        msg: '未来予測ありのポリシーは，上位 32 主成分だけでも成功回数が落ちない',
        steps: 1,
        body: () => (jsxRuntimeExports.jsx(TwoColumn, { split: 0.55, gap: 36, align: "center", left: jsxRuntimeExports.jsx(BarChart, { w: 630, h: 470, title: "120 \u8A66\u884C\u4E2D\u306E\u6210\u529F\u56DE\u6570\uFF08LIBERO\uFF09", yMax: 120, decimals: 0, categories: ['未来予測なし', 'Roll-JEPA（4 回）'], series: [{ name: '384 次元のまま', values: pcaOriginal }, { name: '上位 32 主成分', values: pca32 }], anchors: { '未来予測なし': 'bar-none', 'Roll-JEPA（4 回）': 'bar-ours' } }), right: jsxRuntimeExports.jsxs(Step, { n: 1, children: [jsxRuntimeExports.jsx(Table, { fontSize: 22, columns: ['', '32 主成分に残る分散'], rows: [['未来予測なし', '35.31%'], ['Roll-JEPA（4 回）', '77.55%']], highlightRow: 1, rowAnchors: { 0: 'var-none', 1: 'var-ours' } }), jsxRuntimeExports.jsx(Callout, { tone: "blue", title: "\u89E3\u8AAC\u8005\u306E\u8AAD\u307F", anchor: "reading", style: { marginTop: 24 }, children: "\u6B8B\u3059\u5206\u6563\u3092\u305D\u308D\u3048\u3066\u6BD4\u3079\u308B\u3068\uFF0C\u60C5\u5831\u306E\u96C6\u307E\u308A\u65B9\u306E\u5DEE\u3092\u5207\u308A\u5206\u3051\u3089\u308C\u308B" })] }) })),
    },
    {
        id: 's16',
        chapter: '実験',
        sec: '実機',
        title: '精密な位置合わせを実機で試す',
        msg: '未来予測を足すと，実機の 2 タスクとも成功率が上がった',
        steps: 1,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(TwoColumn, { split: 0.5, gap: 32, left: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid04", w: 560, h: 335, from: 55, to: 100, caption: "9 mm \u306E\u30D6\u30ED\u30C3\u30AF\u3092\u7A4D\u3080", anchor: "video-block" }), right: jsxRuntimeExports.jsx(ProjectVideo, { id: "vid03", w: 560, h: 335, from: 85, to: 126, caption: "Lightning \u30D7\u30E9\u30B0\u3092\u633F\u3059", anchor: "video-plug" }) }), jsxRuntimeExports.jsx(Table, { n: 1, fontSize: 22, columns: ['手法', 'プラグ挿入', 'ブロック積み'], rows: realRows, highlightRow: 1, rowAnchors: { 0: 'row-none', 1: 'row-ours' } })] })),
    },
    {
        id: 's17',
        chapter: 'まとめ',
        sec: '要点',
        title: '捨てる学習と残す学習を同時に進める',
        msg: '目標側まで勾配を流すと，小さなポリシーでも崩壊せずに圧縮できた',
        steps: 2,
        body: () => (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx(KeyPoints, { columns: 3, stepped: true, points: [
                        { title: '未来予測で捨てる', text: '予測しにくい変化を表現から落とす', anchor: 'sum-future' },
                        { title: '行動損失で残す', text: '現在と未来の両方の表現に，制御に要る区別を残す', anchor: 'sum-act' },
                        { title: '小さなモデルで並ぶ', text: '23〜28M パラメータで，大きな VLA と同じ水準の成功率', tone: 'accent', anchor: 'sum-small' },
                    ] }), jsxRuntimeExports.jsx(Table, { n: 2, fontSize: 26, columns: ['残る課題', '論文から分かること'], rows: [
                        ['背景の変化', '画像拡張ありでも 61.3%'],
                        ['学習のばらつき', 'アブレーションは各設定 1 シード'],
                    ], rowAnchors: { 0: 'limit-bg', 1: 'limit-seed' } })] })),
    },
];

const checkedSlides = slides;
const meta = meta$1 ?? {};
clientExports.createRoot(document.getElementById('root')).render(jsxRuntimeExports.jsx(Deck, { slides: checkedSlides, meta: meta }));
