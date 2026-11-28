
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

const feastBackground = "/Backgrounds/ChapterFive/AmberfallFeast.png";

export const amberfallFeastScenes: ChapterScene[] = [

  // ==========================================
  // THE HOMECOMING
  // ==========================================

  {
    id: "feast-homecoming",
    music: "",
    background: feastBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "The journey home feels different from the one that brought you here. The roads are familiar, the skies are clear, and for the first time in what feels like forever, there is no immediate danger waiting around the next corner.",
      },
      {
        speaker: "Narrator",
        text: "As you approach Amberfall, the kingdom's gates swing open. Word of your return has spread ahead of you, and a crowd has already gathered along the streets.",
      },
      {
        speaker: "Narrator",
        text: "Then, someone spots what you are carrying.",
      },
      {
        speaker: "Villager",
        text: "THE CORNUCOPIA! THEY'VE BROUGHT IT BACK!",
      },
      {
        speaker: "Narrator",
        text: "The crowd erupts into cheers. Bells ring from the towers, children rush through the streets, and musicians begin playing as the people celebrate the return of their most precious treasure.",
      },
      {
        speaker: "Protagonist",
        text: "We did it... It's really over.",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Well, that was certainly an entertaining little excursion.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "Entertaining?! We nearly died about twelve different times!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "And yet, here we are. I'd call that a successful adventure.",
        character: {
          name: "midknight",
          expression: "Laugh",
        },
      },
      {
        speaker: "Narrator",
        text: "Before you can respond, the King approaches, surrounded by royal guards and attendants. His expression is one of unmistakable relief.",
      },
      {
        speaker: "King",
        text: "At last! The Cornucopia of Evermore has returned to us!",
      },
      {
        speaker: "King",
        text: "You have done something extraordinary. You risked your life to protect this kingdom and everyone who calls it home.",
      },
      {
        speaker: "King",
        text: "Amberfall owes you a debt that can never truly be repaid. Tonight, we celebrate in your honor!",
      },
      {
        speaker: "Narrator",
        text: "The crowd cheers once more. The festival can begin. The harvest is saved, and the people of Amberfall finally have something to celebrate.",
      },
    ],
    nextScene: "the-feast",
  },

  // ==========================================
  // THE FEAST
  // ==========================================

  {
    id: "the-feast",
    music: "",
    background: feastBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "As evening falls, the great banquet hall is transformed into a magnificent celebration. Tables overflow with roasted meats, fresh fruits, golden pastries, steaming dishes, and every delicacy the kingdom has to offer.",
      },
      {
        speaker: "Narrator",
        text: "At the center of it all rests the Cornucopia of Evermore. Its magic has begun restoring the abundance that Amberfall had nearly lost.",
      },
      {
        speaker: "Narrator",
        text: "You are seated at the royal table, surrounded by nobles, villagers, and everyone eager to hear about your adventure.",
      },
      {
        speaker: "Villager",
        text: "So, is it true you fought an entire army of goblins?",
      },
      {
        speaker: "Protagonist",
        text: "Well, there were quite a few of them, but Midknight helped me—",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Villager",
        text: "And I heard you wrestled a dragon with your bare hands!",
      },
      {
        speaker: "Protagonist",
        text: "What?! No! That's not what happened!",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Narrator",
        text: "Another villager joins the conversation, adding that you apparently defeated a hundred goblins, crossed a cursed forest, and single-handedly conquered an entire mountain.",
      },
      {
        speaker: "Protagonist",
        text: "I really think these stories are getting a little out of hand...",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Narrator",
        text: "Your attempts to correct the stories are quickly drowned out by laughter and another round of applause.",
      },
      {
        speaker: "King",
        text: "Let them tell their stories! A hero deserves a little exaggeration now and then!",
      },
      {
        speaker: "Narrator",
        text: "The hall fills with laughter. Music plays, goblets are raised, and the feast continues late into the evening.",
      },
    ],
    nextScene: "midknights-departure",
  },

  // ==========================================
  // MIDKNIGHT'S DEPARTURE
  // ==========================================

  {
    id: "midknights-departure",
    music: "",
    background: feastBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "As the celebration continues, you begin to notice someone is missing.",
      },
      {
        speaker: "Protagonist",
        text: "Wait... Where's Midknight?",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Narrator",
        text: "A royal attendant informs you that your companion politely declined the remainder of the festivities and returned to his chambers.",
      },
      {
        speaker: "Protagonist",
        text: "Of course he did...",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Narrator",
        text: "You excuse yourself from the banquet and make your way through the quieter corridors of the castle.",
      },
      {
        speaker: "Narrator",
        text: "Eventually, you find Midknight in his chambers. His hat rests nearby, and he seems perfectly content to enjoy the silence.",
      },
      {
        speaker: "Protagonist",
        text: "There you are! I was wondering where you disappeared to.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "Ah. I was wondering how long it would take before someone came looking for me.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Protagonist",
        text: "You're missing the feast! Everyone is celebrating!",
        character: {
          name: "protagonist",
          expression: "Curious",
        },
      },
      {
        speaker: "Midknight",
        text: "Yes, I noticed. Quite a lot of cheering. Quite a lot of people. Quite a lot of people wanting to shake my hand.",
        character: {
          name: "midknight",
          expression: "Disappointed",
        },
      },
      {
        speaker: "Protagonist",
        text: "You know, you helped save the entire kingdom. You deserve to celebrate too.",
        character: {
          name: "protagonist",
          expression: "Smile",
        },
      },
      {
        speaker: "Midknight",
        text: "I appreciate the sentiment. But people have never really been my strong suit.",
        character: {
          name: "midknight",
          expression: "Neutral",
        },
      },
      {
        speaker: "Midknight",
        text: "Besides, I believe I've had quite enough excitement for one adventure.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "I suppose I can't argue with that.",
        character: {
          name: "protagonist",
          expression: "Laugh",
        },
      },
      {
        speaker: "Midknight",
        text: "Still... I must admit, I enjoyed our little adventure.",
        character: {
          name: "midknight",
          expression: "Smile",
        },
      },
      {
        speaker: "Protagonist",
        text: "You did?",
        character: {
          name: "protagonist",
          expression: "Surprised",
        },
      },
      {
        speaker: "Midknight",
        text: "Don't look so surprised. You were reasonably entertaining company.",
        character: {
          name: "midknight",
          expression: "Grin",
        },
      },
      {
        speaker: "Protagonist",
        text: "Reasonably?!",
        character: {
          name: "protagonist",
          expression: "Angry",
        },
      },
      {
        speaker: "Midknight",
        text: "Oh, and before I forget... Did the King ever pay that thousand gold he promised the bartender?",
        character: {
          name: "midknight",
          expression: "Laugh",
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
        speaker: "Narrator",
        text: "Midknight's laughter follows you out of the room. Some things, it seems, will never change.",
      },
    ],
    nextScene: "a-heros-celebration",
  },

  // ==========================================
  // A HERO'S CELEBRATION
  // ==========================================

  {
    id: "a-heros-celebration",
    music: "",
    background: feastBackground,
    dialogue: [
      {
        speaker: "Narrator",
        text: "You return to the banquet hall, where the celebration has grown even louder. The King stands at the head of the room, raising his goblet to quiet the crowd.",
      },
      {
        speaker: "King",
        text: "Friends, citizens of Amberfall! Tonight, we gather not simply to celebrate the return of the Cornucopia, but to honor the courage of one extraordinary individual.",
      },
      {
        speaker: "King",
        text: "When our kingdom faced uncertainty, she stepped forward. When danger stood in her path, she pressed onward. And when all seemed lost, she refused to give up.",
      },
      {
        speaker: "King",
        text: "She reminded us that the strength of a kingdom does not lie in its walls, its riches, or even its magic. It lies in the hearts of those willing to protect it.",
      },
      {
        speaker: "Narrator",
        text: "The King turns toward you and raises his goblet.",
      },
      {
        speaker: "King",
        text: "To our hero! To the savior of Amberfall! And to the Last Harvest!",
      },
      {
        speaker: "Narrator",
        text: "The entire hall raises their goblets. A tremendous cheer fills the room.",
      },
      {
        speaker: "Protagonist",
        text: "Thank you... All of you. I couldn't have done it alone.",
        character: {
          name: "protagonist",
          expression: "Embarrassed",
        },
      },
      {
        speaker: "Narrator",
        text: "You look around the hall. The smiling faces, the overflowing tables, the music, and the laughter. Everything you fought for is right here.",
      },
      {
        speaker: "Narrator",
        text: "The people of Amberfall are safe. The harvest is restored. And for tonight, at least, there is nothing left to fear.",
      },
      {
        speaker: "Narrator",
        text: "The Last Harvest of Amberfall will be remembered for generations. Not merely as the year the Cornucopia was stolen, but as the year one unlikely hero brought it home.",
      },
      {
        speaker: "Narrator",
        text: "Somewhere in the castle, a certain magician enjoys a much quieter evening. Perhaps he is already thinking about his next adventure. Perhaps he is simply enjoying the peace.",
      },
      {
        speaker: "Narrator",
        text: "But whatever tomorrow may bring, tonight belongs to Amberfall.",
      },
      {
        speaker: "Narrator",
        text: "And tonight, you are their hero.",
      },
    ],
    nextScene: "credits",
  },
];
