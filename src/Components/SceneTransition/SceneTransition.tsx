"use client";

import { useEffect, useRef, useState } from "react";
import "./SceneTransition.css";

type SceneTransitionProps = {
  isActive: boolean;
  onCovered: () => void;
  onComplete: () => void;
  duration?: number;
};

type TransitionPhase = "hidden" | "cover" | "reveal";

export default function SceneTransition({
  isActive,
  onCovered,
  onComplete,
  duration = 900,
}: SceneTransitionProps) {
  const [phase, setPhase] = useState<TransitionPhase>("hidden");

  // Keep the latest callbacks without restarting the animation.
  const onCoveredRef = useRef(onCovered);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCoveredRef.current = onCovered;
    onCompleteRef.current = onComplete;
  }, [onCovered, onComplete]);

  useEffect(() => {
    if (!isActive) {
      setPhase("hidden");
      return;
    }

    setPhase("cover");

    const coverTimer = window.setTimeout(() => {
      // The screen is now fully covered.
      onCoveredRef.current();

      setPhase("reveal");

      const revealTimer = window.setTimeout(() => {
        setPhase("hidden");
        onCompleteRef.current();
      }, duration);

      revealTimerRef.current = revealTimer;
    }, duration);

    return () => {
      window.clearTimeout(coverTimer);

      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
        revealTimerRef.current = null;
      }
    };
  }, [isActive, duration]);

  const revealTimerRef = useRef<number | null>(null);

  if (phase === "hidden") return null;

  return (
    <div
      className={`scene-transition scene-transition--${phase}`}
      style={{ transitionDuration: `${duration}ms` }}
      aria-hidden="true"
    >
      <div className="transition-glow" />

      <div className="transition-leaves">
        <span>🍂</span>
        <span>🍁</span>
        <span>🍂</span>
        <span>🍁</span>
        <span>🍂</span>
        <span>🍁</span>
      </div>
    </div>
  );
}