import React, { useRef, useState } from "react";
import { STORY_SLIDES } from "../data/letter";
import { Track } from "../data/mixtape";
import { formatTime } from "../audio/mixtapePlayer";
import { PauseIcon, PlayIcon, WildflowerSprig } from "./BotanicalMarks";

interface StoryDeckProps {
  trackOne: Track;
  isCurrentTrack: boolean;
  isPlaying: boolean;
  playbackMode: "synth" | "audio";
  elapsedSec: number;
  durationSec: number;
  onToggleTrackOne: () => void;
  onGoToTimeline: () => void;
}

export const StoryDeck: React.FC<StoryDeckProps> = ({
  trackOne,
  isCurrentTrack,
  isPlaying,
  playbackMode,
  elapsedSec,
  durationSec,
  onToggleTrackOne,
  onGoToTimeline,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const touchStartX = useRef<number | null>(null);

  const slide = STORY_SLIDES[slideIndex];
  const activelyPlaying = isCurrentTrack && isPlaying;
  const shownElapsed = isCurrentTrack ? elapsedSec : 0;

  const goToIndex = (nextIdx: number) => {
    if (nextIdx === slideIndex) return;
    setDirection(nextIdx > slideIndex ? "next" : "prev");
    setSlideIndex(nextIdx);
  };

  const goPrev = () => {
    if (slideIndex > 0) {
      goToIndex(slideIndex - 1);
    }
  };

  const goNext = () => {
    if (slideIndex < STORY_SLIDES.length - 1) {
      goToIndex(slideIndex + 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (diff < -40) goNext();
    if (diff > 40) goPrev();
  };

  return (
    <section className="pocket-view" aria-label="Kartu cerita Track 01">
      <div className="story-progress" role="tablist" aria-label="Bab cerita">
        {STORY_SLIDES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === slideIndex}
            aria-label={`Bab ${idx + 1}: ${item.title}`}
            onClick={() => goToIndex(idx)}
            className={`story-progress__bar ${
              idx <= slideIndex ? "story-progress__bar--active" : ""
            }`}
          />
        ))}
      </div>

      <article
        className="story-card"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          key={slide.id}
          className={`story-slide-content ${
            direction === "next"
              ? "story-slide-content--next"
              : "story-slide-content--prev"
          }`}
        >
          <p className="pocket-kicker">{slide.tag}</p>
          <h1 className="story-card__title">{slide.title}</h1>
          <p className="story-card__body">{slide.body}</p>
        </div>

        <div className="story-vinyl-box">
          <button
            type="button"
            onClick={onToggleTrackOne}
            className="vinyl-tap-btn"
            aria-label={
              activelyPlaying
                ? "Jeda Track 01 WILDFLOWER"
                : "Putar Track 01 WILDFLOWER"
            }
          >
            <span className={`vinyl-disc ${activelyPlaying ? "vinyl-disc--spinning" : ""}`}>
              <span className="vinyl-disc__grooves" />
              <span className="vinyl-disc__label">
                <WildflowerSprig className="vinyl-disc__sprig" />
                <span className="vinyl-disc__code">01</span>
              </span>
            </span>
          </button>

          <div className="story-vinyl-meta">
            <div>
              <p className="story-vinyl-meta__title">{trackOne.title}</p>
              <p className="story-vinyl-meta__artist">{trackOne.artist}</p>
            </div>
            <button
              type="button"
              onClick={onToggleTrackOne}
              className="play-circle-btn"
              aria-label={activelyPlaying ? "Jeda WILDFLOWER" : "Putar WILDFLOWER"}
            >
              {activelyPlaying ? (
                <PauseIcon className="icon-20" />
              ) : (
                <PlayIcon className="icon-20" />
              )}
            </button>
          </div>

          <p className="story-vinyl-meta__time tabular-nums">
            {activelyPlaying ? "Sedang diputar" : "Ketuk piringan untuk putar"} •{" "}
            {formatTime(shownElapsed)} / {formatTime(durationSec)}
          </p>
          {playbackMode === "synth" && (
            <p className="story-vinyl-meta__source">
              Pratinjau nada WILDFLOWER aktif. Taruh <code>wildflower.mp3</code> di{" "}
              <code>src/assets/audio/</code> untuk memutar lagu aslinya.
            </p>
          )}
        </div>

        <p key={`${slide.id}-detail`} className="story-card__detail">
          {slide.detail}
        </p>

        <div className="story-card__nav">
          <button
            type="button"
            onClick={goPrev}
            disabled={slideIndex === 0}
            className="btn-ghost"
          >
            Sebelumnya
          </button>

          {slideIndex < STORY_SLIDES.length - 1 ? (
            <button type="button" onClick={goNext} className="btn-primary">
              Kartu Berikutnya ({slideIndex + 1}/{STORY_SLIDES.length})
            </button>
          ) : (
            <button type="button" onClick={onGoToTimeline} className="btn-primary">
              Buka Linimasa
            </button>
          )}
        </div>
      </article>
    </section>
  );
};
