import { useEffect, useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Pond from "./components/Pond";
import PointerEffects from "./components/PointerEffects";
import { useLanguage } from "./context/useLanguage";
import "./App.css";
import "./css/All.css";

export default function App() {
    const { language } = useLanguage();
    const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");

    // Direct links can arrive before React mounts the requested section.
    useEffect(() => {
        const hash = window.location.hash;
        if (!hash) return;
        let cancelled = false;
        document.fonts.ready.then(() => {
            if (!cancelled && window.location.hash === hash) {
                document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
            }
        });
        return () => { cancelled = true; };
    }, []);

    useEffect(() => {
        const theme = dark ? "dark" : "light";
        document.documentElement.dataset.theme = theme;
        const canvas = getComputedStyle(document.documentElement).getPropertyValue("--canvas");
        document.querySelector('meta[name="theme-color"]').content = canvas.trim();
        try {
            localStorage.setItem("chenglin-theme", theme);
        } catch {
            // Theme switching also works without storage.
        }
    }, [dark]);

    return (
        <div id="top">
            <a className="skip" href="#main-content">{language === "zh" ? "跳到正文" : "Skip to content"}</a>
            <Pond dark={dark} />
            <PointerEffects />
            <Header dark={dark} onToggleTheme={() => setDark(!dark)} />
            <Home />
        </div>
    );
}
