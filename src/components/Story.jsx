import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw, X } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import Dialog from "./Dialog";
import profile from "../assets/profile-lifestyle.webp";
import { publications } from "../data/publications";
import "../css/Story.css";

const slides = [
    {
        image: profile,
        zh: ["你好，我是徐程林", "在青岛读完智能科学与技术本科后，我来到深圳，在香港中文大学（深圳）攻读数据科学硕士。"],
        en: ["Hi, I’m Chenglin", "After studying intelligent science and technology in Qingdao, I moved to Shenzhen for my master’s in Data Science at CUHK-Shenzhen."],
    },
    {
        project: "mgal",
        zh: ["模型读懂了长文吗？", "在 MGAL 中，我和合作者用六种语言的联合国文档测试大模型。我负责词级评测，研究模型能否在长文中找到准确的词。"],
        en: ["Can models read long texts?", "For MGAL we tested language models on UN documents in six languages. I led the word-level evaluation to check whether models could locate precise words in long texts."],
    },
    {
        project: "aila",
        zh: ["从错例改进提示词", "在字节跳动，我设计并实现了 AILA。它分析模型犯过的错，并行比较不同提示词。抖音电商帧意图检测的准确率从 65% 提升至 92%。"],
        en: ["Learning from errors", "At ByteDance, I built AILA to analyze errors and compare prompts in parallel. Accuracy on a Douyin e-commerce intent detection task rose from 65% to 92%."],
    },
    {
        project: "free-ai-draw",
        zh: ["让 AI 画的图也能改", "从 PaperDraw 到 XAI Board，我一直在想怎样让人接着 AI 的草稿画下去。如果你也对 AI 产品和交互设计感兴趣，欢迎给我写信。"],
        en: ["A diagram you can edit", "From PaperDraw to XAI Board, I’ve worked on helping people refine an AI draft by hand. If you also think about AI products and interaction design, I’d love to hear from you."],
    },
];

const duration = 8000;
const total = duration * slides.length;

export default function Story({ onClose }) {
    const { language } = useLanguage();
    const zh = language === "zh";
    const [paused, setPaused] = useState(false);
    const [elapsed, setElapsed] = useState(0);
    const ended = elapsed >= total;
    const index = Math.min(slides.length - 1, Math.floor(elapsed / duration));
    const slide = slides[index];
    const project = publications.find(item => item.id === slide.project);
    const image = project ? (!zh && project.imageEn) || project.image : slide.image;

    useEffect(() => {
        if (paused || ended) return;
        const timer = setInterval(() => {
            if (!document.hidden) setElapsed(time => Math.min(total, time + 100));
        }, 100);
        return () => clearInterval(timer);
    }, [paused, ended]);

    function toggle() {
        if (ended) {
            setElapsed(0);
            setPaused(false);
        } else {
            setPaused(!paused);
        }
    }
    function move(step) {
        const target = index + step;
        if (target >= 0 && target < slides.length) setElapsed(target * duration);
    }
    function navigate(event) {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
    }

    return (
        <Dialog className="story" titleId="story-title" onClose={onClose} onKeyDown={navigate}>
            <article>
                <div className="story-head">
                    <span>Chenglin Xu &nbsp; / &nbsp; 0{index + 1} &nbsp;·&nbsp; 0{slides.length}</span>
                    <button onClick={onClose} aria-label={zh ? "关闭介绍" : "Close introduction"}><X size={20} /></button>
                </div>
                <div className={index === 0 ? "story-frame portrait" : "story-frame"}>
                    <img src={image} alt={project ? (zh ? project.title : project.titleEn) : "Chenglin Xu"} />
                </div>
                <div className="story-text" aria-live="polite">
                    <h2 id="story-title">{slide[language][0]}</h2>
                    <p>{slide[language][1]}</p>
                    {index === slides.length - 1 && <a href="mailto:226040339@link.cuhk.edu.cn">226040339@link.cuhk.edu.cn ↗</a>}
                </div>
                <div className="story-progress">
                    {slides.map((s, i) => (
                        <button key={s.en[0]} aria-label={s[language][0]} onClick={() => setElapsed(i * duration)}>
                            <span style={{ transform: "scaleX(" + Math.min(1, Math.max(0, elapsed / duration - i)) + ")" }} />
                        </button>
                    ))}
                </div>
                <div className="story-controls">
                    <button onClick={() => move(-1)} disabled={index === 0} aria-label={zh ? "上一页" : "Previous"}><ArrowLeft size={20} /></button>
                    <button onClick={toggle} aria-label={ended ? (zh ? "重播" : "Replay") : paused ? (zh ? "继续" : "Resume") : (zh ? "暂停" : "Pause")}>
                        {ended ? <RotateCcw size={18} /> : paused ? <Play size={18} /> : <Pause size={18} />}
                    </button>
                    <button onClick={() => move(1)} disabled={index === slides.length - 1} aria-label={zh ? "下一页" : "Next"}><ArrowRight size={20} /></button>
                </div>
            </article>
        </Dialog>
    );
}
