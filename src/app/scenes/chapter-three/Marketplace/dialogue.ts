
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

const marketplaceBackground =
  "/Backgrounds/ChapterThree/Marketplace.png";

const tavernBackground =
  "/Backgrounds/ChapterThree/Tavern.png";

const music = "";

export const marketplaceScenes: ChapterScene[] = [

  // ==========================================
  // SCENE 1 — THE MARKETPLACE
  // ==========================================

  {
    id: "marketplace-arrival",
    music,
    background: marketplaceBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "After leaving the forest behind, you and Midknight eventually arrive at the bustling Marketplace of Amberfall. Merchants call out their wares, children run between the stalls, and the streets are filled with the cheerful chatter of townsfolk. For now, nobody seems aware that the Cornucopia of Evermore has been stolen.",
      },
      {
        speaker: "You",
        text: "Good. It doesn't seem like anyone has discovered what's happened yet. We should find the thief before word gets around.",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
      {
        speaker: "Midknight",
        text: "Wonderful. A sea of cheerful faces, endless chatter, and an absolutely dreadful amount of enthusiasm. How delightful.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "You",
        text: "You really don't like being around people, do you?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, I don't mind people. I simply prefer them when they're screaming, running, or otherwise contributing to the general chaos.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "You know, sometimes I wonder if you need friends.",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Unless they're adding to the chaos I bring to the show? Probably not.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "You give him a rather unimpressed look before continuing through the marketplace. Eventually, you notice a tavern tucked between two merchant stalls. Perhaps someone inside might have heard something useful.",
      },
      {
        speaker: "You",
        text: "Let's ask around in there. Someone might know something about the thief.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "A tavern? Oh, marvelous. Perhaps we'll find someone with an even worse attitude than mine.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
    ],
    nextScene: "tavern-entry",
  },

  // ==========================================
  // SCENE 2 — ENTERING THE TAVERN
  // ==========================================

  {
    id: "tavern-entry",
    music,
    background: tavernBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "The tavern is considerably quieter than the marketplace outside. A few patrons sit scattered around the room, enjoying their drinks and conversations. Behind the counter stands the bartender, polishing a glass.",
      },
      {
        speaker: "You",
        text: "Excuse me. We're looking for some information. Have you happened to hear anything unusual around the kingdom recently?",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Bartender",
        text: "Do I look like someone who spends his day listening to every stranger who walks through that door? If you aren't buying anything, stop wasting my time.",
      },
      {
        speaker: "You",
        text: "I was only asking a question. There's no need to be rude.",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Bartender",
        text: "And there's no need for you to bother me. Now either order something or get out.",
      },
      {
        speaker: "Midknight",
        text: "Oh, I rather like this one. Such a charming personality.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "The bartender clearly has no intention of cooperating. You could try reasoning with him yourself, or perhaps let Midknight have a turn. What could possibly go wrong?",
        choices: [
          {
            label: "Try to reason with the bartender.",
            nextScene: "reason-with-bartender",
          },
          {
            label: "Ask Midknight to speak with him.",
            nextScene: "midknight-speaks",
          },
        ],
      },
    ],
  },

  // ==========================================
  // SCENE 3 — REASON WITH THE BARTENDER
  // ==========================================

  {
    id: "reason-with-bartender",
    music,
    background: tavernBackground,
    dialogue: [
      {
        speaker: "You",
        text: "Look, I understand you're busy, but this is important. We're trying to prevent something terrible from happening to the kingdom. Surely you can spare a moment?",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Bartender",
        text: "Oh, spare me the heroic speech. I've heard a hundred like it. Now leave me alone.",
      },
      {
        speaker: "Narrator",
        text: "You take a deep breath. Somehow, this man is proving considerably more difficult to deal with than the goblins. Let's see whether you can get through to him.",
      },
      {
        speaker: "Narrator",
        text: "Roll the D20!",
        roll: {
          type: "d20",
          outcomes: [
            { min: 1, max: 1, nextScene: "dark-side-ending" },
            { min: 2, max: 10, nextScene: "hooded-figure" },
            { min: 11, max: 19, nextScene: "temple-information" },
            { min: 20, max: 20, nextScene: "easy-victory-ending" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 4 — REASONING: NATURAL 1
  // ==========================================

  {
    id: "dark-side-ending",
    music,
    background: tavernBackground,
    ending: "/scenes/Endings/dark-side",
    dialogue: [
      {
        speaker: "Narrator",
        text: "You've had enough. The bartender's attitude, his insults, his complete disregard for your efforts... something inside you finally snaps.",
      },
      {
        speaker: "You",
        text: "You know what? I've had enough of being the hero.",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Narrator",
        text: "A dark flame flickers across your hand. Before the bartender can react, fire erupts throughout the tavern. The room is engulfed in brilliant, roaring flames.",
      },
      {
        speaker: "You",
        text: "Ahh... that felt good. Much better than heroism.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "...",
        character: {
          name: "midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, well. I must say, I didn't know you had that in you.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "Perhaps I've been going about this whole adventure the wrong way.",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
      {
        speaker: "Midknight",
        text: "Perhaps. And if you're considering causing a little more trouble, I would be delighted to join you.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "The two of you leave the burning tavern behind. The kingdom has a missing Cornucopia to worry about. Unfortunately, it may soon have a much greater problem.",
      },
    ],
  },

  // ==========================================
  // SCENE 5 — REASONING: LOW ROLL
  // ==========================================

  {
    id: "hooded-figure",
    music,
    background: tavernBackground,
    dialogue: [
      {
        speaker: "You",
        text: "Forget it. I'm done trying to reason with you.",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Narrator",
        text: "You turn and storm out of the tavern. If nobody here is willing to help, you'll simply have to find the answers yourself.",
      },
      {
        speaker: "Narrator",
        text: "Just as you step outside, a hooded figure rushes past you. Their cloak flutters behind them, and something beneath it catches your eye.",
      },
      {
        speaker: "You",
        text: "Wait... what is that?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Narrator",
        text: "For just a moment, you catch the unmistakable shape of the Cornucopia beneath their cloak. The figure quickly disappears into the crowd.",
      },
      {
        speaker: "You",
        text: "THAT'S THEM! MIDKNIGHT, COME ON!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh? Now this is getting interesting.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "You immediately give chase, weaving through the crowded streets after the mysterious figure. The pursuit leads you far beyond the marketplace, toward the Great Mountain.",
      },
    ],
    nextScene: "chapter-three-complete",
  },

  // ==========================================
  // SCENE 6 — REASONING: SUCCESS
  // ==========================================

  {
    id: "temple-information",
    music,
    background: tavernBackground,
    dialogue: [
      {
        speaker: "Bartender",
        text: "All right, all right! I remember hearing something a few days ago. Two people were talking about some ancient power.",
      },
      {
        speaker: "You",
        text: "Ancient power? What were they talking about?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Bartender",
        text: "Something about the Cornucopia. Apparently, it holds enough power to grant someone tremendous strength if taken to the Temple of the Legendary Beast of Feast.",
      },
      {
        speaker: "Narrator",
        text: "You exchange a glance with Midknight. That sounds like considerably more than an ordinary conversation.",
      },
      {
        speaker: "You",
        text: "The Temple of the Legendary Beast... We might still have time to intercept them!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "How exciting. A legendary beast, an ancient temple, and potentially catastrophic power. This adventure is finally improving.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Bartender",
        text: "That's all I know. Now, if you'll excuse me, I'd like to get back to work.",
      },
      {
        speaker: "You",
        text: "Thank you. You've been a great help.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Narrator",
        text: "With a promising lead, you and Midknight leave the tavern and set off toward the Temple of the Legendary Beast of Feast.",
      },
    ],
    nextScene: "chapter-three-complete",
  },

  // ==========================================
  // SCENE 7 — REASONING: NATURAL 20
  // ==========================================

  {
    id: "easy-victory-ending",
    music,
    background: tavernBackground,
    ending: "/scenes/Endings/easy-victory",
    dialogue: [
      {
        speaker: "Bartender",
        text: "Fine! I did see someone suspicious fleeing the castle earlier. They were carrying something rather peculiar beneath their cloak.",
      },
      {
        speaker: "You",
        text: "The castle? That's exactly what we needed to know!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Narrator",
        text: "As if summoned by the conversation, the tavern door swings open. A hooded stranger enters, glancing around before attempting to conceal a familiar golden object beneath their cloak.",
      },
      {
        speaker: "You",
        text: "You! Stop right there!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Narrator",
        text: "The stranger barely has time to react before you close the distance and apprehend them. Their cloak falls aside, revealing the Cornucopia of Evermore.",
      },
      {
        speaker: "You",
        text: "The Cornucopia! We found it!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh. Well, that was rather anticlimactic.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "You",
        text: "What do you mean? We got it back!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "I suppose. I was expecting a little more excitement. A chase, perhaps. Some dramatic spellcasting. Maybe a few explosions.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "The thief is apprehended, the Cornucopia recovered, and the kingdom's greatest crisis resolved. All in all, that was surprisingly easy.",
      },
    ],
  },

  // ==========================================
  // SCENE 8 — ASK MIDKNIGHT
  // ==========================================

  {
    id: "midknight-speaks",
    music,
    background: tavernBackground,
    dialogue: [
      {
        speaker: "You",
        text: "Midknight... perhaps you could try talking to him instead?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh? You want me to negotiate? How very interesting.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Midknight",
        text: "Very well. Let's see what fortune has planned for our dear bartender.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight produces his enchanted coin and flicks it into the air. Whether this is a good idea remains to be seen...",
        roll: {
          type: "coin",
          outcomes: [
            { min: 1, max: 1, nextScene: "no-witnesses-ending" },
            { min: 20, max: 20, nextScene: "midknight-deal" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 9 — MIDKNIGHT: NATURAL 1
  // ==========================================

  {
    id: "no-witnesses-ending",
    music,
    background: tavernBackground,
    ending: "/scenes/Endings/no-witnesses",
    dialogue: [
      {
        speaker: "Midknight",
        text: "Annihilight.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "A brilliant flash of light fills the tavern. When it fades, the bartender is simply... gone.",
      },
      {
        speaker: "You",
        text: "Midknight... what did you just do?",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
      {
        speaker: "Midknight",
        text: "I solved the problem. He was being rather difficult.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "You look around. Unfortunately, the other patrons witnessed everything. Several are frozen in shock, while one has already begun backing toward the door.",
      },
      {
        speaker: "You",
        text: "There are witnesses!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "...Ah.",
        character: {
          name: "midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, that's rather inconvenient.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "A moment passes. Then Midknight's smile widens as a new idea comes to mind.",
      },
      {
        speaker: "Midknight",
        text: "No witnesses.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "Violet magic begins gathering around his fingertips. You suddenly realize that asking Midknight to handle the conversation may have been the worst decision imaginable.",
      },
    ],
  },

  // ==========================================
  // SCENE 10 — MIDKNIGHT: NATURAL 20
  // ==========================================

  {
    id: "midknight-deal",
    music,
    background: tavernBackground,
    dialogue: [
      {
        speaker: "Midknight",
        text: "Now, now. There's no need to be so hostile. Perhaps we can come to a mutually beneficial arrangement.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Bartender",
        text: "An arrangement? And what exactly could you offer me?",
      },
      {
        speaker: "Midknight",
        text: "Information, of course. In exchange for your cooperation, the king himself would be more than happy to reward you with... let's say, one thousand gold pieces.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Bartender",
        text: "One thousand?! Well, why didn't you say so? I heard two people talking about the Temple of the Legendary Beast of Feast. They believe the Cornucopia's ancient power could grant them tremendous strength.",
      },
      {
        speaker: "You",
        text: "The Temple! That's where we need to go.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Narrator",
        text: "The bartender quickly gives you everything he remembers. Satisfied with the information, you and Midknight leave the tavern.",
      },
      {
        speaker: "You",
        text: "So... is the king actually going to pay him one thousand gold pieces?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Of course not.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "WHAT?!",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
      {
        speaker: "Midknight",
        text: "Unlike you, my dear, I'm not a hero. I have absolutely no problem lying.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "You can only sigh. At least you have the information you needed. The Temple of the Legendary Beast of Feast awaits.",
      },
    ],
    nextScene: "chapter-three-complete",
  },

  // ==========================================
  // SCENE 11 — CHAPTER HANDOFF
  // ==========================================

  {
    id: "chapter-three-complete",
    music,
    background: tavernBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "Your time in the Marketplace has come to an end. With your next lead secured, you and Midknight continue your search for the Cornucopia of Evermore.",
      },
    ],
  },
];
