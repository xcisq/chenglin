import { useEffect, useRef, useState } from "react";
import { ChevronUp, Download, FileDown } from "lucide-react";
import { useLanguage } from "../context/useLanguage";

const versions = [
    { lang: "zh-CN", label: "中文简历", url: "chenglin-xu-cv.pdf?v=1214", filename: "数据科学+2026级+徐程林_1214.pdf" },
    { lang: "en", label: "English Resume", url: "chenglin-xu-resume-en.pdf", filename: "Chenglin_Xu_Resume.pdf" },
];

export default function ResumeDownload() {
    const { language } = useLanguage();
    const zh = language === "zh";
    const [openedBy, setOpenedBy] = useState(null);
    const container = useRef(null);
    const trigger = useRef(null);
    const closeTimer = useRef(null);

    useEffect(() => {
        if (!openedBy) return;
        function dismiss(event) {
            if (!container.current.contains(event.target)) setOpenedBy(null);
        }
        function escape(event) {
            if (event.key !== "Escape") return;
            if (container.current.contains(document.activeElement)) trigger.current.focus();
            setOpenedBy(null);
        }
        document.addEventListener("pointerdown", dismiss);
        document.addEventListener("keydown", escape);
        return () => {
            clearTimeout(closeTimer.current);
            document.removeEventListener("pointerdown", dismiss);
            document.removeEventListener("keydown", escape);
        };
    }, [openedBy]);

    return (
        <div
            className="resume-download"
            ref={container}
            onPointerEnter={event => {
                clearTimeout(closeTimer.current);
                if (event.pointerType === "mouse" && !openedBy) setOpenedBy("hover");
            }}
            onPointerLeave={event => {
                // Allow a diagonal move from the trigger to either download.
                if (openedBy && event.pointerType === "mouse" && !event.currentTarget.querySelector(":focus-visible")) {
                    closeTimer.current = setTimeout(() => setOpenedBy(null), 180);
                }
            }}
            onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenedBy(null);
            }}
        >
            <button
                ref={trigger}
                type="button"
                className="resume-trigger"
                aria-expanded={Boolean(openedBy)}
                aria-controls="resume-options"
                aria-label={zh ? "下载简历，选择语言" : "Download CV, choose language"}
                onClick={() => setOpenedBy(openedBy === "click" ? null : "click")}
            >
                <FileDown size={18} strokeWidth={1.8} />
                {zh ? "简历" : "CV"}
                <ChevronUp size={13} />
            </button>
            <div id="resume-options" hidden={!openedBy}>
                <div className="resume-options" role="group" aria-label={zh ? "下载 PDF 简历" : "Download resume PDF"}>
                    {versions.map(({ lang, label, url, filename }) => (
                        <a key={lang} lang={lang} hrefLang={lang} href={import.meta.env.BASE_URL + url}
                            download={filename} onClick={() => {
                                trigger.current.focus({ preventScroll: true });
                                setOpenedBy(null);
                            }}>
                            {label}
                            <Download size={16} strokeWidth={1.8} />
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
