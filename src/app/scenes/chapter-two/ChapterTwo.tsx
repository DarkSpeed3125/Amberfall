
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import D20Spinner from "@/Components/D20Spinner/D20Spinner";

import DialogueBox from "@/Components/DialogueBox/DialogueBox";
import DialogueChoices from "@/Components/DialogueChoices/DialogueChoices";

import { chapterTwoScenes } from "./dialogue";
import "./ChapterTwo.css";
import { div } from "framer-motion/client";

export default function ChapterTwo() {
  const [musicEnabled, setMusicEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [nextChapterRoute, setNextChapterRoute] = useState("/scenes/chapter-three/GoblinForest");

  const [chapterComplete, setChapterComplete] = useState(false);
  const [rollResult, setRollResult] = useState<number | null>(null);
  const currentScene = chapterTwoScenes[sceneIndex];
  const currentDialogue = currentScene.dialogue[dialogueIndex];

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

    const handleChoice = (nextScene: string) => {
        const nextIndex = chapterTwoScenes.findIndex(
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

        // Determine the Chapter Three destination.
        if (outcome.nextScene === "persuasion-high") {
            setNextChapterRoute("/scenes/chapter-three/Marketplace");
        } else {
            setNextChapterRoute("/scenes/chapter-three/GoblinForest");
        }

        handleChoice(outcome.nextScene);
        setRollResult(null);
    };


  const toggleMusic = () => {
    setMusicEnabled((previous) => !previous);
  };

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
      const nextIndex = chapterTwoScenes.findIndex(
        (scene) => scene.id === currentScene.nextScene
      );

      if (nextIndex !== -1) {
        setSceneIndex(nextIndex);
        setDialogueIndex(0);
      }

      return;
    }

    // No more scenes: finish the chapter.
    setChapterComplete(true);
  };

  // Determine which character should appear.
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

  return (
    <main className="chapter-two">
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

      {/* Arcanic Chamber background */}
      <div
        className="chapter-background"
        style={{
          backgroundImage: `url("${currentScene.background}")`,
        }}
      />

      {/* Atmospheric overlay */}
      <div className="chapter-vignette" />

      {/* Current speaking character */}
      {characterPath && !chapterComplete && (
        <div className={`chapter-character ${characterName}`}>
          <img
            src={characterPath}
            alt={characterName}
          />
        </div>
      )}

      {/* Dialogue */}
      {!chapterComplete && (
        <>
            {currentDialogue.roll ? (
                <div className="chapter-two-d20">
                    <D20Spinner onRollComplete={handleRollComplete} onContinue={handleRollContinue} />
                </div>
            ) : currentDialogue.choices ? (
                <>
                    <DialogueBox speaker={currentDialogue.speaker} text={currentDialogue.text} onNext={() => {}} showNext={false} />
                    <DialogueChoices choices={currentDialogue.choices} onSelect={handleChoice} />
                </>
            ): (
                <DialogueBox speaker={currentDialogue.speaker} text={currentDialogue.text} onNext={handleNext} />
            )}
        </>
      )}

      {/* Chapter completion */}
      {chapterComplete && (
        <div className="chapter-complete">
          <p className="chapter-complete-label">
            End of Chapter Two
          </p>

          <h1>The Search Begins</h1>

          <p>
            With Midknight at your side, the search for the
            Cornucopia of Evermore can finally begin.
          </p>

          <Link
            href={nextChapterRoute}
            className="chapter-next-button"
          >
            Continue to Chapter III
            <span>→</span>
          </Link>
        </div>
      )}
    </main>
  );
}
