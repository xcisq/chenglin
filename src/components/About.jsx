import { useLanguage } from "../context/useLanguage";
import "../css/All.css";

export default function About() {
    const { language } = useLanguage();
    const isChinese = language === "zh";

    return (
        <section className="about section" id="about">
            <div className="section-heading">
                <h2 className="card-title">{isChinese ? "关于我" : "About me"}</h2>
            </div>
            <div className="intro-text">
                {isChinese ? (
                    <>
                        <p>你好，我是<strong>徐程林</strong>，目前就读于香港中文大学（深圳）数据科学学院。我主要关注<strong>Agent 系统、AI 产品与大模型评测</strong>，也持续打磨<strong>前后端工程与交互设计</strong>。</p>
                        <p>我习惯从真实问题出发，把模型能力做成真正好用的产品：先界定清楚用户场景，再设计可控的交互流程、可量化的评测闭环，让结果既可靠又直观可编辑。</p>
                        <div className="callout">关注 Agent、AI 产品、模型评测与 Vibe Coding，欢迎交流。</div>
                    </>
                ) : (
                    <>
                        <p>Hello, I'm <strong>Chenglin Xu</strong>, an M.Sc. student in Data Science at The Chinese University of Hong Kong, Shenzhen. I focus on <strong>Agent systems, AI products, and LLM evaluation</strong>, paired with <strong>full-stack engineering and UI craft</strong>.</p>
                        <p>I like turning model capabilities into products that feel effortless to use: start from the real workflow bottleneck, design clear human-in-the-loop interactions, and back every iteration with measurable evaluation.</p>
                        <div className="callout">Interested in Agent systems, AI products, LLM evaluation, and Vibe Coding. Feel free to reach out.</div>
                    </>
                )}
            </div>
        </section>
    );
}
