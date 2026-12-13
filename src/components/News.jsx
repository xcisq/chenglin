import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../context/useLanguage";

const news = [
    {
        date: "2026-09",
        zh: <>进入香港中文大学（深圳）数据科学学院，攻读数据科学理学硕士。</>,
        en: <>Started my master’s in Data Science at The Chinese University of Hong Kong, Shenzhen.</>,
    },
    {
        date: "2026-06",
        zh: <>多语言长文本评测论文 <a href="#mgal">MGAL</a> 被 <strong>ICML 2026</strong> 接收，我是第二作者。</>,
        en: <>Our paper <a href="#mgal">MGAL</a> was accepted at <strong>ICML 2026</strong>. I’m the second author.</>,
    },
    {
        date: "2026-06",
        zh: <><a href="#paperdraw">PaperDraw</a> 获 <strong>Visual Informatics</strong> 录用，我是第三作者（学生二作）。</>,
        en: <><strong>Visual Informatics</strong> accepted <a href="#paperdraw">PaperDraw</a>. I’m the third author and second student author.</>,
    },
    {
        date: "2026-06",
        zh: <>结束字节跳动 DMC 实习，<a href="#aila">AILA</a> 核心任务准确率从 <strong>65% 提升至 92%</strong>。</>,
        en: <>Completed my ByteDance internship. <a href="#aila">AILA</a> improved core task accuracy from <strong>65% to 92%</strong>.</>,
    },
    {
        date: "2025-11",
        zh: <>加入字节跳动 DMC 团队，参与提示词自动优化和电商搜索问题聚类。</>,
        en: <>Joined ByteDance DMC to work on prompt optimization and e-commerce search issue clustering.</>,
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
