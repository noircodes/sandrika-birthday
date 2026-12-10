import React, { useEffect, useRef, useState } from "react";
import { UNLOCK_CONFIG } from "../data/letter";
import { WildflowerSprig } from "./BotanicalMarks";

interface UnlockGateProps {
  onUnlock: () => void;
}

type SongChoice = "wildflower" | "windflower";
type PopupState = "none" | "tease" | "correct";

export const UnlockGate: React.FC<UnlockGateProps> = ({ onUnlock }) => {
  const [firstPick, setFirstPick] = useState<SongChoice | null>(null);
  const [popup, setPopup] = useState<PopupState>("none");
  const [isOpening, setIsOpening] = useState(false);
  const dialogBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (popup === "none") return;
    dialogBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && popup === "tease") {
        setPopup("none");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [popup]);

  const handleChoose = (choice: SongChoice) => {
    if (firstPick === null || firstPick === choice) {
      setFirstPick(choice);
      setPopup("tease");
      return;
    }
    setPopup("correct");
  };

  const handleContinue = () => {
    setPopup("none");
    setIsOpening(true);
    window.setTimeout(() => {
      onUnlock();
    }, 260);
  };

  return (
    <main className="unlock-screen">
      <section
        className={`unlock-card ${isOpening ? "unlock-card--opening" : ""}`}
        aria-labelledby="unlock-heading"
      >
        <div className="unlock-card__botanical" aria-hidden="true">
          <WildflowerSprig className="unlock-sprig" />
        </div>

        <p className="unlock-card__date">
          {UNLOCK_CONFIG.birthdayDate} • Untuk {UNLOCK_CONFIG.recipientName}
        </p>

        <h1 id="unlock-heading" className="unlock-card__title">
          Sebelum masuk, ayo coba jawab ini dengan benarr!! 😗
        </h1>

        <p className="unlock-card__lead">
          Pilih jawaban yang benar untuk membuka buku kenangan dan memutar backsound.
        </p>

        <div className="unlock-quiz">
          <p className="unlock-form__label">{UNLOCK_CONFIG.question}</p>

          <div className="choice-grid" role="group" aria-label="Pilihan lagu">
            <button
              type="button"
              onClick={() => handleChoose("wildflower")}
              className={`choice-card ${firstPick === "wildflower" ? "choice-card--tried" : ""}`}
            >
              <span className="choice-card__name">wildflower</span>
            </button>

            <button
              type="button"
              onClick={() => handleChoose("windflower")}
              className={`choice-card ${firstPick === "windflower" ? "choice-card--tried" : ""}`}
            >
              <span className="choice-card__name">windflower</span>
            </button>
          </div>
        </div>
      </section>

      {popup !== "none" && (
        <div
          className="unlock-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="unlock-popup-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && popup === "tease") {
              setPopup("none");
            }
          }}
        >
          <div className="unlock-modal-card">
            <WildflowerSprig className="unlock-modal-sprig" />

            {popup === "tease" ? (
              <>
                <h2 id="unlock-popup-title" className="unlock-modal-title">
                  yang bener kamu rara, coba inget-inget lagi
                </h2>
                <button
                  ref={dialogBtnRef}
                  type="button"
                  onClick={() => setPopup("none")}
                  className="btn-secondary"
                >
                  Pilih lagi
                </button>
              </>
            ) : (
              <>
                <h2 id="unlock-popup-title" className="unlock-modal-title">
                  nah, ini baru bener
                </h2>
                <button
                  ref={dialogBtnRef}
                  type="button"
                  onClick={handleContinue}
                  className="btn-primary"
                >
                  Lanjut ke halaman berikutnya
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
