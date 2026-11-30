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
                        <p>你好，我是<strong>徐程林</strong>，本科毕业于中国石油大学（华东）智能科学与技术专业，目前就读于香港中文大学（深圳）数据科学学院。我主要关注<strong>Agent 系统、AI 产品和大模型评测</strong>，也持续做<strong>前后端开发</strong>。我希望把模型能力变成真正好用的产品：先理解用户的问题，再确定模型该做什么、系统怎么评估、结果如何被看见。</p>
                        <p>在字节跳动，我参与了 AILA 自动化提示词优化和电商搜索问题聚类。科研上，我以第二作者身份参与 MGAL 长文本评测，也参与了 PaperDraw。个人项目中，我基于 Drawnix 开发 XAI Board，把 AI 生成结果接回可编辑白板，并接入本地后端任务流程。</p>
                        <div className="callout">关注 Agent、AI 产品、模型评测与 Vibe Coding，欢迎交流。</div>
                    </>
                ) : (
                    <>
                        <p>Hello, I'm <strong>Chenglin Xu</strong>. I completed my undergraduate studies in Intelligent Science and Technology at China University of Petroleum (East China) and am now pursuing an M.Sc. in Data Science at The Chinese University of Hong Kong, Shenzhen. I mainly work on <strong>Agent systems, AI products, and LLM evaluation</strong>, alongside <strong>full-stack development</strong>. I want to turn model capabilities into useful products: understand the user's problem, decide what the model should do, and make the results measurable and understandable.</p>
                        <p>At ByteDance, I worked on AILA automated prompt optimization and e-commerce search issue clustering. In research, I am the second author of MGAL and a contributor to PaperDraw. I also developed XAI Board, a Drawnix-based project that brings AI-generated content back into an editable canvas and connects it to a local backend task flow.</p>
                        <div className="callout">I'm interested in Agent systems, AI products, LLM evaluation, and Vibe Coding. Feel free to get in touch.</div>
                    </>
                )}
            </div>
        </section>
    );
}
