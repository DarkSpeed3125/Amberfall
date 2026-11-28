
"use client";

import { useEffect, useState } from "react";
import { getAchievements } from "@/Components/utils/achievements";
import {
  achievementData,
  Achievement,
} from "@/Components/utils/achievementsData";
import "./Achievements.css";

const LETTER_STORAGE_KEY = "amberfall-completion-letter";

export default function Achievements() {
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [selectedAchievement, setSelectedAchievement] =
    useState<Achievement | null>(null);

  const [letterAvailable, setLetterAvailable] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  useEffect(() => {
    const unlocked = getAchievements();
    setUnlockedAchievements(unlocked);

    const hasCompletedCollection = achievementData.every((achievement) =>
      unlocked.includes(achievement.id)
    );

    if (hasCompletedCollection) {
      const letterAlreadyUnlocked =
        localStorage.getItem(LETTER_STORAGE_KEY) === "true";

      setLetterAvailable(true);

      if (!letterAlreadyUnlocked) {
        localStorage.setItem(LETTER_STORAGE_KEY, "true");
        setShowLetter(true);
      }
    }
  }, []);

  const unlockedCount = achievementData.filter((achievement) =>
    unlockedAchievements.includes(achievement.id)
  ).length;

  return (
    <main className="achievement-room">
      <div className="achievement-vignette" />

      {/* Gallery Header */}
      <header className="achievement-header">
        <p className="achievement-eyebrow">
          THE LAST HARVEST OF AMBERFALL
        </p>

        <h1>Hall of Achievements</h1>

        <p className="achievement-subtitle">
          Every ending tells a story. Every adventure leaves its mark.
        </p>

        <div className="achievement-progress">
          <span>COLLECTION</span>

          <strong>
            {unlockedCount} / {achievementData.length}
          </strong>

          <div className="achievement-progress-track">
            <div
              className="achievement-progress-fill"
              style={{
                width: `${
                  (unlockedCount / achievementData.length) * 100
                }%`,
              }}
            />
          </div>
        </div>
      </header>

      {/* Completion Letter Envelope */}
      {letterAvailable && (
        <button
          className="completion-letter-button"
          onClick={() => setShowLetter(true)}
        >
          <span className="letter-envelope">✉</span>

          <span>
            <strong>A Letter for You</strong>
            <small>A little message from the creator</small>
          </span>

          <span className="letter-open-icon">↗</span>
        </button>
      )}

      {/* Achievement Gallery */}
      <section className="achievement-gallery">
        <div className="gallery-section-heading">
          <span />
          <h2>The Collected Tales</h2>
          <span />
        </div>

        <div className="achievement-grid">
          {achievementData.map((achievement) => {
            const isUnlocked = unlockedAchievements.includes(
              achievement.id
            );

            return (
              <button
                key={achievement.id}
                type="button"
                className={`achievement-card ${
                  isUnlocked ? "unlocked" : "locked"
                }`}
                onClick={() =>
                  isUnlocked && setSelectedAchievement(achievement)
                }
                disabled={!isUnlocked}
                aria-label={
                  isUnlocked
                    ? `View ${achievement.title}`
                    : "Undiscovered achievement"
                }
              >
                <div className="achievement-card-frame">
                  {isUnlocked ? (
                    <img
                      src={achievement.image}
                      alt={achievement.title}
                      className="achievement-card-image"
                    />
                  ) : (
                    <div className="locked-card-art">
                      <div className="locked-card-rune">✦</div>

                      <div className="locked-card-question">?</div>

                      <span>UNDISCOVERED</span>
                    </div>
                  )}
                </div>

                <div className="achievement-card-label">
                  {isUnlocked
                    ? achievement.title
                    : "Unknown Tale"}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Personal Completion Letter */}
      {showLetter && (
        <div
          className="completion-letter-backdrop"
          onClick={() => setShowLetter(false)}
        >
          <article
            className="completion-letter"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="completion-letter-close"
              onClick={() => setShowLetter(false)}
              aria-label="Close letter"
            >
              ×
            </button>

            <div className="letter-decoration">✦</div>

            <p className="letter-heading">
              A PERSONAL MESSAGE
            </p>

            <h2>Well, Well, Well...</h2>

            <div className="letter-body">
              <p>
                Wow, just wow. Look at you, you little completionist.
              </p>

              <p>
                20 endings, and yet you reading this means you've
                somehow managed to collect them all. I tip my hat
                to you. Even I wouldn't do that without my admin
                controls. You must've really liked this game. Or,
                you were incredibly bored.
              </p>

              <p>
                Still, with how busy you are, I thank you for even
                trying this once, much less enough times to see
                everything. I didn't make this that entertaining.
                Promise the next one will be better. Maybe for
                Christmas, I'll send you on a quest with a bunch
                of elves.
              </p>

              <p>
                Seriously though, I'm very grateful to know you,
                and to have the honor to do this for you at all.
                All you do will bring you success. I'm sure it will.
              </p>

              <p>
                Till then, just keep being the amazing you.
                I promise, I'm always on your side.
              </p>

              <p className="letter-signoff">
                See ya around!
              </p>
            </div>

            <div className="letter-decoration bottom-decoration">
              ✦
            </div>
          </article>
        </div>
      )}

      {/* Achievement Details Modal */}
      {selectedAchievement && (
        <div
          className="achievement-modal-backdrop"
          onClick={() => setSelectedAchievement(null)}
        >
          <div
            className="achievement-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="achievement-modal-close"
              onClick={() => setSelectedAchievement(null)}
              aria-label="Close achievement details"
            >
              ×
            </button>

            <img
              src={selectedAchievement.image}
              alt={selectedAchievement.title}
            />

            <div className="achievement-modal-details">
              <p>ACHIEVEMENT UNLOCKED</p>

              <h2>{selectedAchievement.title}</h2>

              <span>{selectedAchievement.description}</span>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="achievement-footer">
        <p>May your next adventure be just as extraordinary.</p>

        <a href="/">Return to Amberfall</a>
      </footer>
    </main>
  );
}
