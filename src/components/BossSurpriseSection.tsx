"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Award, Gift, Heart, PartyPopper, Sparkles, Star } from "lucide-react";
import { useState } from "react";
import { COPY, type Language } from "@/lib/i18n";

interface BossSurpriseSectionProps {
  lang: Language;
}

const CONFETTI_GLYPHS = ["✦", "★", "❤️", "✨", "❄", "●", "🎀"];
const CONFETTI_COLORS = ["#F5C542", "#D92038", "#FFE07D", "#1A754E", "#FF4D62", "#EAB334"];

const GRAND_BURST = Array.from({ length: 34 }, (_, i) => {
  const angle = (i / 34) * Math.PI * 2;
  const radius = 110 + (i % 4) * 58;
  return {
    id: i,
    x: Math.round(Math.cos(angle) * radius),
    y: Math.round(Math.sin(angle) * radius) - 42,
    rotate: (i % 2 === 0 ? 1 : -1) * (140 + (i % 5) * 60),
    glyph: CONFETTI_GLYPHS[i % CONFETTI_GLYPHS.length],
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    size: 13 + (i % 4) * 4,
    delay: (i % 5) * 0.03
  };
});

const SHOWER_PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${4 + (i * 19) % 92}%`,
  drift: (i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 10),
  glyph: CONFETTI_GLYPHS[i % CONFETTI_GLYPHS.length],
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  size: 12 + (i % 3) * 4,
  delay: (i % 6) * 0.08,
  duration: 1.7 + (i % 4) * 0.3
}));

function playCelebrationChime() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 -> E5 -> G5 -> C6 warm festive chime
    notes.forEach((freq, idx) => {
      const start = ctx.currentTime + idx * 0.095;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.7);
    });
    window.setTimeout(() => void ctx.close().catch(() => {}), 1400);
  } catch {
    /* Audio playback may be restricted by browser settings. */
  }
}

export function BossSurpriseSection({ lang }: BossSurpriseSectionProps) {
  const [phase, setPhase] = useState<"closed" | "unwrapping" | "open">("closed");
  const [burstKey, setBurstKey] = useState(0);
  const [revealedGifts, setRevealedGifts] = useState<number[]>([0]);
  const t = COPY[lang];

  function handleToggleGift() {
    if (phase === "unwrapping") return;
    if (phase === "open") {
      setPhase("closed");
      return;
    }
    setPhase("unwrapping");
    playCelebrationChime();
    window.setTimeout(() => {
      setPhase("open");
      setBurstKey((k) => k + 1);
      setRevealedGifts([0]);
    }, 620);
  }

  function handleCelebrateAgain() {
    setBurstKey((k) => k + 1);
    playCelebrationChime();
  }

  function toggleMiniGift(index: number) {
    setRevealedGifts((prev) => (prev.includes(index) ? prev : [...prev, index]));
  }

  const isOpen = phase === "open";
  const isUnwrapping = phase === "unwrapping";

  return (
    <section className="gift-section boss-vip-section section" id="special-surprise">
      <div className="boss-spotlight-glow" aria-hidden="true" />

      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65 }}
      >
        <span className="kicker">{t.surpriseKicker}</span>
        <h2>{t.surpriseSectionTitle}</h2>
        <p>{t.surpriseSectionHint}</p>
      </motion.div>

      <div className="boss-gift-stage">
        <div className="boss-vip-tag">
          <Star size={12} fill="currentColor" />
          <span>{t.bossVipTag}</span>
          <Star size={12} fill="currentColor" />
        </div>

        <div className="present-stage present-stage-vip">
          <AnimatePresence>
            {(isOpen || isUnwrapping) && (
              <motion.div
                key={`beam-${burstKey}`}
                className="gift-light-beam"
                aria-hidden="true"
                initial={{ opacity: 0, scaleY: 0.2 }}
                animate={{ opacity: isOpen ? 0.65 : 0.95, scaleY: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55 }}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {isOpen && (
              <div className="burst-layer" key={burstKey} aria-hidden="true">
                {GRAND_BURST.map((p) => (
                  <motion.span
                    key={p.id}
                    className="burst-particle"
                    style={{ color: p.color, fontSize: `${p.size}px` }}
                    initial={{ opacity: 1, x: 0, y: 0, scale: 0.35, rotate: 0 }}
                    animate={{ opacity: 0, x: p.x, y: p.y, scale: 1.35, rotate: p.rotate }}
                    transition={{ duration: 1.25, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {p.glyph}
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            className={`present present-lg ${isOpen ? "is-open" : isUnwrapping ? "is-unwrapping" : "is-closed"}`}
            onClick={handleToggleGift}
            whileHover={isUnwrapping ? undefined : { scale: 1.06 }}
            whileTap={isUnwrapping ? undefined : { scale: 0.95 }}
            aria-expanded={isOpen}
            aria-label={isOpen ? t.closeSurpriseBtn : t.openSurpriseBtn}
          >
            <span className="present-halo present-halo-vip" aria-hidden="true" />
            <span className="present-bow">🎀</span>
            <span className="present-lid">
              <span className="present-lid-ribbon" />
            </span>
            <span className="present-box">
              <span className="present-ribbon" />
              <span className="present-ribbon-h" />
              <span className="present-vip-seal">★</span>
            </span>
            <span className="present-spark">✦</span>
            <span className="present-spark present-spark-left">✦</span>
          </motion.button>
          <div className="present-pedestal" aria-hidden="true" />
        </div>

        <motion.button
          type="button"
          className="primary-button surprise-cta-btn"
          onClick={handleToggleGift}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
          disabled={isUnwrapping}
        >
          <Gift size={18} />
          {isUnwrapping ? t.bossOpeningText : isOpen ? t.closeSurpriseBtn : t.openSurpriseBtn}
        </motion.button>
      </div>

      {/* Grand VIP Surprise Reveal Card */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            key="boss-surprise-reveal"
            className="boss-reveal-card boss-vip-certificate"
            initial={{ opacity: 0, y: 36, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 220, damping: 21 }}
          >
            {/* Celebratory Confetti Shower inside Card */}
            <div className="vip-confetti-shower" key={`shower-${burstKey}`} aria-hidden="true">
              {SHOWER_PARTICLES.map((p) => (
                <motion.span
                  key={p.id}
                  className="vip-shower-piece"
                  style={{ left: p.left, color: p.color, fontSize: `${p.size}px` }}
                  initial={{ y: -24, x: 0, opacity: 1, rotate: 0 }}
                  animate={{ y: 420, x: p.drift, opacity: 0, rotate: 240 }}
                  transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
                >
                  {p.glyph}
                </motion.span>
              ))}
            </div>

            <div className="boss-reveal-ribbon" aria-hidden="true" />
            <div className="vip-corner-ornament tl" aria-hidden="true">✦</div>
            <div className="vip-corner-ornament tr" aria-hidden="true">✦</div>
            <div className="vip-corner-ornament bl" aria-hidden="true">✦</div>
            <div className="vip-corner-ornament br" aria-hidden="true">✦</div>

            {/* Golden VIP Wax Seal */}
            <motion.div
              className="vip-gold-seal"
              initial={{ opacity: 0, scale: 1.7, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 10 }}
              transition={{ delay: 0.22, type: "spring", stiffness: 250, damping: 18 }}
            >
              <Award size={16} />
              <strong>{t.bossSealTop}</strong>
              <span>{t.bossSealYear}</span>
            </motion.div>

            <div className="boss-reveal-block">
              <div className="surprise-icon-row">
                <motion.span
                  className="surprise-icon"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                >
                  👑
                </motion.span>
              </div>
              <motion.h3
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.45 }}
              >
                {t.bossThankYouTitle}
              </motion.h3>
              <motion.p
                className="boss-thank-text"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24, duration: 0.5 }}
              >
                {t.bossThankYouBody}
              </motion.p>
            </div>

            {/* 3 Interactive Golden Wishes from the ZAP Team */}
            <div className="vip-mini-gifts-wrap">
              <p className="vip-mini-gifts-heading">
                <Sparkles size={14} />
                <span>{t.bossMiniGiftsHeading}</span>
              </p>

              <div className="vip-mini-gifts-grid">
                {t.bossMiniGifts.map((gift, idx) => {
                  const unlocked = revealedGifts.includes(idx);
                  const icons = ["🏆", "🌟", "❤️"];
                  return (
                    <motion.button
                      key={gift.badge}
                      type="button"
                      className={`vip-mini-gift-card ${unlocked ? "is-unlocked" : "is-locked"}`}
                      onClick={() => toggleMiniGift(idx)}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <div className="vip-mini-gift-top">
                        <span className="vip-mini-badge">{gift.badge}</span>
                        <span className="vip-mini-emoji">{unlocked ? icons[idx] : "🎁"}</span>
                      </div>

                      {unlocked ? (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35 }}
                        >
                          <h4>{gift.title}</h4>
                          <p>{gift.body}</p>
                        </motion.div>
                      ) : (
                        <div className="vip-mini-locked-body">
                          <strong>{gift.title}</strong>
                          <span>✦ {t.bossTapToReveal}</span>
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="boss-vip-footer">
              <motion.button
                type="button"
                className="vip-celebrate-btn"
                onClick={handleCelebrateAgain}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
              >
                <PartyPopper size={15} />
                {t.bossCelebrateBtn}
              </motion.button>

              <div className="boss-signature">
                <Heart size={16} fill="currentColor" className="boss-sig-heart" />
                <span>{t.bossSignature}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
