
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

import CoinFlip from "@/Components/CoinFlip/CoinFlip";
import DialogueBox from "@/Components/DialogueBox/DialogueBox";

import { greatMountainScenes } from "./dialogue";
import "./GreatMountain.css";

export default function GreatMountain() {
  const [musicEnabled, setMusicEnabled] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [chapterComplete, setChapterComplete] = useState(false);

  const [rollResult, setRollResult] = useState<number | null>(null);
  const [showRoll, setShowRoll] = useState(false);

  const nextChapterRoute = "/scenes/chapter-five/AmberfallFeast";

  const currentScene = greatMountainScenes[sceneIndex];
  const currentDialogue = currentScene.dialogue[dialogueIndex];

  // ==========================================
  // MUSIC
  // ==========================================

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (musicEnabled && currentScene.music) {
      audio.volume = 0.35;
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [musicEnabled, currentScene.music]);

  // ==========================================
  // CHANGE SCENES
  // ==========================================

  const changeScene = (nextScene: string) => {
    const nextIndex = greatMountainScenes.findIndex(
      (scene) => scene.id === nextScene
    );

    if (nextIndex !== -1) {
      setSceneIndex(nextIndex);
      setDialogueIndex(0);
      setRollResult(null);
      setShowRoll(false);
    }
  };

  // ==========================================
  // COIN FLIP
  // ==========================================

  const handleRollComplete = (result: number) => {
    setRollResult(result);
  };

  const handleRollContinue = () => {
    if (!currentDialogue.roll || rollResult === null) return;

    const outcome = currentDialogue.roll.outcomes.find(
      (item) =>
        rollResult >= item.min && rollResult <= item.max
    );

    if (outcome) {
      changeScene(outcome.nextScene);
    }
  };

  // ==========================================
  // DIALOGUE PROGRESSION
  // ==========================================

  const handleNext = () => {
    // Reveal the coin flip only after the roll dialogue
    // has been advanced by the player.
    if (currentDialogue.roll && !showRoll) {
      setShowRoll(true);
      return;
    }

    // Continue through the current scene's dialogue.
    if (dialogueIndex < currentScene.dialogue.length - 1) {
      setDialogueIndex((prev) => prev + 1);
      return;
    }

    // Redirect only after all ending dialogue is complete.
    if (currentScene.ending) {
      window.location.href = currentScene.ending;
      return;
    }

    // Move to the next scene if one is specified.
    if (currentScene.nextScene) {
      changeScene(currentScene.nextScene);
      return;
    }

    // Otherwise, show the chapter completion screen.
    setChapterComplete(true);
  };

  // ==========================================
  // CHARACTER SPRITE
  // ==========================================

  const getCharacterImage = () => {
    if (!currentDialogue.character) return null;

    const { name, expression } = currentDialogue.character;

    if (name === "protagonist") {
      return `/characters/Protagonist/Protagonist-${expression}.png`;
    }

    if (name === "cat-midknight") {
      return `/characters/Midknight/Cat-Midknight-${expression}.png`;
    }

    if (name === "midknight") {
      return `/characters/Midknight/Midknight-${expression}.png`;
    }

    return null;
  };

  const characterImage = getCharacterImage();

  const characterClass =
    currentDialogue.character?.name === "protagonist"
      ? "protagonist"
      : currentDialogue.character?.name === "cat-midknight"
        ? "cat-midknight"
        : "midknight";

  return (
    <main className="great-mountain-scene">
      <audio
        ref={audioRef}
        src={currentScene.music || undefined}
        loop
      />

      {/* Background */}
      <div
        className="great-mountain-background"
        style={{
          backgroundImage: `url("${currentScene.background}")`,
        }}
      />

      <div className="great-mountain-vignette" />

      {/* Music Toggle */}
      <button
        className="great-mountain-music-toggle"
        onClick={() => setMusicEnabled((prev) => !prev)}
        aria-label={musicEnabled ? "Mute music" : "Enable music"}
      >
        {musicEnabled ? "♫" : "♪"}
      </button>

      {/* Character */}
      {!chapterComplete && !showRoll && characterImage && (
        <img
          key={`${sceneIndex}-${dialogueIndex}`}
          src={characterImage}
          alt={currentDialogue.character?.name}
          className={`great-mountain-character ${characterClass}`}
        />
      )}

      {/* Dialogue */}
      {!chapterComplete && !showRoll && (
        <DialogueBox
          speaker={currentDialogue.speaker}
          text={currentDialogue.text}
          onNext={handleNext}
          showNext={true}
        />
      )}

      {/* Coin Flip */}
      {!chapterComplete && showRoll && currentDialogue.roll && (
        <div className="great-mountain-roll">
          <CoinFlip
            onFlipComplete={handleRollComplete}
            onContinue={handleRollContinue}
          />
        </div>
      )}

      {/* Chapter Complete */}
      {chapterComplete && (
        <div className="great-mountain-complete">
          <p>Chapter Four</p>
          <h1>The Great Mountain</h1>

          <p>
            The Cornucopia has been recovered. Another step closer
            to saving Amberfall's harvest.
          </p>

          <p>
            Hopefully, the journey down the mountain will be
            considerably less eventful.
          </p>

          <Link
            href={nextChapterRoute}
            className="great-mountain-next-button"
          >
            Continue to Amberfall
          </Link>
        </div>
      )}
    </main>
  );
}
