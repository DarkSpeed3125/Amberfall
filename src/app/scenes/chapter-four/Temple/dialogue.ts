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

export const templeScenes: ChapterScene[] = [
  // ==========================================
  // TEMPLE ARRIVAL
  // ==========================================

  {
    id: "temple-arrival",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    dialogue: [
      {
        speaker: "Protagonist",
        text: "There it is... The Cornucopia of Evermore.",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, would you look at that? Our little adventure has finally brought us to the big prize.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "And there's our thief.",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Narrator",
        text: "Before the altar, a hooded man stands with his hands raised toward the ceiling. His voice echoes through the ancient temple as he chants in a language neither of you recognize.",
      },
      {
        speaker: "Protagonist",
        text: "HEY! Step away from the Cornucopia!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Narrator",
        text: "The man slowly lowers his arms. He turns toward you, revealing a wide, unsettling smile.",
      },
      {
        speaker: "Thief",
        text: "You're too late.",
      },
      {
        speaker: "Midknight",
        text: "Oh, I really don't like the sound of that.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Narrator",
        text: "A tremendous rumble shakes the temple. Cracks spread across the ancient floor as an enormous surge of magic gathers around the altar.",
      },
      {
        speaker: "Protagonist",
        text: "What have you done?!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Thief",
        text: "Witness the power that will soon belong to me! With this creature under my command, Amberfall will bow before its new ruler!",
      },
    ],
    nextScene: "beast-revealed",
  },

  // ==========================================
  // BEAST OF FEAST REVEALED
  // ==========================================

  {
    id: "beast-revealed",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "A deafening roar erupts from the depths of the temple. A colossal creature emerges from the magical vortex, its enormous wings spreading across the chamber.",
      },
      {
        speaker: "Narrator",
        text: "Its body is covered in a terrifying mixture of feathers and scales. Massive talons scrape against the stone floor, while a long tail twists behind it, ending in a living serpent's head.",
      },
      {
        speaker: "Protagonist",
        text: "What... WHAT IS THAT?!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, that's certainly not a turkey you'd want to invite to dinner.",
        character: {
          name: "midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "The ancient creature is known as the Beast of Feast. Long ago, its power brought abundant harvests to the kingdom. But its blessings eventually turned to ruin, bringing droughts that devastated the land.",
      },
      {
        speaker: "Narrator",
        text: "Heroes of the past were forced to seal the beast away, ensuring its destructive power could never threaten Amberfall again.",
      },
      {
        speaker: "Thief",
        text: "Magnificent, isn't it?! With me as its summoner, no army will stand against us!",
      },
      {
        speaker: "Narrator",
        text: "The thief raises his arms triumphantly. The Beast of Feast turns its enormous head toward him.",
      },
      {
        speaker: "Thief",
        text: "Now, my servant! Destroy these intruders!",
      },
      {
        speaker: "Narrator",
        text: "The beast opens its enormous beak. A blazing torrent of fire erupts from its throat, engulfing the thief in flames.",
      },
      {
        speaker: "Protagonist",
        text: "OH MY GOD!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "The thief collapses, thoroughly roasted. The Beast of Feast lets out another furious roar, apparently unimpressed by its attempted summoning.",
      },
      {
        speaker: "Midknight",
        text: "Hmmm. Looks like somebody forgot to read the instructions.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "This thing is completely out of control! We need to do something before it destroys the temple!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
    ],
    nextScene: "temple-decision",
  },

  // ==========================================
  // PLAYER DECISION
  // ==========================================

  {
    id: "temple-decision",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    dialogue: [
      {
        speaker: "Midknight",
        text: "Well, we have ourselves a bit of a situation. Fortunately, I have a couple of ideas.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "Please tell me one of them doesn't involve throwing something at it.",
        character: {
          name: "protagonist",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Midknight",
        text: "No promises.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Midknight",
        text: "We could fight the beast and put an end to this once and for all. Or... I could try to use the temple's ancient magic to seal it away again.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Protagonist",
        text: "If we fight it, we risk getting roasted just like that poor man. But if we seal it again, someone might eventually find a way to summon it.",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Decisions, decisions. What do you say?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
        choices: [
          {
            label: "Fight the Beast",
            nextScene: "fight-beast",
          },
          {
            label: "Use Arcane Magic to Reseal It",
            nextScene: "reseal-beast",
          },
        ],
      },
    ],
  },

  // ==========================================
  // BOSS FIGHT - INTRODUCTION
  // ==========================================

  {
    id: "fight-beast",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    dialogue: [
      {
        speaker: "Protagonist",
        text: "We can't keep running from this thing. If we leave it here, someone else could unleash it again. We're ending this now!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "A direct confrontation with an ancient monster capable of breathing fire. Wonderful. Just wonderful.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Protagonist",
        text: "You can complain after we're alive!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Very well. Let's see if we can turn this oversized bird into dinner.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "The Beast of Feast spreads its wings and unleashes a deafening screech. The battle begins!",
      },
    ],
    nextScene: "boss-stage-one",
  },

  // ==========================================
  // BOSS FIGHT - STAGE ONE
  // ==========================================

  {
    id: "boss-stage-one",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "The Beast of Feast lunges forward, swinging its enormous talons toward you!",
      },
      {
        speaker: "Midknight",
        text: "MOVE!",
        character: {
          name: "midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "You must evade the beast's first attack before you can find an opportunity to strike.",
      },
      {
        speaker: "Protagonist",
        text: "Not today, you overgrown chicken!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Narrator",
        text: "Roll to evade the Beast of Feast!",
        roll: {
          type: "d20",
          outcomes: [
            {
              min: 1,
              max: 5,
              nextScene: "gobble-gobble-ending",
            },
            {
              min: 6,
              max: 19,
              nextScene: "boss-stage-two",
            },
            {
              min: 20,
              max: 20,
              nextScene: "boss-critical-victory",
            },
          ],
        },
      },
    ],
  },

  // ==========================================
  // BOSS FIGHT - STAGE TWO
  // ==========================================

  {
    id: "boss-stage-two",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "You narrowly dodge the beast's talons, sliding across the temple floor. The creature turns toward you, preparing another attack.",
      },
      {
        speaker: "Midknight",
        text: "Impressive! Although I'd recommend not making a habit of nearly becoming bird food.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "I'm working on it!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Narrator",
        text: "The beast launches itself into the air. Its wings generate a violent gust, scattering debris throughout the chamber.",
      },
      {
        speaker: "Narrator",
        text: "You spot a brief opening in its defenses. You'll need to position yourself carefully to take advantage of it.",
      },
      {
        speaker: "Protagonist",
        text: "There! I can reach it!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Narrator",
        text: "Roll to line up your opening for a decisive attack!",
        roll: {
          type: "d20",
          outcomes: [
            {
              min: 1,
              max: 10,
              nextScene: "gobble-gobble-ending",
            },
            {
              min: 11,
              max: 19,
              nextScene: "boss-stage-three",
            },
            {
              min: 20,
              max: 20,
              nextScene: "boss-critical-victory",
            },
          ],
        },
      },
    ],
  },

  // ==========================================
  // BOSS FIGHT - STAGE THREE
  // ==========================================

  {
    id: "boss-stage-three",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "You successfully position yourself for an attack. The Beast of Feast lets out a furious roar as its serpent-headed tail lashes toward you.",
      },
      {
        speaker: "Midknight",
        text: "This is your chance! Don't miss!",
        character: {
          name: "midknight",
          expression: "Determined",
        },
      },
      {
        speaker: "Protagonist",
        text: "I'm not letting this thing hurt anyone else!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Narrator",
        text: "Everything comes down to this moment. You must deliver your final attack without allowing the beast to strike you.",
      },
      {
        speaker: "Narrator",
        text: "This is your final chance. Finish the Beast of Feast!",
        roll: {
          type: "d20",
          outcomes: [
            {
              min: 1,
              max: 15,
              nextScene: "gobble-gobble-ending",
            },
            {
              min: 16,
              max: 19,
              nextScene: "boss-victory",
            },
            {
              min: 20,
              max: 20,
              nextScene: "boss-critical-victory",
            },
          ],
        },
      },
    ],
  },

  // ==========================================
  // BOSS FIGHT - NORMAL VICTORY
  // ==========================================

  {
    id: "boss-victory",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "Your attack connects! The Beast of Feast lets out a tremendous roar before crashing down onto the temple floor.",
      },
      {
        speaker: "Narrator",
        text: "Its enormous wings slowly fall still. The ancient creature has finally been defeated.",
      },
      {
        speaker: "Protagonist",
        text: "We... actually did it.",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, I'll be. You really did turn that oversized bird into dinner.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "I think I'll leave the cooking to someone else.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Narrator",
        text: "With the Beast of Feast defeated, the temple falls silent. The Cornucopia of Evermore remains untouched upon the altar.",
      },
      {
        speaker: "Protagonist",
        text: "Let's get this back to Amberfall. Everyone is waiting for us.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
    ],
    nextScene: "temple-complete",
  },

  // ==========================================
  // BOSS FIGHT - CRITICAL VICTORY
  // ==========================================

  {
    id: "boss-critical-victory",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "With an extraordinary burst of power, your attack strikes the Beast of Feast with overwhelming force!",
      },
      {
        speaker: "Narrator",
        text: "The creature releases one final, earth-shaking roar before collapsing. The entire temple trembles as its enormous body crashes to the ground.",
      },
      {
        speaker: "Protagonist",
        text: "Did... did I just do that?!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "HA! Now THAT was a performance! I almost feel sorry for the bird.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Protagonist",
        text: "Almost?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, it did try to eat us. A little revenge seems appropriate.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "The ancient Beast of Feast has been defeated. Its reign of destruction has finally come to an end.",
      },
      {
        speaker: "Protagonist",
        text: "Come on. Let's take the Cornucopia home!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
    ],
    nextScene: "temple-complete",
  },

  // ==========================================
  // RESEAL THE BEAST
  // ==========================================

  {
    id: "reseal-beast",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    dialogue: [
      {
        speaker: "Protagonist",
        text: "Let's not risk fighting that thing. Can you use the temple's magic to seal it again?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Resealing an ancient monster using ancient magic inside an ancient temple. How wonderfully convenient.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "Can you actually do it?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Of course! Probably. Maybe. Let's find out!",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight approaches the altar and raises his hands. Violet energy begins to spread across the temple floor, activating the ancient runes carved into its walls.",
      },
      {
        speaker: "Midknight",
        text: "Now, let's see if I remember how this works...",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight attempts to restore and strengthen the ancient seal. One little mistake could have disastrous consequences.",
        roll: {
          type: "coin",
          outcomes: [
            {
              min: 1,
              max: 1,
              nextScene: "dinner-for-two-ending",
            },
            {
              min: 20,
              max: 20,
              nextScene: "temple-resealed",
            },
          ],
        },
      },
    ],
  },

  // ==========================================
  // RESEAL - SUCCESS
  // ==========================================

  {
    id: "temple-resealed",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "The violet magic spreads through the ancient runes. Golden light erupts from the altar, surrounding the Beast of Feast.",
      },
      {
        speaker: "Narrator",
        text: "The creature struggles against the magical restraints, but the seal grows stronger with every passing moment. Its enormous body is pulled back into the depths of the temple.",
      },
      {
        speaker: "Protagonist",
        text: "You did it!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Naturally. You didn't think I'd let a giant turkey get the better of me, did you?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "I was actually a little worried.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Narrator",
        text: "The temple falls silent once more. The Beast of Feast has been sealed away, its power contained behind an even stronger barrier.",
      },
      {
        speaker: "Midknight",
        text: "And now, if you'll excuse me, I believe we've earned ourselves a celebration.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Protagonist",
        text: "Let's take the Cornucopia home. We have a feast to save!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
    ],
    nextScene: "temple-complete",
  },

  // ==========================================
  // CHAPTER FOUR COMPLETE
  // ==========================================

  {
    id: "temple-complete",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "At last, the Cornucopia of Evermore has been recovered. The final obstacle has been overcome, and the path back to Amberfall is clear.",
      },
      {
        speaker: "Protagonist",
        text: "I can't believe it's finally over. Let's get this back before the festival begins!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, I wouldn't say it's over just yet. After all, we haven't even gotten to the feast.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "For once, I agree with you. Let's go home!",
        character: {
          name: "protagonist",
          expression: "Laugh",
        },
      },
    ],
    nextScene: "/scenes/chapter-five/AmberfallFeast",
  },

  // ==========================================
  // ENDING - GOBBLE GOBBLE
  // ==========================================

  {
    id: "gobble-gobble-ending",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    ending: "/scenes/Endings/gobble-gobble",
    dialogue: [
      {
        speaker: "Narrator",
        text: "Your attempt to defeat the Beast of Feast ends in disaster. The enormous creature catches you off guard and unleashes its ancient magic.",
      },
      {
        speaker: "Protagonist",
        text: "Wait... WHAT IS HAPPENING?!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "Your body begins to shrink. Feathers sprout across your arms, your hands become wings, and your voice turns into an unmistakable gobble.",
      },
      {
        speaker: "Midknight",
        text: "Oh. Oh, this is WONDERFUL.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Protagonist",
        text: "GOBBLE GOBBLE?!",
        character: {
          name: "protagonist",
          expression: "Turkey",
        },
      },
      {
        speaker: "Midknight",
        text: "I must say, you've really grown into your new role. Happy Thanksgiving!",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "And so, the would-be hero of Amberfall became a turkey. The Cornucopia remained in the temple, and the festival would never be quite the same.",
      },
    ],
  },

  // ==========================================
  // ENDING - DINNER FOR TWO
  // ==========================================

  {
    id: "dinner-for-two-ending",
    music: "",
    background: "/Backgrounds/ChapterFour/Temple.png",
    ending: "/scenes/Endings/dinner-for-two",
    dialogue: [
      {
        speaker: "Narrator",
        text: "Midknight's spell suddenly sputters. The violet runes flicker, and a burst of magical energy erupts from the altar.",
      },
      {
        speaker: "Midknight",
        text: "Oh, that's not right.",
        character: {
          name: "midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Protagonist",
        text: "What do you mean, that's not right?!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "With a flash of violet light, the Beast of Feast vanishes from the temple. The magical energy fades, leaving the two of you standing in stunned silence.",
      },
      {
        speaker: "Protagonist",
        text: "Did... did you just teleport it?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, technically, yes. I was aiming for a seal, but teleportation is also a form of containment!",
        character: {
          name: "midknight",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Protagonist",
        text: "WHERE DID YOU SEND IT?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Somewhere. Probably.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "The two of you stare at the empty space where the beast once stood. Somewhere in Amberfall, an enormous magical turkey has just appeared.",
      },
      {
        speaker: "Protagonist",
        text: "We have to go after it! It could be destroying the kingdom right now!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "And we will. Eventually. But first...",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight gestures toward the Cornucopia, still sitting safely on the altar.",
      },
      {
        speaker: "Midknight",
        text: "We've spent an awful lot of time recovering this thing. Perhaps we should enjoy some of its blessings ourselves?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "You want to have dinner? RIGHT NOW?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, technically, we did just save dinner.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "After a long pause, you look at the Cornucopia. Then at Midknight. Then back at the Cornucopia.",
      },
      {
        speaker: "Protagonist",
        text: "....Fine. But we're discussing your terrible spellcasting over dinner.",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Midknight",
        text: "Splendid! I'll even let you choose the menu.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "And so, with the Beast of Feast somewhere loose in Amberfall, the two unlikely companions decided that the best course of action was to enjoy a meal first.",
      },
    ],
  },
];