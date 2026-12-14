import { ArrowRight } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import "../css/ProjectImage.css";

const workflow = {
    zh: {
        title: "自动化提示词优化",
        accuracy: "帧意图检测准确率",
        stages: ["错误归因", "策略生成", "并行评测", "早停选优"],
        alt: "纸带上的错例经分析后分成多版候选提示词，系统并行评测各版本，选出最优版本并反馈至下一轮。",
    },
    en: {
        title: "Prompt optimization",
        accuracy: "Frame intent detection accuracy",
        stages: ["Error analysis", "Prompt variants", "Parallel tests", "Early stopping"],
        alt: "A paper tape branches into prompt variants after error analysis. The system tests them in parallel and feeds the best version back into the next round.",
    },
};

export default function ProjectImage({ project, preview = false }) {
    const { language } = useLanguage();
    const title = language === "zh" ? project.title : project.titleEn;
    const image = {
        src: project.image,
        width: project.imageWidth,
        height: project.imageHeight,
        fetchPriority: preview ? "low" : "auto",
    };
    if (project.id !== "aila") {
        return <img {...image} alt={preview ? "" : title} />;
    }

    const copy = workflow[language];
    return (
        <span className="aila-plate" aria-hidden={preview || undefined}>
            <span className="aila-heading">
                <span className="aila-name">AILA<small>{copy.title}</small></span>
                <span className="aila-result">
                    <span>65% <ArrowRight role="img" aria-label={language === "zh" ? "提升至" : "to"} /> <b>92%</b></span>
                    <small>{copy.accuracy}</small>
                </span>
            </span>
            <img {...image} alt={preview ? "" : copy.alt} />
            <span className="aila-stages">
                {copy.stages.map(stage => <span key={stage}>{stage}</span>)}
            </span>
        </span>
    );
}
