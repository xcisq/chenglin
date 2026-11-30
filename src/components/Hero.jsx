import { FileText, Mail } from "lucide-react";
import profile from "../assets/profile-lifestyle.webp";
import { useLanguage } from "../context/useLanguage";
import "../css/Hero.css";

const copy = {
    zh: {
        page: "个人主页",
        updated: "更新于 2026.11",
        degree: "数据科学理学硕士",
        school: "香港中文大学（深圳）",
        interests: ["Agent 与 AI 产品", "大模型评测", "前后端开发"],
        direction: "研究与实践方向",
        alt: "徐程林在林荫道旁的生活照",
        cv: "下载简历",
        contact: "邮件联系",
        filename: "Chenglin_Xu_CV.pdf",
    },
    en: {
        page: "Personal homepage",
        updated: "Updated Nov 2026",
        degree: "M.Sc. in Data Science",
        school: "The Chinese University of Hong Kong, Shenzhen",
        interests: ["Agent & AI products", "LLM evaluation", "Full-stack development"],
        direction: "Research and engineering interests",
        alt: "Chenglin Xu standing beside a tree-lined road",
        cv: "Download CV",
        contact: "Email me",
        filename: "Chenglin_Xu_CV.pdf",
    },
};

export default function Hero() {
    const { language } = useLanguage();
    const text = copy[language];

    return (
        <div className="hero-grid">
            <div className="profile-topline">
                <span>{text.page}</span>
                <span>{text.updated}</span>
            </div>
            <div className="hero-left">
                <div className="profile-photo-frame">
                    <img src={profile} alt={text.alt} className="profile-pic" width={960} height={1200} fetchPriority="high" />
                </div>
                <div className="hero-meta">
                    <div className="meta-name">
                        <h1 lang="zh-CN">徐程林</h1>
                        <span className="meta-name-en">Chenglin Xu</span>
                    </div>
                    <p className="profile-identity">
                        <strong>{text.degree}</strong>
                        <span>{text.school}</span>
                    </p>
                    <div className="meta-description" aria-label={text.direction}>
                        {text.interests.map((interest, index) => (
                            <div key={interest}>
                                <span className="research-index">0{index + 1}</span>
                                <span>{interest}</span>
                            </div>
                        ))}
                    </div>
                    <div className="contact-small">
                        <a className="icon-link icon-link-primary" href={`${import.meta.env.BASE_URL}chenglin-xu-cv.pdf`} download={text.filename}>
                            <FileText size={16} strokeWidth={1.7} aria-hidden="true" />
                            <span>{text.cv}</span>
                        </a>
                        <a className="icon-link icon-link-secondary" href="mailto:2207030217@s.upc.edu.cn">
                            <Mail size={16} strokeWidth={1.7} aria-hidden="true" />
                            <span>{text.contact}</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
