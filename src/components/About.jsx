import { useLanguage } from "../context/useLanguage";
import cuhk from "../assets/logo/cuhk-shenzhen-logo.webp";
import bytedance from "../assets/logo/ByteDance.png";

export default function About() {
    const { language } = useLanguage();
    const zh = language === "zh";
    const school = (
        <a href="#education"><img src={cuhk} className="school-mark" alt="" />{zh ? "香港中文大学（深圳）" : "The Chinese University of Hong Kong, Shenzhen"}</a>
    );
    const company = (
        <a href="#internship"><img src={bytedance} alt="" />{zh ? "字节跳动" : "ByteDance"}</a>
    );

    return (
        <div className="intro-text">
            {zh ? (
                <>
                    <p>你好，我是徐程林，正在{school}攻读数据科学硕士学位，曾在{company} DMC 团队担任大模型应用实习生。</p>
                    <p>我关注<strong>智能体（Agent）</strong>、<strong>大模型评测</strong>和<strong> AI 产品设计</strong>。在 <a href="#mgal">MGAL</a> 中，我研究大模型能否读懂多种语言的长文档。在 <a href="#paperdraw">PaperDraw</a> 中，我让自动生成的科研图更容易排版和编辑。</p>
                    <p>我也喜欢全栈开发和交互设计。在我做的智能白板 <a href="#free-ai-draw">XAI Board</a> 里，你可以直接拖动 AI 生成的图形，修改文字或重新连线。</p>
                </>
            ) : (
                <>
                    <p>Hi, I’m Chenglin, a master’s student in Data Science at {school}. I previously interned with the DMC team at {company}.</p>
                    <p>I work on <strong>AI agents, LLM evaluation, and AI products</strong>. In <a href="#mgal">MGAL</a>, I studied how models read long documents across languages. For <a href="#paperdraw">PaperDraw</a>, I worked on the layout and editing of scientific diagrams.</p>
                    <p>I also build tools from backend to interface. With <a href="#free-ai-draw">XAI Board</a>, you can move, relabel, and reconnect each shape in an AI-generated diagram.</p>
                </>
            )}
        </div>
    );
}
