import { useLanguage } from "../context/useLanguage";
import "../css/All.css";

const education = {
    zh: [
        {
            university: "香港中文大学（深圳）",
            college: "数据科学学院",
            degree: "数据科学理学硕士",
            period: "2026.09 至今",
            location: "深圳",
        },
        {
            university: "中国石油大学（华东）",
            college: "计算机科学与技术学院",
            degree: "智能科学与技术 · 本科",
            period: "2022.09 至 2026.06",
            location: "青岛",
            gpa: "89.59/100 · GPA 3.96/5 · 专业排名 4/69",
            languages: "IELTS 6.5 · CET-6 536",
            courses: ["可视化导论 98", "计算机视觉 96", "最优化原理 92", "机器学习 91", "深度学习 91"],
        },
    ],
    en: [
        {
            university: "The Chinese University of Hong Kong, Shenzhen",
            college: "School of Data Science",
            degree: "M.Sc. in Data Science",
            period: "Sep 2026 to Present",
            location: "Shenzhen, China",
        },
        {
            university: "China University of Petroleum (East China)",
            college: "College of Computer Science and Technology",
            degree: "Undergraduate in Intelligent Science and Technology",
            period: "Sep 2022 to Jun 2026",
            location: "Qingdao, China",
            gpa: "89.59/100 · GPA 3.96/5 · Rank 4/69",
            languages: "IELTS 6.5 · CET-6 536",
            courses: ["Data Visualization 98", "Computer Vision 96", "Optimization 92", "Machine Learning 91", "Deep Learning 91"],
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
                    <article key={edu.university} className="education-item">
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
                        {edu.gpa && <p className="education-gpa">{edu.gpa}</p>}
                        {edu.languages && <p className="education-languages">{edu.languages}</p>}
                        {edu.courses && (
                            <ul className="education-courses" aria-label={language === "zh" ? "核心课程" : "Core courses"}>
                                {edu.courses.map((course) => <li key={course}>{course}</li>)}
                            </ul>
                        )}
                    </article>
                ))}
            </div>
        </section>
    );
}
