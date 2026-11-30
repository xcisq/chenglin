import { useState } from "react";
import { Languages, Menu, X } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import "../css/Header.css";

const NAV = [
    { id: "about", label: { zh: "关于", en: "About" } },
    { id: "education", label: { zh: "教育", en: "Education" } },
    { id: "english-proficiency", label: { zh: "英语", en: "English" } },
    { id: "news", label: { zh: "动态", en: "News" } },
    { id: "publications", label: { zh: "研究项目", en: "Research" } },
    { id: "internship", label: { zh: "实习", en: "Experience" } },
    { id: "awards", label: { zh: "奖项", en: "Awards" } },
    { id: "more", label: { zh: "更多", en: "More" } },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { language, toggleLanguage } = useLanguage();
    const closeMenu = () => setMenuOpen(false);
    const labels = language === "zh"
        ? { home: "返回页面顶部", open: "打开导航菜单", close: "关闭导航菜单", nav: "页面导航", language: "Switch to English" }
        : { home: "Back to top", open: "Open navigation menu", close: "Close navigation menu", nav: "Page navigation", language: "切换到中文" };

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
                        {NAV.map((item) => (
                            <a key={item.id} className="nav-item" href={`#${item.id}`} onClick={closeMenu} lang={language}>
                                {item.label[language]}
                            </a>
                        ))}
                    </nav>
                    <button className="language-toggle" type="button" onClick={toggleLanguage} aria-label={labels.language} title={labels.language}>
                        <Languages size={16} strokeWidth={1.7} aria-hidden="true" />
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
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>
        </header>
    );
}
