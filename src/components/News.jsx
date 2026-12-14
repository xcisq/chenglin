import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../context/useLanguage";

const news = [
    {
        date: "2026-09",
        zh: <>入读香港中文大学（深圳）数据科学理学硕士项目。</>,
        en: <>Began the M.Sc. program in Data Science at The Chinese University of Hong Kong, Shenzhen.</>,
    },
    {
        date: "2026-06",
        zh: <>多语言长文本评测论文 <a href="#mgal">MGAL</a> 获 <strong>ICML 2026</strong> 录用。</>,
        en: <><strong>ICML 2026</strong> accepted our paper on <a href="#mgal">MGAL</a>, a multilingual benchmark for long-context evaluation.</>,
    },
    {
        date: "2026-06",
        zh: <>关于科研流程图自动生成的论文 <a href="#paperdraw">PaperDraw</a> 获 <strong>Visual Informatics</strong> 录用。</>,
        en: <><strong>Visual Informatics</strong> accepted our paper on <a href="#paperdraw">PaperDraw</a>, a system for generating scientific pipeline diagrams.</>,
    },
    {
        date: "2026-06",
        zh: <>完成字节跳动 DMC 团队实习。<a href="#aila">AILA</a> 通过业务验收，抖音电商帧意图检测准确率从 <strong>65% 提升至 92%</strong>。</>,
        en: <>Completed my internship at ByteDance. <a href="#aila">AILA</a> passed acceptance testing and improved frame intent detection accuracy on Douyin E-commerce from <strong>65% to 92%</strong>.</>,
    },
    {
        date: "2025-11",
        zh: <>加入字节跳动 DMC 团队，担任大模型应用实习生，负责提示词自动优化与电商搜索问题聚类。</>,
        en: <>Joined the DMC team at ByteDance as an LLM applications intern to work on automated prompt optimization and clustering of e-commerce search issues.</>,
    },
];

export default function News() {
    const { language } = useLanguage();
    const zh = language === "zh";
    const [expanded, setExpanded] = useState(false);
    return (
        <section className="section" id="news">
            <div className="section-heading">
                <h2>{zh ? "近期动态" : "News"}</h2>
                <button className="news-toggle" type="button" aria-expanded={expanded}
                    aria-controls="news-list" onClick={() => setExpanded(!expanded)}>
                    {expanded ? (zh ? "收起" : "Show less") : (zh ? "全部动态" : "All news")}
                    <ChevronDown size={15} />
                </button>
            </div>
            <ul id="news-list">
                {news.slice(0, expanded ? news.length : 3).map((item, i) => (
                    <li key={i}>
                        <time dateTime={item.date}>{item.date.replace("-", ".")}</time>
                        <span>{item[language]}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
