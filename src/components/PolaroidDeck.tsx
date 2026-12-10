import React, { useRef, useState } from "react";
import { PolaroidMemory } from "../data/memories";
import { FlipIcon, PolaroidBotanicalSketch } from "./BotanicalMarks";

interface PolaroidDeckProps {
  memories: PolaroidMemory[];
  onGoToWish: () => void;
}

export const PolaroidDeck: React.FC<PolaroidDeckProps> = ({
  memories,
  onGoToWish,
}) => {
  const [viewMode, setViewMode] = useState<"stack" | "grid">("stack");
  const [activeIndex, setActiveIndex] = useState(0);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const currentMemory = memories[activeIndex] ?? memories[0];

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % memories.length);
  };

  const handleShuffle = () => {
    if (memories.length <= 1) return;
    let next = activeIndex;
    while (next === activeIndex) {
      next = Math.floor(Math.random() * memories.length);
    }
    setActiveIndex(next);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (diff < -40) handleNext();
    if (diff > 40) handlePrev();
  };

  const renderPolaroidCard = (memory: PolaroidMemory, compact = false) => {
    const isFlipped = Boolean(flippedIds[memory.id]);
    const showRealImage = Boolean(memory.imageSrc) && !brokenImages[memory.id];

    return (
      <button
        key={memory.id}
        type="button"
        onClick={() => toggleFlip(memory.id)}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? `Balikkan ${memory.caption} ke sisi foto`
            : `Balikkan ${memory.caption} untuk membaca catatan`
        }
        className={`flip-polaroid ${isFlipped ? "flip-polaroid--flipped" : ""} ${
          compact ? "flip-polaroid--compact" : ""
        }`}
      >
        <div className="flip-polaroid__inner">
          <div className="flip-polaroid__face flip-polaroid__front">
            <span className="polaroid-tape" aria-hidden="true" />
            <div className="polaroid-frame">
              {showRealImage ? (
                <img
                  src={memory.imageSrc}
                  alt={memory.caption}
                  loading="lazy"
                  decoding="async"
                  className="polaroid-img"
                  onError={() =>
                    setBrokenImages((prev) => ({ ...prev, [memory.id]: true }))
                  }
                />
              ) : (
                <div className="polaroid-placeholder">
                  <PolaroidBotanicalSketch variant={memory.botanicalVariant} />
                  <span className="polaroid-placeholder__label">
                    [{memory.slotLabel}]
                  </span>
                </div>
              )}
            </div>

            <div className="polaroid-caption-row">
              <span className="polaroid-caption">{memory.caption}</span>
              <span className="polaroid-flip-hint">
                <FlipIcon className="icon-18" />
                <span>Balik</span>
              </span>
            </div>
          </div>

          <div className="flip-polaroid__face flip-polaroid__back">
            <p className="polaroid-back__date">{memory.dateLabel}</p>
            <p className="polaroid-back__title">{memory.caption}</p>
            <p className="polaroid-back__story">{memory.story}</p>
            <span className="polaroid-back__prompt">Ketuk untuk balik lagi</span>
          </div>
        </div>
      </button>
    );
  };

  return (
    <section className="pocket-view" aria-label="Galeri kenangan Polaroid">
      <div className="deck-toolbar">
        <div>
          <p className="pocket-kicker">Galeri Kenangan</p>
          <h2 className="pocket-heading">Ketuk Polaroid untuk membalik</h2>
        </div>

        <button
          type="button"
          onClick={() =>
            setViewMode((prev) => (prev === "stack" ? "grid" : "stack"))
          }
          className="btn-secondary"
        >
          {viewMode === "stack" ? "Lihat Grid" : "Tumpukan"}
        </button>
      </div>

      {viewMode === "stack" ? (
        <div
          className="polaroid-stack-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {renderPolaroidCard(currentMemory, false)}

          <div className="stack-controls">
            <button type="button" onClick={handlePrev} className="btn-ghost">
              Kembali
            </button>
            <span className="stack-counter tabular-nums">
              {activeIndex + 1} / {memories.length}
            </span>
            <button type="button" onClick={handleShuffle} className="btn-ghost">
              Acak
            </button>
            {activeIndex < memories.length - 1 ? (
              <button type="button" onClick={handleNext} className="btn-primary">
                Lanjut
              </button>
            ) : (
              <button type="button" onClick={onGoToWish} className="btn-primary">
                Lanjut ke Harapan
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="polaroid-pocket-grid">
          {memories.map((memory) => renderPolaroidCard(memory, true))}
        </div>
      )}
    </section>
  );
};
