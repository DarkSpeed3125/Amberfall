
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import D20Spinner from "@/Components/D20Spinner/D20Spinner";
import CoinFlip from "@/Components/CoinFlip/CoinFlip";
import DialogueBox from "@/Components/DialogueBox/DialogueBox";
import DialogueChoices from "@/Components/DialogueChoices/DialogueChoices";
import SceneTransition from "@/Components/SceneTransition/SceneTransition";

import { gardenScenes } from "./dialogue";
import "./Garden.css";

export default function Garden() {
  const router = useRouter();

  const [sceneIndex, setSceneIndex] = useState(0);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  const [rollResult, setRollResult] = useState<number | null>(null);
  const [chapterComplete, setChapterComplete] = useState(false);

  const [transitionActive, setTransitionActive] = useState(false);
  const [pendingScene, setPendingScene] = useState<string | null>(null);

  const currentScene = gardenScenes[sceneIndex];
  const currentDialogue = currentScene.dialogue[dialogueIndex];

  // ==========================================
  // SCENE MANAGEMENT
  // ==========================================

  const changeScene = (nextScene: string) => {
    const nextIndex = gardenScenes.findIndex(
      (scene) => scene.id === nextScene
    );

    if (nextIndex === -1) {
      console.error(`Garden scene not found: ${nextScene}`);
      return;
    }

    setSceneIndex(nextIndex);
    setDialogueIndex(0);
    setRollResult(null);
  };

  const handleChoice = (nextScene: string) => {
    // Transition from the Sacred Garden to the game course.
    if (nextScene === "grand-sprout-off") {
      setPendingScene(nextScene);
      setTransitionActive(true);
      return;
    }

    changeScene(nextScene);
  };

  const handleTransitionCovered = () => {
    if (pendingScene) {
      changeScene(pendingScene);
    }
  };

  const handleTransitionComplete = () => {
    setTransitionActive(false);
    setPendingScene(null);
  };

  // ==========================================
  // ROLL MANAGEMENT
  // ==========================================

  const handleRollComplete = (result: number) => {
    setRollResult(result);
  };

  const handleRollContinue = () => {
    if (rollResult === null || !currentDialogue.roll) return;

    const outcome = currentDialogue.roll.outcomes.find(
      (item) => rollResult >= item.min && rollResult <= item.max
    );

    if (!outcome) {
      console.error(`No Garden outcome found for roll: ${rollResult}`);
      return;
    }

    changeScene(outcome.nextScene);
  };

  // ==========================================
  // DIALOGUE PROGRESSION
  // ==========================================

  const handleNext = () => {
    if (dialogueIndex < currentScene.dialogue.length - 1) {
      setDialogueIndex((previous) => previous + 1);
      return;
    }

    if (currentScene.ending) {
      window.location.href = currentScene.ending;
      return;
    }

    if (currentScene.nextScene) {
      handleChoice(currentScene.nextScene);
      return;
    }

    setChapterComplete(true);
  };

  // ==========================================
  // CHARACTER SPRITES
  // ==========================================

  const getCharacterImage = () => {
    if (!currentDialogue.character) return null;

    const { name, expression } = currentDialogue.character;

    if (name === "protagonist") {
      return `/Characters/Protagonist/Protagonist-${expression}.png`;
    }

    if (name === "midknight") {
      return `/Characters/Midknight/Midknight-${expression}.png`;
    }

    return null;
  };

  const characterImage = getCharacterImage();

  // ==========================================
  // CHAPTER COMPLETION
  // ==========================================

  if (chapterComplete) {
    return (
      <main className="garden-scene">
        <div
          className="chapter-background"
          style={{
            backgroundImage: `url(${currentScene.background})`,
          }}
        />
        <div className="chapter-vignette" />

        <section className="chapter-complete">
          <p className="chapter-complete-label">Chapter Four</p>
          <h1>The Sacred Garden</h1>
          <p>
            The garden adventure has come to an end.
            The journey now leads back to Amberfall.
          </p>

          <button
            className="chapter-complete-button"
            onClick={() => router.push("/scenes/chapter-five/AmberfallFeast")}
          >
            Continue to the Feast
          </button>
        </section>
      </main>
    );
  }

  // ==========================================
  // MAIN SCENE
  // ==========================================

  return (
    <main className="garden-scene">
      <div
        className="chapter-background"
        style={{
          backgroundImage: `url(${currentScene.background})`,
        }}
      />

      <div className="chapter-vignette" />

      {characterImage && (
        <img
          src={characterImage}
          alt={currentDialogue.character?.name ?? "Character"}
          className={`chapter-character chapter-character--${currentDialogue.character?.name}`}
        />
      )}

      {currentDialogue.roll && (
        <div className="chapter-three-roll">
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

      {!currentDialogue.roll && currentDialogue.choices && (
        <DialogueChoices
          choices={currentDialogue.choices}
          onSelect={handleChoice}
        />
      )}

      {!currentDialogue.roll && !currentDialogue.choices && (
        <DialogueBox
          speaker={currentDialogue.speaker}
          text={currentDialogue.text}
          onNext={handleNext}
          showNext
        />
      )}

      <SceneTransition
        isActive={transitionActive}
        onCovered={handleTransitionCovered}
        onComplete={handleTransitionComplete}
      />
    </main>
  );
}
