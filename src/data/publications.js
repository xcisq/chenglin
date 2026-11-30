import ailaImage from "../assets/aila.svg";
import ailaImageEn from "../assets/aila-en.svg";
import mgalImage from "../assets/mgal.webp";
import freeAiDrawImage from "../assets/free-ai-draw.webp";
import paperdrawImage from "../assets/paperdraw.webp";

export const MY_NAME = "Chenglin Xu";

const publicationEntries = [
    {
        id: "aila",
        title: "AILA：自动化提示词优化系统",
        titleEn: "AILA: Automated Prompt Optimization System",
        abstract: "把错误分析、策略生成、多版本评测和早停选优连成自动迭代流程，让业务方能比较每次优化是否有效，并减少反复的人工试错。系统在抖音电商帧意图检测场景通过业务验收，核心任务准确率从 65% 提升到 92%。",
        abstractEn: "AILA connects error analysis, strategy generation, parallel evaluation, and early-stopping selection in an automated iteration process. It helps business teams measure each prompt revision and reduce repetitive manual trial and error. The system passed acceptance testing for frame intent detection in Douyin E-commerce, improving core task accuracy from 65% to 92%.",
        role: "字节跳动 DMC · 参与需求分析、指标定义、方案设计和 MVP 实现",
        roleEn: "ByteDance DMC · Contributed to requirements analysis, metric definition, solution design, and MVP implementation",
        authors: [],
        venues: [{ name: "Agentic Workflow", type: "project" }],
        links: {},
        image: ailaImage,
        imageEn: ailaImageEn,
        imageWidth: 1200,
        imageHeight: 800,
        tags: ["Agent", "Prompt Optimization", "Evaluation", "Production"],
    },
    {
        id: "mgal",
        title: "MGAL: A Multilingual Granularity-Aware Long-Context Benchmark",
        titleEn: "MGAL: A Multilingual Granularity-Aware Long-Context Benchmark",
        abstract: "从词、句、段落到全文，MGAL 用联合国多语言长文档检查模型的理解能力，帮助定位长文本中的具体错误。",
        abstractEn: "MGAL uses multilingual long-form documents from the United Nations to test model understanding at word, sentence, paragraph, and document levels, helping identify where long-context comprehension breaks down.",
        role: "第二作者 · 设计六种问题生成策略，负责词级评估与工程实现",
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
            arxiv: "https://arxiv.org/abs/2608.20853",
            pdf: "https://arxiv.org/pdf/2608.20853",
            openreview: "https://openreview.net/forum?id=RdLSJ5CJsr",
        },
        image: mgalImage,
        imageWidth: 927,
        imageHeight: 1200,
        tags: ["Long Context", "Multilingual", "Benchmark", "LLM Evaluation"],
    },
    {
        id: "free-ai-draw",
        title: "XAI Board：智能绘图工作台",
        titleEn: "XAI Board: Intelligent Drawing Workspace",
        abstract: "把白板、流程图、思维导图和 AI 生成放在同一个可编辑画布里。基于 Drawnix 扩展 AutoDraw 和可编辑导入，并打通本地任务提交、状态轮询与产物下载。",
        abstractEn: "XAI Board brings a whiteboard, flowcharts, mind maps, and AI generation into one editable canvas. Built on Drawnix, it adds AutoDraw and editable imports, with a local backend flow for task submission, status polling, and artifact downloads.",
        role: "个人全栈项目 · 基于 Drawnix 二次开发",
        roleEn: "Personal full-stack project · Built on Drawnix",
        authors: [],
        venues: [{ name: "Full-stack Project", type: "project" }],
        links: {
            github: "https://github.com/xcisq/free-ai-draw",
        },
        image: freeAiDrawImage,
        imageWidth: 1200,
        imageHeight: 620,
        tags: ["React", "Drawnix", "AutoDraw", "Full-stack"],
    },
    {
        id: "paperdraw",
        title: "PaperDraw: Intelligent Generation System for Scientific Publications Pipeline Diagrams",
        titleEn: "PaperDraw: Intelligent Generation System for Scientific Publications Pipeline Diagrams",
        abstract: "结合 LLM、多目标几何优化和 RAG，生成可编辑的科研框架图，减少绘图过程中反复的布局和连线调整。",
        abstractEn: "PaperDraw combines LLMs, multi-objective geometric optimization, and RAG to generate editable scientific pipeline diagrams, reducing repetitive layout and edge-routing work.",
        role: "第三作者（学生二作）· 负责布局与连线优化、样式检索和前端实现",
        roleEn: "Third author (second student author) · Worked on layout and edge-routing optimization, style retrieval, and frontend implementation",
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
        imageWidth: 848,
        imageHeight: 1200,
        tags: ["LLM", "Visualization", "Multi-objective Optimization", "RAG"],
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
