"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { COPY, type Language } from "@/lib/i18n";

type LightMode = "twinkle" | "warm" | "festive";

interface ChristmasTreeShowcaseProps {
  lang: Language;
}

const ORNAMENTS = [
  { cx: 215, cy: 170, r: 9.5, color: "red" },
  { cx: 270, cy: 178, r: 8.5, color: "gold" },
  { cx: 244, cy: 205, r: 8, color: "white" },
  { cx: 185, cy: 235, r: 10, color: "gold" },
  { cx: 300, cy: 242, r: 10.5, color: "red" },
  { cx: 158, cy: 368, r: 11, color: "red" },
  { cx: 214, cy: 382, r: 9.5, color: "white" },
  { cx: 272, cy: 374, r: 10.5, color: "gold" },
  { cx: 328, cy: 365, r: 11, color: "red" },
  { cx: 132, cy: 438, r: 11.5, color: "gold" },
  { cx: 192, cy: 454, r: 11, color: "red" },
  { cx: 250, cy: 442, r: 10, color: "white" },
  { cx: 308, cy: 452, r: 11, color: "red" },
  { cx: 356, cy: 436, r: 11.5, color: "gold" }
] as const;

const FAIRY_LIGHTS = [
  { cx: 236, cy: 135, delay: 0.0, tint: "#C49A52" },
  { cx: 256, cy: 148, delay: 0.4, tint: "#A83B3B" },
  { cx: 206, cy: 192, delay: 0.8, tint: "#F5F2EA" },
  { cx: 244, cy: 184, delay: 1.1, tint: "#C49A52" },
  { cx: 282, cy: 204, delay: 0.3, tint: "#C49A52" },
  { cx: 174, cy: 256, delay: 0.6, tint: "#A83B3B" },
  { cx: 222, cy: 248, delay: 1.3, tint: "#F5F2EA" },
  { cx: 268, cy: 252, delay: 0.2, tint: "#C49A52" },
  { cx: 314, cy: 264, delay: 0.9, tint: "#C49A52" },
  { cx: 152, cy: 332, delay: 0.5, tint: "#C49A52" },
  { cx: 336, cy: 336, delay: 1.2, tint: "#A83B3B" },
  { cx: 144, cy: 394, delay: 0.7, tint: "#F5F2EA" },
  { cx: 184, cy: 404, delay: 0.1, tint: "#C49A52" },
  { cx: 240, cy: 410, delay: 1.0, tint: "#A83B3B" },
  { cx: 294, cy: 402, delay: 0.4, tint: "#C49A52" },
  { cx: 342, cy: 392, delay: 1.4, tint: "#F5F2EA" },
  { cx: 116, cy: 468, delay: 0.2, tint: "#C49A52" },
  { cx: 168, cy: 478, delay: 0.8, tint: "#A83B3B" },
  { cx: 224, cy: 484, delay: 1.5, tint: "#C49A52" },
  { cx: 278, cy: 482, delay: 0.5, tint: "#F5F2EA" },
  { cx: 332, cy: 476, delay: 1.1, tint: "#C49A52" },
  { cx: 374, cy: 466, delay: 0.3, tint: "#A83B3B" }
];

const TREE_SPARKLES = [
  { top: "8%", left: "14%", delay: 0.2, size: 15 },
  { top: "16%", left: "82%", delay: 1.0, size: 13 },
  { top: "36%", left: "9%", delay: 0.6, size: 11 },
  { top: "44%", left: "89%", delay: 1.5, size: 14 },
  { top: "66%", left: "6%", delay: 1.2, size: 12 },
  { top: "70%", left: "92%", delay: 0.4, size: 11 },
  { top: "24%", left: "26%", delay: 1.8, size: 10 },
  { top: "22%", left: "73%", delay: 0.9, size: 10 }
];

export function ChristmasTreeShowcase({ lang }: ChristmasTreeShowcaseProps) {
  const [lightMode, setLightMode] = useState<LightMode>("twinkle");
  const t = COPY[lang];

  return (
    <section className="tree-showcase-section section" id="christmas-tree">
      <div className="tree-bg-aurora" aria-hidden="true" />

      <motion.div
        className="section-heading section-heading-light"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
      >
        <span className="kicker">{t.treeKicker}</span>
        <h2>{t.treeTitle}</h2>
        <p>{t.treeSubtitle}</p>
      </motion.div>

      <div className="tree-controls-bar" role="group" aria-label="Christmas tree light modes">
        {(
          [
            { id: "twinkle", label: t.treeModeTwinkle },
            { id: "warm", label: t.treeModeWarm },
            { id: "festive", label: t.treeModeFestive }
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            className={`tree-mode-btn ${lightMode === m.id ? "is-active" : ""}`}
            onClick={() => setLightMode(m.id)}
          >
            <Sparkles size={13} />
            {m.label}
          </button>
        ))}
      </div>

      <motion.div
        className={`tree-stage-card mode-${lightMode}`}
        initial={{ opacity: 0, scale: 0.95, y: 24 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Ambient Sparkles */}
        <div className="tree-sparkles-layer" aria-hidden="true">
          {TREE_SPARKLES.map((s, idx) => (
            <motion.span
              key={idx}
              className="tree-sparkle-star"
              style={{ top: s.top, left: s.left, fontSize: `${s.size}px` }}
              animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.3, 0.8] }}
              transition={{ duration: 2.6 + (idx % 3) * 0.6, delay: s.delay, repeat: Infinity }}
            >
              ✦
            </motion.span>
          ))}
        </div>

        {/* Realistic Multi-Layered Christmas Tree SVG with Glowing Golden ZAP */}
        <svg
          className="realistic-tree-svg"
          viewBox="0 0 490 590"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Realistic Christmas tree with glowing golden ZAP text, golden star, ornaments, lights, and presents"
        >
          <defs>
            <radialGradient id="starAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5F2EA" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#C49A52" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#C49A52" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="goldStarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5F2EA" />
              <stop offset="50%" stopColor="#C49A52" />
              <stop offset="100%" stopColor="#C49A52" />
            </linearGradient>

            <linearGradient id="pineTier1" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#252B29" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#252B29" />
            </linearGradient>

            <linearGradient id="pineTier2" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#252B29" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#252B29" />
            </linearGradient>

            <linearGradient id="pineTier3" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#252B29" />
              <stop offset="100%" stopColor="#252B29" />
            </linearGradient>

            <linearGradient id="zapGoldText" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F5F2EA" />
              <stop offset="45%" stopColor="#C49A52" />
              <stop offset="100%" stopColor="#C49A52" />
            </linearGradient>

            <radialGradient id="orbRed" cx="32%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#F5F2EA" stopOpacity="0.7" />
              <stop offset="35%" stopColor="#A83B3B" />
              <stop offset="100%" stopColor="#A83B3B" />
            </radialGradient>

            <radialGradient id="orbGold" cx="32%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#F5F2EA" />
              <stop offset="42%" stopColor="#C49A52" />
              <stop offset="100%" stopColor="#C49A52" />
            </radialGradient>

            <radialGradient id="orbWhite" cx="32%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#F5F2EA" />
              <stop offset="100%" stopColor="#F5F2EA" stopOpacity="0.82" />
            </radialGradient>

            <filter id="zapGlow" x="-30%" y="-40%" width="160%" height="180%">
              <feGaussianBlur stdDeviation="7" result="blur1" />
              <feGaussianBlur stdDeviation="2.5" result="blur2" />
              <feMerge>
                <feMergeNode in="blur1" />
                <feMergeNode in="blur2" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="bulbGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Snowy Ground Drift */}
          <ellipse cx="245" cy="548" rx="220" ry="34" fill="#F5F2EA" opacity="0.92" />
          <ellipse cx="245" cy="542" rx="180" ry="18" fill="#F5F2EA" opacity="0.7" />
          <ellipse cx="245" cy="534" rx="145" ry="14" fill="#252B29" opacity="0.25" />

          {/* Tree Trunk */}
          <rect x="220" y="486" width="50" height="58" rx="6" fill="#252B29" />
          <rect x="226" y="486" width="14" height="58" fill="#C49A52" opacity="0.3" />

          {/* Tier 4 */}
          <path
            d="M245 290 L398 486 Q372 498 345 488 Q318 504 288 492 Q265 508 245 496 Q225 508 202 492 Q172 504 145 488 Q118 498 92 486 Z"
            fill="url(#pineTier3)"
            stroke="#C49A52"
            strokeWidth="1.2"
          />
          {/* Tier 3 */}
          <path
            d="M245 215 L370 404 Q346 416 320 406 Q296 420 270 409 Q245 422 220 409 Q194 420 170 406 Q144 416 120 404 Z"
            fill="url(#pineTier2)"
            stroke="#C49A52"
            strokeWidth="1.2"
          />
          {/* Tier 2 */}
          <path
            d="M245 142 L340 304 Q318 314 294 305 Q270 318 245 307 Q220 318 196 305 Q172 314 150 304 Z"
            fill="url(#pineTier1)"
            stroke="#C49A52"
            strokeWidth="1.2"
          />
          {/* Tier 1 */}
          <path
            d="M245 78 L306 202 Q286 210 266 202 Q245 212 224 202 Q204 210 184 202 Z"
            fill="url(#pineTier1)"
            stroke="#C49A52"
            strokeWidth="1.2"
          />

          {/* Subtle Snow Frosting Highlights */}
          <path d="M188 199 Q214 208 245 204 Q276 208 302 199" stroke="#F5F2EA" strokeWidth="2.2" strokeLinecap="round" opacity="0.4" />
          <path d="M154 301 Q200 315 245 308 Q290 315 336 301" stroke="#F5F2EA" strokeWidth="2.2" strokeLinecap="round" opacity="0.35" />
          <path d="M124 401 Q185 418 245 410 Q305 418 366 401" stroke="#F5F2EA" strokeWidth="2.5" strokeLinecap="round" opacity="0.32" />

          {/* Sweeping Golden Garlands */}
          <path d="M196 184 Q245 212 296 186" stroke="#C49A52" strokeWidth="3.2" strokeDasharray="3 6" strokeLinecap="round" opacity="0.9" />
          <path d="M168 258 Q245 292 324 260" stroke="#C49A52" strokeWidth="3.5" strokeDasharray="3 6" strokeLinecap="round" opacity="0.9" />
          <path d="M138 386 Q245 430 354 388" stroke="#C49A52" strokeWidth="3.8" strokeDasharray="3 7" strokeLinecap="round" opacity="0.9" />
          <path d="M112 464 Q245 504 380 464" stroke="#C49A52" strokeWidth="4" strokeDasharray="3 7" strokeLinecap="round" opacity="0.9" />

          {/* Glowing Golden Star */}
          <circle cx="245" cy="64" r="56" fill="url(#starAura)" className="tree-star-halo" />
          <g className="tree-top-star" style={{ transformOrigin: "245px 64px" }}>
            <path
              d="M245 24 L256 49 L283 52 L263 70 L268 97 L245 83 L222 97 L227 70 L207 52 L234 49 Z"
              fill="url(#goldStarGrad)"
              stroke="#F5F2EA"
              strokeWidth="1.5"
              filter="url(#zapGlow)"
            />
          </g>

          {/* Animated Fairy Lights */}
          {FAIRY_LIGHTS.map((light, idx) => {
            const fillColor = lightMode === "warm" ? "#C49A52" : light.tint;
            return (
              <circle
                key={idx}
                cx={light.cx}
                cy={light.cy}
                r="4.2"
                fill={fillColor}
                filter="url(#bulbGlow)"
                className="tree-fairy-bulb"
                style={{ animationDelay: `${light.delay}s` }}
              />
            );
          })}

          {/* Glossy Red, Gold, and Ivory Ornaments */}
          {ORNAMENTS.map((orb, idx) => (
            <g key={idx}>
              <line x1={orb.cx} y1={orb.cy - orb.r - 4} x2={orb.cx} y2={orb.cy - orb.r} stroke="#C49A52" strokeWidth="1.6" />
              <circle
                cx={orb.cx}
                cy={orb.cy}
                r={orb.r}
                fill={orb.color === "red" ? "url(#orbRed)" : orb.color === "gold" ? "url(#orbGold)" : "url(#orbWhite)"}
              />
              <ellipse
                cx={orb.cx - orb.r * 0.28}
                cy={orb.cy - orb.r * 0.3}
                rx={orb.r * 0.28}
                ry={orb.r * 0.18}
                fill="#F5F2EA"
                opacity="0.65"
                transform={`rotate(-25 ${orb.cx - orb.r * 0.28} ${orb.cy - orb.r * 0.3})`}
              />
            </g>
          ))}

          {/* LARGE GLOWING GOLDEN TEXT "ZAP" */}
          <g className="zap-tree-emblem" filter="url(#zapGlow)">
            <rect
              x="148"
              y="286"
              width="194"
              height="74"
              rx="37"
              fill="rgba(37, 43, 41, 0.78)"
              stroke="#C49A52"
              strokeWidth="1.8"
            />
            <text
              x="245"
              y="343"
              textAnchor="middle"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="900"
              fontSize="64"
              letterSpacing="8"
              fill="url(#zapGoldText)"
              stroke="#F5F2EA"
              strokeWidth="1.2"
            >
              ZAP
            </text>
          </g>

          {/* Wrapped Presents Underneath the Tree */}
          <g className="tree-present-float p-left">
            <rect x="86" y="498" width="70" height="54" rx="5" fill="#A83B3B" stroke="#C49A52" strokeWidth="2" />
            <rect x="115" y="498" width="12" height="54" fill="#C49A52" />
            <rect x="86" y="519" width="70" height="11" fill="#C49A52" />
            <path d="M121 498 C108 484 96 492 108 498 M121 498 C134 484 146 492 134 498" stroke="#C49A52" strokeWidth="3.5" strokeLinecap="round" />
          </g>

          <g className="tree-present-float p-mid">
            <rect x="164" y="512" width="54" height="44" rx="5" fill="#C49A52" stroke="#F5F2EA" strokeWidth="2" />
            <rect x="186" y="512" width="10" height="44" fill="#A83B3B" />
            <rect x="164" y="529" width="54" height="9" fill="#A83B3B" />
            <path d="M191 512 C180 500 172 507 182 512 M191 512 C202 500 210 507 200 512" stroke="#A83B3B" strokeWidth="3" strokeLinecap="round" />
          </g>

          <g className="tree-present-float p-right">
            <rect x="274" y="504" width="66" height="52" rx="5" fill="#252B29" stroke="#C49A52" strokeWidth="2" />
            <rect x="302" y="504" width="11" height="52" fill="#C49A52" />
            <rect x="274" y="525" width="66" height="10" fill="#C49A52" />
            <path d="M307 504 C295 491 284 499 296 504 M307 504 C319 491 330 499 318 504" stroke="#C49A52" strokeWidth="3.2" strokeLinecap="round" />
          </g>

          <g className="tree-present-float p-far-right">
            <rect x="348" y="516" width="52" height="40" rx="5" fill="#A83B3B" stroke="#F5F2EA" strokeWidth="1.8" />
            <rect x="370" y="516" width="9" height="40" fill="#F5F2EA" />
            <rect x="348" y="532" width="52" height="8" fill="#F5F2EA" />
          </g>
        </svg>

        <div className="tree-footer-pill">✦ &nbsp; {t.treeBadge} &nbsp; ✦</div>
      </motion.div>
    </section>
  );
}
