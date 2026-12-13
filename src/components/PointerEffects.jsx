import { useEffect } from "react";
import "../css/Pointer.css";

const controls = "a[href], button:enabled, summary, [role=button]";
const textAreas = "p, blockquote, textarea, input, [contenteditable=true], .publication-authors";
const reflective = ".nav-strip, .preferences button, .go-top, .work-filters, .site-footer, .site-footer a, #news-list li, .organization, .publication-card";

export default function PointerEffects() {
    useEffect(() => {
        const enabled = matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
        const events = new AbortController();
        const options = { passive: true, signal: events.signal };
        const layer = document.createElement("div");
        const halo = document.createElement("span");
        layer.className = "cursor-layer";
        layer.setAttribute("aria-hidden", "true");
        halo.className = "cursor-halo";
        halo.hidden = true;
        layer.append(halo);

        // A modal is above the document stacking context, even at a lower z-index.
        function place(effect, event) {
            const host = event.target.closest("dialog[open]") || document.body;
            if (layer.parentNode !== host) host.append(layer);
            effect.style.translate = event.clientX + "px " + event.clientY + "px";
        }

        function hide() {
            halo.hidden = true;
        }

        function follow(event) {
            if (!enabled.matches || event.pointerType !== "mouse" || event.buttons) return hide();
            const surface = event.target.closest(reflective);
            if (surface) {
                const bounds = surface.getBoundingClientRect();
                surface.style.setProperty("--pointer-x", event.clientX - bounds.left + "px");
                surface.style.setProperty("--pointer-y", event.clientY - bounds.top + "px");
            }

            const overControl = event.target.closest(controls);
            if (!overControl && event.target.closest(textAreas)) return hide();
            place(halo, event);
            halo.classList.toggle("on-control", !!overControl);
            halo.hidden = false;
        }

        function ripple(event) {
            if (!enabled.matches || event.pointerType !== "mouse" || event.button !== 0) return;
            function pulse(className) {
                const wave = document.createElement("span");
                wave.className = className;
                place(wave, event);
                layer.append(wave);
            }

            pulse("cursor-wave");
            if (!event.target.closest(controls + ", input, textarea, select, dialog")) {
                pulse("cursor-water");
            }
        }

        function reset() {
            hide();
            layer.replaceChildren(halo);
            layer.remove();
        }

        layer.addEventListener("animationend", event => event.target.remove(), options);
        document.addEventListener("pointermove", follow, options);
        document.addEventListener("pointerdown", ripple, options);
        document.addEventListener("pointercancel", hide, options);
        document.documentElement.addEventListener("pointerleave", hide, options);
        document.addEventListener("scroll", hide, { ...options, capture: true });
        document.addEventListener("keydown", hide, options);
        document.addEventListener("close", reset, { ...options, capture: true });
        window.addEventListener("blur", reset, options);
        enabled.addEventListener("change", reset, options);
        return () => {
            events.abort();
            reset();
        };
    }, []);

    return null;
}
