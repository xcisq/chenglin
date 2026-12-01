import { useEffect, useRef, useState } from "react";
import { Check, Copy, FileText, Github, Mail, BookOpen } from "lucide-react";
import profile from "../assets/profile-lifestyle.webp";
import { useLanguage } from "../context/useLanguage";
import "../css/Hero.css";

const EMAIL = "226040339@link.cuhk.edu.cn";

const copy = {
    zh: {
        page: "个人主页",
        updated: "更新于 2026.11",
        degree: "数据科学理学硕士",
        school: "香港中文大学（深圳）",
        interests: ["Agent 与 AI 产品", "大模型评测", "全栈开发与交互设计"],
        direction: "研究与实践方向",
        alt: "徐程林在林荫道旁的生活照",
        cv: "下载简历",
        copyEmail: "复制邮箱",
        copied: "已复制邮箱",
        copiedToast: `已复制 ${EMAIL}`,
        filename: "Chenglin_Xu_CV.pdf",
        linksLabel: "外部主页与联系方式",
        emailDirect: "发送邮件",
    },
    en: {
        page: "Personal homepage",
        updated: "Updated Nov 2026",
        degree: "M.Sc. in Data Science",
        school: "The Chinese University of Hong Kong, Shenzhen",
        interests: ["Agent & AI products", "LLM evaluation", "Full-stack & UI craft"],
        direction: "Research and engineering interests",
        alt: "Chenglin Xu standing beside a tree-lined road",
        cv: "Download CV",
        copyEmail: "Copy email",
        copied: "Email copied",
        copiedToast: `Copied ${EMAIL}`,
        filename: "Chenglin_Xu_CV.pdf",
        linksLabel: "External profiles and contact",
        emailDirect: "Send email",
    },
};

export default function Hero() {
    const { language } = useLanguage();
    const text = copy[language];
    const [copied, setCopied] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => () => {
        if (timerRef.current) window.clearTimeout(timerRef.current);
    }, []);

    const handleCopyEmail = async () => {
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(EMAIL);
            } else {
                const input = document.createElement("textarea");
                input.value = EMAIL;
                input.setAttribute("readonly", "");
                input.style.position = "fixed";
                input.style.opacity = "0";
                document.body.appendChild(input);
                input.select();
                document.execCommand("copy");
                document.body.removeChild(input);
            }
            setCopied(true);
            if (timerRef.current) window.clearTimeout(timerRef.current);
            timerRef.current = window.setTimeout(() => setCopied(false), 2200);
        } catch {
            window.location.href = `mailto:${EMAIL}`;
        }
    };

    return (
        <div className="hero-grid">
            <div className="profile-topline">
                <span>{text.page}</span>
                <span>{text.updated}</span>
            </div>
            <div className="hero-left">
                <div className="profile-photo-frame">
                    <img
                        src={profile}
                        alt={text.alt}
                        className="profile-pic"
                        width={960}
                        height={1200}
                        loading="eager"
                        decoding="sync"
                        fetchPriority="high"
                    />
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
                        <a
                            className="icon-link icon-link-primary"
                            href={`${import.meta.env.BASE_URL}chenglin-xu-cv.pdf`}
                            download={text.filename}
                        >
                            <FileText size={15} strokeWidth={1.75} aria-hidden="true" />
                            <span>{text.cv}</span>
                        </a>
                        <button
                            type="button"
                            className={`icon-link icon-link-secondary ${copied ? "is-copied" : ""}`}
                            onClick={handleCopyEmail}
                            aria-label={`${text.copyEmail}: ${EMAIL}`}
                            title={EMAIL}
                        >
                            {copied ? (
                                <Check size={15} strokeWidth={2} aria-hidden="true" />
                            ) : (
                                <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
                            )}
                            <span>{copied ? text.copied : text.copyEmail}</span>
                        </button>
                    </div>
                    <div className="profile-social-row" aria-label={text.linksLabel}>
                        <a
                            className="social-pill"
                            href="https://github.com/xcisq"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                            <span>GitHub</span>
                        </a>
                        <a
                            className="social-pill"
                            href="https://arxiv.org/abs/2608.20853"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <BookOpen size={14} strokeWidth={1.75} aria-hidden="true" />
                            <span>arXiv</span>
                        </a>
                        <a
                            className="social-pill"
                            href={`mailto:${EMAIL}`}
                            aria-label={`${text.emailDirect}: ${EMAIL}`}
                        >
                            <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
                            <span>Email</span>
                        </a>
                    </div>
                    <div className={`copy-toast ${copied ? "visible" : ""}`} role="status" aria-live="polite">
                        {copied ? text.copiedToast : ""}
                    </div>
                </div>
            </div>
        </div>
    );
}
