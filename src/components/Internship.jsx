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
                            <ul className="exp-details">
                                {isChinese ? (
                                    <>
                                        <li><span className="detail-label">AILA 自动化提示词优化：</span>参与需求分析、指标定义、方案设计和 MVP 实现。我们把错误分析、候选版本评测、早停选优和版本记录连成自动迭代流程，核心任务准确率从 <strong>65% 提升到 92%</strong>，单轮迭代从 1-2 天缩短到小时级。</li>
                                        <li><span className="detail-label">电商搜索问题聚类：</span>设计了从 LLM 三级问题描述、语义编码、UMAP 到 HDBSCAN 的处理流程，在两批共 <strong>7.4 万+</strong>样本上完成验证。结合簇级规则和 AILA 调优后，非噪声数据准确率达到 <strong>98.48%</strong>。</li>
                                    </>
                                ) : (
                                    <>
                                        <li><span className="detail-label">AILA automated prompt optimization: </span>Contributed to requirements analysis, metric definition, solution design, and MVP implementation. We connected error analysis, parallel candidate evaluation, early-stopping selection, and version history in an automated iteration process. Core task accuracy improved from <strong>65% to 92%</strong>, while a single iteration dropped from 1-2 days to hours.</li>
                                        <li><span className="detail-label">E-commerce search issue clustering: </span>Designed a pipeline covering LLM-generated three-level issue descriptions, semantic embeddings, UMAP, and HDBSCAN, and validated it on two batches totaling <strong>74,000+ samples</strong>. Combining cluster-level rules with AILA optimization achieved <strong>98.48%</strong> accuracy on non-noise data.</li>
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
