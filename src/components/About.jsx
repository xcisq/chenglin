import { useLanguage } from "../context/useLanguage";
import cuhk from "../assets/logo/cuhk-shenzhen-logo.webp";
import bytedance from "../assets/logo/ByteDance.png";

function ToolLink({ name, href, former = false }) {
    return (
        <a className="tool-link" href={href} target="_blank" rel="noopener noreferrer">
            <img src={import.meta.env.BASE_URL + "lobe-icons/" + name.toLowerCase() + "-color.svg"} alt="" width="18" height="18" />
            {former ? <s>{name}</s> : name}
        </a>
    );
}

export default function About() {
    const { language } = useLanguage();
    const zh = language === "zh";
    const school = (
        <a href="#education"><img src={cuhk} className="school-mark" alt="" />{zh ? "香港中文大学（深圳）" : "The Chinese University of Hong Kong, Shenzhen"}</a>
    );
    const company = (
        <a href="#internship"><img src={bytedance} alt="" />{zh ? "字节跳动" : "ByteDance"}</a>
    );
    const codex = <ToolLink name="Codex" href="https://openai.com/codex/" />;
    const gemini = <ToolLink name="Gemini" href="https://gemini.google.com/" />;
    const deepseek = <ToolLink name="DeepSeek" href="https://chat.deepseek.com/" />;
    const claude = <ToolLink name="Claude" href="https://claude.ai/" former />;

    return (
        <div className="intro-text">
            {zh ? (
                <>
                    <p>我是徐程林，现于{school}攻读数据科学硕士学位。此前，我在{company} DMC 团队担任大模型应用实习生。</p>
                    <p>我的研究兴趣包括<strong>智能体系统</strong>、<strong>大语言模型评测</strong>与<strong>科研可视化</strong>。我负责多语言长文本基准 <a href="#mgal">MGAL</a> 的词级评测，设计了 <a href="#paperdraw">PaperDraw</a> 的图布局与连线优化算法，并基于 Drawnix 开发了智能绘图工作台 <a href="#free-ai-draw">XAI Board</a>。</p>
                    <p>写这个主页时，{codex} 帮了我不少忙。平时遇到问题，我也常找 {gemini}、{deepseek} 和 {claude} 商量。（Claude 单方面终止了合作，通知方式是封号。）</p>
                </>
            ) : (
                <>
                    <p>I am pursuing an M.Sc. in Data Science at {school}. Previously, I worked on large language model applications as an intern on the DMC team at {company}.</p>
                    <p>My research interests include <strong>AI agents</strong>, <strong>LLM evaluation</strong> and <strong>scientific visualization</strong>. I designed the word-level evaluation for <a href="#mgal">MGAL</a>, a multilingual long-context benchmark, and developed layout and edge-routing algorithms for <a href="#paperdraw">PaperDraw</a>. I also developed <a href="#free-ai-draw">XAI Board</a>, a Drawnix-based editor for AI-generated diagrams.</p>
                    <p>I built this site with help from {codex}. I also bounce ideas off {gemini}, {deepseek} and {claude} pretty much every day. (Claude and I are on a break. It broke the news by banning my account.)</p>
                </>
            )}
        </div>
    );
}
