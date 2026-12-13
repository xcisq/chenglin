import { Languages } from "lucide-react";
import { useLanguage } from "../context/useLanguage";

export default function EnglishProficiency() {
    const { language } = useLanguage();
    return (
        <div id="english-proficiency">
            <Languages size={17} aria-hidden="true" />
            <span>{language === "zh" ? "英语能力" : "English proficiency"}</span>
            <span>IELTS Academic <strong>6.5 / 9.0</strong></span>
            <span>CET-6 <strong>536</strong></span>
        </div>
    );
}
