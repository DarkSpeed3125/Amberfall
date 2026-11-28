export type DialogueEntry = {
  speaker: string;
  text: string;
  character?: {
    name: string;
    expression: string;
  };
};

export type ChapterScene = {
  id: string;
  music: string;
  background: string;
  dialogue: DialogueEntry[];
};

export const chapterOneScenes: ChapterScene[] = [
  // SCENE 1 — ARRIVAL IN AMBERFALL
  {
    id: "arrival",
    music: "/Audios/ChapterOne/ChapterOneOpening.mp3",
    background: "/Backgrounds/ChapterOne/Chapter1Opening.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "And so, with an invitation bearing the royal seal in hand, our adventurer finally arrives at the Kingdom of Amberfall.",
      },
      {
        speaker: "Narrator",
        text: "A kingdom unlike any other. Its golden towers reach toward the heavens, waterfalls cascade between towering cliffs, and the streets bustle with excitement as autumn paints the land in brilliant shades of red and gold.",
      },
      {
        speaker: "Narrator",
        text: "Today is no ordinary day. The annual Festival of the Last Harvest is about to begin. And judging by the decorations, the people of Amberfall intend to celebrate in style.",
      },
      {
        speaker: "Narrator",
        text: "A grand feast, wonderful company, and enough food to make even a dragon reconsider its appetite. What could possibly go wrong?",
      },
    ],
  },

  // SCENE 2 — THE ROYAL COURTYARD
  {
    id: "courtyard",
    music: "/Audios/ChapterOne/ChapterOneCourtyard.mp3",
    background: "/Backgrounds/ChapterOne/ChapterOneCourtyard.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "As our adventurer makes her way toward the castle, she is greeted by the sight of the royal courtyard, alive with preparations for the evening's festivities.",
      },
      {
        speaker: "King",
        text: "Ah! There you are! Welcome, welcome! It is an absolute pleasure to finally meet you in person.",
      },
      {
        speaker: "King",
        text: "I trust your journey was pleasant? I do hope our invitation reached you in good time. We have quite the evening planned!",
      },
      {
        speaker: "You",
        text: "Thank you, Your Majesty. The kingdom is beautiful. I can already tell this is going to be quite the celebration.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "King",
        text: "Ha ha! That is precisely what I was hoping to hear! The people have worked tirelessly to prepare for this occasion.",
      },
      {
        speaker: "King",
        text: "And tonight, we have something truly special. Before the feast begins, I intend to unveil the Cornucopia of Evermore!",
      },
      {
        speaker: "Narrator",
        text: "The King gestures proudly toward the decorated courtyard, where preparations are nearly complete. The festival is moments away from beginning.",
      },
      {
        speaker: "Guard",
        text: "YOUR MAJESTY!",
      },
      {
        speaker: "Narrator",
        text: "A royal guard rushes into the courtyard, nearly stumbling over his own feet. His expression is one of pure panic.",
      },
      {
        speaker: "King",
        text: "Good heavens! What is the meaning of this? Have you forgotten how to walk, man?",
      },
      {
        speaker: "Guard",
        text: "Forgive me, Your Majesty, but we have a serious problem!",
      },
      {
        speaker: "King",
        text: "A problem? What sort of problem?",
      },
      {
        speaker: "Guard",
        text: "The Cornucopia of Evermore... It's gone! Someone has stolen it!",
      },
      {
        speaker: "Narrator",
        text: "Silence falls over the courtyard. The King's cheerful expression vanishes.",
      },
      {
        speaker: "King",
        text: "Stolen?! But... how? The guards were stationed around it! How could this have happened?",
      },
      {
        speaker: "Guard",
        text: "We don't know, Your Majesty. By the time we discovered it was missing, the thief had already escaped.",
      },
      {
        speaker: "King",
        text: "This is disastrous! Without the Cornucopia, the feast cannot proceed. Worse still, its magic sustains our kingdom. We must find it!",
      },
      {
        speaker: "You",
        text: "Your Majesty, please. Allow me to help. I'll find whoever did this and bring the Cornucopia back.",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "King",
        text: "You would do that for us? I cannot begin to express my gratitude.",
      },
      {
        speaker: "King",
        text: "But I must warn you. This will not be a simple task, and I would rather not send you into danger without assistance.",
      },
      {
        speaker: "King",
        text: "As a matter of fact... I know someone who may be able to help. A rather unusual wizard, but a capable one. At least, when he feels like being capable.",
      },
      {
        speaker: "You",
        text: "A wizard? Do you know where I can find him?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "King",
        text: "Indeed. Come, follow me. There is someone I believe you ought to meet.",
      },
    ],
  },

  // SCENE 3 — THE ROYAL HALLWAY
  {
    id: "royal-hallway",
    music: "/Audios/ChapterOne/ChapterOneHallway.mp3",
    background: "/Backgrounds/ChapterOne/ChapterOneHallway.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "Leaving the worried guards and festival preparations behind, the King leads our adventurer deeper into the castle.",
      },
      {
        speaker: "Narrator",
        text: "Where this mysterious wizard can be found, and whether he will be willing to help, remains to be seen.",
      },
      {
        speaker: "King",
        text: "Now, I should mention... he can be a little difficult to deal with.",
      },
      {
        speaker: "King",
        text: "In fact, difficult may be putting it rather mildly.",
      },
      {
        speaker: "You",
        text: "I suppose I'll find out soon enough.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Narrator",
        text: "And with that, our adventurer follows the King toward an encounter that may prove far more interesting than she ever anticipated.",
      },
    ],
  },
];