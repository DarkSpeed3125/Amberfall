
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

const background = "/Backgrounds/ChapterThree/GoblinForest.png";
const music = ""; // Add Chapter Three music when ready.

export const goblinForestScenes: ChapterScene[] = [

  // ==========================================
  // SCENE 1 — THROUGH THE FOREST
  // ==========================================

  {
    id: "forest-arrival",
    music,
    background,
    dialogue: [
      {
        speaker: "Narrator",
        text: "The forest stretches endlessly before you. Towering trees block out much of the sunlight, while strange sounds echo somewhere in the distance. You and Midknight have been wandering for quite some time, searching for any sign of the thief.",
      },
      {
        speaker: "You",
        text: "There has to be something around here. A footprint, a broken branch, anything...",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, absolutely. I'm certain the thief left a conveniently labeled trail just for you. Perhaps a little sign reading 'The culprit went this way!'",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "You could at least try to help.",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "I am helping! I'm providing excellent moral support. Although, judging by your progress, it may not be working.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "Before you can respond, a rustling sound comes from the bushes. Several small figures emerge from the trees, surrounding the path ahead.",
      },
    ],
    nextScene: "goblin-encounter",
  },

  // ==========================================
  // SCENE 2 — THE GOBLIN PRINCE
  // ==========================================

  {
    id: "goblin-encounter",
    music,
    background,
    dialogue: [
      {
        speaker: "Goblin Prince",
        text: "Halt! You've wandered into territory belonging to the Goblin Kingdom! Surrender your belongings and leave this forest immediately!",
      },
      {
        speaker: "Goblin",
        text: "Yeah! All your shiny things! Hand them over!",
      },
      {
        speaker: "Midknight",
        text: "Oh, my. How frightening. Whatever shall we do?",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Goblin",
        text: "And you! Take off that goofy hat and hand over those party trick cards!",
      },
      {
        speaker: "Narrator",
        text: "Midknight's expression doesn't change. His smile remains perfectly in place. However, something about the atmosphere suddenly feels... different.",
      },
      {
        speaker: "Midknight",
        text: "...",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Midknight",
        text: "Y'know, I think it'd be quite kind of us to let them face oblivion.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "The goblins look between you and Midknight. The situation appears to be escalating rather quickly. How will you handle this?",
        choices: [
          {
            label: "Try to resolve this peacefully.",
            nextScene: "negotiation",
          },
          {
            label: "Let's settle this with force.",
            nextScene: "confrontation",
          },
        ],
      },
    ],
  },

  // ==========================================
  // SCENE 3 — NEGOTIATION
  // ==========================================

  {
    id: "negotiation",
    music,
    background,
    dialogue: [
      {
        speaker: "You",
        text: "Wait! There's no need for anyone to get hurt. We aren't here to cause trouble. We're simply looking for someone.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Goblin Prince",
        text: "Someone? And why should we care about that?",
      },
      {
        speaker: "You",
        text: "Because this person has stolen something very important to our kingdom. We're trying to find them before things get worse.",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "The Goblin Prince narrows his eyes. His companions whisper amongst themselves. Perhaps there's a chance to settle this without a fight.",
      },
      {
        speaker: "Narrator",
        text: "How will you proceed?",
        choices: [
          {
            label: "Use your own means.",
            nextScene: "negotiation-d20",
          },
          {
            label: "Ask Midknight for help.",
            nextScene: "negotiation-coin",
          },
        ],
      },
    ],
  },

  // ==========================================
  // SCENE 4 — NEGOTIATION: D20
  // ==========================================

  {
    id: "negotiation-d20",
    music,
    background,
    dialogue: [
      {
        speaker: "Narrator",
        text: "You take a breath and prepare to convince the goblins. Let's see whether your words are enough. Roll the D20!",
        roll: {
          type: "d20",
          outcomes: [
            { min: 1, max: 1, nextScene: "goblin-bride-ending" },
            { min: 2, max: 10, nextScene: "negotiation-failure" },
            { min: 11, max: 19, nextScene: "negotiation-success" },
            { min: 20, max: 20, nextScene: "negotiation-critical-success" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 5 — NEGOTIATION: MIDKNIGHT'S HELP
  // ==========================================

  {
    id: "negotiation-coin",
    music,
    background,
    dialogue: [
      {
        speaker: "You",
        text: "Midknight... perhaps you could help me out here?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh? You want my help? Well, well. This should be interesting.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Midknight",
        text: "Very well. Let's leave this to a little game of chance. After all, fortune has a rather amusing sense of humor.",
        character: {
          name: "midknight",
          expression: "Battle",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight produces an ornate coin, its surface shimmering with ancient magic. He flicks it into the air. Let's see what fate has in store...",
        roll: {
          type: "coin",
          outcomes: [
            { min: 1, max: 1, nextScene: "goblin-bride-ending" },
            { min: 20, max: 20, nextScene: "negotiation-critical-success" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 6 — NEGOTIATION: CRITICAL FAILURE
  // ==========================================

  {
    id: "goblin-bride-ending",
    music,
    background,
    ending: "/scenes/Endings/goblin-princess-bride",
    dialogue: [
      {
        speaker: "Goblin Prince",
        text: "Wait... hold on.",
      },
      {
        speaker: "Goblin Prince",
        text: "You're... actually quite beautiful.",
      },
      {
        speaker: "Narrator",
        text: "The Goblin Prince stares at you for a moment. His expression softens, his cheeks turn bright red, and his companions exchange confused glances.",
      },
      {
        speaker: "Goblin Prince",
        text: "I've made up my mind! You shall become my bride! Together, we shall rule the Goblin Kingdom!",
      },
      {
        speaker: "You",
        text: "W-WHAT?!",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Midknight",
        text: "PFFFFT— HAHAHAHAHA!",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, this is magnificent! I must say, I wasn't expecting you to negotiate quite so successfully.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "Before you can protest, the goblins begin celebrating their prince's unexpected engagement. Midknight is having the time of his life. Unfortunately, your adventure has taken a rather unexpected turn.",
      },
    ],
  },

  // ==========================================
  // SCENE 7 — NEGOTIATION: FAILURE
  // ==========================================

  {
    id: "negotiation-failure",
    music,
    background,
    dialogue: [
      {
        speaker: "Goblin Prince",
        text: "Hah! You expect us to believe that? We don't care about your little problems!",
      },
      {
        speaker: "Goblin",
        text: "Yeah! Enough talking! Let's get 'em!",
      },
      {
        speaker: "Narrator",
        text: "The goblins begin advancing. Their weapons are raised, and it looks like things are about to get ugly.",
      },
      {
        speaker: "Narrator",
        text: "Suddenly, a tremendous rumbling echoes through the forest. The ground shakes, and birds scatter from the treetops.",
      },
      {
        speaker: "Goblin",
        text: "W-WHAT WAS THAT?!",
      },
      {
        speaker: "Goblin Prince",
        text: "Forget them! Everyone, find out what that was!",
      },
      {
        speaker: "Midknight",
        text: "Well, that's convenient.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "Taking advantage of the confusion, you and Midknight quickly slip away before the goblins can change their minds.",
      },
      {
        speaker: "You",
        text: "I'm not even going to question that. Let's just go.",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
    ],
    nextScene: "chapter-three-complete",
  },

  // ==========================================
  // SCENE 8 — NEGOTIATION: SUCCESS
  // ==========================================

  {
    id: "negotiation-success",
    music,
    background,
    dialogue: [
      {
        speaker: "Goblin Prince",
        text: "Hmm... I suppose you don't seem particularly threatening.",
      },
      {
        speaker: "Goblin",
        text: "Yeah. And that wizard looks like he'd rather be somewhere else.",
      },
      {
        speaker: "Midknight",
        text: "Oh, I assure you, I would.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Goblin Prince",
        text: "Very well. We have no reason to fight you. You may pass through our territory.",
      },
      {
        speaker: "Narrator",
        text: "The goblins lower their weapons. After a brief discussion amongst themselves, they begin retreating into the forest.",
      },
      {
        speaker: "Midknight",
        text: "How refreshing. A peaceful resolution. I was beginning to think we'd have to make a mess.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "See? Sometimes talking things out actually works.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Let's not get carried away.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
    ],
    nextScene: "chapter-three-complete",
  },

  // ==========================================
  // SCENE 9 — NEGOTIATION: CRITICAL SUCCESS
  // ==========================================

  {
    id: "negotiation-critical-success",
    music,
    background,
    dialogue: [
      {
        speaker: "Goblin Prince",
        text: "Wait... you're looking for someone who stole something from your kingdom?",
      },
      {
        speaker: "You",
        text: "Yes! It's called the Cornucopia of Evermore. It's extremely important to us.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Goblin Prince",
        text: "Oh! Why didn't you say so? We might actually know something about that.",
      },
      {
        speaker: "Narrator",
        text: "The goblins exchange glances before one of them steps forward.",
      },
      {
        speaker: "Goblin",
        text: "We saw someone passing through here not too long ago. Couldn't see their face, though. They were moving through the shadows, heading toward the Sacred Garden.",
      },
      {
        speaker: "You",
        text: "The Sacred Garden? That's exactly the kind of lead we needed! Thank you!",
        character: {
          name: "protagonist",
          expression: "Laugh",
        },
      },
      {
        speaker: "Goblin Prince",
        text: "No problem! Good luck with your search!",
      },
      {
        speaker: "Midknight",
        text: "Well, would you look at that. You actually managed to make friends.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "See? I told you talking things out works.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Yes, yes. Let's not celebrate too early. We have a garden to investigate.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "With a promising new lead, you thank the goblins and continue your journey toward the Sacred Garden.",
      },
    ],
    nextScene: "chapter-three-complete",
  },

  // ==========================================
  // SCENE 10 — CONFRONTATION
  // ==========================================

  {
    id: "confrontation",
    music,
    background,
    dialogue: [
      {
        speaker: "You",
        text: "I've had enough of this. If you want our belongings, you'll have to take them from us!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Goblin Prince",
        text: "Oh? You dare challenge the Goblin Kingdom?!",
      },
      {
        speaker: "Midknight",
        text: "Well, I suppose diplomacy was never going to last.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "The goblins raise their weapons. You prepare yourself for a fight. How will you handle this?",
        choices: [
          {
            label: "Use your own means.",
            nextScene: "confrontation-d20",
          },
          {
            label: "Ask Midknight for help.",
            nextScene: "confrontation-coin",
          },
        ],
      },
    ],
  },

  // ==========================================
  // SCENE 11 — CONFRONTATION: D20
  // ==========================================

  {
    id: "confrontation-d20",
    music,
    background,
    dialogue: [
      {
        speaker: "Narrator",
        text: "You prepare to face the goblins head-on. Let's see how well you handle yourself in battle. Roll the D20!",
        roll: {
          type: "d20",
          outcomes: [
            { min: 1, max: 1, nextScene: "goblin-pit-ending" },
            { min: 2, max: 10, nextScene: "confrontation-low" },
            { min: 11, max: 19, nextScene: "confrontation-success" },
            { min: 20, max: 20, nextScene: "confrontation-critical-success" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 12 — CONFRONTATION: MIDKNIGHT'S HELP
  // ==========================================

  {
    id: "confrontation-coin",
    music,
    background,
    dialogue: [
      {
        speaker: "You",
        text: "Midknight! A little help would be appreciated!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh? Now this is something I can get behind. A little chaos, a little excitement...",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Midknight",
        text: "Let's see whether fortune is feeling generous today.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight produces his enchanted coin and gives it a casual flick. It spins through the air, glowing with violet magic...",
        roll: {
          type: "coin",
          outcomes: [
            { min: 1, max: 1, nextScene: "goblin-pit-ending" },
            { min: 20, max: 20, nextScene: "confrontation-critical-success" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 13 — CONFRONTATION: CRITICAL FAILURE
  // ==========================================

  {
    id: "goblin-pit-ending",
    music,
    background,
    ending: "/scenes/Endings/a-fall-from-grace",
    dialogue: [
      {
        speaker: "Narrator",
        text: "You charge forward, ready to deliver a devastating strike. You swing with all your might...",
      },
      {
        speaker: "Narrator",
        text: "And miss. Spectacularly.",
      },
      {
        speaker: "Goblin",
        text: "HAHAHAHA! DID YOU SEE THAT?!",
      },
      {
        speaker: "Goblin Prince",
        text: "I've seen sleeping slugs put up a better fight!",
      },
      {
        speaker: "Midknight",
        text: "Oh... oh, that's embarrassing.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "You",
        text: "I... meant to do that.",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Narrator",
        text: "Unfortunately, your strike was far more powerful than intended. The ground beneath your feet begins to crack.",
      },
      {
        speaker: "Midknight",
        text: "Oh. That's probably not good.",
        character: {
          name: "midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "With a tremendous crash, the ground collapses beneath you. You, Midknight, and the goblins all tumble into the darkness below.",
      },
      {
        speaker: "Narrator",
        text: "And so, your adventure comes to a rather unexpected end. Perhaps next time, you should watch where you swing.",
      },
    ],
  },

  // ==========================================
  // SCENE 14 — CONFRONTATION: LOW ROLL
  // ==========================================

  {
    id: "confrontation-low",
    music,
    background,
    dialogue: [
      {
        speaker: "Narrator",
        text: "You charge into battle, but the goblins are more coordinated than expected. They surround you, forcing you back with every passing moment.",
      },
      {
        speaker: "Goblin Prince",
        text: "That's it! Keep pushing! They're no match for us!",
      },
      {
        speaker: "You",
        text: "This isn't going well...",
        character: {
          name: "protagonist",
          expression: "Sad",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, dear. Running out of ideas already?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "If you have a better idea, now would be a wonderful time!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Narrator",
        text: "Your eyes dart around the battlefield. Then you notice a large tree standing just behind the goblins. An idea forms.",
      },
      {
        speaker: "Narrator",
        text: "You rush toward the tree and strike its trunk with all your strength. After several powerful blows, the tree finally begins to fall.",
      },
      {
        speaker: "Goblin",
        text: "LOOK OUT!",
      },
      {
        speaker: "Narrator",
        text: "The tree crashes down between you and the goblins, sending them scattering in every direction. The battle is over.",
      },
      {
        speaker: "Midknight",
        text: "Well, that was certainly one way to solve the problem.",
        character: {
          name: "midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "You",
        text: "I'm just glad we're alive.",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
    ],
    nextScene: "chapter-three-complete",
  },

  // ==========================================
  // SCENE 15 — CONFRONTATION: SUCCESS
  // ==========================================

  {
    id: "confrontation-success",
    music,
    background,
    dialogue: [
      {
        speaker: "Narrator",
        text: "You charge forward, striking with precision and determination. The goblins struggle to keep up with your attacks.",
      },
      {
        speaker: "Goblin",
        text: "They're too strong! Fall back!",
      },
      {
        speaker: "Goblin Prince",
        text: "Retreat! Everyone, retreat!",
      },
      {
        speaker: "Narrator",
        text: "The goblins scatter into the forest. As they flee, one of them drops a folded letter onto the ground.",
      },
      {
        speaker: "You",
        text: "Wait! They dropped something.",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Narrator",
        text: "You pick up the letter and unfold it. The handwriting is hurried, but the message is clear:",
      },
      {
        speaker: "Letter",
        text: "\"I have the Cornucopia. Meet me at the secret location for the trade.\"",
      },
      {
        speaker: "You",
        text: "The Cornucopia! They know where it is!",
        character: {
          name: "protagonist",
          expression: "Excited",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, well. It seems our little forest adventure has finally produced something useful.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "We need to find out where those goblins went. They might know more about this trade.",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Narrator",
        text: "You decide to follow the goblins and uncover the location mentioned in the letter.",
      },
    ],
    nextScene: "chapter-three-complete",
  },

  // ==========================================
  // SCENE 16 — CONFRONTATION: CRITICAL SUCCESS
  // ==========================================

  {
    id: "confrontation-critical-success",
    music,
    background,
    dialogue: [
      {
        speaker: "Narrator",
        text: "You rush forward with incredible speed, bringing your weapon down upon the Goblin Prince with overwhelming force.",
      },
      {
        speaker: "Narrator",
        text: "A brilliant flash erupts. When the light fades, the Goblin Prince is nowhere to be seen.",
      },
      {
        speaker: "Goblin",
        text: "P-PRINCE?!",
      },
      {
        speaker: "Narrator",
        text: "The remaining goblins stare in disbelief before immediately scattering into the forest.",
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
        text: "Well. I certainly wasn't expecting that.",
        character: {
          name: "midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "You",
        text: "Was that... too much?",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Midknight",
        text: "Too much? My dear, that was magnificent!",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Midknight",
        text: "For a performance like that, I suppose I can finally tell you something useful. The thief you're looking for is arranging a trade at the Ancient Ruins.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "Wait. You knew where the thief was this whole time?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Not exactly. I knew they were headed there. There's a difference.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "You",
        text: "And why didn't you tell me that earlier?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, I didn't know you could strike like a war goddess before. One must admit, you've made quite the impression.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "With the thief's destination finally revealed, there's no reason to waste any more time. You and Midknight set off toward the Ancient Ruins.",
      },
    ],
    nextScene: "chapter-three-complete",
  },

  // ==========================================
  // SCENE 17 — CHAPTER HANDOFF
  // ==========================================

  {
    id: "chapter-three-complete",
    music,
    background,
    dialogue: [
      {
        speaker: "Narrator",
        text: "Your encounter in the Goblin Forest has come to an end. With a new lead in hand, you and Midknight continue your search for the Cornucopia of Evermore.",
      },
    ],
  },
];
