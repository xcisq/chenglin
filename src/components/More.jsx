import { useEffect, useRef } from "react";
import { useLanguage } from "../context/useLanguage";

const notes = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B", "C"];

function Piano({ zh }) {
    const audio = useRef();
    useEffect(() => () => { audio.current?.close(); }, []);

    async function play(index) {
        const context = audio.current ??= new AudioContext();
        if (context.state === "suspended") await context.resume();
        const now = context.currentTime;
        const frequency = 261.626 * 2 ** (index / 12);
        const gain = context.createGain();
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(.08, now + .012);
        gain.gain.exponentialRampToValueAtTime(.0001, now + 1.45);
        gain.connect(context.destination);
        for (const harmonic of [1, 2, 3]) {
            const voice = context.createOscillator();
            const level = context.createGain();
            voice.frequency.value = frequency * harmonic;
            level.gain.value = 1 / harmonic ** 2;
            voice.connect(level).connect(gain);
            voice.start(now);
            voice.stop(now + 1.5);
        }
    }

    return (
        <div className="piano" role="group" aria-label={zh ? "试弹钢琴" : "Play the piano"}>
            {notes.map((note, i) => (
                <button key={i} className={note.endsWith("♯") ? "sharp" : "natural"}
                    aria-label={note + (i === 12 ? 5 : 4)} onClick={() => play(i)} />
            ))}
        </div>
    );
}

export default function More() {
    const { language } = useLanguage();
    const zh = language === "zh";
    return (
        <section className="section more" id="more">
            <div>
                <div className="section-heading">
                    <h2>{zh ? "写代码之外" : "Off the clock"}</h2>
                </div>
                <p>{zh ? "我喜欢弹钢琴、打乒乓球，也常听林俊杰的歌。这里刚好有一个八度，你能弹出哪首歌的前奏？" : "I play the piano and table tennis, and I’m a fan of JJ Lin. You’ve got one octave here. What song can you play with it?"}</p>
            </div>
            <Piano zh={zh} />
        </section>
    );
}
