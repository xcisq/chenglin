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
                            <li>我设计并实现了 <a href="#aila">AILA</a>，让团队可以同时测试多版提示词。原来要花一两天的调优，现在几小时就能完成。抖音电商帧意图检测的准确率从 <strong>65% 提升到 92%</strong>，处理效率提升 5 倍。</li>
                            <li>我还给 <strong>7.4 万余条</strong>电商搜索问题做了聚类。先用大模型分层描述问题，再用语义向量、UMAP 和 HDBSCAN 分组。与历史结果对齐、重新聚类噪声样本并用 AILA 调优后，非噪声样本的聚类准确率达到 <strong>98.48%</strong>。</li>
                        </>
                    ) : (
                        <>
                            <li>I built <a href="#aila">AILA</a> so the team could test several prompts at once. A round of tuning went from one or two days to a few hours. On Douyin’s e-commerce frame intent detection task, accuracy rose <strong>from 65% to 92%</strong> and throughput grew fivefold.</li>
                            <li>I grouped <strong>over 74,000 e-commerce search issues</strong> using LLM descriptions, embeddings, UMAP and HDBSCAN. After I matched the groups to past clusters, reclustered outliers and tuned the prompts with AILA, accuracy on non-noise samples reached <strong>98.48%</strong>.</li>
                        </>
                    )}
                </ul>
            </article>
        </section>
    );
}
