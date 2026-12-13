import { useEffect, useRef, useState } from "react";
import { Send, Snowflake } from "lucide-react";
import "../css/Footer.css";

const updated = "2026-12-13";
const updateDate = locale => new Date(updated).toLocaleDateString(locale, { dateStyle: "long", timeZone: "UTC" });

function Snow() {
    const canvas = useRef(null);
    useEffect(() => {
        const element = canvas.current;
        const ctx = element.getContext("2d");
        const reduced = matchMedia("(prefers-reduced-motion: reduce)");
        let width, height, flakes, frame, visible = false;
        function draw(time = 0) {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = "white";
            for (const { x, y, size, speed, phase } of flakes) {
                const t = time / 1000;
                const drift = 16 * Math.sin(phase + t * .65) + t * speed * .23;
                const left = (x + drift + width) % (width + 12) - 6;
                const top = (y + t * speed) % (height + 12) - 6;
                ctx.globalAlpha = .32 + size * .16;
                ctx.beginPath();
                ctx.arc(left, top, size, 0, Math.PI * 2);
                ctx.fill();
            }
            if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
        }
        function resize() {
            const ratio = Math.min(devicePixelRatio, 2);
            width = element.clientWidth;
            height = element.clientHeight;
            element.width = width * ratio;
            element.height = height * ratio;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            flakes = Array.from({ length: Math.min(360, Math.ceil(width * height / 2600)) }, () => {
                const size = .6 + Math.random() ** 2 * 1.9;
                return { x: Math.random() * width, y: Math.random() * height, size,
                    speed: 18 + size * 24, phase: Math.random() * 2 * Math.PI };
            });
            restart();
        }
        function restart() {
            cancelAnimationFrame(frame);
            if (visible && flakes) draw(reduced.matches ? 0 : performance.now());
        }
        const size = new ResizeObserver(resize);
        const visibility = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            restart();
        });
        size.observe(element);
        visibility.observe(element);
        reduced.addEventListener("change", restart);
        return () => {
            cancelAnimationFrame(frame);
            size.disconnect();
            visibility.disconnect();
            reduced.removeEventListener("change", restart);
        };
    }, []);
    return <canvas aria-hidden="true" className="summit-snow" ref={canvas} />;
}

export default function Footer() {
    const [snow, setSnow] = useState(false);
    return (
        <footer className="site-footer" id="contact">
            <img src={import.meta.env.BASE_URL + "violet-summit.webp"} fetchPriority="low" alt="" width="2079" height="756" />
            {snow && <Snow />}
            <div className="summit-copy">
                <h2><span lang="en">Keep Exploring</span><span lang="zh-CN">继续探索</span></h2>
                <p className="summit-note">
                    <span lang="en">Some questions are best answered by building things.</span>
                    <span lang="zh-CN">有些问题，动手做了才知道答案。</span>
                </p>
                <div className="summit-actions">
                    <a className="summit-action" href="mailto:226040339@link.cuhk.edu.cn" title="226040339@link.cuhk.edu.cn">
                        <Send size={16} aria-hidden="true" />
                        <span lang="en">Get in Touch</span><span lang="zh-CN">联系我</span>
                    </a>
                    <button className="summit-action" type="button" aria-pressed={snow} onClick={() => setSnow(!snow)}>
                        <Snowflake size={18} aria-hidden="true" />
                        <span lang="en">{snow ? "Stop Snow" : "Let It Snow"}</span>
                        <span lang="zh-CN">{snow ? "停雪" : "下场雪吧"}</span>
                    </button>
                </div>
                <div className="summit-signature">
                    <p><span lang="en">Chenglin Xu</span> <span aria-hidden="true"> | </span> <span lang="zh-CN">徐程林</span></p>
                    <time dateTime={updated} lang="en">Last updated on {updateDate("en-US")}</time>
                    <time dateTime={updated} lang="zh-CN">最后更新于 {updateDate("zh-CN")}</time>
                </div>
            </div>
        </footer>
    );
}
