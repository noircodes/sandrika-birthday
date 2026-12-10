import React, { useRef, useState } from "react";
import { Track } from "../data/mixtape";
import { TimelineMilestone } from "../data/timeline";
import {
  HeartIcon,
  PauseIcon,
  PlayIcon,
  PolaroidBotanicalSketch,
} from "./BotanicalMarks";

interface TimelineDeckProps {
  milestones: TimelineMilestone[];
  tracks: Track[];
  currentTrackId: string;
  isPlaying: boolean;
  savedMilestones: Record<string, boolean>;
  onToggleTrack: (track: Track) => void;
  onToggleSaveMilestone: (id: string) => void;
  onGoToPhotos: () => void;
}

export const TimelineDeck: React.FC<TimelineDeckProps> = ({
  milestones,
  tracks,
  currentTrackId,
  isPlaying,
  savedMilestones,
  onToggleTrack,
  onToggleSaveMilestone,
  onGoToPhotos,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mediaIndexes, setMediaIndexes] = useState<Record<string, number>>({});
  const [brokenMedia, setBrokenMedia] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const activeMilestone = milestones[activeIndex] ?? milestones[0];
  const progressPct =
    milestones.length > 1
      ? Math.round((activeIndex / (milestones.length - 1)) * 100)
      : 100;

  const goPrev = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => Math.min(milestones.length - 1, prev + 1));
  };

  const setMilestoneMediaIndex = (milestoneId: string, nextIdx: number) => {
    setMediaIndexes((prev) => ({ ...prev, [milestoneId]: nextIdx }));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - touchStartX.current;
    const dy = touch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      if (dx > 0) goPrev();
    }
  };

  return (
    <section className="pocket-view" aria-label="Linimasa hubungan November hingga sekarang">
      <div className="timeline-header">
        <div>
          <p className="pocket-kicker">November hingga Sekarang</p>
          <h2 className="pocket-heading">Linimasa Cerita Kita</h2>
        </div>
        <span className="timeline-counter tabular-nums">
          {activeMilestone.step} / 0{milestones.length}
        </span>
      </div>

      {/* Penggaris Bulan November -> Kini */}
      <div className="timeline-ruler" role="tablist" aria-label="Pilih bulan dari November ke sekarang">
        <div className="timeline-ruler__track" aria-hidden="true">
          <div
            className="timeline-ruler__fill"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="timeline-ruler__stops">
          {milestones.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            const isReached = idx <= activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`${item.dateLabel}: ${item.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`ruler-stop ${
                  isCurrent
                    ? "ruler-stop--current"
                    : isReached
                    ? "ruler-stop--reached"
                    : ""
                }`}
              >
                {item.monthChip}
              </button>
            );
          })}
        </div>
      </div>

      {/* Carousel Horizontal Antar Linimasa */}
      <div
        className="timeline-carousel"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="timeline-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {milestones.map((item, idx) => {
            const isCurrentSlide = idx === activeIndex;
            const mediaList = Array.isArray(item.media) ? item.media : [];
            const mediaIdx = Math.min(
              mediaIndexes[item.id] ?? 0,
              Math.max(0, mediaList.length - 1)
            );
            const activeMedia = mediaList[mediaIdx];
            const mediaKey = `${item.id}-${mediaIdx}`;
            const hasMedia =
              Boolean(activeMedia?.src) && !brokenMedia[mediaKey];
            const hasMultipleMedia = mediaList.length > 1;

            const isSaved = Boolean(savedMilestones[item.id]);
            const linkedTrack = item.trackId
              ? tracks.find((t) => t.id === item.trackId)
              : undefined;
            const trackPlaying =
              linkedTrack && currentTrackId === linkedTrack.id && isPlaying;

            return (
              <article
                key={item.id}
                aria-hidden={!isCurrentSlide}
                className="timeline-slide"
              >
                <div className="timeline-media">
                  {hasMedia && activeMedia.type === "video" ? (
                    <video
                      key={mediaKey}
                      src={activeMedia.src}
                      poster={activeMedia.posterSrc}
                      controls
                      playsInline
                      preload="metadata"
                      tabIndex={isCurrentSlide ? 0 : -1}
                      className="timeline-media__video"
                      onError={() =>
                        setBrokenMedia((prev) => ({ ...prev, [mediaKey]: true }))
                      }
                    />
                  ) : hasMedia && activeMedia.type === "photo" ? (
                    <img
                      key={mediaKey}
                      src={activeMedia.src}
                      alt={`${item.title} (${mediaIdx + 1} dari ${mediaList.length})`}
                      loading="lazy"
                      decoding="async"
                      className="timeline-media__img"
                      onError={() =>
                        setBrokenMedia((prev) => ({ ...prev, [mediaKey]: true }))
                      }
                    />
                  ) : (
                    <div className="timeline-media__placeholder">
                      <PolaroidBotanicalSketch variant={item.botanicalVariant} />
                      <span className="timeline-media__badge">
                        {activeMedia?.type === "video" ? "Slot Video + Foto" : "Slot Foto + Video"}
                      </span>
                      <span className="timeline-media__label">
                        [{activeMedia?.slotLabel}]
                      </span>
                      <span className="timeline-media__hint">
                        Taruh file di <code>public/media/</code> lalu isi di{" "}
                        <code>src/data/timeline.ts</code>
                      </span>
                    </div>
                  )}
                </div>

                {hasMultipleMedia && (
                  <div
                    className="media-carousel-bar"
                    aria-label={`Navigasi foto ${item.title}`}
                  >
                    <button
                      type="button"
                      tabIndex={isCurrentSlide ? 0 : -1}
                      onClick={() =>
                        setMilestoneMediaIndex(
                          item.id,
                          (mediaIdx - 1 + mediaList.length) % mediaList.length
                        )
                      }
                      className="media-nav-btn"
                      aria-label="Foto sebelumnya"
                    >
                      &lsaquo; Sebelum
                    </button>

                    <div className="media-dots" aria-hidden="true">
                      {mediaList.map((_, dotIdx) => (
                        <span
                          key={dotIdx}
                          className={`media-dot ${
                            dotIdx === mediaIdx ? "media-dot--active" : ""
                          }`}
                        />
                      ))}
                      <span className="media-count tabular-nums">
                        {mediaIdx + 1}/{mediaList.length}
                      </span>
                    </div>

                    <button
                      type="button"
                      tabIndex={isCurrentSlide ? 0 : -1}
                      onClick={() =>
                        setMilestoneMediaIndex(
                          item.id,
                          (mediaIdx + 1) % mediaList.length
                        )
                      }
                      className="media-nav-btn"
                      aria-label="Foto berikutnya"
                    >
                      Lanjut &rsaquo;
                    </button>
                  </div>
                )}

                <div className="timeline-slide__body">
                  <p className="timeline-slide__date">{item.dateLabel}</p>
                  <h3 className="timeline-slide__title">{item.title}</h3>
                  <p className="timeline-slide__story">{item.story}</p>

                  <div className="timeline-slide__actions">
                    {linkedTrack && (
                      <button
                        type="button"
                        tabIndex={isCurrentSlide ? 0 : -1}
                        onClick={() => onToggleTrack(linkedTrack)}
                        className="btn-primary"
                      >
                        {trackPlaying ? (
                          <PauseIcon className="icon-18" />
                        ) : (
                          <PlayIcon className="icon-18" />
                        )}
                        <span className="vine-btn-label">
                          {trackPlaying
                            ? `Jeda ${linkedTrack.title}`
                            : `Putar ${linkedTrack.title}`}
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      tabIndex={isCurrentSlide ? 0 : -1}
                      onClick={() => onToggleSaveMilestone(item.id)}
                      aria-pressed={isSaved}
                      className={`heart-pill-btn ${
                        isSaved ? "heart-pill-btn--liked" : ""
                      }`}
                    >
                      <HeartIcon filled={isSaved} className="icon-18" />
                      <span>{isSaved ? "Difavoritkan" : "Favorit"}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <p className="timeline-swipe-hint">
        Geser kiri atau kanan, atau ketuk bulan di atas untuk berpindah.
      </p>

      <div className="stack-controls">
        <button
          type="button"
          onClick={goPrev}
          disabled={activeIndex === 0}
          className="btn-ghost"
        >
          Slide Sebelumnya
        </button>

        {activeIndex < milestones.length - 1 ? (
          <button type="button" onClick={goNext} className="btn-primary">
            Berikutnya ({milestones[activeIndex + 1]?.monthChip})
          </button>
        ) : (
          <button type="button" onClick={onGoToPhotos} className="btn-primary">
            Buka Foto
          </button>
        )}
      </div>
    </section>
  );
};
