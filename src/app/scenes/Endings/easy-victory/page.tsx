
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("easy-victory");
    router.push("/");
  };

  return (
    <main className="easy-victory-ending">
      <div className="easy-victory-content">
        <p className="easy-victory-label">Ending 06</p>

        <div className="easy-victory-illustration">
          <img
            src="/EndingCards/EasyVictory.png"
            alt="The protagonist celebrating with the recovered Cornucopia while Midknight looks unimpressed"
          />
        </div>

        <h1>Easy Victory</h1>

        <p>
          Well, that was surprisingly simple.
        </p>

        <p>
          The bartender finally gives you the information
          you need. Apparently, he saw someone suspicious
          fleeing the castle earlier, carrying something
          peculiar beneath their cloak.
        </p>

        <p>
          And as if fate itself has decided to lend you
          a hand, the tavern door swings open.
        </p>

        <p>
          There stands the very person you've been searching
          for, attempting to conceal a rather familiar golden
          object beneath their cloak.
        </p>

        <p>
          "You! Stop right there!"
        </p>

        <p>
          Before the stranger can even react, you close the
          distance and apprehend them. Their cloak falls aside,
          revealing the Cornucopia of Evermore.
        </p>

        <p>
          "The Cornucopia! We found it!"
        </p>

        <p>
          Midknight watches the entire scene with a rather
          unimpressed expression.
        </p>

        <p>
          "Oh. Well, that was rather anticlimactic."
        </p>

        <p>
          You stare at him in disbelief. The kingdom's
          greatest treasure has been recovered!
        </p>

        <p>
          "I suppose. I was expecting a little more excitement.
          A chase, perhaps. Some dramatic spellcasting.
          Maybe a few explosions."
        </p>

        <p>
          Nevertheless, the thief is apprehended, the
          Cornucopia is recovered, and the kingdom's
          greatest crisis is resolved.
        </p>

        <p>
          Sometimes, a little luck is all a hero needs.
        </p>

        <h2>The End.</h2>

        <div className="easy-victory-achievement">
          <span>Achievement earned</span>
          <strong>Easy Victory</strong>
        </div>

        <button
          onClick={returnHome}
          className="easy-victory-return"
        >
          Return Home
        </button>
      </div>
    </main>
  );
}
