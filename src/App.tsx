import React, { useEffect, useState } from "react";
import { BACKSOUND_TRACK, MIXTAPE_TRACKS, Track } from "./data/mixtape";
import { POLAROID_MEMORIES } from "./data/memories";
import { RELATIONSHIP_TIMELINE } from "./data/timeline";
import { mixtapePlayer, PlaybackSnapshot } from "./audio/mixtapePlayer";
import { UnlockGate } from "./components/UnlockGate";
import { StoryDeck } from "./components/StoryDeck";
import { TimelineDeck } from "./components/TimelineDeck";
import { PolaroidDeck } from "./components/PolaroidDeck";
import { WishExperience } from "./components/WishExperience";
import { PauseIcon, PlayIcon, WildflowerSprig } from "./components/BotanicalMarks";

type PocketTab = "story" | "timeline" | "polaroids" | "wish";

const FAVORITES_KEY = "rara-timeline-favorites-v1";

export const App: React.FC = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState<PocketTab>("story");
  const [isMuted, setIsMuted] = useState(false);
  const [savedMilestones, setSavedMilestones] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(FAVORITES_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [playback, setPlayback] = useState<PlaybackSnapshot>(() =>
    mixtapePlayer.getSnapshot()
  );

  useEffect(() => {
    return mixtapePlayer.subscribe(setPlayback);
  }, []);

  const currentTrack = BACKSOUND_TRACK;

  const handleUnlock = () => {
    setIsUnlocked(true);
    setActiveTab("story");
    void mixtapePlayer.playTrack(BACKSOUND_TRACK, true);
  };

  const handleLock = () => {
    mixtapePlayer.pause();
    setIsUnlocked(false);
  };

  const handleToggleBacksound = (track: Track = BACKSOUND_TRACK) => {
    void mixtapePlayer.togglePlay(track);
  };

  const handleToggleSaveMilestone = (id: string) => {
    setSavedMilestones((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage restrictions in private mode
      }
      return next;
    });
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    mixtapePlayer.setMuted(nextMuted);
  };

  const handleCandleBlown = (remainingLit: number) => {
    mixtapePlayer.playChime(remainingLit === 0 ? 1.25 : 1);
  };

  if (!isUnlocked) {
    return <UnlockGate onUnlock={handleUnlock} />;
  }

  return (
    <div className="pocket-backdrop">
      <div className="pocket-frame">
        <header className="pocket-topbar">
          <div className="pocket-topbar__brand">
            <WildflowerSprig className="pocket-topbar__sprig" />
            <div className="pocket-topbar__meta">
              <span className="pocket-topbar__title">Rara • 11 Des</span>
              <span className="pocket-topbar__now">
                {playback.isPlaying ? "Diputar" : "Jeda"}: Billie Eilish - WILDFLOWER
              </span>
            </div>
          </div>

          <div className="pocket-topbar__actions">
            <button
              type="button"
              onClick={() => handleToggleBacksound(currentTrack)}
              className="mini-play-btn"
              aria-label={
                playback.isPlaying
                  ? "Jeda backsound Billie Eilish - WILDFLOWER"
                  : "Putar backsound Billie Eilish - WILDFLOWER"
              }
            >
              {playback.isPlaying ? (
                <PauseIcon className="icon-18" />
              ) : (
                <PlayIcon className="icon-18" />
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              className="mini-text-btn"
              aria-pressed={isMuted}
            >
              {isMuted ? "Suara" : "Bisu"}
            </button>

            <button type="button" onClick={handleLock} className="mini-text-btn">
              Kunci
            </button>
          </div>
        </header>

        <main className="pocket-stage">
          {activeTab === "story" && (
            <StoryDeck
              trackOne={BACKSOUND_TRACK}
              isCurrentTrack={true}
              isPlaying={playback.isPlaying}
              playbackMode={playback.mode}
              elapsedSec={playback.elapsedSec}
              durationSec={playback.durationSec}
              onToggleTrackOne={() => handleToggleBacksound(BACKSOUND_TRACK)}
              onGoToTimeline={() => setActiveTab("timeline")}
            />
          )}

          {activeTab === "timeline" && (
            <TimelineDeck
              milestones={RELATIONSHIP_TIMELINE}
              tracks={MIXTAPE_TRACKS}
              currentTrackId={currentTrack.id}
              isPlaying={playback.isPlaying}
              savedMilestones={savedMilestones}
              onToggleTrack={handleToggleBacksound}
              onToggleSaveMilestone={handleToggleSaveMilestone}
              onGoToPhotos={() => setActiveTab("polaroids")}
            />
          )}

          {activeTab === "polaroids" && (
            <PolaroidDeck
              memories={POLAROID_MEMORIES}
              onGoToWish={() => setActiveTab("wish")}
            />
          )}

          {activeTab === "wish" && (
            <WishExperience onCandleBlown={handleCandleBlown} />
          )}
        </main>

        <nav className="pocket-dock" aria-label="Bagian buku kenangan">
          {(
            [
              { id: "story", label: "01 Cerita" },
              { id: "timeline", label: "02 Linimasa" },
              { id: "polaroids", label: "03 Kenangan" },
              { id: "wish", label: "04 Harapan" },
            ] as const
          ).map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-current={selected ? "page" : undefined}
                className={`dock-tab ${selected ? "dock-tab--active" : ""}`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
