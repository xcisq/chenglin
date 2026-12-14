import { useState } from "react";
import { Expand, Shrink, X, ZoomIn } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import Dialog from "./Dialog";
import "../css/ProjectImage.css";

const viewerCopy = {
    zh: { open: "查看大图", zoom: "放大", fit: "适应窗口", close: "关闭大图" },
    en: { open: "View diagram", zoom: "Zoom in", fit: "Fit to screen", close: "Close diagram" },
};

function DiagramViewer({ image, diagram, copy, onClose }) {
    // A second fitted preview would still be unreadable on a phone.
    const [zoomed, setZoomed] = useState(() => window.matchMedia("(max-width: 700px)").matches);

    return (
        <Dialog className="diagram-viewer" titleId="diagram-title" onClose={onClose}>
            <header>
                <h3 id="diagram-title">{diagram.title}</h3>
                <button type="button" onClick={() => setZoomed(!zoomed)}>
                    {zoomed ? <Shrink size={17} /> : <ZoomIn size={17} />}
                    {zoomed ? copy.fit : copy.zoom}
                </button>
                <button type="button" aria-label={copy.close} onClick={onClose}><X size={20} /></button>
            </header>
            <div className="diagram-scroll" data-zoomed={zoomed} tabIndex={zoomed ? 0 : -1}
                role="region" aria-label={diagram.title}>
                <img {...image} alt={diagram.alt} />
            </div>
            <p>{diagram.note}</p>
        </Dialog>
    );
}

export default function ProjectImage({ project, preview = false, detail = false }) {
    const { language } = useLanguage();
    const [open, setOpen] = useState(false);
    const title = language === "zh" ? project.title : project.titleEn;
    const diagram = project.diagram?.[language];
    const image = {
        src: diagram?.src ?? project.image,
        width: project.imageWidth,
        height: project.imageHeight,
        fetchPriority: preview ? "low" : "auto",
    };
    if (!detail || !diagram) {
        return <img {...image} alt={preview ? "" : diagram?.alt ?? title} />;
    }

    const copy = viewerCopy[language];
    return (
        <>
            <button className="diagram-open" type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
                <img {...image} alt={diagram.alt} />
                <span>
                    <span>{diagram.note}</span>
                    <strong><Expand size={15} />{copy.open}</strong>
                </span>
            </button>
            {open && <DiagramViewer image={image} diagram={diagram} copy={copy} onClose={() => setOpen(false)} />}
        </>
    );
}
