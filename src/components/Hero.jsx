import { useEffect, useRef, useState } from "react";
import { BookOpen, Check, Copy, FileDown, Github, Mail, Play } from "lucide-react";
import profile from "../assets/profile-lifestyle.webp";
import { useLanguage } from "../context/useLanguage";
import About from "./About";
import Story from "./Story";
import "../css/Hero.css";

const email = "226040339@link.cuhk.edu.cn";
const links = [
    { icon: Mail, zh: "发邮件", en: "Email", url: "mailto:" + email },
    { icon: FileDown, zh: "下载简历", en: "Download CV", url: import.meta.env.BASE_URL + "chenglin-xu-cv.pdf", download: "Chenglin_Xu_CV.pdf" },
    { icon: Github, zh: "GitHub", en: "GitHub", url: "https://github.com/xcisq" },
    { icon: BookOpen, zh: "arXiv", en: "arXiv", url: "https://arxiv.org/abs/2608.20853" },
];

function CopyButton({ label, value }) {
    const { language } = useLanguage();
    const zh = language === "zh";
    const [feedback, setFeedback] = useState(null);
    const timer = useRef();
    useEffect(() => () => clearTimeout(timer.current), []);

    async function copy() {
        const trigger = document.activeElement;
        try {
            await navigator.clipboard.writeText(value);
            setFeedback(true);
        } catch {
            const input = document.createElement("textarea");
            input.value = value;
            input.style.position = "fixed";
            document.body.appendChild(input);
            input.select();
            try {
                setFeedback(document.execCommand("copy"));
            } catch {
                setFeedback(false);
            } finally {
                input.remove();
                trigger?.focus({ preventScroll: true });
            }
        }
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setFeedback(null), 2000);
    }

    const message = feedback ? (zh ? "已复制" : "Copied") : (zh ? "请手动复制" : "Select and copy");
    return (
        <button className="copy-button" type="button" onClick={copy} aria-label={label} title={label}>
            {feedback
                ? <Check size={16} /> : <Copy size={15} />}
            <span className="copy-message" role="status">{feedback !== null && message}</span>
        </button>
    );
}

export default function Hero() {
    const { language } = useLanguage();
    const zh = language === "zh";
    const [playing, setPlaying] = useState(false);

    return (
        <section id="about" className="profile" aria-labelledby="profile-name">
            <h1 id="profile-name">
                <span lang="en">Chenglin Xu</span>
                <span lang="zh-CN">徐程林</span>
                <CopyButton label={zh ? "复制姓名" : "Copy name"} value={zh ? "徐程林" : "Chenglin Xu"} />
            </h1>
            <div className="profile-photo">
                <figure>
                    <img src={profile} width="960" height="1200" fetchPriority="high"
                        alt={zh ? "林荫道旁的徐程林" : "Chenglin Xu on a tree-lined avenue"} />
                    <div className="quick-links" role="group" aria-label={zh ? "联系方式与简历" : "Contact and CV"}>
                        {links.map(link => (
                            <a key={link.en} href={link.url} download={link.download} aria-label={link[language]}
                                target={link.url.startsWith("https") ? "_blank" : undefined} rel="noopener noreferrer">
                                <link.icon size={19} strokeWidth={1.8} />
                                {link.download && <span>{zh ? "简历" : "CV"}</span>}
                                <span className="tooltip" aria-hidden="true">{link[language]}</span>
                            </a>
                        ))}
                    </div>
                </figure>
                <div className="email">
                    <a href={"mailto:" + email}>{email}</a>
                    <CopyButton label={zh ? "复制邮箱" : "Copy email"} value={email} />
                </div>
            </div>
            <About />
            <button className="meet" type="button" onClick={() => setPlaying(true)} aria-haspopup="dialog" title={zh ? "32 秒图文介绍" : "32-second introduction"}>
                <span><Play size={13} fill="currentColor" /></span>
                {zh ? "认识我" : "Meet me"}
                <span className="wave" aria-hidden="true">
                    {[3,7,13,8,16,10,5,9,16,20,9,6,12,7,4,10,16,9,5,7,3].map((height, i) => (
                        <i key={i} style={{height, animationDelay: -i * 65 + "ms"}} />
                    ))}
                </span>
                <time dateTime="PT32S">0:32</time>
            </button>
            {playing && <Story onClose={() => setPlaying(false)} />}
        </section>
    );
}
