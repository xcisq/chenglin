import Dialog from "./Dialog";
import { ArrowUpRight, X } from "lucide-react";
import { getPaperLinks } from "../data/publications.js";
import { VenueTags, AuthorList, PaperTag } from "./PaperMeta.jsx";
import "../css/ProjectDrawer.css";

const drawerCopy = {
    zh: {
        close: "关闭详情",
        paper: ["研究背景", "研究方法", "研究结果"],
        project: ["项目背景", "技术方案", "项目成果"],
        links: "相关链接",
    },
    en: {
        close: "Close details",
        paper: ["Background", "Methods", "Findings"],
        project: ["Objective", "Implementation", "Results"],
        links: "Links",
    },
};

export default function ProjectDrawer({ project, language, onClose }) {
    const isChinese = language === "zh";
    const text = drawerCopy[language];
    const [context, decisions, outcomes] = project.authors.length ? text.paper : text.project;

    const titleText = isChinese ? project.title : project.titleEn;
    const image = !isChinese && project.imageEn ? project.imageEn : project.image;
    const links = getPaperLinks(project, language);
    const metrics = project.metrics?.[language] || [];
    const study = project.caseStudy?.[language];

    return (
        <Dialog className="drawer-backdrop" titleId="drawer-project-title" onClose={onClose}>
            <article className="project-drawer">
                <div className="drawer-topbar">
                    <VenueTags venues={project.venues} />
                    <button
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
                                <h4>{context}</h4>
                                <p>{study.context}</p>
                            </div>
                            <div className="drawer-block">
                                <h4>{decisions}</h4>
                                <ul>
                                    {study.decisions.map((decision) => (
                                        <li key={decision}>{decision}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="drawer-block">
                                <h4>{outcomes}</h4>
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
            </article>
        </Dialog>
    );
}
