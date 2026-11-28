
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

const forestBackground =
  "/Backgrounds/ChapterFour/DepthsOfTheForest.png";

const dragonHoardBackground =
  "/Backgrounds/ChapterFour/DragonLair.png";

const music = "";

export const depthsOfTheForestScenes: ChapterScene[] = [

  // ==========================================
  // SCENE 1 — THE DEPTHS OF THE FOREST
  // ==========================================

  {
    id: "forest-arrival",
    music,
    background: forestBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "You and Midknight have been wandering through the depths of the forest for quite some time now. The trees grow taller, the paths become increasingly unfamiliar, and the further you travel, the less certain you are of where you actually are.",
      },
      {
        speaker: "You",
        text: "I don't understand. We should have found something by now. A clue, a footprint, anything!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Perhaps the forest has decided it doesn't particularly enjoy your company.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "Could you PLEASE be helpful for once?",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "I am being helpful. I'm keeping you company. Surely that's worth something.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "You",
        text: "You're impossible.",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "You continue walking, hoping that something, anything, will eventually lead you in the right direction. Just when you're beginning to lose hope, you notice something unusual between the trees.",
      },
      {
        speaker: "You",
        text: "Wait... is that a cave?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Narrator",
        text: "A massive cave entrance sits within the rocky hillside. An unusual golden glow spills out from within, illuminating the surrounding forest.",
      },
      {
        speaker: "You",
        text: "Look! There's something inside!",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh? Well, that's certainly interesting.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
    ],
    nextScene: "dragon-hoard",
  },

  // ==========================================
  // SCENE 2 — THE DRAGON'S HOARD
  // ==========================================

  {
    id: "dragon-hoard",
    music,
    background: dragonHoardBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "You cautiously step inside the cave. Your eyes widen as the darkness gives way to an enormous chamber filled with mountains of gold, precious jewels, ancient weapons, and countless treasures.",
      },
      {
        speaker: "You",
        text: "Whoa...",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "But among all the riches, something familiar catches your eye. Sitting atop a stone pedestal, surrounded by glittering gold, is the Cornucopia of Evermore.",
      },
      {
        speaker: "You",
        text: "THE CORNUCOPIA! WE FOUND IT!",
        character: {
          name: "protagonist",
          expression: "Laugh",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, would you look at that. We appear to have stumbled directly into our objective.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "I can't believe it! After all that searching, it's just sitting here!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Yes... and that is precisely what concerns me.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "You",
        text: "What do you mean?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Something feels rather off about this place. A treasure chamber of this size doesn't simply appear in the middle of nowhere. Perhaps we should reconsider entering.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "You",
        text: "Midknight, we've been searching for this thing for ages! I'm not leaving without it.",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "Naturally. Why would we ever listen to the voice of reason?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "You approach the pedestal and carefully lift the Cornucopia from its resting place. For a moment, everything seems perfectly fine.",
      },
      {
        speaker: "You",
        text: "Got it! Now let's get out of here before anything happens.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Narrator",
        text: "Suddenly, a deep rumbling echoes throughout the chamber. Dust falls from the ceiling. The enormous pile of treasure behind you begins to shift.",
      },
      {
        speaker: "You",
        text: "...What was that?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Narrator",
        text: "You slowly turn around. Two enormous golden eyes open within the darkness. A gigantic crimson dragon begins to rise from its resting place, its scales reflecting the glow of the treasure surrounding it.",
      },
      {
        speaker: "Dragon",
        text: "WHO DARES DISTURB MY SLUMBER?",
      },
      {
        speaker: "You",
        text: "OH.",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Ah. There it is.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "You",
        text: "THAT'S A DRAGON?!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "An exceptionally large one, yes. I did mention something felt off.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "You finally understand. This isn't an ordinary cave. It's a dragon's lair, and the mountain of gold surrounding you is its hoard. The Cornucopia was part of its collection.",
      },
      {
        speaker: "Dragon",
        text: "YOU HAVE TAKEN SOMETHING THAT BELONGS TO ME.",
      },
      {
        speaker: "You",
        text: "I... can explain!",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Dragon",
        text: "CAN YOU? I WOULD VERY MUCH LIKE TO HEAR HOW YOU INTEND TO JUSTIFY STEALING FROM MY TREASURE HOARD.",
      },
      {
        speaker: "Midknight",
        text: "Well, my dear, it seems we have a situation.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "It seems whoever originally stole the Cornucopia encountered this dragon and never made it out. Now, unfortunately, the problem belongs to you.",
      },
      {
        speaker: "Narrator",
        text: "You could attempt to reason with the dragon yourself. Or, if you're feeling particularly reckless, you could ask Midknight to handle things.",
        choices: [
          {
            label: "Try to calm the dragon yourself.",
            nextScene: "face-the-dragon",
          },
          {
            label: "Ask Midknight for help.",
            nextScene: "midknight-helps",
          },
        ],
      },
    ],
  },

  // ==========================================
  // SCENE 3 — FACE THE DRAGON
  // ==========================================

  {
    id: "face-the-dragon",
    music,
    background: dragonHoardBackground,
    dialogue: [
      {
        speaker: "You",
        text: "All right... let's not do anything hasty. I'm sure we can work something out.",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Dragon",
        text: "WORK SOMETHING OUT? YOU HAVE ALREADY TAKEN WHAT IS MINE. WHAT COULD YOU POSSIBLY OFFER ME?",
      },
      {
        speaker: "You",
        text: "Well... you have an awful lot of treasure already. Surely you don't need one more golden object?",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Dragon",
        text: "NEED IT? I DO NOT NEED ANY OF MY TREASURES. THAT DOES NOT MEAN I AM WILLING TO PART WITH THEM.",
      },
      {
        speaker: "You",
        text: "Right. Of course. I suppose that makes sense.",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Narrator",
        text: "The dragon lowers its enormous head, bringing its glowing eyes level with yours. You can feel the heat of its breath against your face.",
      },
      {
        speaker: "Dragon",
        text: "YOU HAVE ONE CHANCE TO CONVINCE ME THAT YOU ARE WORTH MORE THAN THE TREASURE YOU CARRY.",
      },
      {
        speaker: "Narrator",
        text: "This is going to require a considerable amount of luck. Roll the D20!",
        roll: {
          type: "d20",
          outcomes: [
            { min: 1, max: 1, nextScene: "devoured-ending" },
            { min: 2, max: 10, nextScene: "dragon-chase" },
            { min: 11, max: 19, nextScene: "dragon-spares-you" },
            { min: 20, max: 20, nextScene: "treasured-ending" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 4 — NATURAL 1: DEVOURED
  // ==========================================

  {
    id: "devoured-ending",
    music,
    background: dragonHoardBackground,
    ending: "/scenes/Endings/devoured",
    dialogue: [
      {
        speaker: "Dragon",
        text: "ENOUGH.",
      },
      {
        speaker: "Narrator",
        text: "The dragon has heard quite enough. It lowers its enormous head, opens its jaws, and swallows you in a single bite.",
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
        speaker: "Narrator",
        text: "There is no dramatic battle. No daring escape. No last-minute miracle. One moment you're standing in front of a dragon, and the next, you're gone.",
      },
      {
        speaker: "Midknight",
        text: "Well. That was unfortunate.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight looks at the Cornucopia, then at the dragon. After a brief moment of consideration, he decides that today is not the day to test his luck.",
      },
      {
        speaker: "Midknight",
        text: "I suppose I'll be taking this, then.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "He quietly retrieves the Cornucopia and slips out of the cave while the dragon settles back into its hoard.",
      },
    ],
  },

  // ==========================================
  // SCENE 5 — LOW ROLL: THE DRAGON CHASE
  // ==========================================

  {
    id: "dragon-chase",
    music,
    background: dragonHoardBackground,
    dialogue: [
      {
        speaker: "Dragon",
        text: "YOU HAVE SOME AUDACITY, LITTLE THIEF. I WILL GIVE YOU THAT.",
      },
      {
        speaker: "Narrator",
        text: "The dragon remains furious. Its claws dig into the stone as it rises to its full height, preparing to strike.",
      },
      {
        speaker: "You",
        text: "MIDKNIGHT! I THINK WE SHOULD LEAVE! NOW!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "An excellent suggestion. I was just about to make it myself.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "You turn and sprint toward the cave entrance, clutching the Cornucopia tightly. Behind you, the dragon lets out a deafening roar and gives chase.",
      },
      {
        speaker: "You",
        text: "WHY IS IT SO FAST?!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Perhaps because it has wings? Do try to keep up!",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "The cave begins to shake as the dragon charges after you. There's no time to fight. No time to negotiate. You simply have to get away.",
      },
      {
        speaker: "Narrator",
        text: "Let's see whether you can escape! Midknight's enchanted coin will decide your fate.",
        roll: {
          type: "coin",
          outcomes: [
            { min: 1, max: 1, nextScene: "devoured-ending" },
            { min: 20, max: 20, nextScene: "dragon-escape" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 6 — ESCAPE SUCCESS
  // ==========================================

  {
    id: "dragon-escape",
    music,
    background: forestBackground,
    nextScene: "chapter-four-complete",
    dialogue: [
      {
        speaker: "Narrator",
        text: "You burst out of the cave and race through the forest, narrowly avoiding the dragon's claws as it lunges after you.",
      },
      {
        speaker: "You",
        text: "KEEP RUNNING! DON'T LOOK BACK!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, I'm certainly not planning on looking back. I rather like having all my limbs.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "The dragon lets out one final furious roar before eventually falling behind. You and Midknight continue running until you're certain you've put enough distance between yourselves and the cave.",
      },
      {
        speaker: "You",
        text: "We... actually made it.",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Midknight",
        text: "And with the Cornucopia, no less. I must say, that was rather entertaining.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "With the Cornucopia safely in your possession, you finally have a chance to return to Amberfall.",
      },
    ],
  },

  // ==========================================
  // SCENE 7 — SUCCESS: THE DRAGON SPARES YOU
  // ==========================================

  {
    id: "dragon-spares-you",
    music,
    background: dragonHoardBackground,
    nextScene: "chapter-four-complete",
    dialogue: [
      {
        speaker: "Narrator",
        text: "The dragon stares at you for a long moment. Its golden eyes narrow as it examines the Cornucopia in your hands.",
      },
      {
        speaker: "Dragon",
        text: "HMPH. A curious little trinket, I suppose. It has its place among my collection, but I have no particular attachment to it.",
      },
      {
        speaker: "You",
        text: "So... you're letting me take it?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Dragon",
        text: "DO NOT MISTAKE MY INDIFFERENCE FOR GENEROSITY. I SIMPLY HAVE NO DESIRE TO WASTE MY TIME OVER SUCH A THING.",
      },
      {
        speaker: "Midknight",
        text: "How wonderfully reasonable of you.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Dragon",
        text: "AND YOU. THE ONE WITH THE HAT. I WOULD ADVISE YOU TO KEEP YOUR REMARKS TO YOURSELF.",
      },
      {
        speaker: "Midknight",
        text: "Oh, but where would be the fun in that?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "Thank you. We won't trouble you again.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Dragon",
        text: "SEE THAT YOU DON'T.",
      },
      {
        speaker: "Narrator",
        text: "You carefully back away, keeping the Cornucopia close. The dragon returns to its treasure, seemingly satisfied with the arrangement.",
      },
      {
        speaker: "Midknight",
        text: "Well, that was surprisingly civil. I almost feel disappointed.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Narrator",
        text: "With the Cornucopia recovered and the dragon behind you, the path back to Amberfall is finally clear.",
      },
    ],
  },

  // ==========================================
  // SCENE 8 — NATURAL 20: TREASURED
  // ==========================================

  {
    id: "treasured-ending",
    music,
    background: dragonHoardBackground,
    ending: "/scenes/Endings/treasured",
    dialogue: [
      {
        speaker: "Dragon",
        text: "...INTERESTING.",
      },
      {
        speaker: "Narrator",
        text: "The dragon leans closer, its enormous golden eyes studying you. Its expression changes from anger to something considerably more curious.",
      },
      {
        speaker: "You",
        text: "Um... is something wrong?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Dragon",
        text: "NO. QUITE THE OPPOSITE. YOU ARE A MOST FASCINATING LITTLE CREATURE.",
      },
      {
        speaker: "You",
        text: "Oh! Well, thank you?",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Dragon",
        text: "YOUR COURAGE, YOUR APPEARANCE, YOUR VERY PRESENCE... YOU WOULD MAKE A FINE ADDITION TO MY COLLECTION.",
      },
      {
        speaker: "You",
        text: "...Your collection?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, I see where this is going.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "Wait. What do you mean by that?",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Dragon",
        text: "YOU SHALL REMAIN HERE, AMONG MY TREASURES. A PRIZE UNLIKE ANY OTHER!",
      },
      {
        speaker: "Narrator",
        text: "Before you can react, the dragon gently but firmly scoops you up and places you among its treasures. It seems your attempt to impress the dragon has been a little too successful.",
      },
      {
        speaker: "You",
        text: "MIDKNIGHT! DO SOMETHING!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, my dear. I would love to help, but I really must be going.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "YOU'RE JUST GOING TO LEAVE ME HERE?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, someone has to return the Cornucopia. Besides, you seem to have found yourself a rather... prestigious new position.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight casually retrieves the Cornucopia and makes his way out of the cave, leaving you behind with your new dragon-sized problem.",
      },
      {
        speaker: "You",
        text: "I'M GOING TO GET YOU FOR THIS!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Dragon",
        text: "NOW, NOW. THERE IS NO NEED TO SHOUT. YOU ARE HOME.",
      },
    ],
  },

  // ==========================================
  // SCENE 9 — ASK MIDKNIGHT FOR HELP
  // ==========================================

  {
    id: "midknight-helps",
    music,
    background: dragonHoardBackground,
    dialogue: [
      {
        speaker: "You",
        text: "Midknight... do you think you could handle this?",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh? You're asking me to negotiate with a dragon? How delightful.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "Please don't make this worse.",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
      {
        speaker: "Midknight",
        text: "My dear, I make no promises. Now, let's see what sort of entertainment fortune has prepared for us.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight reaches into his robes and produces his enchanted coin. He gives it a quick flick, sending it spinning through the air.",
      },
      {
        speaker: "Narrator",
        text: "Let's see whether his musical talents will save the day... or ruin it entirely.",
        roll: {
          type: "coin",
          outcomes: [
            { min: 1, max: 1, nextScene: "melodic-mess-ending" },
            { min: 20, max: 20, nextScene: "dragon-sleep" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 10 — NATURAL 1: MELODIC MESS
  // ==========================================

  {
    id: "melodic-mess-ending",
    music,
    background: dragonHoardBackground,
    ending: "/scenes/Endings/melodic-mess",
    dialogue: [
      {
        speaker: "Midknight",
        text: "Ah! Inspiration strikes!",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight reaches into his robes and produces a rather peculiar instrument: a small enchanted lyre decorated with violet gemstones.",
      },
      {
        speaker: "You",
        text: "A lyre? You're going to play music for the dragon?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Precisely! Everyone appreciates a little music, don't they?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "I'm not sure that's going to—",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Narrator",
        text: "Before you can finish, Midknight begins to play.",
      },
      {
        speaker: "Dragon",
        text: "...",
      },
      {
        speaker: "Narrator",
        text: "The first note echoes throughout the chamber. Then comes the second. And the third.",
      },
      {
        speaker: "Narrator",
        text: "It is difficult to describe what follows as music. The notes are wildly out of tune, the rhythm is questionable, and the melody seems to actively offend the laws of nature.",
      },
      {
        speaker: "You",
        text: "MIDKNIGHT. WHAT IS THAT SOUND?!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "A composition of my own creation! I call it The Symphony of Eternal Misfortune.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Dragon",
        text: "STOP.",
      },
      {
        speaker: "Midknight",
        text: "Ah! An appreciative audience!",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Dragon",
        text: "I SAID STOP!",
      },
      {
        speaker: "Narrator",
        text: "The dragon's eyes narrow. Its wings spread wide, and a furious roar shakes the entire cave. It has had quite enough of this performance.",
      },
      {
        speaker: "You",
        text: "I THINK YOU MADE IT ANGRY!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, surely it's just being a little dramatic.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Dragon",
        text: "I WILL NOT ENDURE ANOTHER MOMENT OF THAT HORRIBLE NOISE!",
      },
      {
        speaker: "Narrator",
        text: "The dragon storms out of its own lair, determined to find the source of the dreadful music and destroy it. Unfortunately, its destination is the kingdom of Amberfall.",
      },
      {
        speaker: "You",
        text: "It's going to attack the kingdom!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Well... everybody's a critic.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Narrator",
        text: "The dragon leaves its hoard behind, but the consequences of Midknight's musical performance may be far worse than either of you could have imagined.",
      },
    ],
  },

  // ==========================================
  // SCENE 11 — NATURAL 20: DRAGON SLEEPS
  // ==========================================

  {
    id: "dragon-sleep",
    music,
    background: dragonHoardBackground,
    nextScene: "chapter-four-complete",
    dialogue: [
      {
        speaker: "Midknight",
        text: "Now, let us see if I can find the right tune.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight produces his enchanted lyre and gently plucks its strings. A soft, beautiful melody begins to fill the dragon's lair.",
      },
      {
        speaker: "You",
        text: "Wait... you're actually good at that?",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "My dear, there are many things you don't know about me.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Dragon",
        text: "HMM... WHAT... A CURIOUS... MELODY...",
      },
      {
        speaker: "Narrator",
        text: "The dragon's enormous eyelids begin to droop. Its head slowly lowers onto the mountain of gold as the music continues.",
      },
      {
        speaker: "Dragon",
        text: "PERHAPS... I SHALL... REST... FOR A MOMENT...",
      },
      {
        speaker: "Narrator",
        text: "Within moments, the dragon has fallen into a deep sleep. Its breathing becomes slow and steady, and the entire chamber grows quiet.",
      },
      {
        speaker: "You",
        text: "You did it! It's asleep!",
        character: {
          name: "protagonist",
          expression: "Laugh",
        },
      },
      {
        speaker: "Midknight",
        text: "Naturally. A little musical talent can accomplish wonders.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "I didn't know you could play the lyre.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "There are many things I can do. I simply don't see the need to demonstrate them all.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "You carefully retrieve the Cornucopia and begin making your way toward the cave entrance. Every step is taken with the utmost care, lest you wake your enormous host.",
      },
      {
        speaker: "You",
        text: "All right. Slowly... carefully...",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "Do try not to trip. I'd hate to have to play an encore.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "You both slip out of the dragon's lair without waking it. With the Cornucopia safely recovered, the journey back to Amberfall can finally begin.",
      },
    ],
  },

  // ==========================================
  // SCENE 12 — CHAPTER HANDOFF
  // ==========================================

  {
    id: "chapter-four-complete",
    music,
    background: forestBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "Your journey through the depths of the forest has finally come to an end. Whether through diplomacy, sheer luck, or Midknight's questionable musical talents, the Cornucopia of Evermore has been recovered.",
      },
      {
        speaker: "You",
        text: "Let's get back to Amberfall. We have a kingdom to save.",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, how exciting. I do hope the festivities are more entertaining than our little encounter with the dragon.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "The two of you set off toward Amberfall, carrying the Cornucopia and whatever consequences your decisions may have brought along with it.",
      },
    ],
  },
];
