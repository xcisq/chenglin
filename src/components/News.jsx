import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../context/useLanguage";

const news = [
    {
        date: "2026-09",
        zh: <>从青岛来到深圳！我开始在香港中文大学（深圳）读数据科学硕士了。</>,
        en: <>I moved from Qingdao to Shenzhen to start my master’s in Data Science at CUHK-Shenzhen!</>,
    },
    {
        date: "2026-06",
        zh: <>我们的多语言长文本评测论文 <a href="#mgal">MGAL</a> 被 <strong>ICML 2026</strong> 接收了！感谢所有合作者。</>,
        en: <>Our paper <a href="#mgal">MGAL</a> was accepted at <strong>ICML 2026</strong>! Many thanks to my coauthors.</>,
    },
    {
        date: "2026-06",
        zh: <><strong>Visual Informatics</strong> 录用了我们关于科研绘图的论文 <a href="#paperdraw">PaperDraw</a>！</>,
        en: <>Our paper on drawing scientific diagrams, <a href="#paperdraw">PaperDraw</a>, was accepted by <strong>Visual Informatics</strong>!</>,
    },
    {
        date: "2026-06",
        zh: <>结束了在字节跳动的实习。用 <a href="#aila">AILA</a> 优化提示词后，抖音电商帧意图检测的准确率从 <strong>65% 提升到 92%</strong>。</>,
        en: <>I wrapped up my internship at ByteDance. With <a href="#aila">AILA</a>, accuracy on our frame intent detection task rose from <strong>65% to 92%</strong>.</>,
    },
    {
        date: "2025-11",
        zh: <>加入字节跳动 DMC 团队，开始研究怎么自动改进提示词、给电商搜索问题分类。</>,
        en: <>I joined the DMC team at ByteDance to work on prompt optimization and clustering issues in e-commerce search.</>,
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
