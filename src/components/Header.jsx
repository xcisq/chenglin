import { useEffect, useState } from "react";
import { Languages, Menu, X } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import "../css/Header.css";

const NAV = [
    { id: "education", label: { zh: "教育", en: "Education" } },
    { id: "about", label: { zh: "关于", en: "About" } },
    { id: "internship", label: { zh: "经历", en: "Experience" } },
    { id: "publications", label: { zh: "作品", en: "Work" } },
    { id: "awards", label: { zh: "荣誉", en: "Honors" } },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("education");
    const { language, toggleLanguage } = useLanguage();
    const closeMenu = () => setMenuOpen(false);
    const labels = language === "zh"
        ? { home: "返回页面顶部", open: "打开导航菜单", close: "关闭导航菜单", nav: "页面导航", language: "Switch to English" }
        : { home: "Back to top", open: "Open navigation menu", close: "Close navigation menu", nav: "Page navigation", language: "切换到中文" };

    useEffect(() => {
        const sectionIds = NAV.map((item) => item.id);
        const sections = sectionIds
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        if (sections.length === 0) return undefined;

        const updateActive = () => {
            const offset = 128;
            const scrollPosition = window.scrollY + offset;

            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
                setActiveSection(sectionIds[sectionIds.length - 1]);
                return;
            }

            let current = sectionIds[0];
            for (const section of sections) {
                if (section.offsetTop <= scrollPosition) {
                    current = section.id;
                }
            }
            setActiveSection(current);
        };

        updateActive();
        window.addEventListener("scroll", updateActive, { passive: true });
        window.addEventListener("resize", updateActive, { passive: true });

        return () => {
            window.removeEventListener("scroll", updateActive);
            window.removeEventListener("resize", updateActive);
        };
    }, []);

    return (
        <header className={`header-wrapper ${menuOpen ? "menu-open" : ""}`}>
            <div className="header-container">
                <a className="header-name" href="#top" onClick={closeMenu} aria-label={labels.home}>
                    <span className="brand-star" aria-hidden="true">✦</span>
                    <span className="name-main">Chenglin Xu</span>
                    <span className="name-cn" lang="zh-CN">徐程林</span>
                </a>
                <div className="header-actions">
                    <nav id="site-navigation" className={`header-nav ${menuOpen ? "show" : ""}`} aria-label={labels.nav}>
                        {NAV.map((item) => {
                            const isActive = activeSection === item.id;
                            return (
                                <a
                                    key={item.id}
                                    className={`nav-item ${isActive ? "active" : ""}`}
                                    href={`#${item.id}`}
                                    aria-current={isActive ? "location" : undefined}
                                    onClick={() => {
                                        setActiveSection(item.id);
                                        closeMenu();
                                    }}
                                    lang={language}
                                >
                                    {item.label[language]}
                                </a>
                            );
                        })}
                    </nav>
                    <button className="language-toggle" type="button" onClick={toggleLanguage} aria-label={labels.language} title={labels.language}>
                        <Languages size={15} strokeWidth={1.75} aria-hidden="true" />
                        <span>{language === "zh" ? "EN" : "中"}</span>
                    </button>
                    <button
                        className={`hamburger ${menuOpen ? "open" : ""}`}
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-label={menuOpen ? labels.close : labels.open}
                        aria-expanded={menuOpen}
                        aria-controls="site-navigation"
                    >
                        {menuOpen ? <X size={21} /> : <Menu size={21} />}
                    </button>
                </div>
            </div>
        </header>
    );
}
