
"use client";

import "./DialogueChoices.css";

type DialogueChoicesProps = {
  choices: {
    label: string;
    nextScene: string;
  }[];
  onSelect: (nextScene: string) => void;
};

export default function DialogueChoices({
  choices,
  onSelect,
}: DialogueChoicesProps) {
  return (
    <div className="dialogue-choices">
      {choices.map((choice, index) => (
        <button
          key={`${choice.nextScene}-${index}`}
          onClick={() => onSelect(choice.nextScene)}
          className="dialogue-choice"
        >
          {choice.label}
        </button>
      ))}
    </div>
  );
}
