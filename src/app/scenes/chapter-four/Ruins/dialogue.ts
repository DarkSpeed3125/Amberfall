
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
    type: "d20" | "coin";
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

export const ruinsScenes: ChapterScene[] = [
  // ==========================================
  // ARRIVAL AT THE RUINS
  // ==========================================
  {
    id: "ruins-arrival",
    music: "",
    background: "/Backgrounds/ChapterFour/Ruins.png",
    dialogue: [
      {
        speaker: "Protagonist",
        text: "Another abandoned place. At this point, I'm beginning to wonder if anyone in this kingdom actually lives somewhere normal.",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, but these ruins are quite special! According to my information, this is where our lovely trader was supposed to exchange the Cornucopia with a representative of the black market.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "The black market? So we're dealing with criminals who are willing to buy the kingdom's most important treasure?",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Precisely! And considering the value of the Cornucopia, I'd wager they'll bring quite a few guards. A direct confrontation would be terribly inconvenient.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Protagonist",
        text: "Then what do you suggest? We can't exactly fight an entire group of armed criminals.",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, fear not! There's a rather wonderful advantage to arriving before everyone else.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "And what would that be?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "We get to set the stage! A little illusion here, a few enchanted Arcana cards there... and before you know it, our unsuspecting guests will be caught in the most magnificent trap!",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Protagonist",
        text: "You're going to make a trap out of the entire courtyard?",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Why, of course! I'll create an illusion of the Cornucopia on the altar. Once they approach it, my cards will activate, bind the intruders, and leave them thoroughly confused. Simple!",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "And you're certain you can pull this off?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "My dear, I am a master of illusion, deception, and theatrical entrances. What could possibly go wrong?",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Protagonist",
        text: "That's exactly what worries me...",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "Now then! Let's see how well my little masterpiece performs. The guests should be arriving any moment!",
        character: {
          name: "midknight",
          expression: "Grin",
        },
        roll: {
          type: "d20",
          outcomes: [
            {
              min: 1,
              max: 1,
              nextScene: "cataclysm-ending",
            },
            {
              min: 2,
              max: 10,
              nextScene: "ruins-unstable-trap",
            },
            {
              min: 11,
              max: 19,
              nextScene: "ruins-success",
            },
            {
              min: 20,
              max: 20,
              nextScene: "ruins-perfect-success",
            },
          ],
        },
      },
    ],
  },

  // ==========================================
  // D20: NATURAL 1 — CATACLYSM
  // ==========================================
  {
    id: "cataclysm-ending",
    music: "",
    background: "/Backgrounds/ChapterFour/Ruins.png",
    ending: "/scenes/Endings/cataclysm",
    dialogue: [
      {
        speaker: "Midknight",
        text: "And now... behold! The grand performance begins!",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Protagonist",
        text: "Wait. Is it supposed to glow that brightly?",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Hmm? Oh, that's simply the magic gathering. Quite spectacular, isn't it?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "Midknight... the cards are shaking.",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Ah. Well, that's not particularly—",
        character: {
          name: "midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Protagonist",
        text: "MIDKNIGHT!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Narrator",
        text: "The Arcana cards erupted in a blinding flash of violet light. Every enchantment Midknight had placed throughout the ruins began feeding into the others, spiraling wildly out of control.",
      },
      {
        speaker: "Narrator",
        text: "The illusion shattered. The containment circle collapsed. And all that accumulated magic came crashing together in one enormous explosion.",
      },
      {
        speaker: "Narrator",
        text: "A brilliant flash consumed the courtyard. When the light finally faded, little remained of the ancient ruins. The Cornucopia, the trap, and anyone unfortunate enough to be standing nearby were lost in the catastrophe.",
      },
      {
        speaker: "Midknight",
        text: "Well... that was rather more explosive than I anticipated.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Protagonist",
        text: "YOU THINK?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
    ],
  },

  // ==========================================
  // D20: 2–10 — UNSTABLE TRAP
  // ==========================================
  {
    id: "ruins-unstable-trap",
    music: "",
    background: "/Backgrounds/ChapterFour/Ruins.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "The first few thieves entered the courtyard. Their eyes immediately settled on the glowing Cornucopia resting upon the altar.",
      },
      {
        speaker: "Narrator",
        text: "Everything seemed to be going according to plan. Until one of the Arcana cards began flickering.",
      },
      {
        speaker: "Protagonist",
        text: "Midknight... is that supposed to happen?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Ah. A minor fluctuation. Nothing to worry about!",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "Another card flickered. Then another. The illusion of the Cornucopia briefly distorted, revealing a faint shimmer of violet magic.",
      },
      {
        speaker: "Protagonist",
        text: "I think they're noticing something...",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Hmm. It appears the enchantments aren't quite cooperating. Give me a moment...",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Narrator",
        text: "The thieves began whispering amongst themselves. One stepped away from the altar, eyeing the glowing cards suspiciously.",
      },
      {
        speaker: "Protagonist",
        text: "Midknight! They're getting suspicious!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "Yes, yes, I can see that! A little improvisation is in order. Let's see if I can salvage this.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
        roll: {
          type: "coin",
          outcomes: [
            {
              min: 1,
              max: 1,
              nextScene: "runaway-ending",
            },
            {
              min: 20,
              max: 20,
              nextScene: "ruins-success",
            },
          ],
        },
      },
    ],
  },

  // ==========================================
  // COIN FLIP: TAILS — RUNAWAY
  // ==========================================
  {
    id: "runaway-ending",
    music: "",
    background: "/Backgrounds/ChapterFour/Ruins.png",
    ending: "/scenes/Endings/runaway",
    dialogue: [
      {
        speaker: "Narrator",
        text: "Midknight quickly channeled his magic into the unstable illusion, attempting to hold it together.",
      },
      {
        speaker: "Narrator",
        text: "But before he could stabilize the enchantments, one of the thieves noticed the distortion and shouted a warning.",
      },
      {
        speaker: "Thief",
        text: "It's a trap! Get out of here!",
      },
      {
        speaker: "Protagonist",
        text: "Oh no. They're running!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, that's terribly inconvenient.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Narrator",
        text: "The thieves scattered in every direction. A few disappeared between the ruined pillars, while the rest vanished into the surrounding forest.",
      },
      {
        speaker: "Protagonist",
        text: "After all that preparation, we didn't catch a single one?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "I suppose they were quicker than they looked. How unfortunate.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Protagonist",
        text: "And the Cornucopia?",
        character: {
          name: "protagonist",
          expression: "Sad",
        },
      },
      {
        speaker: "Midknight",
        text: "Still very much in their possession, I'm afraid.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Protagonist",
        text: "Wonderful. We tried, we failed, and now there's no dinner for anyone.",
        character: {
          name: "protagonist",
          expression: "Sad",
        },
      },
    ],
  },

  // ==========================================
  // D20: 11–19 / COIN FLIP: HEADS — SUCCESS
  // ==========================================
  {
    id: "ruins-success",
    music: "",
    background: "/Backgrounds/ChapterFour/Ruins.png",
    nextScene: "ruins-complete",
    dialogue: [
      {
        speaker: "Narrator",
        text: "The thieves approached the altar, their attention fixed entirely on the glowing Cornucopia.",
      },
      {
        speaker: "Narrator",
        text: "The moment the first thief stepped onto the marked stone, the Arcana cards ignited with violet light.",
      },
      {
        speaker: "Thief",
        text: "What the—?!",
      },
      {
        speaker: "Narrator",
        text: "Magical chains burst from the ground, wrapping around the intruders. Illusions of the ruins multiplied around them, leaving the entire group disoriented and unable to find an escape.",
      },
      {
        speaker: "Protagonist",
        text: "It worked! They're caught!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Naturally! Did you expect anything less?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "I was honestly expecting quite a lot less.",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "How very rude. Come along, then. Our prize awaits!",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "With the thieves safely restrained, the protagonist approached the altar and carefully retrieved the Cornucopia of Evermore.",
      },
      {
        speaker: "Protagonist",
        text: "Finally! Let's get this back to Amberfall.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
    ],
  },

  // ==========================================
  // D20: NATURAL 20 — PERFECT SUCCESS
  // ==========================================
  {
    id: "ruins-perfect-success",
    music: "",
    background: "/Backgrounds/ChapterFour/Ruins.png",
    nextScene: "ruins-complete",
    dialogue: [
      {
        speaker: "Narrator",
        text: "The thieves entered the ruins without a hint of suspicion. Their attention was completely consumed by the golden glow of the Cornucopia resting upon the altar.",
      },
      {
        speaker: "Thief",
        text: "There it is! Just like they said. Let's get it before anyone else shows up.",
      },
      {
        speaker: "Narrator",
        text: "The entire group rushed toward the altar. Every single one of them stepped directly into the enchanted circle.",
      },
      {
        speaker: "Midknight",
        text: "And... now!",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "Every Arcana card activated simultaneously. Violet chains erupted from the stone, the illusion expanded across the courtyard, and the entire group was captured in a single flawless motion.",
      },
      {
        speaker: "Protagonist",
        text: "That was... surprisingly easy.",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "I must admit, I expected at least one of them to possess a survival instinct.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Protagonist",
        text: "They're criminals, Midknight. Not particularly clever criminals, apparently.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "How disappointing. I do enjoy a challenge.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "With the thieves securely captured, the protagonist retrieved the Cornucopia from the altar.",
      },
      {
        speaker: "Protagonist",
        text: "Well, at least we can finally bring this home!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
    ],
  },

  // ==========================================
  // CHAPTER FOUR — RUINS COMPLETE
  // ==========================================
  {
    id: "ruins-complete",
    music: "",
    background: "/Backgrounds/ChapterFour/Ruins.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "With the Cornucopia recovered, the duo finally had another piece of the kingdom's stolen treasure secured.",
      },
      {
        speaker: "Midknight",
        text: "Well, that was entertaining! Shall we return this little treasure to its rightful home?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "Please, for once, let's make it home without destroying anything else.",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "No promises!",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "The journey back to Amberfall awaited. And with the Cornucopia finally in their possession, perhaps the kingdom's feast could still be saved...",
      },
    ],
  },
];
