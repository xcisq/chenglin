import { useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import "../css/Publications.css";
import { publications, getPaperLinks } from "../data/publications.js";
import { VenueTags, AuthorList, PaperTag } from "./PaperMeta.jsx";
import ProjectDrawer from "./ProjectDrawer.jsx";

export default function Publications() {
    const { language } = useLanguage();
    const isChinese = language === "zh";
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section className="publications section" id="publications">
            <div className="section-heading">
                <h2 className="card-title">{isChinese ? "精选作品与研究" : "Selected work & research"}</h2>
                <p>{isChinese
                    ? "涵盖大模型评测、AI 工作流与全栈交互工具，点击卡片可查看设计思路与细节。"
                    : "Selected research, AI workflows, and full-stack product work. Click any card for design decisions and details."}</p>
            </div>

            <div className="publications-list">
                {publications.map((paper) => {
                    const links = getPaperLinks(paper, language);
                    const titleText = isChinese ? paper.title : paper.titleEn;
                    const image = !isChinese && paper.imageEn ? paper.imageEn : paper.image;
                    const openCaseStudy = () => setSelectedProject(paper);

                    return (
                        <article key={paper.id} className="publication-card" id={paper.id}>
                            <button
                                type="button"
                                className={`publication-image-trigger publication-frame-${paper.id}`}
                                onClick={openCaseStudy}
                                aria-label={`${isChinese ? "查看案例详情：" : "Open case study: "}${titleText}`}
                            >
                                <img
                                    src={image}
                                    alt={`${titleText} ${isChinese ? "项目视觉封面" : "project visual cover"}`}
                                    className={`publication-image publication-image-${paper.id}`}
                                    width={paper.imageWidth}
                                    height={paper.imageHeight}
                                    loading="lazy"
                                    decoding="async"
                                />
                                <span className="cover-cue" aria-hidden="true">
                                    {isChinese ? "查看案例" : "Case study"}
                                </span>
                            </button>

                            <div className="publication-content">
                                <VenueTags venues={paper.venues} />
                                <h3 className="publication-title">
                                    <button type="button" className="publication-title-button" onClick={openCaseStudy}>
                                        {titleText}
                                    </button>
                                </h3>
                                {paper.authors.length > 0 && (
                                    <div className="publication-authors"><AuthorList authors={paper.authors} /></div>
                                )}
                                <div className="publication-role">{isChinese ? paper.role : paper.roleEn}</div>
                                <p className="publication-abstract">{isChinese ? paper.abstract : paper.abstractEn}</p>
                                <div className="publication-tags">
                                    {paper.tags.map((tag) => <PaperTag key={tag} tag={tag} />)}
                                </div>
                                <div className="publication-links">
                                    <button type="button" className="case-study-button" onClick={openCaseStudy}>
                                        <Layers size={13} strokeWidth={1.85} aria-hidden="true" />
                                        <span>{isChinese ? "案例详情" : "Case study"}</span>
                                    </button>
                                    {links.map((link) => (
                                        <a key={link.key} href={link.url} target="_blank" rel="noopener noreferrer">
                                            {link.label}<ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            <ProjectDrawer
                project={selectedProject}
                language={language}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
}
