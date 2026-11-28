
"use client";

import { useRef, useState } from "react";
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";

import D20Model from "./D20Model";
import "./D20Spinner.css";

type D20SpinnerProps = {
  onRollComplete: (result: number) => void;
  onContinue: () => void;
};

export default function D20Spinner({
  onRollComplete,
  onContinue
}: D20SpinnerProps) {
  const [isRolling, setIsRolling] = useState(false);
  const [result, setResult] = useState<number | null>(null);

  const pendingResult = useRef<number | null>(null);

  // Begin a new roll.
  const handleRoll = () => {
    if (isRolling) return;

    const roll = Math.floor(Math.random() * 20) + 1;

    pendingResult.current = roll;
    setResult(null);
    setIsRolling(true);
  };

  // Called by the 3D model when its animation finishes.
  const handleRollComplete = () => {
    const finalResult = pendingResult.current;

    if (finalResult === null) return;

    setIsRolling(false);
    setResult(finalResult);
    pendingResult.current = null;

    onRollComplete(finalResult);
  };

  return (
    <div className="d20-spinner">
      <div className="d20-title">
        <span>✦</span>
        The Fates Await
        <span>✦</span>
      </div>

      <div className="d20-stage">
        <Canvas
          camera={{
            position: [0, 0, 3.8],
            fov: 45,
          }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.8} />

            <directionalLight
              position={[3, 4, 5]}
              intensity={2}
              color="#ffe5b0"
            />

            <pointLight
              position={[-3, 1, 2]}
              intensity={15}
              color="#9b5cff"
            />

            <pointLight
              position={[2, -2, 1]}
              intensity={8}
              color="#e6b85c"
            />

            <D20Model
              isRolling={isRolling}
              onRollComplete={handleRollComplete}
            />
          </Suspense>
        </Canvas>
      </div>

      {result !== null ? (
        <div className="d20-result">
          <p>Your fate has been decided...</p>
          <strong>{result}</strong>
        </div>
      ) : (
        <p className="d20-instruction">
          {isRolling
            ? "The fates are deciding..."
            : "Your fate awaits the roll of the die..."}
        </p>
      )}

      <button
        className="d20-roll-button"
        onClick={result !== null ? onContinue : handleRoll}
        disabled={isRolling}
        >
            {isRolling
                ? "Rolling..."
                : result !== null
                ? "Continue"
                : "Roll the D20"}
        </button>
    </div>
  );
}
