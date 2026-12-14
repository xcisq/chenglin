import ailaZh from "../assets/aila-architecture-zh.webp";
import ailaEn from "../assets/aila-architecture-en.webp";
import mgalImage from "../assets/mgal-overview.webp";
import freeAiDrawImage from "../assets/free-ai-draw.webp";
import paperdrawImage from "../assets/paperdraw-ui.webp";

export const MY_NAME = "Chenglin Xu";

const publicationEntries = [
    {
        id: "aila",
        title: "AILA：自动化提示词优化系统",
        titleEn: "AILA: Automated Prompt Optimization System",
        abstract: "AILA 根据模型的预测错误并行生成多版候选提示词，在标注数据集上逐一评测。在抖音电商帧意图检测任务中，准确率从 65% 提升至 92%。",
        abstractEn: "AILA analyzes prediction errors, generates candidate prompts in parallel and tests each one against labeled data. It improved frame intent detection accuracy on Douyin E-commerce from 65% to 92%.",
        role: "字节跳动 DMC · 主导需求分析、评测指标设计、系统架构设计与原型开发",
        roleEn: "ByteDance DMC · Led requirements analysis, evaluation design, system architecture and prototyping",
        authors: [],
        venues: [{ name: "Agentic Workflow", type: "project" }],
        links: {},
        imageWidth: 1568,
        imageHeight: 1003,
        diagram: {
            zh: {
                src: ailaZh,
                title: "AILA 系统架构",
                note: "图中样本和柱状图仅作示意",
                alt: "AILA 根据标注数据和初始提示词建立基线。智能体分析错例，生成候选提示词。系统比较各版本的准确率和 F1，达到早停条件后输出最优版本，否则将错例和最优版本反馈至下一轮。",
            },
            en: {
                src: ailaEn,
                title: "AILA architecture",
                note: "Samples and charts are illustrative.",
                alt: "AILA establishes a baseline with labeled data and a seed prompt. The agent analyzes errors and generates candidates. The system compares accuracy and F1, then returns the best prompt at early stopping or feeds it and the errors into the next round.",
            },
        },
        tags: ["Agent", "Prompt Optimization", "Evaluation", "Production"],
        metrics: {
            zh: [
                { value: "65% → 92%", label: "帧意图检测准确率" },
                { value: "20 个百分点以上", label: "关键子类 F1 提升" },
                { value: "约 5 倍", label: "处理效率提升" },
            ],
            en: [
                { value: "65% → 92%", label: "Frame intent accuracy" },
                { value: "20+ points", label: "F1 gain on key subclasses" },
                { value: "≈5×", label: "Throughput" },
            ],
        },
        caseStudy: {
            zh: {
                context: "复杂业务规则下，人工调整提示词通常需要一至两天。缺少统一的评测标准和版本记录，团队难以比较不同修改方案的效果。",
                decisions: [
                    "定义准确率、成本与处理效率等指标，统一各版本的评测标准。",
                    "设计自动调优流程。智能体分析错例，按不同策略并行生成候选提示词。系统在标注数据集上逐版评测，达到早停条件后保留最优版本。",
                    "实现多模型调度、提示词版本管理与回滚，支持追溯每轮调优的输入、改动和评测结果。",
                ],
                outcomes: "AILA 通过抖音电商帧意图检测任务的业务验收。单轮调优时间从一至两天缩短至数小时，人力成本降低约 80%。",
            },
            en: {
                context: "Manual prompt tuning for complex business rules took one to two days per iteration. Inconsistent metrics and limited version history made revisions difficult to compare.",
                decisions: [
                    "Defined shared metrics for accuracy, cost and throughput to compare prompt versions under consistent conditions.",
                    "Designed an agent that analyzes errors and generates prompt variants in parallel. The system evaluates each variant against labeled data and retains the best one when the stopping criteria are met.",
                    "Implemented model scheduling, version tracking and rollback so the team could trace each revision to its inputs and evaluation results.",
                ],
                outcomes: "AILA passed acceptance testing for frame intent detection on Douyin E-commerce. Tuning time fell from one to two days to a few hours per iteration, and labor costs declined by approximately 80%.",
            },
        },
    },
    {
        id: "mgal",
        title: "MGAL: A Multilingual Granularity-Aware Long-Context Benchmark",
        titleEn: "MGAL: A Multilingual Granularity-Aware Long-Context Benchmark",
        abstract: "MGAL 基于联合国六种官方语言的报告，从词、句子、段落和全文四个层次评测大语言模型，分析信息所在位置对长文本理解的影响。",
        abstractEn: "MGAL evaluates language models on UN reports in six languages. It measures comprehension at the word, sentence, paragraph and document levels and examines how performance varies with the position of relevant information.",
        role: "第二作者 · 设计六种问题生成策略，独立负责词级评测的设计与实现",
        roleEn: "Second author · Designed six question generation strategies and independently developed the word-level evaluation",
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
                { value: "6 种", label: "联合国官方语言" },
                { value: "4 个层次", label: "词、句子、段落、全文" },
                { value: "8K 至 128K", label: "文本长度（token）" },
            ],
            en: [
                { value: "6 languages", label: "Official UN languages" },
                { value: "4 levels", label: "Word to document" },
                { value: "8K to 128K", label: "Context length in tokens" },
            ],
        },
        caseStudy: {
            zh: {
                context: "文档级总分难以区分模型在局部信息检索和跨段语义整合上的差异。MGAL 将语言、任务粒度和信息位置纳入同一套评测框架。",
                decisions: [
                    "我们将联合国报告的六种语言版本对齐，并按目标信息在文档和段落中的位置划分样本。",
                    "我设计并实现了六种问题生成策略，覆盖从词汇定位到全文理解的评测任务。",
                    "我独立设计并实现了词级评测，人工复核样本并修正标注错误。",
                ],
                outcomes: "受测模型在词级任务上表现较好，但在需要整合更大范围上下文的任务上表现下降。当相邻句子涉及相同主题和实体时，模型容易依赖重复词汇，误判句子在上下文中的作用。",
            },
            en: {
                context: "Document-level scores can obscure differences between local retrieval and reasoning across paragraphs. MGAL separates the effects of language, task granularity and evidence position.",
                decisions: [
                    "We aligned UN reports across six languages and grouped examples by the position of relevant information within documents and paragraphs.",
                    "I developed six strategies for generating questions that test skills from word retrieval to document comprehension.",
                    "I independently designed and implemented the word-level tests, then reviewed samples to correct annotation errors.",
                ],
                outcomes: "The models performed better on word-level tasks than on tasks requiring broader context. When adjacent sentences shared topics and entities, models often relied on repeated words and misinterpreted the role of a sentence in the passage.",
            },
        },
    },
    {
        id: "free-ai-draw",
        title: "XAI Board：智能绘图工作台",
        titleEn: "XAI Board: Intelligent Drawing Workspace",
        abstract: "XAI Board 是基于 Drawnix 开发的智能绘图工作台。系统将文本描述和生成图像转换为可编辑的画布元素，支持流程图、思维导图与自由绘制。",
        abstractEn: "XAI Board extends Drawnix to convert text descriptions and generated images into editable canvas elements. It supports flowcharts, mind maps and freehand drawing.",
        role: "个人全栈项目 · 负责交互设计、Drawnix 插件开发与本地任务服务实现",
        roleEn: "Personal full-stack project · Interaction design, Drawnix extensions and local backend development",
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
                { value: "Drawnix", label: "画布与插件开发" },
                { value: "SVG", label: "图像矢量化" },
                { value: "本地服务", label: "异步任务管理" },
            ],
            en: [
                { value: "Drawnix", label: "Canvas extensions" },
                { value: "SVG", label: "Image vectorization" },
                { value: "Local backend", label: "Asynchronous jobs" },
            ],
        },
        caseStudy: {
            zh: {
                context: "生成式绘图工具常以静态图片交付结果，用户难以单独调整文字、节点或连线。项目目标是保留图形结构，使生成后的内容可以继续编辑。",
                decisions: [
                    "扩展 Drawnix 工具栏，支持用 Mermaid 描述生成流程图、用 Markdown 文本生成思维导图。",
                    "接入 AutoDraw，将生成图像依次分割、去除背景并转换为 SVG，再将图形元素导入画布。",
                    "开发本地异步任务服务，负责接收绘图请求、查询执行状态和提供结果文件下载。",
                ],
                outcomes: "用户可在同一画布中生成、导入和编辑图表，单独修改节点、文字和连线。前端扩展与本地服务的源代码已在 GitHub 公开。",
            },
            en: {
                context: "Static AI-generated images make it difficult to edit individual labels, nodes and connectors. The project preserves diagram structure so users can refine generated content directly.",
                decisions: [
                    "Extended the Drawnix toolbar to generate flowcharts from Mermaid definitions and mind maps from Markdown.",
                    "Integrated AutoDraw to segment generated images, remove backgrounds and vectorize the resulting components as SVGs for import into the canvas.",
                    "Built a local service for asynchronous job submission, status tracking and result downloads.",
                ],
                outcomes: "Users can generate, import and revise diagrams on one canvas, with individual control over labels, nodes and connectors. The frontend extensions and local backend are available on GitHub.",
            },
        },
    },
    {
        id: "paperdraw",
        title: "PaperDraw: Intelligent Generation System for Scientific Publications Pipeline Diagrams",
        titleEn: "PaperDraw: Intelligent Generation System for Scientific Publications Pipeline Diagrams",
        abstract: "PaperDraw 根据自然语言描述生成科研流程图。系统结合大语言模型、多目标布局优化和样式检索，自动安排模块与连线，并支持交互式调整。",
        abstractEn: "PaperDraw generates scientific pipeline diagrams from natural language descriptions. It combines language models, multi-objective layout optimization and style retrieval in an interactive editor.",
        role: "第三作者（学生第二作者）· 负责布局与连线优化、样式检索，主导交互式前端开发",
        roleEn: "Third author (second student author) · Developed layout and routing algorithms, implemented style retrieval and led frontend development",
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
                { value: "SCI 二区", label: "Visual Informatics" },
                { value: "6 人", label: "绘图流程评估" },
                { value: "12 人", label: "图表质量评估" },
            ],
            en: [
                { value: "SCI Q2", label: "Visual Informatics" },
                { value: "6 participants", label: "Workflow evaluation" },
                { value: "12 participants", label: "Diagram quality study" },
            ],
        },
        caseStudy: {
            zh: {
                context: "科研流程图需要准确表达模块之间的逻辑关系。手动调整节点位置、连线路径和视觉样式耗时，局部修改也可能破坏整体布局。",
                decisions: [
                    "设计多目标优化算法，综合考虑节点间距、模块对齐与连线交叉，生成候选布局。",
                    "基于图形结构相似度检索参考样式，结合用户的文字反馈推荐配色和图标。",
                    "主导交互式编辑器开发，支持用户检查模型提取的逻辑关系、切换局部布局并调整视觉样式。",
                ],
                outcomes: "在绘图流程评估中，6 名参与者反馈，使用 PaperDraw 绘制同等质量的流程图约需 3 分钟，手工绘制通常超过 30 分钟。在另一项 12 人盲评中，生成图与参考图在重点表达和色彩协调性上的评分差异均未达到统计显著水平（p > 0.05）。",
            },
            en: {
                context: "Scientific diagrams must preserve dependencies between modules. Manually aligning nodes and routing edges is time-consuming, and local revisions can disrupt the overall layout.",
                decisions: [
                    "Designed a multi-objective algorithm to balance node spacing, module alignment and edge crossings across candidate layouts.",
                    "Implemented style retrieval based on structural similarity and incorporated text feedback into color and icon recommendations.",
                    "Led development of an editor for reviewing model-extracted relationships, selecting alternative layouts and refining visual styles.",
                ],
                outcomes: "Six participants reported that producing a comparable diagram took about three minutes with PaperDraw and typically over 30 minutes by hand. In a separate blinded study with 12 participants, ratings for visual emphasis and color harmony did not differ significantly between generated and reference diagrams (both p > 0.05).",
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
