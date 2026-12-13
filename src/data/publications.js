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
        abstract: "系统分析模型出错的原因，生成多版提示词并行评测。业务团队可以对比得分，选择最佳版本，也可以随时回退。",
        abstractEn: "Connects error attribution, strategy generation, parallel evaluation, and early-stopping selection into an automated iteration loop so product teams can compare revisions systematically instead of relying on manual trial and error.",
        role: "字节跳动 DMC · 需求分析、指标定义、系统架构与 MVP 实现",
        roleEn: "ByteDance DMC · Requirements, metrics, architecture, and MVP delivery",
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
                context: "复杂业务规则下的提示词优化长期依赖专家手工微调，迭代周期通常需要 1-2 天，且缺少统一的评测基准与版本对比依据，改动效果难以稳定复现。",
                decisions: [
                    "采用输入、引擎、决策、知识与输出的分层架构，把确定性任务执行与 Agent 语义决策清晰解耦，避免黑盒失控。",
                    "设计“错误归因 → 策略生成 → 多版本并行评测 → 早停选优”闭环，让每一轮策略生成都基于真实的错例分布。",
                    "内置统一评测、版本管理、多模型调度与回滚机制，确保业务方能够直观对比版本差异并安全回退。",
                ],
                outcomes: "系统在抖音电商帧意图检测场景顺利通过业务验收，核心任务准确率从 65% 提升至 92%，人力成本降低约 80%，单轮调优周期缩短至小时级。",
            },
            en: {
                context: "Prompt iteration under complex business rules relied heavily on manual expert tuning, taking 1-2 days per round with no consistent benchmark or revision traceability.",
                decisions: [
                    "Separated deterministic workflow execution from agentic semantic decisions via a layered architecture (input, engine, decision, knowledge, and output).",
                    "Closed the loop across error attribution, strategy generation, parallel candidate evaluation, and early-stopping selection grounded in real failure cases.",
                    "Built unified evaluation metrics, version tracking, multi-model routing, and rollback so teams can inspect diffs and revert safely.",
                ],
                outcomes: "Passed business acceptance in Douyin E-commerce frame intent detection, lifting core accuracy from 65% to 92%, cutting manual effort by ~80%, and shrinking iteration cycles to hours.",
            },
        },
    },
    {
        id: "mgal",
        title: "MGAL: A Multilingual Granularity-Aware Long-Context Benchmark",
        titleEn: "MGAL: A Multilingual Granularity-Aware Long-Context Benchmark",
        abstract: "用联合国六种语言的长文档，分别测试大模型在词、句、段落和全文四个层面的理解能力，找出模型在哪一层容易出错。",
        abstractEn: "Evaluates long-context LLM comprehension across word, sentence, paragraph, and document granularities using UN multilingual long-form documents to pinpoint where comprehension breaks down.",
        role: "第二作者 · 设计六种问题生成策略，主导词级评估方案与工程实现",
        roleEn: "Second author · Designed six question-generation strategies and led word-level evaluation and engineering",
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
                { value: "ICML 2026", label: "顶会接收" },
                { value: "4 层粒度", label: "词 / 句 / 段 / 全文" },
                { value: "6 种策略", label: "问题生成与词级工程" },
            ],
            en: [
                { value: "ICML 2026", label: "Accepted paper" },
                { value: "4 Levels", label: "Word to document" },
                { value: "6 Strategies", label: "Question generation" },
            ],
        },
        caseStudy: {
            zh: {
                context: "现有长上下文评测往往只给出单一粗粒度分数，难以诊断模型究竟是在精确词位检索、跨句指代还是全局整合上出现了退化。",
                decisions: [
                    "选取结构规范、跨语种对齐的联合国多语言长文档，确保不同语言在相同信息密度下具备可比性。",
                    "提出并落地六种问题生成策略，将长文本理解拆解为 Word、Sentence、Paragraph、Context 四个递增粒度。",
                    "独立负责词级评估方案设计与工程化流水线，并结合人工数据矫正消除评测噪声。",
                ],
                outcomes: "填补了多语言长文本细粒度评测空白，已被 ICML 2026 正式接收，全文公开于 arXiv 与 OpenReview。",
            },
            en: {
                context: "Existing long-context benchmarks mostly report coarse aggregate scores, making it hard to diagnose whether models fail at exact token retrieval, local cohesion, or document-wide reasoning.",
                decisions: [
                    "Built the benchmark on aligned United Nations multilingual long documents to preserve fair cross-lingual comparability.",
                    "Designed and implemented six question-generation strategies spanning four progressive granularities: word, sentence, paragraph, and full context.",
                    "Led the word-level evaluation protocol, engineering pipeline, and manual quality verification to keep benchmark signals clean.",
                ],
                outcomes: "Accepted to ICML 2026 and publicly available on arXiv and OpenReview, enabling fine-grained diagnosis of multilingual long-context models.",
            },
        },
    },
    {
        id: "free-ai-draw",
        title: "XAI Board：智能绘图工作台",
        titleEn: "XAI Board: Intelligent Drawing Workspace",
        abstract: "将白板、流程图、思维导图与 AI 生成统一到同一个可编辑画布中。基于 Drawnix 扩展 AutoDraw 与可编辑导入，并打通本地任务提交、轮询与产物下载。",
        abstractEn: "Unifies a whiteboard, flowcharts, mind maps, and AI diagram generation inside one editable canvas. Extends Drawnix with AutoDraw, editable imports, and a local backend task flow.",
        role: "个人全栈项目 · 产品交互设计与 Drawnix 二次开发",
        roleEn: "Personal full-stack project · Interaction design & Drawnix architecture",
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
                { value: "1 Canvas", label: "白板 / 流程 / 脑图统一" },
                { value: "Editable", label: "AI 产物回流可二次编辑" },
                { value: "Full-stack", label: "前端画布 + 本地任务流" },
            ],
            en: [
                { value: "1 Canvas", label: "Unified drawing workspace" },
                { value: "Editable", label: "AI output stays editable" },
                { value: "Full-stack", label: "Canvas UI + local job flow" },
            ],
        },
        caseStudy: {
            zh: {
                context: "多数 AI 绘图工具只能生成静态位图或孤立代码，一旦需要微调节点文字、间距和连线，用户仍被迫从零重画，AI 生成与日常设计工作流割裂。",
                decisions: [
                    "以可编辑画布为核心交互心智：在 Drawnix 工具栏原生集成 AutoDraw 与 auto-mermaid 入口，让 AI 生成成为画布上的自然动作。",
                    "实现结构化可编辑导入，使 AI 输出直接落入画布成为独立图元，支持继续拖拽、改字与重新连线。",
                    "打通前端到后端的异步任务流（提交任务、状态轮询、产物下载与错误恢复），保障长耗时生成过程的状态透明。",
                ],
                outcomes: "完成从交互设计、画布插件扩展到本地全栈服务联调的完整闭环，源码已在 GitHub 开源。",
            },
            en: {
                context: "Most AI diagramming tools output static images that cannot be adjusted cleanly, forcing users to redraw whenever labels, spacing, or connectors need refinement.",
                decisions: [
                    "Designed around an editable-first canvas: embedded AutoDraw and auto-mermaid directly into Drawnix's native toolbar so AI generation fits naturally into manual editing.",
                    "Built structured editable imports so generated diagrams land as selectable, movable canvas elements rather than flat bitmaps.",
                    "Connected an end-to-end local backend pipeline covering task submission, status polling, and artifact downloads with clear progress feedback.",
                ],
                outcomes: "Shipped a complete open-source full-stack workspace bridging generative AI and direct manipulation on GitHub.",
            },
        },
    },
    {
        id: "paperdraw",
        title: "PaperDraw: Intelligent Generation System for Scientific Publications Pipeline Diagrams",
        titleEn: "PaperDraw: Intelligent Generation System for Scientific Publications Pipeline Diagrams",
        abstract: "结合 LLM、多目标几何优化与 RAG 样式检索，自动生成结构规范、可二次编辑的科研框架图，大幅减少绘图中的布局与连线微调成本。",
        abstractEn: "Combines LLMs, multi-objective geometric optimization, and RAG style retrieval to generate editable, publication-ready scientific pipeline diagrams with minimal manual layout adjustment.",
        role: "第三作者（学生二作）· 负责布局与连线优化、样式检索与交互前端实现",
        roleEn: "Third author (second student author) · Layout & edge-routing optimization, RAG style retrieval, and interactive frontend",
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
                { value: "学生二作", label: "算法优化 + 前端实现" },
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
                context: "高质量科研论文的方法框架图高度依赖作者的视觉排版素养，手工反复调整节点对齐、避免连线交叉和统一配色十分耗时。",
                decisions: [
                    "设计多目标几何布局与连线优化算法，在节点间距均衡、边缘对齐、最小化交叉与整体可读性之间自动求优。",
                    "融合 RAG 参考样式检索机制，根据论文语义自动匹配符合学术规范的配色与视觉风格。",
                    "主导交互式前端开发，把复杂的后端优化算法封装为直观、可微调的可视化工作流。",
                ],
                outcomes: "研究成果以学生二作身份被 SCI 二区期刊 Visual Informatics 正式录用，验证了智能科研绘图系统在效率与视觉可读性上的价值。",
            },
            en: {
                context: "Publication-grade pipeline diagrams require strong visual design intuition; manually aligning modules, preventing edge crossings, and unifying palettes is slow and error-prone.",
                decisions: [
                    "Engineered multi-objective geometric layout and edge-routing optimization to balance spacing, alignment, and minimal crossings.",
                    "Integrated RAG-based style retrieval to match coherent, publication-appropriate visual styles automatically.",
                    "Led interactive frontend development, translating optimization outputs into a direct-manipulation canvas interface.",
                ],
                outcomes: "Published in Visual Informatics (SCI Q2) as second student author, demonstrating measurable gains in diagram clarity and authoring efficiency.",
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
