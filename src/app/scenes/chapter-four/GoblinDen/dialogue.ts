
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

const goblinDenBackground =
  "/Backgrounds/ChapterFour/GoblinDen.png";

const music = "";

export const goblinDenScenes: ChapterScene[] = [

  // ==========================================
  // SCENE 1 — THE GOBLIN DEN
  // ==========================================

  {
    id: "goblin-den-arrival",
    music,
    background: goblinDenBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "After following the goblins through the forest, you and Midknight eventually arrive at their hideout. Hidden deep within the wilderness is an enormous settlement of goblins, filled with makeshift buildings, wooden watchtowers, and piles of stolen goods.",
      },
      {
        speaker: "You",
        text: "Well, at least we managed to follow them all the way here. We should be able to find out where they were supposed to trade the Cornucopia.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Indeed. A rather impressive feat, considering how easily you could have lost them.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "I don't think we should celebrate just yet.",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "You take another look around. Something seems... different. There are goblins everywhere. On the rooftops, near the watchtowers, around the campfires, and practically in every direction you look.",
      },
      {
        speaker: "You",
        text: "Wait a minute...",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Narrator",
        text: "What was once a group of ten goblins has somehow turned into an entire settlement of nearly a hundred. Apparently, the two of you didn't think this through.",
      },
      {
        speaker: "You",
        text: "Midknight... there are a LOT more goblins here than I remember.",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, I noticed.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "You",
        text: "And you don't think that's a problem?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Fear not, my dear. I have an idea.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "That... doesn't sound reassuring at all.",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, come now. When have my ideas ever been boring?",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "You",
        text: "That's exactly what I'm worried about.",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight reaches into his coat and produces his enchanted coin. He gives it a casual flick between his fingers before holding it up for you to see.",
      },
      {
        speaker: "Midknight",
        text: "As always, we'll leave the details to fate. Heads, and my brilliant plan succeeds. Tails... well, let's not concern ourselves with that possibility.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "I would very much like to concern myself with that possibility.",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight simply laughs and tosses the enchanted coin into the air. Let's hope his idea is as brilliant as he claims.",
      },
      {
        speaker: "Narrator",
        text: "Flip the enchanted coin!",
        roll: {
          type: "coin",
          outcomes: [
            { min: 1, max: 1, nextScene: "moonlit-disaster-ending" },
            { min: 20, max: 20, nextScene: "goblin-den-success" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 2 — NATURAL 1: A MOONLIT DISASTER
  // ==========================================

  {
    id: "moonlit-disaster-ending",
    music,
    background: goblinDenBackground,
    ending: "/scenes/Endings/a-moonlit-disaster",
    dialogue: [
      {
        speaker: "Narrator",
        text: "Midknight raises one hand toward the sky. Violet magic begins swirling around his fingers, growing brighter and brighter until the entire Goblin Den is illuminated by an unnatural glow.",
      },
      {
        speaker: "You",
        text: "Midknight...? What exactly are you doing?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Something rather simple, actually. There are too many goblins to deal with individually. So, why not deal with all of them at once?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "I don't like the sound of that.",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Narrator",
        text: "A strange shadow begins spreading across the settlement. The goblins stop what they're doing and slowly look upward.",
      },
      {
        speaker: "You",
        text: "Oh no...",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "High above the Goblin Den, a gigantic moon suddenly appears. Not in the sky. Not somewhere in the distance. Directly above the settlement.",
      },
      {
        speaker: "You",
        text: "MIDKNIGHT! IS THAT A MOON?!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Indeed! Rather impressive, isn't it?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "WHY IS IT GETTING CLOSER?!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "Before Midknight can offer an explanation, the enormous moon begins descending toward the settlement. The goblins scatter in every direction, screaming as their entire home is swallowed by an astronomical shadow.",
      },
      {
        speaker: "You",
        text: "RUN!!!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "You and Midknight barely manage to escape the immediate impact. Behind you, the Goblin Den disappears beneath an enormous cloud of dust and debris.",
      },
      {
        speaker: "You",
        text: "YOU DROPPED AN ENTIRE MOON ON THEM!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Yes. I thought that part was rather obvious.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "You",
        text: "HOW IS THAT SUPPOSED TO HELP US?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, there certainly aren't a hundred goblins bothering us anymore.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "You stare at him in complete disbelief. The Cornucopia is still somewhere beneath the rubble, the goblin settlement is gone, and you have absolutely no idea what to tell the king.",
      },
      {
        speaker: "Midknight",
        text: "Personally, I think the moon was rather well placed.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "And so, your attempt to recover the Cornucopia ends beneath a rather literal moonfall. Midknight, naturally, remains convinced that his plan was brilliant.",
      },
    ],
  },

  // ==========================================
  // SCENE 3 — NATURAL 20: THE GREAT ILLUSION
  // ==========================================

  {
    id: "goblin-den-success",
    music,
    background: goblinDenBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "Midknight raises both hands. Violet magic swirls around him, gathering into a brilliant sphere of light above the Goblin Den.",
      },
      {
        speaker: "You",
        text: "All right... what are you planning?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "My dear, goblins are rather predictable creatures. Especially when treasure is involved.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "With a dramatic sweep of his arms, Midknight sends the magic soaring above the settlement. Suddenly, an enormous treasure chest appears in the sky.",
      },
      {
        speaker: "Narrator",
        text: "The chest bursts open, spilling what appears to be an endless shower of gold coins, sparkling jewels, and precious gemstones across the Goblin Den.",
      },
      {
        speaker: "Goblin",
        text: "TREASURE!!!",
      },
      {
        speaker: "Narrator",
        text: "The goblins immediately abandon whatever they were doing. Some scramble over rooftops, others push through the crowd, and a few even begin fighting over imaginary gold coins.",
      },
      {
        speaker: "You",
        text: "You made an illusion of treasure?",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Naturally. Why fight a hundred goblins when you can simply give them something more interesting to chase?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "That's... actually rather clever.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Do try not to sound so surprised.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "While the goblins are distracted, Midknight casually approaches the goblin leader, who is desperately trying to catch a handful of illusory gemstones.",
      },
      {
        speaker: "Midknight",
        text: "Ahem. Before you become entirely occupied with your new fortune, I have a question.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Goblin Leader",
        text: "WHAT?! Can't you see we're busy?!",
      },
      {
        speaker: "Midknight",
        text: "The Cornucopia. Where is it?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Goblin Leader",
        text: "Oh, that thing? We were supposed to trade it hours ago!",
      },
      {
        speaker: "You",
        text: "Trade it? With whom?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Goblin Leader",
        text: "Some trader! He came to collect it, but we decided we didn't want to give him anything. So we beat him up and took all his stuff instead!",
      },
      {
        speaker: "You",
        text: "You did WHAT?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Narrator",
        text: "You exchange a glance with Midknight. So the goblins weren't even the ones who stole the Cornucopia in the first place. They were supposed to trade it, but decided to rob the trader instead.",
      },
      {
        speaker: "Midknight",
        text: "Ah. A classic goblin business arrangement.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "Mother always said not to trust a goblin.",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
      {
        speaker: "Goblin Leader",
        text: "FINE! TAKE YOUR STUPID HORN! JUST LEAVE US ALONE!",
      },
      {
        speaker: "Narrator",
        text: "The goblin leader reluctantly hands over the Cornucopia of Evermore. You carefully take hold of the relic, relieved that it has finally been recovered.",
      },
      {
        speaker: "You",
        text: "We actually got it! The Cornucopia is safe!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "And without having to fight a single goblin. I must say, I'm rather pleased with myself.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "For once, I'm not going to argue with you.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Narrator",
        text: "With the Cornucopia recovered, you and Midknight leave the Goblin Den behind. The journey back to Amberfall awaits, and the kingdom's fate may finally be within reach.",
      },
    ],
    nextScene: "goblin-den-complete",
  },

  // ==========================================
  // SCENE 4 — CHAPTER HANDOFF
  // ==========================================

  {
    id: "goblin-den-complete",
    music,
    background: goblinDenBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "Your time at the Goblin Den has come to an end. With the Cornucopia of Evermore recovered, you and Midknight set your sights on Amberfall and the approaching feast.",
      },
    ],
  },
];
