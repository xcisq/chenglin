import { useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./language-context";

const STORAGE_KEY = "chenglin-language";

function getInitialLanguage() {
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
        document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
        document.title = language === "zh"
            ? "徐程林 Chenglin Xu | 个人主页"
            : "Chenglin Xu | Personal Homepage";
        document.querySelector('meta[name="description"]')?.setAttribute(
            "content",
            language === "zh"
                ? "徐程林（Chenglin Xu）的个人主页：Agent 系统、AI 产品、大模型评测、前后端开发与研究项目。"
                : "Personal homepage of Chenglin Xu: Agent systems, AI products, LLM evaluation, full-stack development, and research projects.",
        );
        try {
            localStorage.setItem(STORAGE_KEY, language);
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
