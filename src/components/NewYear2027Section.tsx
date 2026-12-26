"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { COPY, type Language } from "@/lib/i18n";

interface NewYear2027SectionProps {
  lang: Language;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

interface FireworkSpark {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  tipColor?: string;
  twinkle: boolean;
  drag: number;
  gravity: number;
}

interface BurstFlash {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

const TARGET_2027_MS = new Date(2027, 0, 1, 0, 0, 0).getTime();

// Deterministic twinkling stars across the charcoal night sky (Warm Ivory & Warm Gold)
const NIGHT_STARS = Array.from({ length: 52 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 98 + 1}%`,
  top: `${(i * 29 + 5) % 92 + 3}%`,
  size: i % 7 === 0 ? 11 : i % 3 === 0 ? 3 : 2,
  isSparkle: i % 7 === 0,
  color: i % 3 === 0 ? "#F5CF7B" : "#FFF9EC",
  delay: `${((i * 0.43) % 4.2).toFixed(2)}s`,
  duration: `${(2.2 + (i % 5) * 0.65).toFixed(2)}s`
}));

// Strict palette distribution: 60% Warm Gold, 25% Christmas Red, 15% Warm Ivory
const WARM_GOLD_SHADES = ["#E6B85C", "#F5CF7B", "#C49A52", "#FFD98A"];
const CHRISTMAS_RED_SHADES = ["#E0313F", "#C82333", "#FF4B5C", "#A83B3B"];
const WARM_IVORY_SHADES = ["#FFF9EC", "#F5F2EA", "#FFFDF7"];

function pickWeightedColor(): { color: string; group: "gold" | "red" | "ivory" } {
  const r = Math.random();
  if (r < 0.6) {
    return {
      color: WARM_GOLD_SHADES[Math.floor(Math.random() * WARM_GOLD_SHADES.length)],
      group: "gold"
    };
  }
  if (r < 0.85) {
    return {
      color: CHRISTMAS_RED_SHADES[Math.floor(Math.random() * CHRISTMAS_RED_SHADES.length)],
      group: "red"
    };
  }
  return {
    color: WARM_IVORY_SHADES[Math.floor(Math.random() * WARM_IVORY_SHADES.length)],
    group: "ivory"
  };
}

function getTimeLeft(): TimeLeft {
  const diff = TARGET_2027_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: false };
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function NewYear2027Section({ lang }: NewYear2027SectionProps) {
  const [countdown, setCountdown] = useState<TimeLeft | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const sparksRef = useRef<FireworkSpark[]>([]);
  const flashesRef = useRef<BurstFlash[]>([]);
  const reducedMotionRef = useRef(false);
  const t = COPY[lang];

  const spawnBurst = useCallback((cx?: number, cy?: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.width;
    const height = canvas.height;
    const originX = cx ?? width * (0.12 + Math.random() * 0.76);
    const originY = cy ?? height * (0.12 + Math.random() * 0.48);

    const primary = pickWeightedColor();
    const isWillow = primary.group === "gold" && Math.random() < 0.4;
    const count = isWillow ? 52 : 44;

    // Warm atmospheric bloom flash at explosion center
    flashesRef.current.push({
      x: originX,
      y: originY,
      radius: 12,
      maxRadius: isWillow ? 110 : 130,
      alpha: 0.34,
      color: primary.group === "red" ? "rgba(224, 49, 63, 0.55)" : "rgba(230, 184, 92, 0.5)"
    });

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
      const ringLayer = i % 3 === 0 ? 0.55 : 1;
      const speed = (isWillow ? 1.8 + Math.random() * 3.0 : 2.4 + Math.random() * 3.8) * ringLayer;

      // Each individual spark respects the 60% Warm Gold / 25% Christmas Red / 15% Warm Ivory balance
      const picked = Math.random() < 0.45 ? primary : pickWeightedColor();

      sparksRef.current.push({
        x: originX,
        y: originY,
        prevX: originX,
        prevY: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: isWillow ? 0.0085 + Math.random() * 0.007 : 0.011 + Math.random() * 0.009,
        size: picked.group === "ivory" ? 1.6 + Math.random() * 1.4 : 1.8 + Math.random() * 1.8,
        color: picked.color,
        tipColor: picked.group === "gold" && Math.random() < 0.35 ? "#E0313F" : undefined,
        twinkle: isWillow || Math.random() < 0.35,
        drag: isWillow ? 0.968 : 0.976,
        gravity: isWillow ? 0.042 : 0.03
      });
    }
  }, []);

  useEffect(() => {
    setCountdown(getTimeLeft());
    const id = window.setInterval(() => setCountdown(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = media.matches;
    if (media.matches) return;

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = section.clientWidth;
      canvas.height = section.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.08 }
    );
    observer.observe(section);

    let rafId = 0;
    let lastBurstAt = 0;

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!visible) return;

      // Soft trail fade revealing the charcoal night sky behind the canvas
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = "lighter";

      if (now - lastBurstAt > 1250) {
        spawnBurst();
        if (Math.random() < 0.45) {
          spawnBurst();
        }
        lastBurstAt = now;
      }

      // Draw atmospheric burst glow flashes
      const flashes = flashesRef.current;
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.radius += (f.maxRadius - f.radius) * 0.12;
        f.alpha *= 0.9;
        if (f.alpha <= 0.01) {
          flashes.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
        grad.addColorStop(0, f.color);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw streaking chrysanthemum & willow sparks
      const sparks = sparksRef.current;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.prevX = p.x;
        p.prevY = p.y;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle ? 0.65 + Math.random() * 0.35 : 1;
        const drawAlpha = Math.max(0, Math.min(1, p.alpha * flicker));

        // Glowing streak trail
        ctx.beginPath();
        ctx.moveTo(p.prevX, p.prevY);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.lineCap = "round";
        ctx.globalAlpha = drawAlpha;
        ctx.stroke();

        // Bright glowing spark tip
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.72, 0, Math.PI * 2);
        ctx.fillStyle = p.tipColor ?? "#FFF9EC";
        ctx.globalAlpha = drawAlpha * 0.95;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, [spawnBurst]);

  function handleLaunchFireworks() {
    if (reducedMotionRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    spawnBurst(canvas.width * 0.22, canvas.height * 0.26);
    spawnBurst(canvas.width * 0.5, canvas.height * 0.18);
    spawnBurst(canvas.width * 0.78, canvas.height * 0.28);
    window.setTimeout(() => {
      spawnBurst(canvas.width * 0.36, canvas.height * 0.36);
      spawnBurst(canvas.width * 0.66, canvas.height * 0.34);
    }, 260);
  }

  const tiles = [
    { value: countdown ? pad2(countdown.days) : "--", label: t.nyDays },
    { value: countdown ? pad2(countdown.hours) : "--", label: t.nyHours },
    { value: countdown ? pad2(countdown.minutes) : "--", label: t.nyMinutes },
    { value: countdown ? pad2(countdown.seconds) : "--", label: t.nySeconds }
  ];

  return (
    <section className="newyear-section section" id="new-year-2027" ref={sectionRef}>
      <div className="night-stars-layer" aria-hidden="true">
        {NIGHT_STARS.map((star) =>
          star.isSparkle ? (
            <span
              key={star.id}
              className="night-star-sparkle"
              style={{
                left: star.left,
                top: star.top,
                fontSize: `${star.size}px`,
                color: star.color,
                animationDelay: star.delay,
                animationDuration: star.duration
              }}
            >
              ✦
            </span>
          ) : (
            <span
              key={star.id}
              className="night-star-dot"
              style={{
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                background: star.color,
                animationDelay: star.delay,
                animationDuration: star.duration
              }}
            />
          )
        )}
      </div>

      <div className="night-moon" aria-hidden="true">
        <div className="night-moon-halo" />
        <div className="night-moon-rays" />
        <svg className="night-moon-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="moonSurface" cx="36%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="38%" stopColor="#FFFBF0" />
              <stop offset="72%" stopColor="#E6DEC9" />
              <stop offset="100%" stopColor="#B8AF9B" />
            </radialGradient>
            <radialGradient id="moonShineSpot" cx="32%" cy="28%" r="48%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.92)" />
              <stop offset="45%" stopColor="rgba(255, 250, 232, 0.36)" />
              <stop offset="100%" stopColor="rgba(255, 250, 232, 0)" />
            </radialGradient>
            <radialGradient id="moonRim" cx="50%" cy="50%" r="50%">
              <stop offset="76%" stopColor="rgba(255, 250, 232, 0)" />
              <stop offset="100%" stopColor="rgba(255, 245, 212, 0.72)" />
            </radialGradient>
            <linearGradient id="moonSheenSweep" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
              <stop offset="45%" stopColor="rgba(255, 253, 244, 0.36)" />
              <stop offset="55%" stopColor="rgba(255, 255, 255, 0.55)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </linearGradient>
            <filter id="craterBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.6" />
            </filter>
            <clipPath id="moonClip">
              <circle cx="100" cy="100" r="84" />
            </clipPath>
          </defs>

          {/* Base spherical moon body */}
          <circle cx="100" cy="100" r="84" fill="url(#moonSurface)" />

          {/* Realistic subtle lunar maria & crater textures */}
          <g clipPath="url(#moonClip)" filter="url(#craterBlur)" opacity="0.25">
            <ellipse cx="74" cy="72" rx="28" ry="20" transform="rotate(-18 74 72)" fill="#7a7364" />
            <ellipse cx="122" cy="86" rx="34" ry="24" transform="rotate(14 122 86)" fill="#6f695b" />
            <ellipse cx="86" cy="126" rx="24" ry="17" transform="rotate(8 86 126)" fill="#857e6e" />
            <ellipse cx="136" cy="128" rx="22" ry="15" transform="rotate(-22 136 128)" fill="#787162" />
            <circle cx="60" cy="108" r="14" fill="#8e8776" />
            <circle cx="110" cy="52" r="13" fill="#827b6c" />
          </g>

          {/* Crisp delicate impact craters with highlights */}
          <g clipPath="url(#moonClip)" opacity="0.28">
            <circle cx="124" cy="144" r="7" fill="#9a917e" />
            <circle cx="123" cy="143" r="5.5" fill="#e8e0cd" opacity="0.45" />
            <circle cx="68" cy="64" r="5.5" fill="#9a917e" />
            <circle cx="144" cy="74" r="6" fill="#918977" />
            <circle cx="96" cy="102" r="4.5" fill="#968e7c" />
            <circle cx="76" cy="140" r="4" fill="#928a78" />
            <circle cx="148" cy="112" r="4.5" fill="#8c8472" />
          </g>

          {/* Radiant lunar shine highlight & animated sheen */}
          <circle cx="100" cy="100" r="84" fill="url(#moonShineSpot)" />
          <g clipPath="url(#moonClip)">
            <rect
              x="-140"
              y="-20"
              width="120"
              height="240"
              fill="url(#moonSheenSweep)"
              className="moon-sheen-bar"
            />
          </g>

          {/* Subtle luminous rim light */}
          <circle cx="100" cy="100" r="84" fill="url(#moonRim)" />
        </svg>
        <span className="moon-glint moon-glint-1">✦</span>
        <span className="moon-glint moon-glint-2">✦</span>
      </div>

      <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />

      <div className="newyear-inner">
        <motion.div
          className="section-heading section-heading-light"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <span className="kicker">{t.nyKicker}</span>
          <h2 className="newyear-title">{t.nyTitle}</h2>
          <p>{t.nySubtitle}</p>
        </motion.div>

        {countdown?.arrived ? (
          <motion.div
            className="newyear-arrived-banner"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h3>{t.nyArrivedTitle}</h3>
            <p>{t.nyArrivedBody}</p>
          </motion.div>
        ) : (
          <motion.div
            className="countdown-grid"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            {tiles.map((tile) => (
              <div key={tile.label} className="countdown-tile">
                <span className="countdown-num">{tile.value}</span>
                <span className="countdown-label">{tile.label}</span>
              </div>
            ))}
          </motion.div>
        )}

        <div className="newyear-cta-row">
          <motion.button
            type="button"
            className="fireworks-btn"
            onClick={handleLaunchFireworks}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            <Sparkles size={16} />
            {t.nyFireworksBtn}
          </motion.button>
        </div>

        <motion.div
          className="newyear-wishes-box"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <h3>{t.nyWishHeading}</h3>
          <div className="newyear-wishes-grid">
            {t.nyWishes.map((wish, idx) => (
              <div key={idx} className="newyear-wish-item">
                <span className="newyear-wish-num">0{idx + 1}</span>
                <p>{wish}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
