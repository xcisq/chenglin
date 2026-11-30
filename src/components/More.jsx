import { useLanguage } from "../context/useLanguage";
import "../css/All.css";

export default function More() {
    const { language } = useLanguage();
    const isChinese = language === "zh";

    return (
        <section className="section" id="more">
            <div className="section-heading">
                <h2 className="card-title">{isChinese ? "技术之外" : "Beyond tech"}</h2>
            </div>
            <div className="more">
                {isChinese ? (
                    <>
                        <p>技术之外，我喜欢钢琴和乒乓球。练琴让我保持专注与节奏感，乒乓球则是我放松身心、保持活力的方式。</p>
                        <p>我也喜欢听歌，尤其喜欢林俊杰的作品。音乐是我生活中重要的放松方式。</p>
                    </>
                ) : (
                    <>
                        <p>Outside of technology, I enjoy playing the piano and table tennis. Practicing piano helps me stay focused and develop a sense of rhythm, while table tennis helps me relax and stay active.</p>
                        <p>I also enjoy listening to music, especially songs by JJ Lin. Music is an important way for me to unwind.</p>
                    </>
                )}
            </div>
        </section>
    );
}
