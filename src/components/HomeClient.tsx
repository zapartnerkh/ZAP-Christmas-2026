"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import {
  ChevronDown,
  Clock,
  Gift,
  Heart,
  Mail,
  Menu,
  MessageCircle,
  Music,
  Pause,
  Play,
  Send,
  Snowflake,
  Sparkles,
  X
} from "lucide-react";
import { BossSurpriseSection } from "@/components/BossSurpriseSection";
import { PostcardLetter, WishCelebrationModal } from "@/components/ChristmasPostcard";
import { MemoriesGallery } from "@/components/MemoriesGallery";
import { NewYear2027Section } from "@/components/NewYear2027Section";
import { ChristmasMusicPlayer } from "@/lib/christmasAudio";
import {
  COPY,
  INITIAL_GREETINGS,
  NAV_ITEMS,
  TRILINGUAL_WISH_CARDS,
  type Greeting,
  type Language
} from "@/lib/i18n";

const SNOW_GLYPHS = ["❄", "❅", "❆", "•"];
const SNOWFLAKES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  glyph: SNOW_GLYPHS[i % SNOW_GLYPHS.length],
  left: `${(i * 23 + 5) % 100}%`,
  delay: `${(i % 11) * -1.6}s`,
  duration: `${8.5 + (i % 9) * 1.15}s`,
  size: `${8 + (i % 5) * 3}px`,
  opacity: 0.35 + (i % 5) * 0.13
}));

const HERO_SPARKLES = [
  { top: "14%", left: "6%", delay: 0, size: 13 },
  { top: "24%", left: "44%", delay: 0.9, size: 10 },
  { top: "16%", left: "58%", delay: 1.7, size: 14 },
  { top: "38%", left: "50%", delay: 0.4, size: 10 },
  { top: "70%", left: "46%", delay: 1.3, size: 12 },
  { top: "12%", left: "86%", delay: 0.6, size: 15 },
  { top: "44%", left: "93%", delay: 1.9, size: 11 },
  { top: "78%", left: "88%", delay: 1.1, size: 13 },
  { top: "80%", left: "12%", delay: 2.1, size: 10 },
  { top: "28%", left: "26%", delay: 1.5, size: 9 }
];

const LANG_OPTIONS: { code: Language; label: string; aria: string }[] = [
  { code: "en", label: "EN", aria: "Switch language to English" },
  { code: "ja", label: "JA", aria: "Switch language to Japanese" },
  { code: "zh", label: "ZH", aria: "Switch language to Simplified Chinese" }
];

function generateId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `greeting-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function formatLanguageTag(l: Language): string {
  if (l === "ja") return "日本語";
  if (l === "zh") return "简体中文";
  return "English";
}

function FlagIcon({ lang }: { lang: Language }) {
  if (lang === "en") {
    return (
      <svg className="flag-svg" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="16" rx="2" fill="#012169" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#ffffff" strokeWidth="3.2" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#c8102e" strokeWidth="1.4" />
        <path d="M12 0 V16 M0 8 H24" stroke="#ffffff" strokeWidth="4.6" />
        <path d="M12 0 V16 M0 8 H24" stroke="#c8102e" strokeWidth="2.6" />
      </svg>
    );
  }
  if (lang === "ja") {
    return (
      <svg className="flag-svg" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="16" rx="2" fill="#ffffff" />
        <circle cx="12" cy="8" r="4.6" fill="#bc002d" />
      </svg>
    );
  }
  return (
    <svg className="flag-svg" viewBox="0 0 24 16" aria-hidden="true">
      <rect width="24" height="16" rx="2" fill="#de2910" />
      <polygon points="5.2,2.4 5.9,4.4 8,4.4 6.3,5.6 6.9,7.6 5.2,6.4 3.5,7.6 4.1,5.6 2.4,4.4 4.5,4.4" fill="#ffde00" />
      <circle cx="9.6" cy="2.6" r="0.7" fill="#ffde00" />
      <circle cx="11.1" cy="4.2" r="0.7" fill="#ffde00" />
      <circle cx="11.1" cy="6.4" r="0.7" fill="#ffde00" />
      <circle cx="9.6" cy="8" r="0.7" fill="#ffde00" />
    </svg>
  );
}

export function HomeClient({ galleryImages }: { galleryImages: string[] }) {
  const [lang, setLang] = useState<Language>("en");
  const [activeSection, setActiveSection] = useState<string>("welcome");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);

  // Greeting wall state (preserving localStorage persistence)
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [message, setMessage] = useState("");
  const [greetings, setGreetings] = useState<Greeting[]>(INITIAL_GREETINGS);
  const [notice, setNotice] = useState("");
  const [postedToast, setPostedToast] = useState(false);
  const [activePostcard, setActivePostcard] = useState<Greeting | null>(null);

  // Auto-scrolling wishes marquee state
  const [marqueePlaying, setMarqueePlaying] = useState(true);

  // Live clock & Christmas music state
  const [musicOn, setMusicOn] = useState(false);
  const [liveTime, setLiveTime] = useState<string>("");
  const [liveDate, setLiveDate] = useState<string>("");
  const musicPlayerRef = useRef<ChristmasMusicPlayer | null>(null);

  const t = COPY[lang];
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  // Live real-time clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLiveTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
      setLiveDate(now.toLocaleDateString([], { weekday: "short", year: "numeric", month: "short", day: "numeric" }));
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Christmas music player lifecycle
  useEffect(() => {
    const player = new ChristmasMusicPlayer();
    musicPlayerRef.current = player;
    return () => {
      player.dispose();
      musicPlayerRef.current = null;
    };
  }, []);

  // Active section scroll spy
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Load saved greetings from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("zap-christmas-greetings");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setGreetings(parsed as Greeting[]);
        }
      }
    } catch {
      /* Keep initial team greetings if browser storage is unavailable. */
    }
  }, []);

  useEffect(() => {
    if (!postedToast) return;
    const timer = window.setTimeout(() => setPostedToast(false), 3600);
    return () => window.clearTimeout(timer);
  }, [postedToast]);

  const sorted = useMemo(() => [...greetings].sort((a, b) => b.createdAt - a.createdAt), [greetings]);

  // Repeat items so the track is wide enough and always even-length for alternating up/down rhythm
  const marqueeHalf = useMemo(() => {
    if (sorted.length === 0) return [];
    let repeatCount = Math.max(1, Math.ceil(6 / sorted.length));
    if ((repeatCount * sorted.length) % 2 !== 0) {
      repeatCount += 1;
    }
    const list: { greeting: Greeting; key: string }[] = [];
    for (let r = 0; r < repeatCount; r++) {
      for (const g of sorted) {
        list.push({ greeting: g, key: `${r}-${g.id}` });
      }
    }
    return list;
  }, [sorted]);

  const marqueeDurationSec = Math.max(32, marqueeHalf.length * 7.5);

  async function toggleMusic() {
    const player = musicPlayerRef.current;
    if (!player) return;
    if (musicOn) {
      player.stop();
      setMusicOn(false);
    } else {
      const started = await player.start();
      setMusicOn(started);
    }
  }

  function postGreeting(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanDept = department.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage) {
      setNotice(t.nameRequired);
      return;
    }
    if (cleanMessage.length > 300) {
      setNotice(t.limitMsg);
      return;
    }
    const created: Greeting = {
      id: generateId(),
      name: cleanName.slice(0, 40),
      department: cleanDept ? cleanDept.slice(0, 40) : undefined,
      message: cleanMessage,
      language: lang,
      createdAt: Date.now()
    };
    const next = [created, ...greetings];
    setGreetings(next);
    try {
      localStorage.setItem("zap-christmas-greetings", JSON.stringify(next));
    } catch {
      /* Storage may be disabled. */
    }
    setActivePostcard(created);
    setName("");
    setDepartment("");
    setMessage("");
    setNotice("");
    setPostedToast(true);
  }

  return (
    <MotionConfig reducedMotion="user">
      <main>
        {/* Falling Snow Layer */}
        <div className="snow-layer" aria-hidden="true">
          {SNOWFLAKES.map((flake) => (
            <span
              key={flake.id}
              style={{
                left: flake.left,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
                fontSize: flake.size,
                opacity: flake.opacity
              }}
            >
              {flake.glyph}
            </span>
          ))}
        </div>

        {/* Sticky Two-Tier Glassmorphic Header */}
        <header className="topbar">
          {/* Header Line 1: Real-Time Display + EN/JA/ZH Language + Music ON/OFF */}
          <div className="utility-bar">
            <div className="utility-bar-inner">
              <div className="header-controls">
                <div className="clock-pill" title={liveDate || "Local time"} aria-live="off">
                  <Clock size={13} className="clock-icon" aria-hidden="true" />
                  <span className="clock-time">{liveTime || "--:--:--"}</span>
                  {liveDate && <span className="clock-date">· {liveDate}</span>}
                </div>

                <div className="lang-pills" role="group" aria-label="Language switcher">
                  {LANG_OPTIONS.map((opt) => (
                    <motion.button
                      key={opt.code}
                      type="button"
                      className={`lang-pill ${lang === opt.code ? "is-active" : ""}`}
                      onClick={() => setLang(opt.code)}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      aria-pressed={lang === opt.code}
                      aria-label={opt.aria}
                    >
                      <FlagIcon lang={opt.code} />
                      <span>{opt.label}</span>
                    </motion.button>
                  ))}
                </div>

                <motion.button
                  type="button"
                  className={`music-pill ${musicOn ? "is-on" : ""}`}
                  onClick={toggleMusic}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  aria-pressed={musicOn}
                  aria-label={musicOn ? "Turn Christmas music off" : "Turn Christmas music on"}
                >
                  <Music size={13} className={musicOn ? "music-icon-playing" : ""} />
                  <span>{musicOn ? "ON" : "OFF"}</span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Header Line 2: ZAP Logo + 8-Item Navigation Menu */}
          <div className="main-nav-bar">
            <div className="main-nav-inner">
              <a className="brand" href="#welcome" aria-label="ZAP Christmas Celebration 2026 Home">
                <Image
                  src="/images/zap-official-logo-light.png"
                  alt="ZAP — Zeal Aspiration Partner"
                  width={531}
                  height={415}
                  className="brand-logo"
                  priority
                />
                <span className="brand-divider" aria-hidden="true" />
                <span className="brand-text">
                  <strong className="brand-name">ZAP</strong>
                  <small className="brand-company">ZEAL ASPIRATION PARTNER ASIA CO., LTD.</small>
                </span>
              </a>

              <nav className="desktop-nav" aria-label="Primary navigation">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`nav-link ${isActive ? "is-active" : ""}`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      {t[item.labelKey]}
                    </a>
                  );
                })}
              </nav>

              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() =>
                  setMobileMenuOpen((v) => {
                    if (v) setMobileLangOpen(false);
                    return !v;
                  })
                }
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>

          <motion.div className="scroll-progress" style={{ scaleX: smoothProgress }} aria-hidden="true" />
        </header>

        {/* Left Side Half-Width Slide-In Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                className="mobile-drawer-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  setMobileLangOpen(false);
                }}
                aria-hidden="true"
              />
              <motion.nav
                className="mobile-nav-drawer"
                aria-label="Mobile navigation"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
              >
                {/* Expandable Language Accordion */}
                <div className="mobile-lang-accordion">
                  <button
                    type="button"
                    className={`mobile-lang-trigger ${mobileLangOpen ? "is-open" : ""}`}
                    onClick={() => setMobileLangOpen((v) => !v)}
                    aria-expanded={mobileLangOpen}
                  >
                    <span className="mobile-lang-current">
                      <FlagIcon lang={lang} />
                      <span>{formatLanguageTag(lang)}</span>
                    </span>
                    <ChevronDown size={18} className="mobile-lang-chevron" />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileLangOpen && (
                      <motion.div
                        className="mobile-lang-panel"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div className="mobile-lang-options">
                          {LANG_OPTIONS.map((opt) => (
                            <button
                              key={opt.code}
                              type="button"
                              className={`mobile-lang-option ${lang === opt.code ? "is-active" : ""}`}
                              onClick={() => {
                                setLang(opt.code);
                                setMobileLangOpen(false);
                              }}
                            >
                              <FlagIcon lang={opt.code} />
                              <span>{formatLanguageTag(opt.code)}</span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Clean Navigation Rows */}
                <div className="mobile-nav-list">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`mobile-nav-link ${isActive ? "is-active" : ""}`}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileLangOpen(false);
                        }}
                      >
                        <span>{t[item.labelKey]}</span>
                      </a>
                    );
                  })}
                </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>

        {/* =========================================
            1. WELCOME SECTION
           ========================================= */}
        <section className="hero" id="welcome">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-glow-red" aria-hidden="true" />

          <div className="hero-sparkles" aria-hidden="true">
            {HERO_SPARKLES.map((s, idx) => (
              <motion.span
                key={idx}
                className="hero-sparkle"
                style={{ top: s.top, left: s.left, fontSize: `${s.size}px` }}
                animate={{ opacity: [0.2, 0.95, 0.2], scale: [0.8, 1.25, 0.8] }}
                transition={{ duration: 2.8 + (idx % 3) * 0.7, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
              >
                ✦
              </motion.span>
            ))}
          </div>

          <div className="hero-grid">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="eyebrow"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.55 }}
              >
                <Snowflake size={14} className="spin-slow" />
                {t.welcomeBadge}
                <Snowflake size={14} className="spin-slow" />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.65 }}
              >
                {t.welcomeTitle}
              </motion.h1>

              <motion.p
                className="tagline"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.6 }}
              >
                {t.welcomeSubtitle}
              </motion.p>

              <motion.p
                className="intro"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.6 }}
              >
                {t.welcomeIntro}
              </motion.p>

              <div className="hero-cta-row">
                <motion.a
                  className="primary-button"
                  href="#special-surprise"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.52, duration: 0.55 }}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Sparkles size={17} />
                  {t.startCelebration}
                </motion.a>

                <motion.a
                  className="secondary-button"
                  href="#special-surprise"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.55 }}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Gift size={16} />
                  {t.openSurpriseBtn}
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual-card"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-art-frame">
                <Image
                  src="/images/d751d539-7ca8-4e50-a316-8faa7a2af042.png"
                  alt="ZAP Christmas Celebration 2026 Tree Artwork"
                  width={1312}
                  height={1199}
                  className="hero-art-img"
                  priority
                />
                <div className="hero-art-badge">
                  <Sparkles size={13} />
                  <span>{t.welcomeCardCaption}</span>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="hero-bottom-note"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.7 }}
          >
            ✦ &nbsp; {t.welcomeNote} &nbsp; ✦
          </motion.div>
        </section>

        {/* =========================================
            2. SPECIAL SURPRISE FOR OUR BOSS
           ========================================= */}
        <BossSurpriseSection lang={lang} />

        {/* =========================================
            4. CHRISTMAS WISHES (EN / JA / ZH + Live Team Feed)
           ========================================= */}
        <section className="wishes-section section" id="christmas-wishes">
          <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <span className="kicker">{t.wishesKicker}</span>
            <h2>{t.wishesTitle}</h2>
            <p>{t.wishesSubtitle}</p>
          </motion.div>

          {/* Three-Language Greeting Cards Grid */}
          <div className="trilingual-wishes-grid">
            {TRILINGUAL_WISH_CARDS.map((card, idx) => {
              const isSelected = lang === card.code;
              return (
                <motion.article
                  key={card.code}
                  className={`wish-lang-card ${isSelected ? "is-selected" : ""}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="wish-lang-card-top">
                    <span className="wish-lang-chip">
                      <FlagIcon lang={card.code} />
                      <span>{card.languageName}</span>
                    </span>
                    {isSelected ? (
                      <span className="wish-active-tag">{t.activeLangBadge}</span>
                    ) : (
                      <button
                        type="button"
                        className="wish-switch-btn"
                        onClick={() => setLang(card.code)}
                      >
                        {card.code.toUpperCase()}
                      </button>
                    )}
                  </div>

                  <h3>{card.greetingTitle}</h3>
                  <p>{card.message}</p>
                  <div className="wish-lang-closing">✦ {card.closing}</div>
                </motion.article>
              );
            })}
          </div>

          {/* One-Line Auto-Scrolling Shared Greetings Marquee (Scrolling Left) */}
          <div className="wishes-marquee-section">
            <div className="wishes-marquee-header">
              <div className="greeting-count wishes-marquee-count">
                <MessageCircle size={16} />
                <span>
                  {greetings.length} {t.countLabel}
                </span>
              </div>

              <div className="wishes-marquee-actions">
                <button
                  type="button"
                  className={`showcase-auto-pill ${marqueePlaying ? "is-live" : ""}`}
                  onClick={() => setMarqueePlaying((p) => !p)}
                  aria-label={marqueePlaying ? t.pausedLabel : t.autoPlaying}
                >
                  {marqueePlaying ? <Pause size={11} /> : <Play size={11} />}
                  <span>{marqueePlaying ? t.autoPlaying : t.pausedLabel}</span>
                </button>
                <a href="#greeting-wall" className="showcase-postcard-btn is-accent">
                  <Sparkles size={13} />
                  {t.addYourWish}
                </a>
              </div>
            </div>

            {sorted.length === 0 ? (
              <p className="empty wishes-marquee-empty">{t.emptyWall}</p>
            ) : (
              <div className={`wishes-marquee-viewport ${marqueePlaying ? "" : "is-paused"}`}>
                <div
                  className="wishes-marquee-track"
                  style={{ animationDuration: `${marqueeDurationSec}s` }}
                >
                  {[0, 1].map((copyIdx) => (
                    <div
                      key={copyIdx}
                      className="wishes-marquee-group"
                      aria-hidden={copyIdx === 1 ? true : undefined}
                    >
                      {marqueeHalf.map(({ greeting: g, key }) => (
                        <button
                          type="button"
                          className="marquee-postcard-item"
                          key={`${copyIdx}-${key}`}
                          onClick={() => setActivePostcard(g)}
                          aria-label={`${g.name} — ${t.viewPostcard}`}
                        >
                          <PostcardLetter
                            name={g.name}
                            department={g.department}
                            message={g.message}
                            language={g.language}
                            compact
                          />
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* =========================================
            5. GREETING WALL (Form + Live Postcard + Cards)
           ========================================= */}
        <section className="wall-section section" id="greeting-wall">
          <motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <span className="kicker">{t.wallKicker}</span>
            <h2>{t.wallTitle}</h2>
            <p>{t.wallText}</p>
          </motion.div>

          <div className="postcard-composer">
            <motion.form
              className="greeting-form"
              onSubmit={postGreeting}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
            >
              <div className="form-two-col">
                <label>
                  {t.nameLabel}
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={40}
                    placeholder={t.placeholderName}
                  />
                </label>
                <label>
                  {t.departmentLabel}
                  <input
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    maxLength={40}
                    placeholder={t.placeholderDepartment}
                  />
                </label>
              </div>

              <label>
                {t.messageLabel}
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={300}
                  rows={4}
                  placeholder={t.placeholderMessage}
                />
              </label>

              <div className="form-bottom">
                <small>{message.length}/300</small>
                <motion.button
                  className="submit-button"
                  type="submit"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Send size={16} />
                  {t.submitWish}
                </motion.button>
              </div>

              <AnimatePresence>
                {notice && (
                  <motion.p
                    className="notice"
                    role="alert"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    {notice}
                  </motion.p>
                )}
                {postedToast && (
                  <motion.p
                    className="posted-toast"
                    role="status"
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4 }}
                  >
                    <Sparkles size={14} />
                    {t.postedToast}
                  </motion.p>
                )}
              </AnimatePresence>
              <p className="demo-note">{t.localNote}</p>
            </motion.form>

            <motion.div
              className="live-postcard-panel"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
            >
              <div className="live-postcard-meta">
                <span className="live-badge">
                  <Mail size={14} />
                  {t.previewLabel}
                </span>
                <p>{t.previewHint}</p>
              </div>
              <PostcardLetter name={name} department={department} message={message} language={lang} compact />
            </motion.div>
          </div>
        </section>

        {/* =========================================
            6. MEMORIES & GALLERY (Real Company Photos + Lightbox)
           ========================================= */}
        <MemoriesGallery images={galleryImages} />

        {/* =========================================
            NEW YEAR 2027 (Countdown + Golden Fireworks)
           ========================================= */}
        <NewYear2027Section lang={lang} />

        {/* Celebration Postcard Modal */}
        <WishCelebrationModal
          open={Boolean(activePostcard)}
          name={activePostcard?.name ?? ""}
          department={activePostcard?.department}
          message={activePostcard?.message ?? ""}
          language={activePostcard?.language ?? lang}
          onClose={() => setActivePostcard(null)}
        />

        {/* =========================================
            FOOTER
           ========================================= */}
        <footer className="footer">
          <motion.div
            className="footer-inner"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <div className="footer-logo-badge">
              <Image
                src="/images/zap-official-logo-light.png"
                alt="ZAP — Zeal Aspiration Partner"
                width={531}
                height={415}
                className="footer-logo"
              />
            </div>

            <div className="footer-holiday-badges">
              <span>🎄 {t.footerMerry}</span>
              <span className="footer-dot" aria-hidden="true">✦</span>
              <span>🎆 {t.footerNewYear}</span>
            </div>

            <h2>One Team. One Dream. One ZAP.</h2>
            <p>{t.footerBody}</p>

            <div className="footer-lang-row" role="group" aria-label="Footer language switcher">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  className={`footer-lang-btn ${lang === opt.code ? "is-active" : ""}`}
                  onClick={() => setLang(opt.code)}
                >
                  <FlagIcon lang={opt.code} />
                  <span>{formatLanguageTag(opt.code)}</span>
                </button>
              ))}
            </div>

            <div className="footer-line" />
            <span className="footer-copyright">© 2026 ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.</span>
            <span className="footer-love">
              <Heart size={13} fill="currentColor" className="heart-beat" /> {t.footerLove}
            </span>
          </motion.div>
        </footer>
      </main>
    </MotionConfig>
  );
}
