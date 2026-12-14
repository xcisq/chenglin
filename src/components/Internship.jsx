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
                    <p>{zh ? "大模型应用实习生" : "LLM Applications Intern"}</p>
                </div>
                <div className="org-period">
                    <time>{zh ? "2025.11 至 2026.06" : "Nov 2025 to Jun 2026"}</time>
                    <span>{zh ? "中国" : "China"}</span>
                </div>
                <ul className="exp-details">
                    {zh ? (
                        <>
                            <li>主导自动化提示词优化系统 <a href="#aila">AILA</a> 的设计与开发。通过错误归因和多版本对比评测，将抖音电商帧意图检测准确率从 <strong>65% 提升至 92%</strong>，处理效率提升约 5 倍，单轮调优时间由一至两天缩短至数小时。</li>
                            <li>对两批共 <strong>7.4 万余条</strong>电商搜索样本进行语义聚类。采用 UMAP 降维和 HDBSCAN 聚类，通过历史簇对齐与噪声点再聚类，将离散问题占比从 25.5% 降至 19.3%。结合簇级规则与 AILA 调优后，非噪声样本上的准确率达到 <strong>98.48%</strong>。</li>
                        </>
                    ) : (
                        <>
                            <li>Led the design and development of <a href="#aila">AILA</a>, an automated prompt optimization system. Error analysis and comparative prompt evaluation improved frame intent detection accuracy on Douyin E-commerce <strong>from 65% to 92%</strong>. Throughput increased approximately fivefold, and each tuning cycle took hours compared with one to two days previously.</li>
                            <li>Applied UMAP and HDBSCAN to embeddings of LLM-generated descriptions for <strong>over 74,000 e-commerce search samples</strong> across two batches. Aligning new data with existing clusters and reclustering outliers reduced the share of unclustered issues from 25.5% to 19.3%. Cluster-specific rules combined with AILA tuning achieved <strong>98.48% accuracy</strong> on non-noise samples.</li>
                        </>
                    )}
                </ul>
            </article>
        </section>
    );
}
