
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  amberfallFeastScenes,
} from "./dialogue";

import DialogueBox from "@/Components/DialogueBox/DialogueBox";
import { unlockAchievement } from "@/Components/utils/achievements";

import "./AmberfallFeast.css";

export default function AmberfallFeast() {
  const router = useRouter();

  const [currentSceneId, setCurrentSceneId] = useState(
    "feast-homecoming"
  );

  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [showCredits, setShowCredits] = useState(false);

  const currentScene = amberfallFeastScenes.find(
    (scene) => scene.id === currentSceneId
  );

  if (!currentScene) {
    return <div>Scene not found.</div>;
  }

  const currentDialogue = currentScene.dialogue[dialogueIndex];

  if (!currentDialogue) {
    return <div>Dialogue not found.</div>;
  }

  // ==========================================
  // CHARACTER SPRITES
  // ==========================================

  const getCharacterImage = () => {
    if (!currentDialogue.character) return null;

    const { name, expression } = currentDialogue.character;

    const folder =
      name === "protagonist" ? "Protagonist" : "Midknight";

    // Midknight does not have a separate Smile sprite.
    const correctedExpression =
      name === "midknight" && expression === "Smile"
        ? "Neutral"
        : expression;

    return `/characters/${folder}/${folder}-${correctedExpression}.png`;
  };

  // ==========================================
  // DIALOGUE PROGRESSION
  // ==========================================

  const handleNext = () => {
    const isLastDialogue =
      dialogueIndex === currentScene.dialogue.length - 1;

    if (!isLastDialogue) {
      setDialogueIndex((previous) => previous + 1);
      return;
    }

    if (currentScene.nextScene === "credits") {
      setShowCredits(true);
      return;
    }

    if (currentScene.nextScene) {
      setCurrentSceneId(currentScene.nextScene);
      setDialogueIndex(0);
    }
  };

  // ==========================================
  // FINAL CREDITS
  // ==========================================

  const handleReturnToBeginning = () => {
    unlockAchievement("amberfall-feast");
    router.push("/");
  };

  // ==========================================
  // CHARACTER IMAGE
  // ==========================================

  const characterImage = getCharacterImage();

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <main
      className={`amberfall-feast-scene ${
        showCredits ? "credits-mode" : ""
      }`}
      style={{
        backgroundImage: `url("${showCredits
          ? "/Backgrounds/ChapterFive/AmberfallCredits.png"
          : currentScene.background}")`,
      }}
    >
      {!showCredits ? (
        <>
          {/* CHARACTER SPRITE */}

          {characterImage && (
            <img
              className={`amberfall-feast-character ${
                currentDialogue.character?.name
              }`}
              src={characterImage}
              alt={currentDialogue.character?.name ?? "Character"}
            />
          )}

          {/* DIALOGUE */}

          <div className="amberfall-feast-dialogue">
            <DialogueBox
              speaker={currentDialogue.speaker}
              text={currentDialogue.text}
              onNext={handleNext}
            />
          </div>
        </>
      ) : (
        /* ==================================
           END CREDITS
        ================================== */

        <section className="amberfall-credits">
          <div className="amberfall-credits-content">

            <p className="credits-overline">
              A Journey Through Amberfall
            </p>

            <h1>The Last Harvest of Amberfall</h1>

            <div className="credits-divider">
              ✦ ❧ ✦
            </div>

            <p className="credits-subtitle">
              A Thanksgiving Message
            </p>

            <p className="credits-quote">
              "There is always something to be thankful for."
            </p>

            <div className="credits-thanksgiving-message">
              <p>
                As the final leaves of autumn fall, we are
                reminded that life's greatest treasures are
                not always things we can hold.
              </p>

              <p>
                They are the friends who stand beside us,
                the laughter we share, the kindness we give,
                and the memories we create along the way.
              </p>

              <p>
                May your table always have room for one more,
                your heart always find something to be grateful
                for, and your adventures always lead you
                somewhere wonderful.
              </p>

              <p className="credits-holiday">
                From everyone in Amberfall, we wish you
                a very Happy Thanksgiving!
              </p>
            </div>

            <div className="credits-divider">
              ✦ ❧ ✦
            </div>

            <h2>Thank You for Playing!</h2>

            <p className="credits-thank-you">
              Thank you for joining us on this adventure.
              We hope you enjoyed your journey through
              Amberfall as much as we enjoyed bringing
              it to life.
            </p>

            <p className="credits-final-message">
              Until the Next Adventure...
            </p>

            <div className="credits-achievement">
              <span className="credits-achievement-icon">
                🏆
              </span>

              <div>
                <h3>Final Achievement</h3>
                <p>Amberfall Feast</p>
                <span>
                  Complete the journey and return to the beginning.
                </span>
              </div>
            </div>

            <button
              className="credits-return-button"
              onClick={handleReturnToBeginning}
            >
              Return to the Beginning
            </button>

            <p className="credits-footer">
              Made with magic, mischief, and a little gratitude.
            </p>

          </div>
        </section>
      )}
    </main>
  );
}
