import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, ChevronRight, FileText, Github, Link2 } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import { publications, getPaperLinks } from "../data/publications.js";
import { VenueTags, AuthorList } from "./PaperMeta.jsx";
import ProjectDrawer from "./ProjectDrawer.jsx";
import "../css/Publications.css";

const filters = [
    { zh: "全部", en: "All", items: publications },
    { zh: "论文", en: "Papers", items: publications.filter(paper => paper.authors.length) },
    { zh: "项目", en: "Projects", items: publications.filter(paper => !paper.authors.length) },
];
const icons = { github: Github, arxiv: BookOpen, pdf: FileText, openreview: Link2, page: BookOpen, doi: Link2 };

function Work({ paper, onOpen }) {
    const { language } = useLanguage();
    const zh = language === "zh";
    const title = zh ? paper.title : paper.titleEn;
    const image = !zh && paper.imageEn ? paper.imageEn : paper.image;
    const [expanded, setExpanded] = useState(false);
    const longList = paper.authors.length > 5;
    const authors = longList && !expanded ? paper.authors.slice(0, 3) : paper.authors;
    const label = zh ? "查看详情" : "Details";

    return (
        <article className="publication-card" id={paper.id}>
            <button className="work-preview" onClick={onOpen} aria-label={label + " · " + title} aria-haspopup="dialog">
                <img src={image} alt="" width={paper.imageWidth} height={paper.imageHeight} fetchPriority="low" />
            </button>
            <div className="publication-content">
                <h3>
                    <button onClick={onOpen} aria-haspopup="dialog">
                        {title} <VenueTags venues={paper.venues} />
                    </button>
                </h3>
                <div className="publication-authors">
                    {authors.length ? <AuthorList authors={authors} /> : (zh ? paper.role : paper.roleEn)}
                    {longList && (
                        <button onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
                            {expanded ? (zh ? "收起" : "Show less") : (zh ? "等 " + paper.authors.length + " 位作者" : "+ " + (paper.authors.length - 3) + " more")}
                        </button>
                    )}
                </div>
                <div className="publication-links">
                    {getPaperLinks(paper, language).map(link => {
                        const Icon = icons[link.key] || ArrowUpRight;
                        return (
                            <a key={link.key} href={link.url} target="_blank" rel="noopener noreferrer">
                                <Icon size={15} aria-hidden="true" />{link.label}
                            </a>
                        );
                    })}
                    <button onClick={onOpen} aria-haspopup="dialog">{label}<ChevronRight size={15} /></button>
                </div>
                <p>{zh ? paper.abstract : paper.abstractEn}</p>
            </div>
        </article>
    );
}

export default function Publications() {
    const { language } = useLanguage();
    const zh = language === "zh";
    const [selectedProject, setSelectedProject] = useState(null);
    const [filter, setFilter] = useState(filters[0]);

    useEffect(() => {
        // A link from About or News can point to a filtered-out paper.
        const revealWork = () => {
            const id = location.hash.slice(1);
            if (publications.some(item => item.id === id) && !document.getElementById(id)) {
                setFilter(filters[0]);
                requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
            }
        };
        window.addEventListener("hashchange", revealWork);
        return () => window.removeEventListener("hashchange", revealWork);
    }, []);

    function chooseFilter(next) {
        if (publications.some(item => "#" + item.id === location.hash)) {
            history.replaceState(null, "", "#publications");
        }
        setFilter(next);
    }

    return (
        <section className="publications section" id="publications">
            <div className="section-heading">
                <h2>{zh ? "论文与项目" : "Research & projects"}</h2>
                <div className="work-filters" role="group" aria-label={zh ? "筛选研究与项目" : "Filter work"}>
                    {filters.map(item => (
                        <button key={item.en} onClick={() => chooseFilter(item)} aria-pressed={filter === item}>
                            {item[language]} <span>{item.items.length}</span>
                        </button>
                    ))}
                </div>
            </div>
            {filter.items.map(paper => (
                <Work key={paper.id} paper={paper} onOpen={() => setSelectedProject(paper)} />
            ))}
            {selectedProject && <ProjectDrawer project={selectedProject} language={language} onClose={() => setSelectedProject(null)} />}
        </section>
    );
}
