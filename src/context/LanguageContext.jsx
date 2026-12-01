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
            ? "徐程林（Chenglin Xu）的个人主页：香港中文大学（深圳）数据科学硕士，聚焦 Agent 系统、AI 产品、大模型评测、全栈开发与交互设计。"
            : "Personal homepage of Chenglin Xu, M.Sc. in Data Science at CUHK(SZ): Agent systems, AI products, LLM evaluation, full-stack development, and UI craft.";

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
