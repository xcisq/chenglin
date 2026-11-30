import { useLanguage } from "../context/useLanguage";
import "../css/All.css";

const news = {
    zh: [
        { time: "2026.09", content: <>入学香港中文大学（深圳）数据科学学院，开始数据科学理学硕士阶段的学习。</> },
        { time: "2026.06", content: <><a href="#mgal" className="news-ref">MGAL</a> 被 <strong>ICML 2026</strong> 接收，第二作者。</> },
        { time: "2026.06", content: <><a href="#paperdraw" className="news-ref">PaperDraw</a> 被 <strong>Visual Informatics</strong> 录用，第三作者（学生二作）。</> },
        { time: "2026.06", content: <>完成字节跳动 DMC 实习。参与的 AILA 系统通过业务验收，核心任务准确率从 <strong>65% 提升到 92%</strong>。</> },
        { time: "2025.11", content: <>开始在字节跳动 DMC 实习，参与自动化提示词优化和电商搜索问题聚类。</> },
    ],
    en: [
        { time: "2026.09", content: <>Started my M.Sc. in Data Science at The Chinese University of Hong Kong, Shenzhen.</> },
        { time: "2026.06", content: <>Second author of <a href="#mgal" className="news-ref">MGAL</a>, accepted to <strong>ICML 2026</strong>.</> },
        { time: "2026.06", content: <>Third author and second student author of <a href="#paperdraw" className="news-ref">PaperDraw</a>, accepted by <strong>Visual Informatics</strong>.</> },
        { time: "2026.06", content: <>Completed my internship at ByteDance DMC. AILA passed business acceptance testing, with core task accuracy improving from <strong>65% to 92%</strong>.</> },
        { time: "2025.11", content: <>Joined ByteDance DMC as an intern, working on automated prompt optimization and e-commerce search issue clustering.</> },
    ],
};

export default function News() {
    const { language } = useLanguage();

    return (
        <section className="news section" id="news">
            <div className="section-heading">
                <h2 className="card-title">{language === "zh" ? "近期动态" : "Recent news"}</h2>
            </div>
            <ul className="news-list">
                {news[language].map((item, index) => (
                    <li key={`${item.time}-${index}`}>
                        <time className="news-time">{item.time}</time>
                        <div className="news-content">{item.content}</div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
