
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

import CoinFlip from "@/Components/CoinFlip/CoinFlip";
import DialogueBox from "@/Components/DialogueBox/DialogueBox";
import SceneTransition from "@/Components/SceneTransition/SceneTransition";

import { goblinDenScenes } from "./dialogue";
import "./GoblinDen.css";

export default function GoblinDen() {
  const [musicEnabled, setMusicEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  const [chapterComplete, setChapterComplete] = useState(false);
  const [rollResult, setRollResult] = useState<number | null>(null);

  const [nextChapterRoute] = useState(
    "/scenes/chapter-five/AmberfallFeast"
  );

  const [transitionActive, setTransitionActive] = useState(false);
  const [pendingScene, setPendingScene] = useState<string | null>(null);

  const currentScene = goblinDenScenes[sceneIndex];
  const currentDialogue = currentScene.dialogue[dialogueIndex];

  // ==========================================
  // BACKGROUND MUSIC
  // ==========================================

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    if (!musicEnabled || !currentScene.music) {
      audio.pause();
      return;
    }

    audio.src = currentScene.music;
    audio.loop = true;
    audio.load();

    audio.play().catch((error) => {
      console.warn("Unable to play background music:", error);
      setMusicEnabled(false);
    });
  }, [sceneIndex, musicEnabled]);

  const toggleMusic = () => {
    setMusicEnabled((previous) => !previous);
  };

  // ==========================================
  // SCENE NAVIGATION
  // ==========================================

  const changeScene = (nextScene: string) => {
    const nextIndex = goblinDenScenes.findIndex(
      (scene) => scene.id === nextScene
    );

    if (nextIndex === -1) {
      console.error(`Scene not found: ${nextScene}`);
      return;
    }

    setSceneIndex(nextIndex);
    setDialogueIndex(0);
    setRollResult(null);
  };

  const handleChoice = (nextScene: string) => {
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
  // COIN FLIP RESULT
  // ==========================================

  const handleRollComplete = (result: number) => {
    setRollResult(result);
  };

  const handleRollContinue = () => {
    const roll = currentDialogue.roll;

    if (!roll || rollResult === null) return;

    const outcome = roll.outcomes.find(
      (entry) =>
        rollResult >= entry.min && rollResult <= entry.max
    );

    if (!outcome) {
      console.error(`No outcome defined for coin result: ${rollResult}`);
      return;
    }

    handleChoice(outcome.nextScene);
    setRollResult(null);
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
  // CHARACTER DISPLAY
  // ==========================================

  const characterName = currentDialogue.character?.name;

  const characterExpression =
    currentDialogue.character?.expression ?? "Neutral";

  const characterPaths: Record<string, string> = {
    protagonist: `/characters/Protagonist/Protagonist-${characterExpression}.png`,
    midknight: `/characters/Midknight/Midknight-${characterExpression}.png`,
  };

  const characterPath = characterName
    ? characterPaths[characterName]
    : null;

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <main className="goblin-den-scene">
      <audio ref={audioRef} loop />

      {/* Music toggle */}
      <button
        className="goblin-den-music-toggle"
        onClick={toggleMusic}
        aria-label={musicEnabled ? "Mute music" : "Play music"}
        aria-pressed={musicEnabled}
      >
        {musicEnabled ? "♫" : "♪"}
      </button>

      {/* Background */}
      <div
        className="goblin-den-background"
        style={{
          backgroundImage: `url("${currentScene.background}")`,
        }}
      />

      {/* Atmospheric overlay */}
      <div className="goblin-den-vignette" />

      {/* Current speaking character */}
      {characterPath && !chapterComplete && (
        <div className={`goblin-den-character ${characterName}`}>
          <img
            src={characterPath}
            alt={characterName}
          />
        </div>
      )}

      {/* Dialogue and coin flip */}
      {!chapterComplete && (
        <>
          {currentDialogue.roll ? (
            <div className="goblin-den-roll">
              <CoinFlip
                onFlipComplete={handleRollComplete}
                onContinue={handleRollContinue}
              />
            </div>
          ) : (
            <DialogueBox
              speaker={currentDialogue.speaker}
              text={currentDialogue.text}
              onNext={handleNext}
            />
          )}
        </>
      )}

      {/* Chapter completion */}
      {chapterComplete && (
        <div className="goblin-den-complete">
          <p className="goblin-den-complete-label">
            End of Chapter Four
          </p>

          <h1>Goblin Den</h1>

          <p>
            Your encounter with the goblins has come to an end.
            With the Cornucopia recovered, you and Midknight
            can finally return to Amberfall.
          </p>

          <Link
            href={nextChapterRoute}
            className="goblin-den-next-button"
          >
            Continue Your Journey
            <span>→</span>
          </Link>
        </div>
      )}

      {/* Scene transition */}
      <SceneTransition
        isActive={transitionActive}
        onCovered={handleTransitionCovered}
        onComplete={handleTransitionComplete}
      />
    </main>
  );
}
