import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import byteDance from "../assets/logo/ByteDance.png";
import "../css/Internship.css";

export default function Internship() {
    const { language } = useLanguage();
    const zh = language === "zh";
    return (
        <section className="section" id="internship">
            <div className="section-heading">
                <h2>{zh ? "实习经历" : "Experience"}</h2>
            </div>
            <article className="organization">
                <img className="org-logo" src={byteDance} alt="" width="44" height="44" fetchPriority="low" />
                <div className="org-name">
                    <h3>
                        <a className="exp-organization-name" href={"https://www.bytedance.com/" + language + "/"} target="_blank" rel="noopener noreferrer">
                            {zh ? "字节跳动 · DMC" : "ByteDance · DMC"} <ArrowUpRight size={15} />
                        </a>
                    </h3>
                    <p>{zh ? "大模型应用实习生" : "LLM Application Intern"}</p>
                </div>
                <div className="org-period">
                    <time>{zh ? "2025.11 至 2026.06" : "Nov 2025 to Jun 2026"}</time>
                    <span>{zh ? "中国" : "China"}</span>
                </div>
                <ul className="exp-details">
                    {zh ? (
                        <>
                            <li>主导 <a href="#aila">AILA</a> 提示词优化系统的设计与实现。系统自动分析错例，并行评测候选版本，支持早停和回滚。抖音电商帧意图检测准确率从 <strong>65% 提升至 92%</strong>，处理效率提升 5 倍，单轮迭代从一两天缩短到几小时。</li>
                            <li>用大模型分层描述电商搜索问题，结合语义编码、UMAP 和 HDBSCAN 对 <strong>7.4 万余条</strong>样本聚类。通过历史簇对齐、噪声再聚类和 AILA 调优，非噪声样本的聚类准确率达到 <strong>98.48%</strong>。</li>
                        </>
                    ) : (
                        <>
                            <li>Led the design and implementation of <a href="#aila">AILA</a>, a tool for prompt optimization with error analysis, parallel evaluation, early stopping, and rollback. Accuracy on Douyin e-commerce frame intent detection rose <strong>from 65% to 92%</strong>. Throughput increased fivefold and each iteration took hours instead of one or two days.</li>
                            <li>Clustered <strong>74,000+ search issues</strong> using LLM descriptions, embeddings, UMAP, and HDBSCAN. Aligning historical clusters, reclustering outliers, and tuning prompts with AILA brought accuracy on non-noise samples to <strong>98.48%</strong>.</li>
                        </>
                    )}
                </ul>
            </article>
        </section>
    );
}
