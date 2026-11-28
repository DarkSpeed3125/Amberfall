
"use client";

import { useState } from "react";
import "./DialogueBox.css";

type DialogueBoxProps = {
  speaker?: string;
  text: string;
  onNext: () => void;
  showNext?: boolean;
};

export default function DialogueBox({
  speaker,
  text,
  onNext,
  showNext = true
}: DialogueBoxProps) {
  const [showLog, setShowLog] = useState(false);

  return (
    <div className="dialogue-container">

      {/* Speaker nameplate */}
      {speaker && (
        <div className="dialogue-nameplate">
          {speaker}
        </div>
      )}

      {/* Main dialogue panel */}
      <div className="dialogue-box">

        <div className="dialogue-text">
          {text}
        </div>

        {/* Dialogue controls */}
        <div className="dialogue-controls">

          <button
            className="dialogue-log"
            onClick={() => setShowLog(!showLog)}
            aria-label="Toggle dialogue log"
          >
            Log
          </button>

          {showNext && (
            <button
                className="dialogue-next"
                onClick={onNext}
                aria-label="Next dialogue"
            >
                <span>Next</span>
                <span className="next-arrow">▶</span>
            </button>
          )}

        </div>

      </div>

    </div>
  );
}
