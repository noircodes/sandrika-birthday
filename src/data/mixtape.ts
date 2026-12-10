export interface Track {
  id: string;
  number: string;
  title: string;
  artist: string;
  albumOrEra: string;
  /** Otomatis terisi jika file audio (mis. wildflower.mp3) ada di src/assets/audio/. */
  audioSrc?: string;
  /** Nada akor Web Audio lembut (F#m9 - Dmaj7 - A - E) sebagai pratinjau jika MP3 belum dipasang. */
  synthChords: number[][];
  synthBpm: number;
  previewDurationSec: number;
}

const localAudioModules = import.meta.glob(
  "../assets/audio/*.{mp3,m4a,ogg,wav,MP3,M4A,OGG,WAV}",
  { eager: true, query: "?url", import: "default" }
) as Record<string, string>;

function findWildflowerAudio(): string | undefined {
  const entries = Object.entries(localAudioModules);
  if (entries.length === 0) return undefined;
  const preferred = entries.find(([path]) =>
    path.toLowerCase().includes("wildflower")
  );
  return (preferred ?? entries[0])[1];
}

export const BACKSOUND_TRACK: Track = {
  id: "wildflower",
  number: "01",
  title: "WILDFLOWER",
  artist: "Billie Eilish",
  albumOrEra: "HIT ME HARD AND SOFT",
  audioSrc: findWildflowerAudio(),
  // F#m7 -> Dmaj7 -> Aadd9 -> E6 (arpeggio hangat bertempo lambat)
  synthChords: [
    [185.0, 220.0, 277.18, 329.63],
    [146.83, 220.0, 277.18, 369.99],
    [220.0, 277.18, 329.63, 493.88],
    [164.81, 246.94, 277.18, 415.3],
  ],
  synthBpm: 74,
  previewDurationSec: 261,
};

export const MIXTAPE_TRACKS: Track[] = [BACKSOUND_TRACK];
