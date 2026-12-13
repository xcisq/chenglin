import { useEffect, useState } from "react";
import { ArrowUp, Moon, Sun } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import "../css/Header.css";

const sections = [
    { id: "about", zh: "关于", en: "About" },
    { id: "news", zh: "动态", en: "News" },
    { id: "publications", zh: "研究", en: "Research", compact: "Work" },
    { id: "internship", zh: "经历", en: "Experience", compact: "Roles" },
    { id: "awards", zh: "荣誉", en: "Honors" },
];

export default function Header({ dark, onToggleTheme }) {
    const [active, setActive] = useState("about");
    const [showTop, setShowTop] = useState(false);
    const { language, toggleLanguage } = useLanguage();
    const zh = language === "zh";
    const top = zh ? "回到顶部" : "Back to top";
    const themeLabel = dark
        ? (zh ? "切换到浅色模式" : "Switch to light mode")
        : (zh ? "切换到深色模式" : "Switch to dark mode");

    useEffect(() => {
        const anchors = sections.map(({ id }) => document.getElementById(id));
        const update = () => {
            const current = anchors.findLast(el => el.getBoundingClientRect().top <= 125);
            const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
            setActive(atEnd ? "awards" : current?.id || "about");
            setShowTop(window.scrollY > 400);
        };
        const observer = new ResizeObserver(update);
        observer.observe(document.body);
        window.addEventListener("scroll", update, { passive: true });
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", update);
        };
    }, []);

    return (
        <header className="masthead">
            <a className="brand" href="#top" aria-label={top}>
                <img src={import.meta.env.BASE_URL + "favicon.svg"} width="48" height="36" alt="" />
            </a>
            <nav className="nav-strip" aria-label={zh ? "页面导航" : "Page navigation"}>
                {sections.map(item => (
                    <a key={item.id} href={"#" + item.id} aria-current={active === item.id ? "location" : undefined}>
                        {!zh && item.compact ? (
                            <>
                                <span className="full-label">{item.en}</span>
                                <span className="compact-label">{item.compact}</span>
                            </>
                        ) : item[language]}
                    </a>
                ))}
            </nav>
            <div className="preferences">
                <button type="button" onClick={toggleLanguage} aria-label={zh ? "Switch to English" : "切换到中文"}>
                    {zh ? "EN" : "中"}
                </button>
                <button type="button" onClick={onToggleTheme} aria-label={themeLabel} title={themeLabel}>
                    {dark ? <Sun size={18} /> : <Moon size={18} />}
                </button>
            </div>
            {showTop && <a href="#top" className="go-top" aria-label={top}><ArrowUp size={18} /></a>}
        </header>
    );
}
