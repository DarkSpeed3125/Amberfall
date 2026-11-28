
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

import D20Spinner from "@/Components/D20Spinner/D20Spinner";
import CoinFlip from "@/Components/CoinFlip/CoinFlip";

import DialogueBox from "@/Components/DialogueBox/DialogueBox";
import DialogueChoices from "@/Components/DialogueChoices/DialogueChoices";

import { goblinForestScenes } from "./dialogue";
import "./GoblinForest.css";

export default function GoblinForest() {
  const [musicEnabled, setMusicEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  const [chapterComplete, setChapterComplete] = useState(false);
  const [rollResult, setRollResult] = useState<number | null>(null);

  // Chapter destinations.
  // Update these paths if your Chapter Four/Five routes differ.
    const [nextChapterRoute, setNextChapterRoute] = useState(
        "/scenes/chapter-four/DepthsOfTheForest"
    );

  const currentScene = goblinForestScenes[sceneIndex];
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

  const handleChoice = (nextScene: string) => {
    const nextIndex = goblinForestScenes.findIndex(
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

        // Determine the next chapter destination.
        switch (outcome.nextScene) {
            case "negotiation-critical-success":
            setNextChapterRoute("/scenes/chapter-four/Garden");
            break;

            case "confrontation-critical-success":
            setNextChapterRoute("/scenes/chapter-four/Ruins");
            break;

            case "confrontation-success":
            setNextChapterRoute("/scenes/chapter-four/GoblinDen");
            break;

            default:
            setNextChapterRoute("/scenes/chapter-four/DepthsOfTheForest");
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
    <main className="goblin-forest">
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

      {/* Goblin Forest background */}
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

      {/* Dialogue and gameplay */}
      {!chapterComplete && (
        <>
          {currentDialogue.roll ? (
            <div className="chapter-three-roll">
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
        <div className="chapter-complete">
          <p className="chapter-complete-label">
            End of Chapter Three
          </p>

          <h1>The Goblin Forest</h1>

          <p>
            Your encounter with the goblins has come to an end.
            With your next lead in hand, the journey continues.
          </p>

          <Link
            href={nextChapterRoute}
            className="chapter-next-button"
          >
            Continue Your Journey
            <span>→</span>
          </Link>
        </div>
      )}
    </main>
  );
}
