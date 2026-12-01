import { useLanguage } from "../context/useLanguage";

export default function Footer() {
    const { language } = useLanguage();

    return (
        <footer className="site-footer">
            <span>© {new Date().getFullYear()} <span lang="zh-CN">徐程林</span> · Chenglin Xu</span>
            <a href="mailto:226040339@link.cuhk.edu.cn">
                {language === "zh" ? "保持好奇，欢迎交流。" : "Stay curious. Feel free to get in touch."}
            </a>
        </footer>
    );
}
