import ailaImage from "../assets/aila.svg";
import ailaImageEn from "../assets/aila-en.svg";
import mgalImage from "../assets/mgal-overview.webp";
import freeAiDrawImage from "../assets/free-ai-draw.webp";
import paperdrawImage from "../assets/paperdraw-ui.webp";

export const MY_NAME = "Chenglin Xu";

const publicationEntries = [
    {
        id: "aila",
        title: "AILA：自动化提示词优化系统",
        titleEn: "AILA: Automated Prompt Optimization System",
        abstract: "我在字节跳动做了 AILA。它从模型答错的例子里找原因，改写提示词，再同时测试几个版本，让团队看清楚哪一处改动起了作用。",
        abstractEn: "I built AILA at ByteDance to find patterns in a model’s mistakes. It rewrites the prompt and tests several versions side by side so the team can see what helped.",
        role: "字节跳动 DMC · 负责需求分析、评测指标、系统设计和原型开发",
        roleEn: "ByteDance DMC · I defined the requirements and metrics, designed the system and built the prototype.",
        authors: [],
        venues: [{ name: "Agentic Workflow", type: "project" }],
        links: {},
        image: ailaImage,
        imageEn: ailaImageEn,
        imageWidth: 1200,
        imageHeight: 750,
        tags: ["Agent", "Prompt Optimization", "Evaluation", "Production"],
        metrics: {
            zh: [
                { value: "65% → 92%", label: "核心任务准确率" },
                { value: "+20pt", label: "关键子类 F1 提升" },
                { value: "5×", label: "处理效率提升" },
            ],
            en: [
                { value: "65% → 92%", label: "Core task accuracy" },
                { value: "+20pt", label: "Key subclass F1 gain" },
                { value: "5×", label: "Throughput speedup" },
            ],
        },
        caseStudy: {
            zh: {
                context: "过去，团队要手动调整提示词，一轮下来通常要一两天。没有统一的评测标准和版本记录，很难判断是哪处改动起了作用。",
                decisions: [
                    "我把输入、执行、决策、知识和输出分开。固定步骤交给程序，判断模型为什么答错、该怎么改则交给智能体。",
                    "智能体根据错例写出几版提示词，再同时评测。如果分数不再提高，系统就提前停止，保留得分最高的版本。",
                    "我统一了评测标准，让团队能在不同模型上比较各版提示词的得分，也能随时切回旧版。",
                ],
                outcomes: "AILA 通过了抖音电商帧意图检测任务的验收。准确率从 65% 提升到 92%，人力成本降低约 80%，一轮调优只需几小时。",
            },
            en: {
                context: "Tuning a prompt by hand took a day or two. Without a common benchmark or a record of each revision, we had trouble telling which changes helped.",
                decisions: [
                    "I split routine steps from decisions that require judgment. The code runs the tests, and the agent examines mistakes and suggests what to change.",
                    "The agent drafts several prompts based on those mistakes. AILA tests them in parallel, stops when scores plateau and keeps the best version.",
                    "I added shared metrics, model selection and a version history so the team could compare scores across models and restore an earlier prompt.",
                ],
                outcomes: "AILA passed acceptance testing for frame intent detection in Douyin e-commerce. Accuracy rose from 65% to 92%, labor costs fell by about 80%, and tuning took hours.",
            },
        },
    },
    {
        id: "mgal",
        title: "MGAL: A Multilingual Granularity-Aware Long-Context Benchmark",
        titleEn: "MGAL: A Multilingual Granularity-Aware Long-Context Benchmark",
        abstract: "我们用六种语言的联合国文件测试大模型。把问题分成词、句子、段落和全文四个层次，就能看出模型是漏掉了一个词，还是没读懂整篇文章。",
        abstractEn: "We tested models on UN documents in six languages. Scoring questions at the word, sentence, paragraph and document levels helps distinguish a missed detail from a misunderstanding of the whole text.",
        role: "第二作者 · 设计六种问题生成策略，负责词级评测的设计与实现",
        roleEn: "Second author · I designed six ways to generate questions and led the word-level evaluation.",
        authors: [
            { name: "Chunhan Li" },
            { name: "Chenglin Xu" },
            { name: "Zongyang Zhang" },
            { name: "Jiale Liu" },
            { name: "Zhuoxi Rao" },
            { name: "Xudong Jia" },
            { name: "Junxiu He" },
            { name: "Menglin Yang" },
            { name: "Wenjuan Gong" },
            { name: "Zhengzhe Liu" },
            { name: "Chengwei Qin" },
        ],
        venues: [{ name: "ICML 2026", type: "conference" }],
        links: {
            github: "https://github.com/ee666ee/MGAL",
            arxiv: "https://arxiv.org/abs/2608.20853",
            pdf: "https://arxiv.org/pdf/2608.20853",
            openreview: "https://openreview.net/forum?id=RdLSJ5CJsr",
        },
        image: mgalImage,
        imageWidth: 1070,
        imageHeight: 475,
        tags: ["Long Context", "Multilingual", "Benchmark", "LLM Evaluation"],
        metrics: {
            zh: [
                { value: "ICML 2026", label: "论文录用" },
                { value: "4 个层次", label: "词 / 句 / 段 / 全文" },
                { value: "6 种策略", label: "生成评测问题" },
            ],
            en: [
                { value: "ICML 2026", label: "Accepted paper" },
                { value: "4 Levels", label: "Word to document" },
                { value: "6 Strategies", label: "Question generation" },
            ],
        },
        caseStudy: {
            zh: {
                context: "两个模型拿到相同的总分，出错的地方可能完全不同。一个找不到文中的某个词，另一个没看出相隔几段的两句话有什么关系。怎么把这些差别看清楚？",
                decisions: [
                    "我们选用联合国文件，把同一份文件的六种语言版本对齐，方便跨语言比较。",
                    "我设计了六种生成问题的方法，分别考察模型对词、句子、段落和全文的理解。",
                    "词级评测由我独立设计和实现。我还人工核对样本，修正数据里的错误。",
                ],
                outcomes: "MGAL 被 ICML 2026 接收。你可以在 arXiv 和 OpenReview 读到论文，也可以去 GitHub 看代码。",
            },
            en: {
                context: "Two models can earn the same score for very different reasons. One misses a word, while the other fails to connect ideas several paragraphs apart. How can we tell the difference?",
                decisions: [
                    "We aligned UN documents across six languages so we could compare how models read the same material in each language.",
                    "I designed six ways to generate questions about individual words, sentences, paragraphs and the full document.",
                    "I designed and built the word-level tests and manually checked the data for errors.",
                ],
                outcomes: "ICML 2026 accepted MGAL. The paper is on arXiv and OpenReview, and the code is on GitHub.",
            },
        },
    },
    {
        id: "free-ai-draw",
        title: "XAI Board：智能绘图工作台",
        titleEn: "XAI Board: Intelligent Drawing Workspace",
        abstract: "如果 AI 只连错了一根箭头，拖一下就该能改好。我在 Drawnix 上做了这块白板，让你可以直接改文字、挪动节点，或者给流程图重新连线。",
        abstractEn: "If an AI draws one arrow in the wrong place, you should be able to drag it back. I built XAI Board on Drawnix so you can move shapes, edit labels and reconnect nodes.",
        role: "个人全栈项目 · 交互设计、Drawnix 插件与本地服务开发",
        roleEn: "Personal project · I designed the interface and built the Drawnix extensions and local backend.",
        authors: [],
        venues: [{ name: "Full-stack Project", type: "project" }],
        links: {
            github: "https://github.com/xcisq/free-ai-draw",
        },
        image: freeAiDrawImage,
        imageWidth: 1200,
        imageHeight: 620,
        tags: ["React", "Drawnix", "AutoDraw", "Full-stack"],
        metrics: {
            zh: [
                { value: "1 Canvas", label: "白板、流程图和思维导图" },
                { value: "Editable", label: "可直接编辑生成的图形" },
                { value: "Full-stack", label: "画布和本地服务" },
            ],
            en: [
                { value: "1 Canvas", label: "Unified drawing workspace" },
                { value: "Editable", label: "AI output stays editable" },
                { value: "Full-stack", label: "Canvas UI + local job flow" },
            ],
        },
        caseStudy: {
            zh: {
                context: "生成一张流程图很快，但拿到一张静态图片之后，哪怕只想改几个字，也可能得把图重新画一遍。",
                decisions: [
                    "我把 AutoDraw 和 auto-mermaid 放进 Drawnix 的工具栏。画流程图、做思维导图和随手写写画画都在同一块白板上。",
                    "导入时，我把图拆成可以单独选中的元素。你可以拖走一个节点、改掉一行字，或者把箭头接到别处。",
                    "本地服务负责提交和运行绘图任务。画布会定期查询进度，完成后可以下载结果，遇到错误也能重试。",
                ],
                outcomes: "我把 XAI Board 放在了 GitHub 上。欢迎试用，也欢迎告诉我你会拿它画什么。",
            },
            en: {
                context: "Generating a flowchart is quick. Changing a single label can take much longer if all you have is a flat image.",
                decisions: [
                    "I added AutoDraw and auto-mermaid to the Drawnix toolbar so you can sketch, make a mind map and generate a flowchart on the same canvas.",
                    "I wrote an importer that turns each diagram into selectable parts. Move a node, change a label or drag an arrow to a different box.",
                    "A local service runs drawing jobs. The canvas checks their progress and lets you download results or retry a failed job.",
                ],
                outcomes: "I’ve shared XAI Board on GitHub. If you try it, I’d love to see what you draw.",
            },
        },
    },
    {
        id: "paperdraw",
        title: "PaperDraw: Intelligent Generation System for Scientific Publications Pipeline Diagrams",
        titleEn: "PaperDraw: Intelligent Generation System for Scientific Publications Pipeline Diagrams",
        abstract: "论文里的方法写好了，框架图怎么画？PaperDraw 用大模型生成初稿，自动排布模块和连线，再根据论文内容匹配配色。作者可以在画布上接着改。",
        abstractEn: "PaperDraw drafts a diagram from a paper’s methods, arranges the steps, routes the arrows and suggests a color scheme. Authors can then edit the draft on the canvas.",
        role: "第三作者（学生二作）· 负责布局与连线优化、样式检索和交互前端",
        roleEn: "Third author (second student author) · I worked on layout, edge routing, style retrieval and the editor.",
        authors: [
            { name: "Xin Li" },
            { name: "Jixiu Liao" },
            { name: "Chenglin Xu" },
            { name: "Xianzheng Pang" },
        ],
        venues: [{ name: "Visual Informatics · 2026", type: "journal" }],
        links: {
            doi: "https://doi.org/10.1016/j.visinf.2026.100333",
            page: "https://www.sciencedirect.com/science/article/pii/S2468502X2600029X",
        },
        image: paperdrawImage,
        imageWidth: 1303,
        imageHeight: 682,
        tags: ["LLM", "Visualization", "Multi-objective Optimization", "RAG"],
        metrics: {
            zh: [
                { value: "SCI 二区", label: "Visual Informatics 录用" },
                { value: "学生二作", label: "算法与前端开发" },
                { value: "RAG + Opt", label: "样式匹配与几何排布" },
            ],
            en: [
                { value: "SCI Q2", label: "Visual Informatics" },
                { value: "2nd Student", label: "Optimization & UI" },
                { value: "RAG + Opt", label: "Style & geometric layout" },
            ],
        },
        caseStudy: {
            zh: {
                context: "画论文框架图时，挪动一个模块就可能打乱周围的连线。我们想让系统先排好一版，让作者把时间花在讲清楚方法上。",
                decisions: [
                    "我设计了布局和连线算法，同时考虑模块间距、边缘对齐和交叉线的数量。",
                    "我用检索增强生成（RAG）查找和论文内容相关的参考图，为新图匹配配色和样式。",
                    "我负责开发交互前端，让作者可以直接在画布上调整系统排好的图。",
                ],
                outcomes: "论文被 Visual Informatics（SCI 二区）录用。我是第三作者，也是第二位学生作者。",
            },
            en: {
                context: "Moving one box in a research diagram can throw off all the surrounding arrows. We wanted to give authors a first draft they could refine as they explained their method.",
                decisions: [
                    "I designed layout and routing algorithms that balance spacing and alignment while reducing line crossings.",
                    "I used retrieval-augmented generation (RAG) to find relevant examples and suggest colors and styles for the new diagram.",
                    "I led development of the editor so authors could adjust the generated layout directly on the canvas.",
                ],
                outcomes: "Visual Informatics (SCI Q2) accepted the paper. I’m the third author and the second student author.",
            },
        },
    },
];

export const publications = [
    publicationEntries[1],
    publicationEntries[3],
    publicationEntries[0],
    publicationEntries[2],
];

export const tagColors = {
    conference: "conference",
    journal: "journal",
    project: "project",
};

export const AUTHOR_SYMBOLS = { first: "*", second: "**", advisor: "†" };

const LINK_LABELS = [
    ["arxiv", "arXiv"],
    ["pdf", "PDF"],
    ["doi", "DOI"],
    ["openreview", "OpenReview"],
    ["github", "GitHub"],
    ["page", { zh: "论文页面", en: "Article" }],
];

export function getPaperLinks(paper, language = "zh") {
    return LINK_LABELS
        .filter(([key]) => paper.links[key])
        .map(([key, label]) => ({
            key,
            label: typeof label === "string" ? label : label[language],
            url: paper.links[key],
        }));
}
