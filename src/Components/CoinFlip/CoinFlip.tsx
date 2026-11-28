
"use client";

import { useRef, useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";

import CoinModel from "./CoinModel";
import "./CoinFlip.css";

type CoinFlipProps = {
  onFlipComplete: (result: number) => void;
  onContinue: () => void;
};

export default function CoinFlip({
  onFlipComplete,
  onContinue,
}: CoinFlipProps) {
  const [isFlipping, setIsFlipping] = useState(false);
  const [result, setResult] = useState<number | null>(null);

  const pendingResult = useRef<number | null>(null);

  // Begin a new coin flip.
  const handleFlip = () => {
    if (isFlipping) return;

    const flip = Math.random() < 0.5 ? 20 : 1;

    pendingResult.current = flip;
    setResult(null);
    setIsFlipping(true);
  };

  // Called by the 3D model when the animation finishes.
  const handleFlipComplete = () => {
    const finalResult = pendingResult.current;

    if (finalResult === null) return;

    setIsFlipping(false);
    setResult(finalResult);
    pendingResult.current = null;

    onFlipComplete(finalResult);
  };

  return (
    <div className="coin-flip">
      <div className="coin-title">
        <span>✦</span>
        Lady Luck's Favor
        <span>✦</span>
      </div>

      <div className="coin-stage">
        <Canvas
          camera={{
            position: [0, 0, 3.8],
            fov: 45,
          }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={1} />

            <directionalLight
              position={[3, 4, 5]}
              intensity={2.5}
              color="#ffe5b0"
            />

            <pointLight
              position={[-3, 1, 2]}
              intensity={18}
              color="#9b5cff"
            />

            <pointLight
              position={[2, -2, 1]}
              intensity={12}
              color="#e6b85c"
            />

            <pointLight
              position={[0, 0, -3]}
              intensity={8}
              color="#7040b0"
            />

            <CoinModel
              isFlipping={isFlipping}
              result={pendingResult.current}
              onFlipComplete={handleFlipComplete}
            />
          </Suspense>
        </Canvas>
      </div>

      {result !== null ? (
        <div className="coin-result">
          <p>Your fate has been decided...</p>
          <strong>
            {result === 20
              ? "HEADS — NATURAL 20"
              : "TAILS — NATURAL 1"}
          </strong>
        </div>
      ) : (
        <p className="coin-instruction">
          {isFlipping
            ? "Fortune is in motion..."
            : "Will fortune favor you?"}
        </p>
      )}

      <button
        className="coin-flip-button"
        onClick={result !== null ? onContinue : handleFlip}
        disabled={isFlipping}
      >
        {isFlipping
          ? "Flipping..."
          : result !== null
            ? "Continue"
            : "Flip the Coin"}
      </button>
    </div>
  );
}
