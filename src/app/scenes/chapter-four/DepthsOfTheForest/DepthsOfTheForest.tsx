
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

import D20Spinner from "@/Components/D20Spinner/D20Spinner";
import CoinFlip from "@/Components/CoinFlip/CoinFlip";
import DialogueBox from "@/Components/DialogueBox/DialogueBox";
import DialogueChoices from "@/Components/DialogueChoices/DialogueChoices";
import SceneTransition from "@/Components/SceneTransition/SceneTransition";

import { depthsOfTheForestScenes } from "./dialogue";
import "./DepthsOfTheForest.css";

export default function DepthsOfTheForest() {
  const [musicEnabled, setMusicEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  const [chapterComplete, setChapterComplete] = useState(false);
  const [rollResult, setRollResult] = useState<number | null>(null);

  const [nextChapterRoute, setNextChapterRoute] = useState(
    "/scenes/chapter-five/AmberfallFeast"
  );

  // Scene transition state.
  const [transitionActive, setTransitionActive] = useState(false);
  const [pendingScene, setPendingScene] = useState<string | null>(null);

  const currentScene = depthsOfTheForestScenes[sceneIndex];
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
    const nextIndex = depthsOfTheForestScenes.findIndex(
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
    // Reveal the dragon's hoard when entering the cave.
    // Transition back to the forest when escaping the dragon.
    if (
      nextScene === "dragon-hoard" ||
      nextScene === "dragon-escape"
    ) {
      setPendingScene(nextScene);
      setTransitionActive(true);
      return;
    }

    changeScene(nextScene);
  };

  // Called when the transition completely covers the screen.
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
  // D20 AND COIN FLIP RESULTS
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
      console.error(`No outcome defined for roll: ${rollResult}`);
      return;
    }

    // All successful recovery routes lead to Chapter Five.
    switch (outcome.nextScene) {
      case "dragon-escape":
      case "dragon-spares-you":
      case "dragon-sleep":
        setNextChapterRoute(
          "/scenes/chapter-five/AmberfallFeast"
        );
        break;

      case "devoured-ending":
      case "treasured-ending":
      case "melodic-mess-ending":
        break;
    }

    handleChoice(outcome.nextScene);
    setRollResult(null);
  };

  // ==========================================
  // DIALOGUE PROGRESSION
  // ==========================================

  const handleNext = () => {
    // Advance through the current dialogue.
    if (dialogueIndex < currentScene.dialogue.length - 1) {
      setDialogueIndex((previous) => previous + 1);
      return;
    }

    // Navigate to an ending after its final dialogue.
    if (currentScene.ending) {
      window.location.href = currentScene.ending;
      return;
    }

    // Continue to the next scene.
    if (currentScene.nextScene) {
      handleChoice(currentScene.nextScene);
      return;
    }

    // No more scenes: finish the chapter.
    setChapterComplete(true);
  };

  // ==========================================
  // CHARACTER DISPLAY
  // ==========================================

  const characterName = currentDialogue.character?.name;

  const characterExpression =
    currentDialogue.character?.expression ?? "Neutral";

  const characterPaths: Record<string, string> = {
    protagonist: `/Characters/Protagonist/Protagonist-${characterExpression}.png`,
    midknight: `/Characters/Midknight/Midknight-${characterExpression}.png`,
  };

  const characterPath = characterName
    ? characterPaths[characterName]
    : null;

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <main className="depths-scene">
      <audio ref={audioRef} loop />

      {/* Music toggle */}
      <button
        className="depths-music-toggle"
        onClick={toggleMusic}
        aria-label={musicEnabled ? "Mute music" : "Play music"}
        aria-pressed={musicEnabled}
      >
        {musicEnabled ? "♫" : "♪"}
      </button>

      {/* Current scene background */}
      <div
        className="depths-background"
        style={{
          backgroundImage: `url("${currentScene.background}")`,
        }}
      />

      {/* Atmospheric overlay */}
      <div className="depths-vignette" />

      {/* Current speaking character */}
      {characterPath && !chapterComplete && (
        <div className={`depths-character ${characterName}`}>
          <img
            src={characterPath}
            alt={characterName}
          />
        </div>
      )}

      {/* Dialogue and gameplay */}
      {!chapterComplete && (
        <>
          {currentDialogue.roll ? (
            <div className="depths-roll">
              {currentDialogue.roll.type === "coin" ? (
                <CoinFlip
                  onFlipComplete={handleRollComplete}
                  onContinue={handleRollContinue}
                />
              ) : (
                <D20Spinner
                  onRollComplete={handleRollComplete}
                  onContinue={handleRollContinue}
                />
              )}
            </div>
          ) : currentDialogue.choices ? (
            <>
              <DialogueBox
                speaker={currentDialogue.speaker}
                text={currentDialogue.text}
                onNext={() => {}}
                showNext={false}
              />

              <DialogueChoices
                choices={currentDialogue.choices}
                onSelect={handleChoice}
              />
            </>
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
        <div className="depths-complete">
          <p className="depths-complete-label">
            End of Chapter Four
          </p>

          <h1>Depths of the Forest</h1>

          <p>
            Your journey through the depths of the forest
            has come to an end. The Cornucopia has been
            recovered, and the road back to Amberfall awaits.
          </p>

          <Link
            href={nextChapterRoute}
            className="depths-next-button"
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
