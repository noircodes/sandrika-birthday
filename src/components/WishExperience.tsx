import React, { useState } from "react";
import { BIRTHDAY_LETTER } from "../data/letter";
import { WildflowerSprig } from "./BotanicalMarks";

interface WishExperienceProps {
  onCandleBlown: (remainingLit: number) => void;
}

const CANDLE_LABELS = ["Lalu", "11 Des", "Nanti"];

export const WishExperience: React.FC<WishExperienceProps> = ({
  onCandleBlown,
}) => {
  const [letterOpen, setLetterOpen] = useState(false);
  const [candlesLit, setCandlesLit] = useState<boolean[]>([true, true, true]);

  const litCount = candlesLit.filter(Boolean).length;
  const allBlownOut = litCount === 0;

  const handleBlowCandle = (index: number) => {
    if (!candlesLit[index]) return;
    const next = candlesLit.map((lit, i) => (i === index ? false : lit));
    const remaining = next.filter(Boolean).length;
    setCandlesLit(next);
    onCandleBlown(remaining);
  };

  const handleRelight = () => {
    setCandlesLit([true, true, true]);
  };

  return (
    <section className="pocket-view" aria-label="Surat ulang tahun dan lilin harapan">
      <div className="pocket-letter-card">
        <div className="pocket-letter-card__top">
          <div>
            <p className="pocket-kicker">Surat Ulang Tahun</p>
            <h2 className="pocket-heading">{BIRTHDAY_LETTER.heading}</h2>
          </div>
          <button
            type="button"
            onClick={() => setLetterOpen((prev) => !prev)}
            aria-expanded={letterOpen}
            className="btn-secondary"
          >
            {letterOpen ? "Lipat Surat" : "Buka Surat"}
          </button>
        </div>

        {!letterOpen ? (
          <button
            type="button"
            onClick={() => setLetterOpen(true)}
            className="folded-note-btn"
          >
            <WildflowerSprig className="folded-note-btn__sprig" />
            <span>Ketuk untuk membuka catatan 11 Desember</span>
          </button>
        ) : (
          <div className="letter-sheet__body">
            <p className="letter-salutation">{BIRTHDAY_LETTER.salutation}</p>
            {BIRTHDAY_LETTER.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
            <div className="letter-signoff">
              <p>{BIRTHDAY_LETTER.closing}</p>
              <p className="letter-signature">{BIRTHDAY_LETTER.signature}</p>
            </div>
          </div>
        )}
      </div>

      <div className="candle-wish-card" aria-live="polite">
        <p className="pocket-kicker">Harapan Interaktif</p>
        <h3 className="wish-card__title">
          {allBlownOut
            ? BIRTHDAY_LETTER.wishRevealTitle
            : "Ketuk setiap lilin untuk membuat harapan"}
        </h3>

        {!allBlownOut ? (
          <p className="candle-instruction">
            {litCount === 3
              ? "3 lilin menyala untuk 11 Desember. Ketuk tiap api untuk meniupnya."
              : `Tersisa ${litCount} lilin lagi untuk ditiup.`}
          </p>
        ) : null}

        <div className="candles-row" role="group" aria-label="Lilin ulang tahun">
          {candlesLit.map((isLit, idx) => (
            <button
              key={CANDLE_LABELS[idx]}
              type="button"
              onClick={() => handleBlowCandle(idx)}
              disabled={!isLit}
              aria-label={
                isLit
                  ? `Tiup lilin ${CANDLE_LABELS[idx]}`
                  : `Lilin ${CANDLE_LABELS[idx]} sudah padam`
              }
              className={`candle-btn ${isLit ? "candle-btn--lit" : "candle-btn--out"}`}
            >
              <span className="candle-flame-slot" aria-hidden="true">
                {isLit ? (
                  <span className="candle-flame" />
                ) : (
                  <span className="candle-smoke">~</span>
                )}
              </span>
              <span className="candle-stick" aria-hidden="true" />
              <span className="candle-label">{CANDLE_LABELS[idx]}</span>
            </button>
          ))}
        </div>

        {allBlownOut && (
          <div className="wish-reveal-box">
            <p className="wish-card__body">{BIRTHDAY_LETTER.wishRevealBody}</p>
            <p className="wish-card__footnote">{BIRTHDAY_LETTER.wishFootnote}</p>
            <button type="button" onClick={handleRelight} className="btn-ghost">
              Nyalakan ulang lilin
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
