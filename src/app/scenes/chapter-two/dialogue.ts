
export type DialogueEntry = {
  speaker: string;
  text: string;
  character?: {
    name: string;
    expression: string;
  };

  choices?: {
    label: string;
    nextScene: string;
  }[];

  roll?: {
    type: "d20";
    outcomes: {
      min: number;
      max: number;
      nextScene: string;
    }[];
  };
};

export type ChapterScene = {
  id: string;
  music: string;
  background: string;
  dialogue: DialogueEntry[];
  nextScene?: string;
  ending?: string;
};

const background = "/Backgrounds/ChapterTwo/Arcanic Chamber.png";
const music = ""; // Add Chapter 2 music when ready.

export const chapterTwoScenes: ChapterScene[] = [

  // ==========================================
  // SCENE 1 — THE ARCANIC CHAMBER
  // ==========================================

  {
    id: "arrival",
    music,
    background,
    dialogue: [
      {
        speaker: "Narrator",
        text: "The King leads you through the castle corridors and into the Arcanic Chamber. A magnificent room filled with ancient books, celestial instruments, and strange magical artifacts.",
      },
      {
        speaker: "King",
        text: "And here we are. The Arcanic Chamber. Now, where has that troublesome wizard gotten to?",
      },
      {
        speaker: "Narrator",
        text: "You look around. The chamber appears to be completely empty. Not a soul in sight.",
      },
      {
        speaker: "???",
        text: "Your Majesty... have you ever heard of knocking?",
      },
      {
        speaker: "You",
        text: "You heard him. Come forward.",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
    ],
    nextScene: "midknight-reveal",
  },

  // ==========================================
  // SCENE 2 — THE WIZARD REVEALED
  // ==========================================

  {
    id: "midknight-reveal",
    music,
    background,
    dialogue: [
      {
        speaker: "Narrator",
        text: "A faint purple glow flickers near the chamber's central apparatus. A young wizard emerges from the shadows, casually shuffling a few enchanted cards between his fingers.",
      },
      {
        speaker: "Midknight",
        text: "Ahh. There you are, Your Majesty. And you've brought company. How delightful.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "King",
        text: "Midknight, this is the adventurer I told you about. You will be accompanying her as she investigates-",
      },
      {
        speaker: "Midknight",
        text: "No.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "King",
        text: "I beg your pardon?",
      },
      {
        speaker: "Midknight",
        text: "You heard me. No. The kingdom's magical dinner horn goes missing, and suddenly it's my problem? I think not.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "King",
        text: "And how, exactly, did you know the Cornucopia was stolen? I haven't even explained what happened.",
      },
      {
        speaker: "Midknight",
        text: "Oh, I know lots of things, Your Majesty. It's a terrible habit. One simply cannot help knowing things.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Midknight",
        text: "Besides, watching everyone scramble about in a panic is rather entertaining. You should try it sometime.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "You",
        text: "You're certainly an unusual wizard.",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "And you're certainly an unusual guest. Most people have the good sense to avoid getting involved in my affairs.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "King",
        text: "Enough, Midknight. The kingdom needs your assistance. The Cornucopia must be found before the festival. People are depending on us.",
      },
      {
        speaker: "Midknight",
        text: "Then I suggest you find someone else. I'm quite comfortable right here.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight seems rather pleased with himself. The King looks increasingly frustrated. It appears the responsibility of convincing this wizard falls to you.",
      },
      {
        speaker: "Narrator",
        text: "How will you approach this situation?",
        choices: [
          {
            label: "Try to persuade Midknight.",
            nextScene: "persuasion",
          },
          {
            label: "Perhaps force will change his mind.",
            nextScene: "force",
          },
        ],
      },
    ],
  },

  // ==========================================
  // SCENE 3 — PERSUASION
  // ==========================================

  {
    id: "persuasion",
    music,
    background,
    dialogue: [
      {
        speaker: "You",
        text: "Come on. Surely you can spare a little time to help. Besides, wouldn't it be more interesting than sitting around in here?",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Narrator",
        text: "You attempt to appeal to Midknight's better nature. Whether he has one remains to be seen. Roll the D20!",
        roll: {
          type: "d20",
          outcomes: [
            { min: 1, max: 1, nextScene: "cursed-ending" },
            { min: 2, max: 10, nextScene: "persuasion-low" },
            { min: 11, max: 19, nextScene: "persuasion-high" },
            { min: 20, max: 20, nextScene: "secret-ending" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 4 — PERSUASION: LOW ROLL
  // ==========================================

  {
    id: "persuasion-low",
    music,
    background,
    dialogue: [
      {
        speaker: "Midknight",
        text: "Oh dear. That was your attempt at persuasion? I've seen more convincing arguments from a particularly stubborn turnip.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Midknight",
        text: "Still... you do seem interesting. I have a feeling you'll manage to get yourself into quite a bit of trouble. And I would hate to miss that.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Midknight",
        text: "Fine. I'll come along. But don't mistake my curiosity for enthusiasm. I reserve the right to complain.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "King",
        text: "I'll take that as a yes. Thank you, Midknight. I trust you'll both return with the Cornucopia.",
      },
      {
        speaker: "Narrator",
        text: "And so, with a rather reluctant wizard in tow, your investigation begins. What could possibly go wrong?",
      },
    ],
    nextScene: "chapter-two-complete",
  },

  // ==========================================
  // SCENE 5 — PERSUASION: HIGH ROLL
  // ==========================================

  {
    id: "persuasion-high",
    music,
    background,
    dialogue: [
      {
        speaker: "Midknight",
        text: "Well, well. A reasonable argument. How terribly unexpected.",
        character: {
          name: "midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "All right. I'll accompany you. Though I must admit, I'm more interested in seeing what sort of mess you get us into.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, and one little suggestion. If I were you, I'd start looking somewhere the royal guards haven't bothered checking. The old market district, perhaps. Strange things have been happening there lately.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "King",
        text: "The old market district? Very well. That may be worth investigating. I leave the matter in your hands.",
      },
      {
        speaker: "Narrator",
        text: "With Midknight's curious tip in mind, you set off toward the old market district. Perhaps there's more to this theft than meets the eye.",
      },
    ],
    nextScene: "chapter-two-complete",
  },

  // ==========================================
  // SCENE 6 — FORCE
  // ==========================================

  {
    id: "force",
    music,
    background,
    dialogue: [
      {
        speaker: "You",
        text: "I've had enough of your games. You're coming with us, one way or another.",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh? Is that so?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Midknight",
        text: "I do hope you're prepared to back up those words. I would hate for this to become embarrassing.",
        character: {
          name: "midknight",
          expression: "Battle",
        },
      },
      {
        speaker: "Narrator",
        text: "You prepare to force Midknight into cooperating. Let's see whether your confidence is justified. Roll the D20!",
        roll: {
          type: "d20",
          outcomes: [
            { min: 1, max: 15, nextScene: "cursed-ending" },
            { min: 16, max: 20, nextScene: "force-success" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 7 — FORCE: SUCCESS
  // ==========================================

  {
    id: "force-success",
    music,
    background,
    dialogue: [
      {
        speaker: "Midknight",
        text: "Hah! Now that's more like it!",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Midknight",
        text: "You've got some nerve. I like that. Most people simply beg, plead, or offer me things. How refreshingly different.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Midknight",
        text: "Fine. I'll come along. I wouldn't want you getting yourself killed before things get interesting.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "King",
        text: "Well... I'm glad we've reached an understanding. Please try not to destroy anything on your way out.",
      },
      {
        speaker: "Narrator",
        text: "With Midknight reluctantly agreeing to join you, the investigation can finally begin. Though you suspect this wizard may prove to be more trouble than he's worth.",
      },
    ],
    nextScene: "chapter-two-complete",
  },

  // ==========================================
  // SCENE 8 — SECRET ENDING
  // ==========================================

  {
    id: "secret-ending",
    music,
    background,
    ending: "/scenes/Endings/the-cats-out-of-the-bag",
    dialogue: [
      {
        speaker: "Midknight",
        text: "Well... You're pretty charming... I quite like you. Fine. I'll do you a favor. Don't get used to it. And quit staring at me like that.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight snaps his fingers. A brilliant violet explosion fills the chamber. For a moment, everything disappears behind a cloud of magical light.",
      },
      {
        speaker: "Narrator",
        text: "When the light fades, the Cornucopia of Evermore has been returned. The kingdom is saved, the feast is restored, and Midknight is nowhere to be found.",
      },
      {
        speaker: "Narrator",
        text: "And just like that, your grand adventure comes to an end before it even begins. Well... that was convenient.",
      },
    ],
  },

  // ==========================================
  // SCENE 9 — CURSED ENDING
  // ==========================================

  {
    id: "cursed-ending",
    music,
    background,
    ending: "/scenes/Endings/a-fate-sealed-in-cards",
    dialogue: [
      {
        speaker: "Midknight",
        text: "Oh, dear. That was a rather unfortunate decision.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Midknight",
        text: "You really should have thought that through.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "Before you can react, Midknight raises a hand. A strange violet symbol appears beneath your feet. Magic surges through the chamber, and the world begins to twist around you.",
      },
      {
        speaker: "Narrator",
        text: "And so, your adventure ends before it ever truly begins. Perhaps next time, you'll think twice before challenging a wizard.",
      },
    ],
  },

  // ==========================================
  // SCENE 10 — CHAPTER HANDOFF
  // ==========================================

  {
    id: "chapter-two-complete",
    music,
    background,
    dialogue: [
      {
        speaker: "Narrator",
        text: "And so, the journey begins. With a rather unusual wizard by your side, the search for the Cornucopia of Evermore is finally underway.",
      },
    ],
  },
];
