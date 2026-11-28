
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { templeScenes } from "./dialogue";
import D20Spinner from "@/Components/D20Spinner/D20Spinner";
import CoinFlip from "@/Components/CoinFlip/CoinFlip";
import DialogueBox from "@/Components/DialogueBox/DialogueBox";
import DialogueChoices from "@/Components/DialogueChoices/DialogueChoices";
import { unlockAchievement } from "@/Components/utils/achievements";

import "./Temple.css";

export default function Temple() {
  const router = useRouter();

  const [currentSceneId, setCurrentSceneId] = useState("temple-arrival");
  const [dialogueIndex, setDialogueIndex] = useState(0);

  const [showRoll, setShowRoll] = useState(false);
  const [rollResult, setRollResult] = useState<number | null>(null);

  const currentScene = templeScenes.find(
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

    // The protagonist does not have a Disappointed sprite.
    const correctedExpression =
      name === "protagonist" && expression === "Disappointed"
        ? "Sad"
        : expression;

    return `/characters/${folder}/${folder}-${correctedExpression}.png`;
  };

  // ==========================================
  // SCENE NAVIGATION
  // ==========================================

  const changeScene = (nextSceneId: string) => {
    // Unlock Turkey Slayer on either boss victory route.
    if (
      nextSceneId === "boss-victory" ||
      nextSceneId === "boss-critical-victory"
    ) {
      unlockAchievement("turkey-slayer");
    }

    // Route directly to pages when the destination is a URL.
    if (nextSceneId.startsWith("/")) {
      router.push(nextSceneId);
      return;
    }

    setCurrentSceneId(nextSceneId);
    setDialogueIndex(0);
    setShowRoll(false);
    setRollResult(null);
  };

  // ==========================================
  // DIALOGUE PROGRESSION
  // ==========================================

  const handleNext = () => {
    // A roll should only appear after its setup dialogue is finished.
    if (currentDialogue.roll) {
      setShowRoll(true);
      return;
    }

    const isLastDialogue =
      dialogueIndex === currentScene.dialogue.length - 1;

    if (!isLastDialogue) {
      setDialogueIndex((previous) => previous + 1);
      return;
    }

    // Ending scenes redirect after their final dialogue.
    if (currentScene.ending) {
      window.location.href = currentScene.ending;
      return;
    }

    // Move to the next scene when the current scene is complete.
    if (currentScene.nextScene) {
      changeScene(currentScene.nextScene);
    }
  };

  // ==========================================
  // ROLL HANDLING
  // ==========================================

  const handleRollComplete = (result: number) => {
    setRollResult(result);
  };

  const handleRollContinue = () => {
    if (rollResult === null || !currentDialogue.roll) return;

    const outcome = currentDialogue.roll.outcomes.find(
      (entry) =>
        rollResult >= entry.min && rollResult <= entry.max
    );

    if (!outcome) return;

    changeScene(outcome.nextScene);
  };

  // ==========================================
  // PLAYER CHOICES
  // ==========================================

  const handleChoice = (nextSceneId: string) => {
    changeScene(nextSceneId);
  };

  // ==========================================
  // RENDER
  // ==========================================

  const characterImage = getCharacterImage();

  return (
    <main
      className="temple-scene"
      style={{
        backgroundImage: `url("${currentScene.background}")`,
      }}
    >
      {/* CHARACTER SPRITE */}

      {characterImage && (
        <img
          className="temple-character"
          src={characterImage}
          alt={currentDialogue.character?.name ?? "Character"}
        />
      )}

      {/* DIALOGUE */}

      {!showRoll && (
        <div className="temple-dialogue-container">
          <DialogueBox
            speaker={currentDialogue.speaker}
            text={currentDialogue.text}
            onNext={handleNext}
            showNext={!currentDialogue.choices}
          />

          {currentDialogue.choices && (
            <DialogueChoices
              choices={currentDialogue.choices}
              onSelect={handleChoice}
            />
          )}
        </div>
      )}

      {/* D20 / COIN FLIP */}

      {showRoll && currentDialogue.roll && (
        <div className="temple-roll-overlay">
          {currentDialogue.roll.type === "d20" ? (
            <D20Spinner
              onRollComplete={handleRollComplete}
              onContinue={handleRollContinue}
            />
          ) : (
            <CoinFlip
              onFlipComplete={handleRollComplete}
              onContinue={handleRollContinue}
            />
          )}
        </div>
      )}
    </main>
  );
}
