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
                    <p>你好，我是徐程林！我在{school}读数据科学硕士。此前，我在{company} DMC 团队实习，做大模型应用。</p>
                    <p>我对<strong>智能体</strong>和<strong>大模型评测</strong>很感兴趣。做 <a href="#mgal">MGAL</a> 时，我们想知道，同一篇长文换种语言，模型还能找到指定的那个词吗？我也喜欢做 <strong>AI 产品</strong>。在 <a href="#paperdraw">PaperDraw</a> 和 <a href="#free-ai-draw">XAI Board</a> 里，你可以接着 AI 的草稿往下画。</p>
                    <p>写这个主页时，{codex} 帮了我不少忙。平时遇到问题，我也常找 {gemini}、{deepseek} 和 {claude} 商量。（Claude 单方面终止了合作，通知方式是封号。）</p>
                </>
            ) : (
                <>
                    <p>Hi, I’m Chenglin! I’m a master’s student in Data Science at {school}. I previously interned with the DMC team at {company}, working on LLM applications.</p>
                    <p>I’m interested in <strong>AI agents</strong> and <strong>LLM evaluation</strong>. For <a href="#mgal">MGAL</a>, I tested how well models can find a specific word in six language versions of the same document. I also like building <strong>AI tools</strong>. <a href="#paperdraw">PaperDraw</a> and <a href="#free-ai-draw">XAI Board</a> let you edit the diagrams a model draws.</p>
                    <p>I built this site with help from {codex}. I also bounce ideas off {gemini}, {deepseek} and {claude} pretty much every day. (Claude and I are on a break. It broke the news by banning my account.)</p>
                </>
            )}
        </div>
    );
}
