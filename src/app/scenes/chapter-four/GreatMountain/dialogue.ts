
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

export const greatMountainScenes: ChapterScene[] = [
  // ==========================================
  // GREAT MOUNTAIN — THE CHASE
  // ==========================================
  {
    id: "mountain-chase",
    music: "",
    background: "/Backgrounds/ChapterFour/GreatMountain.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "The thief had led the duo deep into the mountains. What initially seemed like a straightforward pursuit had quickly become a rather unpleasant climbing expedition.",
      },
      {
        speaker: "Protagonist",
        text: "How much farther does this mountain go?!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, quite a bit farther, I'd imagine. Mountains tend to do that.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Protagonist",
        text: "Could you possibly be a little more helpful?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "I could, but where's the entertainment in that?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "The trail grew narrower as they climbed. Loose stones shifted beneath their feet, and a single misstep threatened to send them tumbling down the mountainside.",
      },
      {
        speaker: "Protagonist",
        text: "Careful! One wrong step and we're going to fall!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Yes, yes. Quite the inconvenient drop, isn't it?",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "Ahead, the thief continued moving with surprising confidence. He knew exactly where to place his feet, which rocks were stable, and which paths were safe.",
      },
      {
        speaker: "Protagonist",
        text: "He's getting farther away! He's clearly done this before!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, perhaps we should have considered that before following him up an enormous mountain.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "You were the one who said we should chase him!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "And I stand by that decision. Mostly.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "The protagonist glanced back at Midknight, preparing to complain again. However, something seemed rather different.",
      },
      {
        speaker: "Protagonist",
        text: "Wait a moment...",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight was no longer standing behind her. In his place sat a small black cat, wearing an unmistakably familiar purple wizard hat.",
      },
      {
        speaker: "Protagonist",
        text: "MIDKNIGHT?!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Meow.",
        character: {
          name: "cat-midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Protagonist",
        text: "Don't just meow at me! Why are you a cat?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "It's much easier to traverse the mountain this way. Smaller paws, lower center of gravity, and considerably less chance of falling. Quite practical, really.",
        character: {
          name: "cat-midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "You could have done that BEFORE we started climbing!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Where would be the fun in that?",
        character: {
          name: "cat-midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "The protagonist stared at the tiny wizard cat. Then, slowly, a rather questionable idea began to take shape.",
      },
      {
        speaker: "Protagonist",
        text: "You know...",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Hmm?",
        character: {
          name: "cat-midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Protagonist",
        text: "I think I've just figured out how we're going to catch him.",
        character: {
          name: "protagonist",
          expression: "Laugh",
        },
      },
      {
        speaker: "Midknight",
        text: "...Why do I suddenly feel very uncomfortable?",
        character: {
          name: "cat-midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "The protagonist crouched down and reached toward the little black cat.",
      },
      {
        speaker: "Midknight",
        text: "Now, hold on. What exactly are you—",
        character: {
          name: "cat-midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Protagonist",
        text: "Time for my special homemade attack!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Protagonist",
        text: "CHAOS BALL!!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
        roll: {
          type: "coin",
          outcomes: [
            {
              min: 1,
              max: 1,
              nextScene: "catastrophic-mistake-ending",
            },
            {
              min: 20,
              max: 20,
              nextScene: "purrfect-landing",
            },
          ],
        },
      },
    ],
  },

  // ==========================================
  // HEADS — PURRFECT LANDING
  // ==========================================
  {
    id: "purrfect-landing",
    music: "",
    background: "/Backgrounds/ChapterFour/GreatMountain.png",
    nextScene: "mountain-complete",
    dialogue: [
      {
        speaker: "Narrator",
        text: "The protagonist launched the tiny wizard cat through the air with all the enthusiasm of someone who had absolutely no regard for the consequences.",
      },
      {
        speaker: "Midknight",
        text: "MEOW?!",
        character: {
          name: "cat-midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "The thief turned just in time to witness a small, purple-cloaked projectile hurtling directly toward him.",
      },
      {
        speaker: "Thief",
        text: "What in the—?!",
      },
      {
        speaker: "Narrator",
        text: "THUMP! Midknight collided with the thief, knocking him off balance and sending him tumbling onto the rocky path.",
      },
      {
        speaker: "Narrator",
        text: "But the impact also sent the Cornucopia slipping toward the edge of the mountain!",
      },
      {
        speaker: "Protagonist",
        text: "THE CORNUCOPIA!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "Just before it could disappear over the edge, Midknight's tail stretched out and snatched the precious relic from the air.",
      },
      {
        speaker: "Midknight",
        text: "Hmph. At least one of us remembered to catch it.",
        character: {
          name: "cat-midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "IT WORKED! We actually caught him!",
        character: {
          name: "protagonist",
          expression: "Laugh",
        },
      },
      {
        speaker: "Midknight",
        text: "I suppose your little idea wasn't entirely terrible.",
        character: {
          name: "cat-midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Protagonist",
        text: "See? I told you it would work!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Yes, yes. Quite brilliant. Next time, however, I'm chucking YOU off the mountain.",
        character: {
          name: "cat-midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "You wouldn't dare.",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Wouldn't I?",
        character: {
          name: "cat-midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "With the thief stopped and the Cornucopia safely recovered, the duo could finally make their way back toward Amberfall.",
      },
    ],
  },

  // ==========================================
  // TAILS — CATASTROPHIC MISTAKE
  // ==========================================
  {
    id: "catastrophic-mistake-ending",
    music: "",
    background: "/Backgrounds/ChapterFour/GreatMountain.png",
    ending: "/scenes/Endings/a-catastrophic-mistake",
    dialogue: [
      {
        speaker: "Narrator",
        text: "The protagonist launched the tiny wizard cat through the air with all the enthusiasm of someone who had absolutely no regard for the consequences.",
      },
      {
        speaker: "Midknight",
        text: "MEOW?!",
        character: {
          name: "cat-midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight collided with the thief, sending him tumbling backward. Unfortunately, the collision happened a little too close to the edge.",
      },
      {
        speaker: "Protagonist",
        text: "Oh. That's not good.",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "The thief slipped over the edge. Midknight followed. And the Cornucopia, caught in the chaos, went tumbling down the mountainside with them.",
      },
      {
        speaker: "Protagonist",
        text: "MIDKNIGHT!!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "A few moments passed. Then a familiar purple glow appeared below the cliff.",
      },
      {
        speaker: "Narrator",
        text: "A very angry little black cat slowly floated back into view.",
      },
      {
        speaker: "Midknight",
        text: "........",
        character: {
          name: "cat-midknight",
          expression: "Angry",
        },
      },
      {
        speaker: "Protagonist",
        text: "Oh! You're alright! I'm so sorry! I didn't mean for that to happen!",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Midknight",
        text: "........",
        character: {
          name: "cat-midknight",
          expression: "Angry",
        },
      },
      {
        speaker: "Protagonist",
        text: "Well... at least we still have the Cornucopia, right?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight's expression changed. His ears lowered. His eyes widened ever so slightly.",
      },
      {
        speaker: "Midknight",
        text: "........Oh.",
        character: {
          name: "cat-midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Protagonist",
        text: "Oh?",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "I may have... forgotten about the Cornucopia.",
        character: {
          name: "cat-midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Protagonist",
        text: "YOU FORGOT THE CORNUCOPIA?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "In my defense, I was rather busy falling off a mountain.",
        character: {
          name: "cat-midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "THAT WAS YOUR OWN FAULT!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
    ],
  },

  // ==========================================
  // CHAPTER FOUR — MOUNTAIN COMPLETE
  // ==========================================
  {
    id: "mountain-complete",
    music: "",
    background: "/Backgrounds/ChapterFour/GreatMountain.png",
    dialogue: [
      {
        speaker: "Narrator",
        text: "With the thief dealt with and the Cornucopia recovered, the duo had another successful lead behind them.",
      },
      {
        speaker: "Protagonist",
        text: "I can't believe that actually worked.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Nor can I. Though I would prefer not to be used as ammunition again.",
        character: {
          name: "cat-midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Protagonist",
        text: "No promises!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, I am absolutely throwing you off something next time.",
        character: {
          name: "cat-midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "The duo began their descent, carrying the Cornucopia safely back toward Amberfall. The kingdom's feast was one step closer to being saved.",
      },
    ],
  },
];
