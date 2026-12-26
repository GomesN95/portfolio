"use client";

import { useEffect, useRef } from "react";
import styles from "./page.module.scss";

const ridges = ["#ebab81", "#d98164", "#ab6058", "#705059", "#3a5054", "#143d42", "#092c31"];

// Stable terrain across renders. Only the layer transforms change on scroll.
function draw(layers: HTMLCanvasElement[]) {
  let seed = 12;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const contexts = layers.map(layer => layer.getContext("2d"));
  ridges.forEach((color, i) => {
    const ctx = contexts[i < 3 ? 0 : i < 5 ? 1 : 2];
    if (!ctx) return;
    ctx.fillStyle = color;
    let jitter = 0;
    for (let x = 0; x < 1200; x++) {
      jitter = jitter * .973 + (random() - .5) * 5;
      const valley = 150 * Math.pow(Math.abs(x - 600) / 600, 1.4);
      const y = 475 + i * 42 - valley + Math.sin(x * .012 + i * 2) * 28 + Math.sin(x * .031 + i) * 8 + jitter;
      ctx.fillRect(x, Math.min(750, y), 1, 760);
      if (i <= 3 || random() >= .32) continue;
      const height = (i - 3) ** 2 * random() * 14 + 6;
      for (let tier = 0; tier < 5; tier++) {
        const top = y - height + tier * height * .18;
        const width = height * (.035 + tier * .022);
        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x - width, top + height * .36);
        ctx.lineTo(x + width, top + height * .36);
        ctx.fill();
      }
    }
  });
  const grain = contexts[3];
  if (!grain) return;
  const pixels = grain.createImageData(1200, 760);
  for (let i = 0; i < pixels.data.length; i += 4) {
    pixels.data[i + 3] = random() * 16;
  }
  grain.putImageData(pixels, 0, 0);
}

export function Landscape() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const scene = ref.current!;
    const layers = Array.from(scene.querySelectorAll("canvas"));
    draw(layers);
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    function update() {
      const offset = motion.matches ? Math.min(window.scrollY, scene.clientHeight) : 0;
      scene.style.setProperty("--scroll", offset + "px");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    motion.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      motion.removeEventListener("change", update);
    };
  }, []);
  return (
    <div ref={ref} data-landscape className={styles.scene} aria-hidden="true">
      <div className={styles.orbit} />
      {["far", "middle", "near"].map(layer =>
        <canvas key={layer} width="1200" height="760" className={styles[layer]} />
      )}
      <canvas className={styles.grain} width="1200" height="760" />
    </div>
  );
}
