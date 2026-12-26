"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Sparkles, X } from "lucide-react";
import { useState } from "react";

export type PostcardLanguage = "en" | "ja" | "zh";

interface PostcardLetterProps {
  name: string;
  department?: string;
  message: string;
  language: PostcardLanguage;
  compact?: boolean;
}

const defaultCopy = {
  en: {
    placeholderMessage:
      "Wishing you peace and happiness throughout the Holiday season. Merry Christmas and Happy New Year!",
    fromPrefix: "From",
    placeholderName: "Your ZAP colleague",
    stampTop: "NORTH POLE • HO HO HO",
    stampCenter: "Santa Claus",
    stampBottom: "★ DECEMBER 25 ★",
    modalTitle: "Your wishes are on the way!",
    modalSubtitle: "Your Christmas postcard has been added to the ZAP Greeting Wall.",
    shareLabel: "Share with Friends!",
    copyWish: "Copy Wish",
    copied: "Copied!",
    writeAnother: "Write Another Wish",
    closeLabel: "Close postcard"
  },
  ja: {
    placeholderMessage:
      "笑顔と温かさに満ちた素敵なクリスマスになりますように。メリークリスマス、そして良いお年を！",
    fromPrefix: "差出人",
    placeholderName: "ZAPの仲間より",
    stampTop: "NORTH POLE • HO HO HO",
    stampCenter: "Santa Claus",
    stampBottom: "★ DECEMBER 25 ★",
    modalTitle: "あなたの願いが届きます！",
    modalSubtitle: "クリスマスカードがZAPメッセージボードに投稿されました。",
    shareLabel: "仲間とシェアしよう！",
    copyWish: "メッセージをコピー",
    copied: "コピーしました！",
    writeAnother: "もう一通書く",
    closeLabel: "閉じる"
  },
  zh: {
    placeholderMessage:
      "愿您在这个美好的圣诞佳节充满平安、喜悦与温暖。祝圣诞快乐，新年万事如意！",
    fromPrefix: "来自",
    placeholderName: "您的 ZAP 同事",
    stampTop: "NORTH POLE • HO HO HO",
    stampCenter: "Santa Claus",
    stampBottom: "★ DECEMBER 25 ★",
    modalTitle: "您的祝福正在路上！",
    modalSubtitle: "您的圣诞贺卡已成功张贴到 ZAP 祝福墙。",
    shareLabel: "分享给伙伴们！",
    copyWish: "复制祝福",
    copied: "已复制！",
    writeAnother: "再写一封祝福",
    closeLabel: "关闭贺卡"
  }
};

function DecoratedTreeSvg() {
  return (
    <svg
      className="postcard-tree-svg"
      viewBox="0 0 180 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Ground shadow */}
      <ellipse cx="90" cy="206" rx="56" ry="8" fill="#dce7e1" />
      {/* Trunk */}
      <rect x="78" y="176" width="24" height="28" rx="4" fill="#7c4f35" />
      {/* Foliage tiers */}
      <path d="M90 28 L142 92 L118 89 L154 142 L126 138 L164 184 L16 184 L54 138 L26 142 L62 89 L38 92 Z" fill="#1b744e" />
      <path d="M90 28 L124 90 L106 88 L134 140 L114 137 L144 184 L90 184 Z" fill="#125639" opacity="0.55" />
      {/* Garland ribbons */}
      <path d="M62 88 Q90 104 119 88" stroke="#f7cf54" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M44 136 Q90 156 136 136" stroke="#f7cf54" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M32 174 Q90 192 148 174" stroke="#f7cf54" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Star */}
      <path
        d="M90 6 L94.5 18 L107 18.5 L97 26 L100.5 38 L90 30.5 L79.5 38 L83 26 L73 18.5 L85.5 18 Z"
        fill="#f7c948"
      />
      {/* Ornaments */}
      <circle cx="80" cy="76" r="5" fill="#d92038" />
      <circle cx="104" cy="80" r="4.5" fill="#f7cf54" />
      <circle cx="67" cy="122" r="5.5" fill="#f7cf54" />
      <circle cx="96" cy="116" r="5" fill="#d92038" />
      <circle cx="118" cy="128" r="5" fill="#ffffff" />
      <circle cx="52" cy="162" r="5.5" fill="#d92038" />
      <circle cx="84" cy="158" r="5" fill="#f7cf54" />
      <circle cx="112" cy="166" r="5.5" fill="#d92038" />
      <circle cx="134" cy="160" r="4.5" fill="#f7cf54" />
    </svg>
  );
}

function CuteSantaSvg() {
  return (
    <svg
      className="postcard-santa-svg"
      viewBox="0 0 110 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Coat */}
      <path d="M22 114 C24 84 36 74 55 74 C74 74 86 84 88 114 Z" fill="#c81d32" />
      <rect x="49" y="76" width="12" height="38" fill="#ffffff" />
      <rect x="24" y="96" width="62" height="8" rx="3" fill="#2c2420" />
      <rect x="47" y="94" width="16" height="12" rx="2" fill="#f5c542" />
      {/* Hat */}
      <path d="M28 44 C32 18 58 10 82 22 C74 28 74 36 82 44 Z" fill="#d92038" />
      <circle cx="86" cy="24" r="7" fill="#ffffff" />
      {/* Face */}
      <circle cx="55" cy="52" r="21" fill="#fde0c5" />
      {/* Hat brim */}
      <rect x="26" y="37" width="58" height="12" rx="6" fill="#ffffff" />
      {/* Eyes & Rosy Cheeks */}
      <circle cx="47" cy="53" r="2.4" fill="#231f20" />
      <circle cx="63" cy="53" r="2.4" fill="#231f20" />
      <circle cx="40" cy="58" r="4" fill="#f5989d" opacity="0.7" />
      <circle cx="70" cy="58" r="4" fill="#f5989d" opacity="0.7" />
      <circle cx="55" cy="57" r="3.4" fill="#e58078" />
      {/* Beard & Mustache */}
      <path d="M33 56 C33 78 44 88 55 88 C66 88 77 78 77 56 C70 64 62 64 55 62 C48 64 40 64 33 56 Z" fill="#ffffff" />
      <path d="M40 62 Q48 58 55 63 Q62 58 70 62 Q63 69 55 66 Q47 69 40 62 Z" fill="#f7f5f0" />
      {/* Little Gift */}
      <rect x="68" y="88" width="22" height="20" rx="3" fill="#186e49" />
      <rect x="77" y="88" width="4" height="20" fill="#f5c542" />
      <rect x="68" y="96" width="22" height="4" fill="#f5c542" />
    </svg>
  );
}

export function PostcardLetter({ name, department, message, language, compact = false }: PostcardLetterProps) {
  const t = defaultCopy[language];
  const displayMessage = message.trim() || t.placeholderMessage;
  const displayName = name.trim() || t.placeholderName;
  const cleanDept = department?.trim() ?? "";
  const isPlaceholderMsg = !message.trim();
  const isPlaceholderName = !name.trim();

  return (
    <div className={`airmail-frame ${compact ? "is-compact" : ""}`}>
      <div className="airmail-card">
        {/* Left Festive Visual Side */}
        <div className="postcard-left">
          <div className="postcard-heading">
            <span className="postcard-sparkle s1" aria-hidden="true">✦</span>
            <span className="postcard-script">
              Merry
              <br />
              Christmas
            </span>
            <span className="postcard-sparkle s2" aria-hidden="true">✦</span>
          </div>

          <div className="postcard-artwork">
            <DecoratedTreeSvg />
            <CuteSantaSvg />
          </div>

          <div className="postcard-brand-chip">
            <Image
              src="/images/zap-official-logo-light.png"
              alt="ZAP"
              width={531}
              height={415}
              className="postcard-zap-logo"
            />
          </div>
        </div>

        {/* Center Divider */}
        <div className="postcard-divider" aria-hidden="true" />

        {/* Right Letter & Postage Side */}
        <div className="postcard-right">
          <div className="postcard-postage">
            <div className="postmark">
              <span className="postmark-top">{t.stampTop}</span>
              <strong className="postmark-mid">{t.stampCenter}</strong>
              <span className="postmark-bot">{t.stampBottom}</span>
            </div>
            <div className="postage-stamp" aria-hidden="true">
              <span className="stamp-santa">🎅</span>
              <span className="stamp-year">2026</span>
            </div>
          </div>

          <div className="postcard-lines-wrap">
            <p className={`postcard-message ${isPlaceholderMsg ? "is-placeholder" : ""}`}>
              {displayMessage}
            </p>
            <div className={`postcard-signature ${isPlaceholderName ? "is-placeholder" : ""}`}>
              — {t.fromPrefix}: <strong>{displayName}</strong>
              {cleanDept ? <span className="postcard-dept"> ({cleanDept})</span> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface WishCelebrationModalProps {
  open: boolean;
  name: string;
  department?: string;
  message: string;
  language: PostcardLanguage;
  onClose: () => void;
}

const HANGING_ORNAMENTS = [
  { left: "6%", color: "#f5c542", stringH: 36, size: 22 },
  { left: "16%", color: "#ffffff", stringH: 18, size: 18 },
  { left: "26%", color: "#1c7c54", stringH: 26, size: 24 },
  { left: "38%", color: "#f5c542", stringH: 14, size: 18 },
  { left: "50%", color: "#ffd859", stringH: 42, size: 32 },
  { left: "62%", color: "#ffffff", stringH: 18, size: 18 },
  { left: "74%", color: "#1c7c54", stringH: 24, size: 24 },
  { left: "86%", color: "#f5c542", stringH: 38, size: 22 },
  { left: "95%", color: "#ffffff", stringH: 16, size: 18 }
];

export function WishCelebrationModal({
  open,
  name,
  department,
  message,
  language,
  onClose
}: WishCelebrationModalProps) {
  const [copied, setCopied] = useState(false);
  const t = defaultCopy[language];

  async function handleCopy() {
    const deptSuffix = department?.trim() ? ` (${department.trim()})` : "";
    const text = `🎄 ${message}\n— ${name}${deptSuffix} · ZAP Christmas 2026`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* Clipboard may be unavailable in restricted contexts. */
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="wish-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={t.modalTitle}
        >
          <motion.div
            className="wish-modal-scene"
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Hanging Christmas Ornaments */}
            <div className="modal-ornaments" aria-hidden="true">
              {HANGING_ORNAMENTS.map((orn, idx) => (
                <motion.div
                  key={idx}
                  className="hanging-ornament"
                  style={{ left: orn.left }}
                  animate={{ rotate: [-3, 3, -3] }}
                  transition={{ duration: 3 + (idx % 3) * 0.7, repeat: Infinity, ease: "easeInOut" }}
                >
                  <span className="ornament-string" style={{ height: `${orn.stringH}px` }} />
                  <span
                    className="ornament-ball"
                    style={{
                      width: `${orn.size}px`,
                      height: `${orn.size}px`,
                      background: `radial-gradient(circle at 32% 30%, #fff9db 0%, ${orn.color} 58%, rgba(0, 0, 0, 0.25) 100%)`
                    }}
                  />
                </motion.div>
              ))}
            </div>

            <button
              type="button"
              className="wish-modal-close"
              onClick={onClose}
              aria-label={t.closeLabel}
            >
              <X size={18} />
            </button>

            <div className="wish-modal-inner">
              <motion.h2
                className="wish-modal-title"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                {t.modalTitle}
              </motion.h2>
              <p className="wish-modal-sub">{t.modalSubtitle}</p>

              <motion.div
                className="wish-modal-card-wrap"
                initial={{ opacity: 0, y: 16, rotate: -1.5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 0.16, type: "spring", stiffness: 220, damping: 20 }}
              >
                <PostcardLetter name={name} department={department} message={message} language={language} />
              </motion.div>

              <p className="wish-share-label">{t.shareLabel}</p>

              <div className="wish-modal-actions">
                <motion.button
                  type="button"
                  className="wish-copy-btn"
                  onClick={handleCopy}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? t.copied : t.copyWish}
                </motion.button>

                <motion.button
                  type="button"
                  className="wish-primary-btn"
                  onClick={onClose}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Sparkles size={16} />
                  {t.writeAnother}
                </motion.button>
              </div>
            </div>

            {/* Snowy Pine Silhouette Footer */}
            <div className="wish-modal-snowscape" aria-hidden="true">
              <div className="snow-trees">
                <span>🌲</span>
                <span>🎄</span>
                <span>🌲</span>
                <span>🎄</span>
                <span>🌲</span>
                <span>🎄</span>
                <span>🎅</span>
              </div>
              <div className="snow-hill" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
