"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

import DialogueBox from "@/Components/DialogueBox/DialogueBox";
import SceneTransition from "@/Components/SceneTransition/SceneTransition";

import { chapterOneScenes } from "./dialogue";
import "./ChapterOne.css";

export default function ChapterOne() {
  const [musicEnabled, setMusicEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [nextSceneIndex, setNextSceneIndex] = useState<number | null>(null);
  const [chapterComplete, setChapterComplete] = useState(false);

  const currentScene = chapterOneScenes[sceneIndex];
  const currentDialogue = currentScene.dialogue[dialogueIndex];

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    if (!musicEnabled) {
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

  const handleNext = () => {
    // Continue to the next dialogue entry.
    if (dialogueIndex < currentScene.dialogue.length - 1) {
      setDialogueIndex((previous) => previous + 1);
      return;
    }

    // Move to the next scene.
    if (sceneIndex < chapterOneScenes.length - 1) {
      setNextSceneIndex(sceneIndex + 1);
      setIsTransitioning(true);
      return;
    }

    // The final dialogue entry has been completed.
    setChapterComplete(true);
  };

  const handleCovered = () => {
    if (nextSceneIndex === null) return;

    setSceneIndex(nextSceneIndex);
    setDialogueIndex(0);
  };

  const handleTransitionComplete = () => {
    setIsTransitioning(false);
    setNextSceneIndex(null);
  };

  const showCharacter =
    currentDialogue.character?.name === "protagonist";

  const characterExpression =
    currentDialogue.character?.expression ?? "Neutral";

  return (
    <main className="chapter-one">
      {/* Background music */}
      <audio ref={audioRef} loop />

      {/* Music toggle */}
      <button
        className="chapter-music-toggle"
        onClick={toggleMusic}
        aria-label={musicEnabled ? "Mute music" : "Play music"}
        aria-pressed={musicEnabled}
      >
        {musicEnabled ? "♫" : "♪"}
      </button>

      {/* Current scene background */}
      <div
        className="chapter-background"
        style={{
          backgroundImage: `url("${currentScene.background}")`,
        }}
      />

      {/* Atmospheric overlay */}
      <div className="chapter-vignette" />

      {/* Protagonist sprite — only visible during her dialogue */}
      {showCharacter && !chapterComplete && (
        <div className="chapter-character">
          <img
            src={`/Characters/Protagonist/Protagonist-${characterExpression}.png`}
            alt="Protagonist"
          />
        </div>
      )}

      {/* Dialogue */}
      {!chapterComplete && (
        <DialogueBox
          speaker={currentDialogue.speaker}
          text={currentDialogue.text}
          onNext={handleNext}
        />
      )}

      {/* Chapter completion screen */}
      {chapterComplete && (
        <div className="chapter-complete">
          <p className="chapter-complete-label">End of Chapter One</p>

          <h1>The Journey Begins</h1>

          <p>
            Somewhere within the castle walls, an unusual wizard awaits...
          </p>

          <Link href="/scenes/chapter-two" className="chapter-next-button">
            Continue to Chapter II
            <span>→</span>
          </Link>
        </div>
      )}

      {/* Reusable scene transition */}
      <SceneTransition
        isActive={isTransitioning}
        onCovered={handleCovered}
        onComplete={handleTransitionComplete}
      />
    </main>
  );
}