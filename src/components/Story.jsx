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
        zh: ["你好，我是徐程林！", "我在青岛读了四年本科，学的是智能科学与技术。毕业后，我来到香港中文大学（深圳）读数据科学硕士。"],
        en: ["Hi, I’m Chenglin!", "I spent four years in Qingdao studying Intelligent Science and Technology. Now I’m in Shenzhen, working on my master’s in Data Science at CUHK-Shenzhen."],
    },
    {
        project: "mgal",
        zh: ["能找到那个词吗？", "我们用联合国文件的六种语言版本来测试大模型。在 MGAL 里，我负责词级评测，看模型能不能在长文里准确找到指定的词。"],
        en: ["Can you find that word?", "For MGAL, we tested models on UN documents in six languages. I designed the tests that ask a model to find a specific word in a long document."],
    },
    {
        project: "aila",
        zh: ["模型又答错了，改哪里？", "在字节跳动，我做了一个叫 AILA 的工具。它从模型答错的例子里找原因，试着改写提示词，再把几个版本放到一起比较。"],
        en: ["Where did the model go wrong?", "At ByteDance, I built AILA. It looks at the examples a model gets wrong, rewrites the prompt and tests several versions side by side."],
    },
    {
        project: "free-ai-draw",
        zh: ["接下来，轮到你画了", "做 PaperDraw 和 XAI Board 时，我想让人能接着 AI 的草稿画下去。如果你也在做 AI 工具，或者有一张特别难画的图，欢迎写信聊聊！"],
        en: ["After the first draft", "With PaperDraw and XAI Board, I wanted people to be able to pick up where the AI left off. Building an AI tool or stuck on a tricky diagram? I’d love to hear from you!"],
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
