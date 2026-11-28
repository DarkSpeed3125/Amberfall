
export type Achievement = {
  id: string;
  title: string;
  description: string;
  image: string;
  category: "ending" | "special";
};

export const achievementData: Achievement[] = [
  {
    id: "a-catastrophic-mistake",
    title: "A Catastrophic Mistake",
    description: "A little feline chaos sends everything over the edge.",
    image: "/EndingCards/CatastrophicMistake.png",
    category: "ending",
  },
  {
    id: "a-fall-from-grace",
    title: "A Fall from Grace",
    description: "One wrong move leads to a rather unfortunate fall.",
    image: "/EndingCards/FallFromGrace.png",
    category: "ending",
  },
  {
    id: "a-fate-sealed-in-cards",
    title: "The Fool's Gambit",
    description: "A mysterious game of fate takes an unexpected turn.",
    image: "/EndingCards/FoolsGambitCard.png",
    category: "ending",
  },
  {
    id: "a-moonlit-disaster",
    title: "A Moonlit Disaster",
    description: "Midknight's idea leaves quite the impression.",
    image: "/EndingCards/MoonlitDisaster.png",
    category: "ending",
  },
  {
    id: "a-royal-inconvenience",
    title: "A Royal Inconvenience",
    description: "Sometimes the best adventure is the one you politely decline.",
    image: "/EndingCards/ARoyalInconvenience.png",
    category: "ending",
  },
  {
    id: "cat-attack",
    title: "Cat Attack",
    description: "A giant magical cat proves difficult to control.",
    image: "/EndingCards/CatAttack.png",
    category: "ending",
  },
  {
    id: "cataclysm",
    title: "Cataclysm",
    description: "An unstable spell turns a clever plan into a catastrophe.",
    image: "/EndingCards/Cataclysm.png",
    category: "ending",
  },
  {
    id: "dark-side",
    title: "The Dark Side",
    description: "Some bargains are best left unmade.",
    image: "/EndingCards/Darkside.png",
    category: "ending",
  },
  {
    id: "devoured",
    title: "Devoured",
    description: "The dragon decides you look rather appetizing.",
    image: "/EndingCards/Devoured.png",
    category: "ending",
  },
  {
    id: "dinner-for-two",
    title: "Dinner for Two",
    description: "A disastrous spell leads to an unusually memorable dinner.",
    image: "/EndingCards/DinnerForTwo.png",
    category: "ending",
  },
  {
    id: "easy-victory",
    title: "Easy Victory",
    description: "A little persuasion makes everything surprisingly simple.",
    image: "/EndingCards/EasyVictory.png",
    category: "ending",
  },
  {
    id: "fall-goddess",
    title: "Fall Goddess",
    description: "The garden gnomes have found their new goddess.",
    image: "/EndingCards/FallGoddess.png",
    category: "ending",
  },
  {
    id: "gobble-gobble",
    title: "Gobble Gobble",
    description: "The Beast of Feast has a rather unusual punishment in mind.",
    image: "/EndingCards/GobbleGobble.png",
    category: "ending",
  },
  {
    id: "goblin-princess-bride",
    title: "The Goblin Princes's Bride",
    description: "A negotiation takes a most unexpected turn.",
    image: "/EndingCards/GoblinPrincessBride.png",
    category: "ending",
  },
  {
    id: "melodic-mess",
    title: "Melodic Mess",
    description: "Not every audience appreciates Midknight's musical talent.",
    image: "/EndingCards/MelodicMess.png",
    category: "ending",
  },
  {
    id: "no-witnesses",
    title: "No Witnesses",
    description: "Some secrets are better kept between two people.",
    image: "/EndingCards/NoWitnesses.png",
    category: "ending",
  },
  {
    id: "runaway",
    title: "Runaway",
    description: "The perfect trap doesn't always go according to plan.",
    image: "/EndingCards/Runaway.png",
    category: "ending",
  },
  {
    id: "shattered-dinner",
    title: "Shattered Dinner",
    description: "One terrible shot ruins everyone's appetite.",
    image: "/EndingCards/ShatteredDinner.png",
    category: "ending",
  },
  {
    id: "the-cats-out-of-the-bag",
    title: "The Cat's Out of the Bag",
    description: "Midknight's secrets are finally revealed.",
    image: "/EndingCards/CatOutTheBagCard.png",
    category: "ending",
  },
  {
    id: "treasured",
    title: "Treasured",
    description: "The dragon decides its newest treasure is you.",
    image: "/EndingCards/Treasured.png",
    category: "ending",
  },
  {
    id: "turkey-slayer",
    title: "Turkey Slayer",
    description: "You defeated the legendary Beast of Feast and ended its terrifying power.",
    image: "/EndingCards/TurkeySlayer.png",
    category: "special",
  },
  {
    id: "amberfall-feast",
    title: "Amberfall Feast",
    description: "You saw the journey through to its very end.",
    image: "/EndingCards/AmberfallFeast.png",
    category: "special",
  },
];
