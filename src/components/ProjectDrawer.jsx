import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { getPaperLinks } from "../data/publications.js";
import { VenueTags, AuthorList, PaperTag } from "./PaperMeta.jsx";
import "../css/ProjectDrawer.css";

const drawerCopy = {
    zh: {
        close: "关闭案例详情",
        context: "背景与问题",
        decisions: "设计与系统决策",
        outcomes: "成果与影响",
        links: "相关链接",
    },
    en: {
        close: "Close case study",
        context: "Context & Problem",
        decisions: "Design & Engineering Decisions",
        outcomes: "Outcomes",
        links: "Links",
    },
};

export default function ProjectDrawer({ project, language, onClose }) {
    const closeButtonRef = useRef(null);
    const isChinese = language === "zh";
    const text = drawerCopy[language];

    useEffect(() => {
        if (!project) return undefined;

        const previousOverflow = document.body.style.overflow;
        const previousFocused = document.activeElement;
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
            if (previousFocused instanceof HTMLElement) {
                previousFocused.focus();
            }
        };
    }, [project, onClose]);

    if (!project) return null;

    const titleText = isChinese ? project.title : project.titleEn;
    const image = !isChinese && project.imageEn ? project.imageEn : project.image;
    const links = getPaperLinks(project, language);
    const metrics = project.metrics?.[language] || [];
    const study = project.caseStudy?.[language];

    return (
        <div
            className="drawer-backdrop"
            role="presentation"
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <aside
                className="project-drawer"
                role="dialog"
                aria-modal="true"
                aria-labelledby="drawer-project-title"
            >
                <div className="drawer-topbar">
                    <VenueTags venues={project.venues} />
                    <button
                        ref={closeButtonRef}
                        type="button"
                        className="drawer-close"
                        onClick={onClose}
                        aria-label={text.close}
                    >
                        <X size={18} strokeWidth={1.9} aria-hidden="true" />
                    </button>
                </div>

                <div className="drawer-body">
                    <h3 id="drawer-project-title" className="drawer-title">{titleText}</h3>
                    <p className="drawer-role">{isChinese ? project.role : project.roleEn}</p>

                    {project.authors.length > 0 && (
                        <div className="drawer-authors">
                            <AuthorList authors={project.authors} />
                        </div>
                    )}

                    <div className={`drawer-cover-frame drawer-cover-${project.id}`}>
                        <img
                            src={image}
                            alt={titleText}
                            className="drawer-cover-image"
                            width={project.imageWidth}
                            height={project.imageHeight}
                        />
                    </div>

                    {metrics.length > 0 && (
                        <div className="drawer-metrics">
                            {metrics.map((metric) => (
                                <div key={metric.label} className="drawer-metric-card">
                                    <strong>{metric.value}</strong>
                                    <span>{metric.label}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {study && (
                        <div className="drawer-narrative">
                            <div className="drawer-block">
                                <h4>{text.context}</h4>
                                <p>{study.context}</p>
                            </div>
                            <div className="drawer-block">
                                <h4>{text.decisions}</h4>
                                <ul>
                                    {study.decisions.map((decision) => (
                                        <li key={decision}>{decision}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="drawer-block">
                                <h4>{text.outcomes}</h4>
                                <p>{study.outcomes}</p>
                            </div>
                        </div>
                    )}

                    <div className="drawer-tags">
                        {project.tags.map((tag) => <PaperTag key={tag} tag={tag} />)}
                    </div>

                    {links.length > 0 && (
                        <div className="drawer-links" aria-label={text.links}>
                            {links.map((link) => (
                                <a
                                    key={link.key}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="drawer-link-button"
                                >
                                    <span>{link.label}</span>
                                    <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </aside>
        </div>
    );
}
