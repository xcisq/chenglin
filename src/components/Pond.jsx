import { useEffect, useRef } from "react";

// A koi is a grid of glyphs. The tail sweeps further than the head as each
// wave travels down the spine. Keep lettering upright as the fish turns.
function makeKoi(seed) {
    const dots = [];
    for (let x = -124; x <= 104; x += 4) {
        for (let y = -60; y <= 60; y += 5) {
            const u = (x + 72) / 176;
            const v = Math.abs(y);
            const noise = Math.sin(x * 172 + y * 31 + seed) * .5 + .5;
            const waist = u >= 0 ? 34 * Math.pow(Math.sin(u * Math.PI), .53) * (.48 + u) : 0;
            const body = u >= 0 && v <= waist + 3;
            const tail = x < -62 && v <= 4 + (-62 - x) * .65 && x > -98 - v * .78;
            const fin = ((x + v * .64 - 54) / 17) ** 2 + ((v - 34) / 20) ** 2 < 1;
            const smallFin = ((x + v * .64 + 17) / 11) ** 2 + ((v - 20) / 11) ** 2 < 1;
            if (!body && !tail && !fin && !smallFin) continue;
            const eye = x === 84 && y === -10;
            const patch = Math.sin(x * .093 + seed) + Math.cos(y * .14 + x * .032) + noise * .6;
            const rich = body && (patch > .78 || (x > 67 && v < 15));
            const letters = rich ? "W8M#%" : body ? "++x=*os" : ".:x+";
            dots.push({
                x, y, char: eye ? "●" : letters[Math.floor(noise * (letters.length - .01))],
                strength: eye ? 3 : rich ? 2 : body ? 1 : 0,
                bend: (1 - u) ** 2,
            });
        }
    }
    return dots;
}

function drawKoi(ctx, fish, colors, t, side, energy) {
    ctx.clearRect(0, 0, 320, 352);
    const angle = (side ? -.75 : .76) + .11 * Math.sin(t * .65);
    const dx = Math.cos(angle), dy = Math.sin(angle);
    const cx = 160 + 14 * Math.sin(t * .55);
    const cy = 174 + 16 * Math.sin(t * .68);
    for (const dot of fish) {
        const sway = dot.bend * (13 + energy * 9) * Math.sin(t * 2.2 + dot.x * .024);
        const offset = dot.y + sway;
        ctx.fillStyle = colors[dot.strength];
        ctx.fillText(dot.char, cx + dx * dot.x - dy * offset, cy + dy * dot.x + dx * offset);
    }
    ctx.strokeStyle = colors[1];
    for (let i = 0; i < 12; i++) {
        const phase = i * 1.56 + t * .36;
        const x = i < 4 ? cx + dx * 123 + i * 7 + 5 * Math.cos(phase) : 18 + i * 77 % 284;
        const y = i < 4 ? cy + dy * 112 - i * 14 + 6 * Math.sin(phase) : i * 103 % 330 + Math.sin(phase) * 9;
        ctx.beginPath();
        ctx.arc(x, y, i % 3 + .8, 0, Math.PI * 2);
        ctx.stroke();
    }
}

export default function Pond({ dark }) {
    const pond = useRef(null);
    useEffect(() => {
        const wide = matchMedia("(min-width: 1100px)");
        const reduced = matchMedia("(prefers-reduced-motion: reduce)");
        const palette = dark
            ? ["#f3c17866", "#f6c57c99", "#ed9a3bc9", "#ffe0b0"]
            : ["#db953779", "#d1852c8c", "#ce690ebd", "#512a12"];
        const fish = Array.from(pond.current.children, (canvas, i) => {
            const ctx = canvas.getContext("2d");
            ctx.setTransform(2, 0, 0, 2, 0, 0);
            ctx.font = "7px monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            return { canvas, ctx, points: makeKoi(2 * i), speed: 0, time: 2.3 * i };
        });
        let frame;
        let last = 0;
        const swim = now => {
            if (now - last >= 40 || last === 0) {
                const dt = Math.min(.08, (now - last) / 1000);
                last = now;
                fish.forEach((koi, i) => {
                    koi.time += dt * (.85 + koi.speed);
                    koi.speed *= .94;
                    drawKoi(koi.ctx, koi.points, palette, koi.time, i, koi.speed);
                });
            }
            if (!reduced.matches) frame = requestAnimationFrame(swim);
        };
        const start = () => {
            cancelAnimationFrame(frame);
            if (!wide.matches || document.hidden) return;
            last = 0;
            swim(performance.now());
        };
        const react = event => {
            if (reduced.matches || !wide.matches) return;
            const koi = fish[event.clientX > innerWidth / 2 ? 1 : 0];
            const box = koi.canvas.getBoundingClientRect();
            if (event.clientX > box.left && event.clientX < box.right &&
                event.clientY > box.top && event.clientY < box.bottom) koi.speed = 1.45;
        };
        wide.addEventListener("change", start);
        reduced.addEventListener("change", start);
        document.addEventListener("visibilitychange", start);
        window.addEventListener("pointermove", react);
        start();
        return () => {
            cancelAnimationFrame(frame);
            wide.removeEventListener("change", start);
            reduced.removeEventListener("change", start);
            document.removeEventListener("visibilitychange", start);
            window.removeEventListener("pointermove", react);
        };
    }, [dark]);

    return (
        <div ref={pond} className="pond" aria-hidden="true">
            <canvas width="640" height="704" />
            <canvas width="640" height="704" />
        </div>
    );
}
