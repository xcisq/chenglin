import { useLanguage } from "../context/useLanguage";
import "../css/All.css";

const scores = [
    { label: "IELTS", value: "6.5" },
    { label: "CET-6", value: "536" },
];

export default function EnglishProficiency() {
    const { language } = useLanguage();

    return (
        <section className="section" id="english-proficiency">
            <div className="section-heading">
                <h2 className="card-title">{language === "zh" ? "英语能力" : "English proficiency"}</h2>
            </div>
            <div className="language-proficiency" aria-label={language === "zh" ? "英语成绩" : "English test scores"}>
                {scores.map((score) => (
                    <div key={score.label} className="language-score">
                        <span>{score.label}</span>
                        <strong>{score.value}</strong>
                    </div>
                ))}
            </div>
        </section>
    );
}
