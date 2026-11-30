import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import "../css/Publications.css";
import { publications, getPaperLinks } from "../data/publications.js";
import { VenueTags, AuthorList, PaperTag } from "./PaperMeta.jsx";

export default function Publications() {
    const { language } = useLanguage();
    const isChinese = language === "zh";

    return (
        <section className="publications section" id="publications">
            <div className="section-heading">
                <h2 className="card-title">{isChinese ? "研究与项目" : "Research & projects"}</h2>
                <p>{isChinese
                    ? "我主要关注 Agent、AI 产品和大模型评测，也在这里记录一些前后端项目。"
                    : "My main interests are Agent systems, AI products, and LLM evaluation. This page also includes selected full-stack and visualization work."}</p>
            </div>

            <div className="publications-list">
                {publications.map((paper) => {
                    const links = getPaperLinks(paper, language);
                    const primaryLink = links[0];
                    const titleText = isChinese ? paper.title : paper.titleEn;
                    const image = !isChinese && paper.imageEn ? paper.imageEn : paper.image;
                    const title = (
                        <h3 className="publication-title">
                            {primaryLink ? (
                                <a href={primaryLink.url} target="_blank" rel="noopener noreferrer">
                                    {titleText}
                                </a>
                            ) : titleText}
                        </h3>
                    );

                    return (
                        <article key={paper.id} className="publication-card" id={paper.id}>
                            {primaryLink ? (
                                <a href={primaryLink.url} target="_blank" rel="noopener noreferrer" className="publication-image-link" aria-label={`${isChinese ? "查看" : "View"} ${titleText}`}>
                                    <img src={image} alt={`${titleText} ${isChinese ? "项目配图" : "project image"}`} className={`publication-image publication-image-${paper.id}`} width={paper.imageWidth} height={paper.imageHeight} loading="lazy" decoding="async" />
                                </a>
                            ) : (
                                <div className="publication-image-link">
                                    <img src={image} alt={isChinese ? "AILA 自动提示词优化流程图" : "AILA automated prompt optimization workflow"} className="publication-image publication-image-aila" width={paper.imageWidth} height={paper.imageHeight} loading="lazy" decoding="async" />
                                </div>
                            )}

                            <div className="publication-content">
                                <VenueTags venues={paper.venues} />
                                {title}
                                {paper.authors.length > 0 && (
                                    <div className="publication-authors"><AuthorList authors={paper.authors} /></div>
                                )}
                                <div className="publication-role">{isChinese ? paper.role : paper.roleEn}</div>
                                <p className="publication-abstract">{isChinese ? paper.abstract : paper.abstractEn}</p>
                                <div className="publication-tags">
                                    {paper.tags.map((tag) => <PaperTag key={tag} tag={tag} />)}
                                </div>
                                {links.length > 0 && (
                                    <div className="publication-links">
                                        {links.map((link) => (
                                            <a key={link.key} href={link.url} target="_blank" rel="noopener noreferrer">
                                                {link.label}<ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
