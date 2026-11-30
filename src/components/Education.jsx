import { useLanguage } from "../context/useLanguage";
import cuhkShenzhenLogo from "../assets/logo/cuhk-shenzhen-logo.webp";
import upcLogo from "../assets/logo/upc-logo.webp";
import "../css/All.css";

const education = {
    zh: [
        {
            id: "cuhk-shenzhen",
            university: "香港中文大学（深圳）",
            college: "数据科学学院",
            degree: "数据科学理学硕士",
            period: "2026.09 至今",
            location: "深圳",
            logo: cuhkShenzhenLogo,
            alt: "香港中文大学（深圳）校徽",
        },
        {
            id: "upc",
            university: "中国石油大学（华东）",
            college: "计算机科学与技术学院",
            degree: "智能科学与技术 · 本科",
            period: "2022.09 至 2026.06",
            location: "青岛",
            logo: upcLogo,
            alt: "中国石油大学（华东）校徽",
        },
    ],
    en: [
        {
            id: "cuhk-shenzhen",
            university: "The Chinese University of Hong Kong, Shenzhen",
            college: "School of Data Science",
            degree: "M.Sc. in Data Science",
            period: "Sep 2026 to Present",
            location: "Shenzhen, China",
            logo: cuhkShenzhenLogo,
            alt: "The Chinese University of Hong Kong, Shenzhen emblem",
        },
        {
            id: "upc",
            university: "China University of Petroleum (East China)",
            college: "College of Computer Science and Technology",
            degree: "Undergraduate in Intelligent Science and Technology",
            period: "Sep 2022 to Jun 2026",
            location: "Qingdao, China",
            logo: upcLogo,
            alt: "China University of Petroleum (East China) emblem",
        },
    ],
};

export default function Education() {
    const { language } = useLanguage();

    return (
        <section className="section" id="education">
            <div className="section-heading">
                <h2 className="card-title">{language === "zh" ? "教育背景" : "Education"}</h2>
            </div>
            <div className="education-list">
                {education[language].map((edu) => (
                    <article key={edu.university} className={`education-item education-${edu.id}`}>
                        <div className="education-brand">
                            <img src={edu.logo} alt={edu.alt} className="education-logo" width={edu.id === "cuhk-shenzhen" ? 697 : 200} height={edu.id === "cuhk-shenzhen" ? 100 : 200} loading="lazy" decoding="async" />
                            <div className="education-header">
                                <div>
                                    <h3 className="education-university">{edu.university}</h3>
                                    <p className="education-degree"><strong>{edu.degree}</strong> · {edu.college}</p>
                                </div>
                                <div className="education-period">
                                    <time>{edu.period}</time>
                                    <span className="education-location">{edu.location}</span>
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
