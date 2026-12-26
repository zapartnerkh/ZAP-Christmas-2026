"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

interface MemoriesGalleryProps {
  images: string[];
}

export function MemoriesGallery({ images }: MemoriesGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [marqueePlaying, setMarqueePlaying] = useState(true);

  useEffect(() => {
    if (selectedIndex === null || images.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, images.length]);

  // Even-length half-track so alternating one-up / one-down wave stays seamless across the loop
  const marqueeHalf = useMemo(() => {
    if (images.length === 0) return [];
    let repeatCount = Math.max(1, Math.ceil(6 / images.length));
    if ((repeatCount * images.length) % 2 !== 0) {
      repeatCount += 1;
    }
    const list: { src: string; origIdx: number; key: string }[] = [];
    for (let r = 0; r < repeatCount; r++) {
      images.forEach((src, idx) => {
        list.push({ src, origIdx: idx, key: `${r}-${idx}` });
      });
    }
    return list;
  }, [images]);

  if (images.length === 0) return null;

  const activeSrc = selectedIndex !== null ? images[selectedIndex] : null;
  const durationSec = Math.max(26, marqueeHalf.length * 4.8);

  return (
    <section className="gallery-section section" id="memories-gallery" aria-label="Memories Gallery">
      <div className="gallery-marquee-wrap">
        <div className={`gallery-marquee-viewport ${marqueePlaying ? "" : "is-paused"}`}>
          <div className="gallery-marquee-track" style={{ animationDuration: `${durationSec}s` }}>
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                className="gallery-marquee-group"
                aria-hidden={copyIdx === 1 ? true : undefined}
              >
                {marqueeHalf.map(({ src, origIdx, key }) => (
                  <button
                    key={`${copyIdx}-${key}`}
                    type="button"
                    className="gallery-marquee-item"
                    onClick={() => setSelectedIndex(origIdx)}
                    aria-label={`Open gallery photo ${origIdx + 1}`}
                  >
                    <div className="gallery-card gallery-card-photo-only gallery-marquee-card">
                      <div className="gallery-photo-frame">
                        <Image
                          src={src}
                          alt={`ZAP gallery photo ${origIdx + 1}`}
                          fill
                          sizes="(max-width: 640px) 240px, (max-width: 900px) 300px, 360px"
                          className="gallery-photo-img"
                        />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="gallery-marquee-controls">
          <button
            type="button"
            className={`showcase-auto-pill ${marqueePlaying ? "is-live" : ""}`}
            onClick={() => setMarqueePlaying((p) => !p)}
            aria-label={marqueePlaying ? "Pause gallery scroll" : "Resume gallery scroll"}
          >
            {marqueePlaying ? <Pause size={11} /> : <Play size={11} />}
            <span>{marqueePlaying ? "AUTO" : "PAUSED"}</span>
          </button>
        </div>
      </div>

      {/* Picture-Only Fullscreen Image Lightbox */}
      <AnimatePresence>
        {activeSrc && selectedIndex !== null && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery photo preview"
          >
            <motion.div
              className="lightbox-panel lightbox-photo-only"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
              >
                <X size={20} />
              </button>

              <div className="lightbox-image-stage lightbox-stage-full">
                {images.length > 1 && (
                  <button
                    type="button"
                    className="lightbox-nav prev"
                    onClick={() => setSelectedIndex((selectedIndex - 1 + images.length) % images.length)}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={22} />
                  </button>
                )}

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeSrc}
                  alt={`ZAP gallery photo ${selectedIndex + 1}`}
                  className="lightbox-img"
                />

                {images.length > 1 && (
                  <button
                    type="button"
                    className="lightbox-nav next"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % images.length)}
                    aria-label="Next photo"
                  >
                    <ChevronRight size={22} />
                  </button>
                )}
              </div>

              <div className="lightbox-counter-bar">
                <span className="lightbox-counter">
                  {selectedIndex + 1} / {images.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
