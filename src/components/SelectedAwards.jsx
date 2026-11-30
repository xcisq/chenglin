import { useLanguage } from "../context/useLanguage";
import "../css/All.css";

const awards = {
    zh: [
        { year: "2025", name: "中国大学生服务外包创新创业大赛", result: "国家三等奖" },
        { year: "2025", name: "全国大学生软件创新大赛", result: "华东赛区二等奖" },
        { year: "2024", name: "全国大学生艺术展演竞赛", result: "国家二等奖" },
        { year: "2024", name: "美国大学生数学建模竞赛", result: "Honorable Mention" },
        { year: "2023", name: "全国大学生数学建模竞赛", result: "省级一等奖 · 队长" },
        { year: "2022-2024", name: "中国石油大学（华东）", result: "综合优秀一等奖学金（3%）· 校级优秀学生" },
    ],
    en: [
        { year: "2025", name: "National College Student Service Outsourcing Innovation and Entrepreneurship Competition", result: "National Third Prize" },
        { year: "2025", name: "National College Student Software Innovation Competition", result: "East China Second Prize" },
        { year: "2024", name: "National College Student Art Exhibition", result: "National Second Prize" },
        { year: "2024", name: "Mathematical Contest in Modeling", result: "Honorable Mention" },
        { year: "2023", name: "National Undergraduate Mathematical Contest in Modeling", result: "Provincial First Prize · Team Leader" },
        { year: "2022-2024", name: "China University of Petroleum (East China)", result: "First-Class Comprehensive Excellence Scholarship (Top 3%) · Outstanding Student" },
    ],
};

export default function SelectedAwards() {
    const { language } = useLanguage();

    return (
        <section className="section" id="awards">
            <div className="section-heading">
                <h2 className="card-title">{language === "zh" ? "荣誉奖项" : "Honors & awards"}</h2>
            </div>
            <div className="awards-list">
                {awards[language].map((award) => (
                    <div key={`${award.year}-${award.name}`} className="award-item">
                        <span className="award-icon" aria-hidden="true">✦</span>
                        <time className="award-year">{award.year}</time>
                        <span className="award-text">{award.name}</span>
                        <span className="award-highlight">{award.result}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
