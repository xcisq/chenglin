import { useLanguage } from "../context/useLanguage";
import "../css/Internship.css";
import byteDance from "../assets/logo/ByteDance.png";

const copy = {
    zh: {
        section: "实习经历",
        type: "实习",
        company: "字节跳动 · DMC",
        role: "大模型应用实习生",
        period: "2025.11 至 2026.06",
        location: "中国",
        alt: "字节跳动",
        keywords: "实习关键词",
        metrics: [
            { value: "65% → 92%", label: "AILA 核心任务准确率" },
            { value: "5×", label: "处理效率提升" },
            { value: "98.48%", label: "7.4万+ 样本聚类准确率" },
        ],
    },
    en: {
        section: "Experience",
        type: "Internship",
        company: "ByteDance · DMC",
        role: "LLM Application Intern",
        period: "Nov 2025 to Jun 2026",
        location: "China",
        alt: "ByteDance",
        keywords: "Internship keywords",
        metrics: [
            { value: "65% → 92%", label: "AILA core accuracy" },
            { value: "5×", label: "Processing throughput" },
            { value: "98.48%", label: "Clustering accuracy (74k+)" },
        ],
    },
};

export default function Internship() {
    const { language } = useLanguage();
    const text = copy[language];
    const isChinese = language === "zh";

    return (
        <section className="section" id="internship">
            <div className="section-heading">
                <h2 className="card-title">{text.section}</h2>
            </div>
            <div className="timeline-container">
                <article className="timeline-item">
                    <div className="timeline-label">
                        <span className="exp-type company">{text.type}</span>
                    </div>
                    <div className="timeline-content">
                        <div className="org-logo-container">
                            <img src={byteDance} alt={text.alt} className="org-logo" width={32} height={32} loading="lazy" />
                        </div>
                        <div className="exp-container">
                            <div className="timeline-header">
                                <div className="exp-organization">
                                    <a className="exp-organization-name" href={`https://www.bytedance.com/${isChinese ? "zh" : "en"}/`} target="_blank" rel="noopener noreferrer">{text.company}</a>
                                    <div className="exp-role">{text.role}</div>
                                </div>
                                <div className="exp-period">
                                    <time>{text.period}</time>
                                    <span className="exp-location">{text.location}</span>
                                </div>
                            </div>

                            <div className="exp-metrics">
                                {text.metrics.map((metric) => (
                                    <div key={metric.label} className="exp-metric-item">
                                        <strong>{metric.value}</strong>
                                        <span>{metric.label}</span>
                                    </div>
                                ))}
                            </div>

                            <ul className="exp-details">
                                {isChinese ? (
                                    <>
                                        <li><span className="detail-label">AILA 自动化提示词优化：</span>主导需求分析、指标定义、方案设计与 MVP 落地，串联错误归因、候选版本并行评测、早停选优与版本回滚。在抖音电商帧意图检测场景通过业务验收，核心准确率由 <strong>65% 提升至 92%</strong>，单轮迭代由 1-2 天缩短至小时级。</li>
                                        <li><span className="detail-label">电商搜索问题聚类：</span>构建“LLM 三级问题描述 → 语义编码 → UMAP → HDBSCAN”链路并设计历史簇对齐与噪声再聚类，在两批共 <strong>7.4 万+</strong> 样本上验证，结合簇级规则与 AILA 调优后非噪声准确率达 <strong>98.48%</strong>。</li>
                                    </>
                                ) : (
                                    <>
                                        <li><span className="detail-label">AILA automated prompt optimization: </span>Led requirements analysis, metric definition, architecture design, and MVP delivery for a closed-loop workflow (error attribution, parallel evaluation, early stopping, and rollback). Passed Douyin E-commerce acceptance testing, lifting accuracy from <strong>65% to 92%</strong> and cutting iteration cycles from 1-2 days to hours.</li>
                                        <li><span className="detail-label">E-commerce search issue clustering: </span>Built an end-to-end pipeline (LLM three-level abstraction, embeddings, UMAP, HDBSCAN) with cluster alignment across <strong>74,000+ samples</strong>, achieving <strong>98.48%</strong> non-noise accuracy alongside cluster-level rules and AILA tuning.</li>
                                    </>
                                )}
                            </ul>
                            <div className="project-roles" aria-label={text.keywords}>
                                <span className="role-tag">#Agentic Workflow</span>
                                <span className="role-tag">#Evaluation</span>
                                <span className="role-tag">#HDBSCAN</span>
                                <span className="role-tag">#Async Python</span>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    );
}
