import { Mail } from "lucide-react";
import { useLanguage } from "../context/useLanguage";

export default function Footer() {
    const { language } = useLanguage();
    return (
        <footer className="site-footer">
            <img src={import.meta.env.BASE_URL + "shenzhen-bay.webp"} fetchPriority="low" alt="" width="2172" height="724" />
            <div>
                <h2>{language === "zh" ? "欢迎来信" : "Let’s talk"}</h2>
                <a href="mailto:226040339@link.cuhk.edu.cn"><Mail size={17} />226040339@link.cuhk.edu.cn</a>
                <p>© {new Date().getFullYear()} Chenglin Xu · <span lang="zh-CN">徐程林</span></p>
            </div>
        </footer>
    );
}
