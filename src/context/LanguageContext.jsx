import { useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./language-context";

const STORAGE_KEY = "chenglin-language";

function getInitialLanguage() {
    try {
        const params = new URLSearchParams(window.location.search);
        const queryLang = params.get("lang");
        if (queryLang === "en" || queryLang === "zh") return queryLang;
    } catch {
        // Ignore URL parsing issues
    }

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "zh" || saved === "en") return saved;
    } catch {
        return "zh";
    }
    return "zh";
}

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(getInitialLanguage);

    useEffect(() => {
        const isChinese = language === "zh";
        const title = isChinese
            ? "徐程林 Chenglin Xu | 个人主页"
            : "Chenglin Xu | Personal Homepage";
        const description = isChinese
            ? "我是徐程林，在香港中文大学（深圳）读数据科学硕士。我研究智能体和大模型评测，也喜欢做 AI 绘图工具。这里有我的论文、项目和近况。"
            : "I’m Chenglin Xu, a Data Science master’s student at CUHK-Shenzhen. I study AI agents and LLM evaluation, and build tools for drawing and editing diagrams.";

        document.documentElement.lang = isChinese ? "zh-CN" : "en";
        document.title = title;
        document.querySelector('meta[name="description"]')?.setAttribute("content", description);
        document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
        document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);

        try {
            localStorage.setItem(STORAGE_KEY, language);
            const url = new URL(window.location.href);
            if (isChinese) {
                url.searchParams.delete("lang");
            } else {
                url.searchParams.set("lang", "en");
            }
            window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
        } catch {
            return;
        }
    }, [language]);

    const value = useMemo(() => ({
        language,
        setLanguage,
        toggleLanguage: () => setLanguage((current) => current === "zh" ? "en" : "zh"),
    }), [language]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
