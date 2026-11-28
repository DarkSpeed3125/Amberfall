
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

const gardenBackground =
  "/Backgrounds/ChapterFour/GardenBackground.png";

const gardenGameBackground = "/Backgrounds/ChapterFour/GreatSproutOff.png"

const music = "";

export const gardenScenes: ChapterScene[] = [

  // ==========================================
  // SCENE 1 — THE SACRED GARDEN
  // ==========================================

  {
    id: "garden-arrival",
    music,
    background: gardenBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "After traveling through the kingdom with the goblin army, you eventually arrive at the Sacred Garden. A beautiful place filled with vibrant flowers, towering trees, and carefully maintained pathways. The goblins explain that the shadowy figure they spotted was wandering around here.",
      },
      {
        speaker: "Goblin",
        text: "This is the place! We saw that suspicious figure wandering around the garden. Couldn't tell what they were doing, though.",
      },
      {
        speaker: "You",
        text: "Then let's take a look around. If they were here, there might be something left behind.",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Narrator",
        text: "As the group makes its way deeper into the garden, something catches your eye. In the very center, resting upon an ornate stone altar, is a familiar golden object.",
      },
      {
        speaker: "You",
        text: "Wait... is that...?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, well. Would you look at that?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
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
        speaker: "Narrator",
        text: "Without wasting another moment, you hurry toward the altar. At long last, the kingdom's most important relic is within reach.",
      },
      {
        speaker: "Garden Gnome",
        text: "BACK AWAY FROM THE RELIC!",
      },
      {
        speaker: "You",
        text: "Huh?!",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Narrator",
        text: "Suddenly, a large group of garden gnomes emerges from behind the hedges, flowerbeds, and nearby trees. Before you know it, the entire group is surrounded.",
      },
      {
        speaker: "Goblin",
        text: "GARDEN GNOMES?!",
      },
      {
        speaker: "Garden Gnome",
        text: "That's right! And the Cornucopia belongs to US now!",
      },
      {
        speaker: "You",
        text: "Excuse me? That's the Cornucopia of Evermore! You can't just take something like that!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Garden Gnome",
        text: "Can't? Oh, but we did! We stole it fair and square!",
      },
      {
        speaker: "You",
        text: "That isn't what fair and square means!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "I wouldn't argue with them. They seem rather passionate about their little acquisition.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Garden Gnome",
        text: "If you want it back, you'll have to defeat us in our garden game!",
      },
      {
        speaker: "Goblin",
        text: "WE HAVE AN ARMY! LET US FIGHT THEM!",
      },
      {
        speaker: "Narrator",
        text: "You look around. There are far too many gnomes to count. Something tells you that confronting this entire group might not be the best idea.",
      },
      {
        speaker: "You",
        text: "I think we should hear them out. What kind of game are we talking about?",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
      {
        speaker: "Garden Gnome",
        text: "THE GRAND SPROUT-OFF! A sacred competition passed down through generations! Prepare yourself!",
      },
      {
        speaker: "Midknight",
        text: "Oh? A competition? Now this sounds entertaining.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
    ],
    nextScene: "grand-sprout-off",
  },

  // ==========================================
  // SCENE 2 — THE GRAND SPROUT-OFF
  // ==========================================

  {
    id: "grand-sprout-off",
    music,
    background: gardenGameBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "The gnomes lead you to a specially prepared section of the Sacred Garden. At its center lies an elaborate obstacle course, complete with towering hedges, enormous mushrooms, and enchanted watering cans.",
      },
      {
        speaker: "Garden Gnome",
        text: "WELCOME TO THE GRAND SPROUT-OFF!",
      },
      {
        speaker: "You",
        text: "So... what exactly am I supposed to do?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Garden Gnome",
        text: "Simple! You must strike this enchanted golden acorn through our three legendary obstacles and land it inside the Golden Flowerpot!",
      },
      {
        speaker: "Narrator",
        text: "The gnome points toward the first obstacle: the Hedgehog Maze. Its winding pathways shift and twist, making it difficult to find the correct route.",
      },
      {
        speaker: "Garden Gnome",
        text: "First, the Hedgehog Maze! Then, the Mushroom Bounce! And finally, the Watering Can Rapids!",
      },
      {
        speaker: "Narrator",
        text: "The Mushroom Bounce is a field of enchanted mushrooms that launch the acorn into the air. Beyond it, the Watering Can Rapids are filled with streams of water that erupt unpredictably and send anything in their path flying.",
      },
      {
        speaker: "Garden Gnome",
        text: "You will have several shots to complete the course. Your overall performance will determine the winner! A successful landing earns you points. The center of the flowerpot earns even more!",
      },
      {
        speaker: "You",
        text: "You're telling me the fate of the kingdom rests on a game of garden golf?",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, don't be so dramatic. It's clearly a game of superior garden golf.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Goblin",
        text: "WHY DON'T WE JUST TAKE THE CORNUCOPIA?!",
      },
      {
        speaker: "Garden Gnome",
        text: "SILENCE! THE GRAND SPROUT-OFF IS A SACRED TRADITION!",
      },
      {
        speaker: "Narrator",
        text: "The gnome hands you a small wooden mallet and places the golden acorn at the starting point. The competition is about to begin.",
      },
      {
        speaker: "Garden Gnome",
        text: "Now then! Will you play by the rules, or will you resort to... alternative methods?",
      },
    ],
    nextScene: "garden-game-choice",
  },

  // ==========================================
  // SCENE 3 — CHOOSE YOUR APPROACH
  // ==========================================

  {
    id: "garden-game-choice",
    music,
    background: gardenGameBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "You take a moment to consider your options. You could attempt to win the competition honestly, or perhaps ask Midknight to lend a little assistance.",
      },
      {
        speaker: "You",
        text: "Well... I suppose there's more than one way to win a game.",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh? Are you suggesting what I think you're suggesting?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "How will you approach the Grand Sprout-Off?",
        choices: [
          {
            label: "Play fair. I'll win this myself!",
            nextScene: "play-fair",
          },
          {
            label: "Ask Midknight to help. What could go wrong?",
            nextScene: "ask-midknight",
          },
        ],
      },
    ],
  },

  // ==========================================
  // SCENE 4 — PLAY FAIR
  // ==========================================

  {
    id: "play-fair",
    music,
    background: gardenGameBackground,
    dialogue: [
      {
        speaker: "You",
        text: "I'll play fair. I don't need any tricks to win a garden game!",
        character: {
          name: "protagonist",
          expression: "Determined",
        },
      },
      {
        speaker: "Midknight",
        text: "How noble. Let's see how long that confidence lasts.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Garden Gnome",
        text: "EXCELLENT! TAKE YOUR POSITION!",
      },
      {
        speaker: "Narrator",
        text: "The competition begins. Your first few shots send the golden acorn through the Hedgehog Maze. The gnomes watch closely, cheering whenever it gets past an obstacle and groaning whenever it veers off course.",
      },
      {
        speaker: "Narrator",
        text: "You make your way through the Mushroom Bounce, carefully judging each strike as the enchanted mushrooms launch the acorn into the air.",
      },
      {
        speaker: "Narrator",
        text: "Finally, you reach the Watering Can Rapids. Water erupts around the course, threatening to send the acorn flying in every direction. The gnomes gather around the Golden Flowerpot, waiting to see how the match will end.",
      },
      {
        speaker: "Garden Gnome",
        text: "AND THAT'S THE FINAL SHOT! LET'S SEE HOW YOU'VE DONE!",
      },
      {
        speaker: "Narrator",
        text: "Your overall performance is about to be judged. Roll the D20!",
        roll: {
          type: "d20",
          outcomes: [
            { min: 1, max: 1, nextScene: "shattered-dinner-ending" },
            { min: 2, max: 10, nextScene: "gnome-victory" },
            { min: 11, max: 19, nextScene: "fair-victory" },
            { min: 20, max: 20, nextScene: "fall-goddess-ending" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 5 — PLAY FAIR: NATURAL 1
  // SHATTERED DINNER ENDING
  // ==========================================

  {
    id: "shattered-dinner-ending",
    music,
    background: gardenGameBackground,
    ending: "/scenes/Endings/shattered-dinner",
    dialogue: [
      {
        speaker: "Narrator",
        text: "Well... that was absolutely dreadful. Your shots have been so terrible that the gnomes are beginning to wonder whether you've ever held a golf club in your life.",
      },
      {
        speaker: "Garden Gnome",
        text: "GOOD GRACIOUS! HAVE YOU NEVER TOUCHED A GOLF CLUB BEFORE?!",
      },
      {
        speaker: "You",
        text: "I'm trying my best!",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Narrator",
        text: "Unfortunately, your final shot is somehow worse than all the others combined. You swing the mallet with far too much force, sending the golden acorn flying at an alarming speed.",
      },
      {
        speaker: "Midknight",
        text: "Oh. That's... not where it's supposed to go.",
        character: {
          name: "midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "The acorn flies straight past the course, past the gnomes, and directly into the altar where the Cornucopia rests.",
      },
      {
        speaker: "You",
        text: "WAIT! NO!",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Narrator",
        text: "CRACK!",
      },
      {
        speaker: "Narrator",
        text: "The golden acorn strikes the Cornucopia with tremendous force. A terrible fracture spreads across its surface before the entire relic shatters into countless pieces.",
      },
      {
        speaker: "Goblin",
        text: "...",
      },
      {
        speaker: "Garden Gnome",
        text: "...",
      },
      {
        speaker: "You",
        text: "Oh.",
        character: {
          name: "protagonist",
          expression: "Sad",
        },
      },
      {
        speaker: "Midknight",
        text: "Well... I suppose that's one way to end the competition.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "The Cornucopia of Evermore is destroyed. There is no relic to recover, no competition to win, and certainly no easy explanation for what just happened.",
      },
    ],
  },

  // ==========================================
  // SCENE 6 — PLAY FAIR: LOW ROLL
  // MIDKNIGHT STEALS THE CORNUCOPIA
  // ==========================================

  {
    id: "gnome-victory",
    music,
    background: gardenGameBackground,
    dialogue: [
      {
        speaker: "Garden Gnome",
        text: "HAHAHA! A VALIANT EFFORT, BUT THE VICTORY BELONGS TO US!",
      },
      {
        speaker: "You",
        text: "Well... I suppose I gave it a shot.",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Garden Gnome",
        text: "NOW BEGONE! THE CORNUCOPIA IS OURS!",
      },
      {
        speaker: "Narrator",
        text: "You sigh and turn away from the competition. It seems you'll have to find another way to recover the relic. The goblins reluctantly begin following you toward the garden entrance.",
      },
      {
        speaker: "You",
        text: "Come on, everyone. Let's just—",
        character: {
          name: "protagonist",
          expression: "Neutral",
        },
      },
      {
        speaker: "Narrator",
        text: "You stop mid-sentence. Something is missing.",
      },
      {
        speaker: "You",
        text: "Wait... where's the Cornucopia?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Narrator",
        text: "You look back toward the altar. The Cornucopia is gone. In its place stands Midknight, holding the golden relic in his hands.",
      },
      {
        speaker: "Midknight",
        text: "Oh? Looking for something?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "MIDKNIGHT?! WHEN DID YOU—",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Narrator",
        text: "Before you can finish your question, Midknight turns and starts running toward the garden exit, wearing the biggest smile you've seen all day.",
      },
      {
        speaker: "Midknight",
        text: "COME ALONG, LITTLE CHAMPION! WE HAVE A KINGDOM TO SAVE!",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Garden Gnome",
        text: "HEY! HE STOLE THE CORNUCOPIA!",
      },
      {
        speaker: "Goblin",
        text: "GET HIM!",
      },
      {
        speaker: "You",
        text: "I KNEW HE'D HELP AT THE LAST MOMENT! NOW RUN!",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Narrator",
        text: "With an entire garden full of furious gnomes chasing after you, there is no time to celebrate. You and the goblins hurry after Midknight, making a frantic escape with the Cornucopia safely in hand.",
      },
    ],
    nextScene: "chapter-four-complete",
  },

  // ==========================================
  // SCENE 7 — PLAY FAIR: SUCCESS
  // ==========================================

  {
    id: "fair-victory",
    music,
    background: gardenGameBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "Your final shot sends the golden acorn rolling across the course. It passes through the Watering Can Rapids, avoids the final obstacles, and drops neatly into the Golden Flowerpot.",
      },
      {
        speaker: "Garden Gnome",
        text: "WAIT... WHAT?!",
      },
      {
        speaker: "Narrator",
        text: "The gnomes gather around the flowerpot. After a brief moment of silence, they reluctantly acknowledge your victory.",
      },
      {
        speaker: "Garden Gnome",
        text: "WELL... A DEAL IS A DEAL. YOU HAVE DEFEATED US FAIR AND SQUARE!",
      },
      {
        speaker: "You",
        text: "So... we get the Cornucopia back?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Garden Gnome",
        text: "YES. TAKE IT. YOU HAVE EARNED IT.",
      },
      {
        speaker: "Narrator",
        text: "The gnomes carefully retrieve the Cornucopia from the altar and return it to you.",
      },
      {
        speaker: "You",
        text: "Thank you. I'm glad we could settle this peacefully.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "How terribly wholesome. I was hoping someone would get launched into a hedge.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "You",
        text: "Can we please have one adventure without you wanting something to explode?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "I wouldn't count on it.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "With the Cornucopia recovered, you prepare to leave the Sacred Garden and return to Amberfall.",
      },
    ],
    nextScene: "chapter-four-complete",
  },

  // ==========================================
  // SCENE 8 — PLAY FAIR: NATURAL 20
  // FALL GODDESS ENDING
  // ==========================================

  {
    id: "fall-goddess-ending",
    music,
    background: gardenGameBackground,
    ending: "/scenes/Endings/fall-goddess",
    dialogue: [
      {
        speaker: "Narrator",
        text: "Your final shot is nothing short of extraordinary. The golden acorn sails through the Hedgehog Maze, bounces perfectly across the enchanted mushrooms, and navigates the Watering Can Rapids as though guided by fate itself.",
      },
      {
        speaker: "Garden Gnome",
        text: "IMPOSSIBLE!",
      },
      {
        speaker: "Narrator",
        text: "The acorn lands directly in the center of the Golden Flowerpot. Not a single point wasted. Not a single obstacle mishandled.",
      },
      {
        speaker: "Garden Gnome",
        text: "BY THE ANCIENT GARDEN SPIRITS... WHO IS THIS CHAMPION?!",
      },
      {
        speaker: "You",
        text: "I... I won?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "My, my. Are you certain you've never played this before? You're better than some of their ancestors!",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Garden Gnome",
        text: "A MIRACLE! A LEGEND! A TRUE MASTER OF THE GARDEN!",
      },
      {
        speaker: "Narrator",
        text: "The gnomes gather around you, cheering and chanting your name. One of them approaches carrying an ornate crown decorated with leaves, flowers, and golden acorns.",
      },
      {
        speaker: "Garden Gnome",
        text: "FROM THIS DAY FORWARD, WE SHALL KNOW YOU AS THE FALL GODDESS!",
      },
      {
        speaker: "You",
        text: "The... Fall Goddess?",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Garden Gnome",
        text: "YES! OUR CHAMPION! OUR LEADER! OUR DIVINE PROTECTOR!",
      },
      {
        speaker: "Midknight",
        text: "Oh, this is wonderful. You've gone from saving a kingdom to becoming the goddess of an entire garden.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "You",
        text: "I'm not sure that's exactly what I signed up for...",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Narrator",
        text: "The gnomes present you with your crown and bow before their newly appointed goddess. They then retrieve the Cornucopia and return it to you as a sign of their respect.",
      },
      {
        speaker: "Garden Gnome",
        text: "THE CORNUCOPIA IS YOURS, FALL GODDESS! MAY YOUR RULE BRING US MANY BOUNTIFUL HARVESTS!",
      },
      {
        speaker: "You",
        text: "Thank you... truly. But I have a kingdom to save. The Cornucopia must return to Amberfall.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Narrator",
        text: "You return the Cornucopia to the goblins, ensuring that it will make its way back to Amberfall. As for you, it seems you have acquired a rather unexpected responsibility.",
      },
      {
        speaker: "Midknight",
        text: "Well, Goddess? Shall we return to your new subjects?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "And so, you remain in the Sacred Garden, crowned as the Fall Goddess and destined to lead the garden gnomes. Your adventure in Amberfall takes an unexpected turn... but perhaps this is exactly where you belong.",
      },
    ],
  },

  // ==========================================
  // SCENE 9 — ASK MIDKNIGHT TO HELP
  // ==========================================

  {
    id: "ask-midknight",
    music,
    background: gardenGameBackground,
    dialogue: [
      {
        speaker: "You",
        text: "Midknight... think you could do something to help me out?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh? Asking me to cheat? Why, I'm positively delighted.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "I wouldn't exactly call it cheating. Just... a little assistance.",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Midknight",
        text: "Of course. A little assistance. Nothing more.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight produces his enchanted coin and holds it between his fingers. A faint violet glow begins to surround it.",
      },
      {
        speaker: "Midknight",
        text: "Let's see what fortune has in store for us, shall we?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "He flicks the coin into the air. Heads or tails... the outcome is anyone's guess.",
        roll: {
          type: "coin",
          outcomes: [
            { min: 1, max: 1, nextScene: "cat-attack-ending" },
            { min: 20, max: 20, nextScene: "midknight-perfect-shot" },
          ],
        },
      },
    ],
  },

  // ==========================================
  // SCENE 10 — MIDKNIGHT: NATURAL 1
  // CAT ATTACK ENDING
  // ==========================================

  {
    id: "cat-attack-ending",
    music,
    background: gardenGameBackground,
    ending: "/scenes/Endings/cat-attack",
    dialogue: [
      {
        speaker: "Midknight",
        text: "Hmm. How about we skip the game entirely?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "What are you planning?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Something rather special.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight raises his hand, and a massive circle of violet magic appears beneath the garden's grass. The ground begins to tremble as something enormous stirs beneath the surface.",
      },
      {
        speaker: "Garden Gnome",
        text: "WHAT IS THAT?!",
      },
      {
        speaker: "Narrator",
        text: "A gigantic black cat spirit emerges from the magical circle. Its enormous paws crush flowerbeds as it stretches, lets out a tremendous roar, and turns its glowing eyes toward the garden.",
      },
      {
        speaker: "You",
        text: "MIDKNIGHT?! YOU SUMMONED A GIANT CAT?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Indeed! Magnificent, isn't it?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "The giant spirit suddenly lunges toward the gnomes. Unfortunately, it doesn't seem particularly interested in distinguishing friend from foe.",
      },
      {
        speaker: "Midknight",
        text: "Ah. Now, that's rather unexpected.",
        character: {
          name: "midknight",
          expression: "Surprised",
        },
      },
      {
        speaker: "You",
        text: "YOU CAN'T CONTROL IT?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "I can control it! Mostly.",
        character: {
          name: "midknight",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Narrator",
        text: "The giant cat spirit swipes at the gnomes, the goblins, and practically anything else that moves. The entire Sacred Garden descends into chaos.",
      },
      {
        speaker: "Goblin",
        text: "THE CAT IS ATTACKING EVERYONE! RUN!",
      },
      {
        speaker: "Garden Gnome",
        text: "SAVE THE FLOWERS! SAVE THE GARDEN!",
      },
      {
        speaker: "You",
        text: "MIDKNIGHT! GET RID OF IT!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, very well. I suppose the fun has to end eventually.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Narrator",
        text: "With the garden in complete disarray and a giant magical cat on the loose, recovering the Cornucopia is the least of everyone's concerns. Perhaps summoning an enormous cat wasn't the best idea after all.",
      },
    ],
  },

  // ==========================================
  // SCENE 11 — MIDKNIGHT: NATURAL 20
  // PERFECT SHOT
  // ==========================================

  {
    id: "midknight-perfect-shot",
    music,
    background: gardenGameBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "Midknight catches the coin as it lands. A satisfied smile spreads across his face.",
      },
      {
        speaker: "Midknight",
        text: "Oh, this will be easy.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "What exactly are you going to do?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Just a little enchantment. Nothing the gnomes need to know about.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "Midknight quietly casts a spell upon the golden acorn. A thin layer of violet magic surrounds it, nearly invisible to everyone except you.",
      },
      {
        speaker: "Midknight",
        text: "There. Every hit will send it straight into the hole. Flawless, wouldn't you say?",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "You",
        text: "That's... definitely cheating.",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Midknight",
        text: "Dishonorable? Perhaps. Effective? Absolutely.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "You step up to the starting point. With every strike, the acorn follows its enchanted path perfectly. It glides through the Hedgehog Maze, bounces across the mushrooms, and passes through the Watering Can Rapids without the slightest deviation.",
      },
      {
        speaker: "Garden Gnome",
        text: "WHAT?! HOW IS THAT POSSIBLE?!",
      },
      {
        speaker: "Narrator",
        text: "One by one, your shots land flawlessly. Before the gnomes can even understand what is happening, the entire course has been completed.",
      },
      {
        speaker: "Garden Gnome",
        text: "NO! IMPOSSIBLE! WE'VE NEVER SEEN ANYONE PLAY LIKE THAT!",
      },
      {
        speaker: "You",
        text: "Well... that was surprisingly easy.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "And that, my dear, is how one wins a game.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Garden Gnome",
        text: "A DEAL IS A DEAL. RETURN THE CORNUCOPIA!",
      },
      {
        speaker: "Narrator",
        text: "The gnomes reluctantly retrieve the Cornucopia from the altar and return it to you.",
      },
      {
        speaker: "You",
        text: "Thank you. Now, let's get this back to Amberfall.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "You're welcome. And remember, you never saw a thing.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Narrator",
        text: "With the Cornucopia recovered, you and Midknight prepare to leave the Sacred Garden and return to Amberfall.",
      },
    ],
    nextScene: "chapter-four-complete",
  },

  // ==========================================
  // SCENE 12 — CHAPTER HANDOFF
  // ==========================================

  {
    id: "chapter-four-complete",
    music,
    background: gardenBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "Your adventure in the Sacred Garden has come to an end. With the Cornucopia of Evermore recovered, you and Midknight set off toward Amberfall. The annual feast is approaching, and there is still much to be done.",
      },
    ],
  },
];
