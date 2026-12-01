import { useLanguage } from "../context/useLanguage";
import "../css/All.css";

const awards = {
    zh: [
        { year: "2025", name: "中国大学生服务外包创新创业大赛", parts: ["国家三等奖"] },
        { year: "2025", name: "全国大学生软件创新大赛", parts: ["华东赛区二等奖"] },
        { year: "2024", name: "全国大学生艺术展演竞赛", parts: ["国家二等奖"] },
        { year: "2024", name: "美国大学生数学建模竞赛", parts: ["Honorable Mention"] },
        { year: "2023", name: "全国大学生数学建模竞赛", parts: ["省级一等奖", "队长"] },
        { year: "2022-2024", name: "中国石油大学（华东）", parts: ["综合优秀一等奖学金（3%）", "校级优秀学生"] },
    ],
    en: [
        { year: "2025", name: "National College Student Service Outsourcing Innovation Competition", parts: ["National Third Prize"] },
        { year: "2025", name: "National College Student Software Innovation Competition", parts: ["East China Second Prize"] },
        { year: "2024", name: "National College Student Art Exhibition", parts: ["National Second Prize"] },
        { year: "2024", name: "Mathematical Contest in Modeling", parts: ["Honorable Mention"] },
        { year: "2023", name: "National Undergraduate Mathematical Contest in Modeling", parts: ["Provincial First Prize", "Team Leader"] },
        { year: "2022-2024", name: "China University of Petroleum (East China)", parts: ["First-Class Excellence Scholarship (Top 3%)", "Outstanding Student"] },
    ],
};

const news = {
    zh: [
        { time: "2026.09", content: <>入学香港中文大学（深圳）数据科学学院，攻读数据科学理学硕士。</> },
        { time: "2026.06", content: <><a href="#mgal" className="news-ref">MGAL</a> 被 <strong>ICML 2026</strong> 接收（第二作者）。</> },
        { time: "2026.06", content: <><a href="#paperdraw" className="news-ref">PaperDraw</a> 被 <strong>Visual Informatics</strong> 录用（第三作者 / 学生二作）。</> },
        { time: "2026.06", content: <>完成字节跳动 DMC 实习，AILA 核心任务准确率从 <strong>65% 提升至 92%</strong>。</> },
        { time: "2025.11", content: <>加入字节跳动 DMC 实习，参与提示词自动优化与电商搜索问题聚类。</> },
    ],
    en: [
        { time: "2026.09", content: <>Started M.Sc. in Data Science at The Chinese University of Hong Kong, Shenzhen.</> },
        { time: "2026.06", content: <><a href="#mgal" className="news-ref">MGAL</a> accepted to <strong>ICML 2026</strong> (second author).</> },
        { time: "2026.06", content: <><a href="#paperdraw" className="news-ref">PaperDraw</a> accepted by <strong>Visual Informatics</strong> (third author / second student author).</> },
        { time: "2026.06", content: <>Completed ByteDance DMC internship; AILA lifted core accuracy from <strong>65% to 92%</strong>.</> },
        { time: "2025.11", content: <>Joined ByteDance DMC as an LLM Application Intern.</> },
    ],
};

export default function SelectedAwards() {
    const { language } = useLanguage();
    const isChinese = language === "zh";

    return (
        <section className="section" id="awards">
            <div className="section-heading">
                <h2 className="card-title">{isChinese ? "荣誉与动态" : "Honors & milestones"}</h2>
            </div>

            <div className="awards-list">
                {awards[language].map((award) => (
                    <div key={`${award.year}-${award.name}`} className="award-item">
                        <span className="award-icon" aria-hidden="true">✦</span>
                        <time className="award-year">{award.year}</time>
                        <span className="award-text">{award.name}</span>
                        <span className="award-highlight">
                            {award.parts.map((part, idx) => (
                                <span key={part} className="award-part">
                                    {idx > 0 && <span className="award-dot" aria-hidden="true"> · </span>}
                                    <span className="award-nowrap">{part}</span>
                                </span>
                            ))}
                        </span>
                    </div>
                ))}
            </div>

            <div className="milestones-block" id="news">
                <h3 className="subsection-title">{isChinese ? "近期动态" : "Recent milestones"}</h3>
                <ul className="news-list">
                    {news[language].map((item, index) => (
                        <li key={`${item.time}-${index}`}>
                            <time className="news-time">{item.time}</time>
                            <div className="news-content">{item.content}</div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
