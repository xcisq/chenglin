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
        zh: ["教育背景", "我本科毕业于中国石油大学（华东）智能科学与技术专业，现于香港中文大学（深圳）攻读数据科学硕士学位。"],
        en: ["Education", "I studied Intelligent Science and Technology at China University of Petroleum (East China) and am pursuing an M.Sc. in Data Science at CUHK-Shenzhen."],
    },
    {
        project: "mgal",
        zh: ["多语言长文本评测", "MGAL 基于联合国六种官方语言的报告，评测模型在不同文本粒度和信息位置上的表现。我负责词级评测的设计与实现。"],
        en: ["Multilingual evaluation", "MGAL evaluates long-context models across six languages and four levels of text granularity. I designed and implemented the word-level tests."],
    },
    {
        project: "aila",
        zh: ["自动化提示词优化", "在字节跳动实习期间，我主导开发了 AILA。该系统通过错误分析和多版本并行评测，将抖音电商帧意图检测准确率从 65% 提升至 92%。"],
        en: ["Prompt optimization", "At ByteDance, I led development of AILA. It improved frame intent detection accuracy on Douyin E-commerce from 65% to 92% through automated prompt optimization."],
    },
    {
        project: "free-ai-draw",
        zh: ["科研可视化与交互设计", "我为 PaperDraw 设计了图布局与连线优化算法，并独立开发了智能白板 XAI Board。欢迎就科研可视化和人机交互开展交流与合作。"],
        en: ["Interactive visualization", "I designed layout and edge-routing algorithms for PaperDraw and built XAI Board. I welcome collaborations in scientific visualization and human-computer interaction."],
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
