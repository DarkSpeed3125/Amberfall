
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

import D20Spinner from "@/Components/D20Spinner/D20Spinner";
import CoinFlip from "@/Components/CoinFlip/CoinFlip";
import DialogueBox from "@/Components/DialogueBox/DialogueBox";

import { ruinsScenes } from "./dialogue";
import "./Ruins.css";

export default function Ruins() {
  const [musicEnabled, setMusicEnabled] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [chapterComplete, setChapterComplete] = useState(false);

  const [rollResult, setRollResult] = useState<number | null>(null);
  const [showRoll, setShowRoll] = useState(false);

  const nextChapterRoute = "/scenes/chapter-five/AmberfallFeast";

  const currentScene = ruinsScenes[sceneIndex];
  const currentDialogue = currentScene.dialogue[dialogueIndex];

  // ==========================================
  // MUSIC
  // ==========================================

  useEffect(() => {
    if (!audioRef.current) return;

    if (musicEnabled) {
      audioRef.current.volume = 0.35;
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [musicEnabled]);

  // ==========================================
  // CHANGE SCENES
  // ==========================================

  const changeScene = (nextScene: string) => {
    const nextIndex = ruinsScenes.findIndex(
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
  // ROLL COMPLETION
  // ==========================================

  const handleRollComplete = (result: number) => {
    setRollResult(result);
  };

  // ==========================================
  // RESOLVE D20 / COIN FLIP
  // ==========================================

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
    // If this dialogue entry contains a roll,
    // show the roll only after the player advances.
    if (currentDialogue.roll && !showRoll) {
      setShowRoll(true);
      return;
    }

    // Continue through the dialogue first.
    if (dialogueIndex < currentScene.dialogue.length - 1) {
      setDialogueIndex((prev) => prev + 1);
      return;
    }

    // Only redirect after the ending dialogue is finished.
    if (currentScene.ending) {
      window.location.href = currentScene.ending;
      return;
    }

    // Follow the next scene if one exists.
    if (currentScene.nextScene) {
      changeScene(currentScene.nextScene);
      return;
    }

    // Otherwise, finish the chapter.
    setChapterComplete(true);
  };

  // ==========================================
  // CHARACTER SPRITE
  // ==========================================

  const getCharacterImage = () => {
    if (!currentDialogue.character) return null;

    const { name, expression } = currentDialogue.character;

    const folder =
      name === "protagonist" ? "Protagonist" : "Midknight";

    return `/characters/${folder}/${folder}-${expression}.png`;
  };

  const characterImage = getCharacterImage();

  return (
    <main className="ruins-scene">
      <audio
        ref={audioRef}
        src={currentScene.music || undefined}
        loop
      />

      {/* Background */}
      <div
        className="ruins-background"
        style={{
          backgroundImage: `url("${currentScene.background}")`,
        }}
      />

      <div className="ruins-vignette" />

      {/* Music Toggle */}
      <button
        className="ruins-music-toggle"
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
          className={`ruins-character ${
            currentDialogue.character?.name === "protagonist"
              ? "protagonist"
              : "midknight"
          }`}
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

      {/* D20 / Coin Flip */}
      {!chapterComplete && showRoll && currentDialogue.roll && (
        <div className="ruins-roll">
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

      {/* Chapter Complete */}
      {chapterComplete && (
        <div className="ruins-complete">
          <p>Chapter Four</p>
          <h1>The Ruins</h1>

          <p>
            The Cornucopia has been recovered. One step closer
            to saving Amberfall's harvest.
          </p>

          <p>
            But the journey isn't over just yet...
          </p>

          <Link
            href={nextChapterRoute}
            className="ruins-next-button"
          >
            Continue to Amberfall
          </Link>
        </div>
      )}
    </main>
  );
}
