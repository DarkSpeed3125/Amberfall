
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("goblin-princess-bride");
    router.push("/");
  };

  return (
    <main className="goblin-bride-ending">
      <div className="goblin-bride-content">
        <p className="goblin-bride-label">Ending 03</p>

        <div className="goblin-bride-illustration">
          <img
            src="/EndingCards/GoblinPrincessBride.png"
            alt="The protagonist marrying the Goblin Prince while Midknight laughs"
          />
        </div>

        <h1>The Goblin Prince's Bride</h1>

        <p>
          You had prepared yourself for many possibilities.
          A fight, perhaps. A negotiation. Maybe even a
          rather embarrassing defeat.
        </p>

        <p>
          What you had not prepared yourself for was the
          Goblin Prince staring at you with hearts in his eyes.
        </p>

        <p>
          "Such strength! Such beauty! Such a magnificent
          warrior!"
        </p>

        <p>
          Before you can properly respond, the prince drops
          to one knee and declares his undying affection.
        </p>

        <p>
          And somehow, through a series of events you will
          never quite understand, you find yourself standing
          at a wedding altar in the middle of a goblin settlement.
        </p>

        <p>
          The goblins cheer. The prince beams with happiness.
          And Midknight...
        </p>

        <p>
          Midknight is practically doubled over with laughter.
        </p>

        <p>
          "Oh, this is simply wonderful! I leave you alone
          for one moment and you acquire a husband!"
        </p>

        <p>
          He wipes a tear from his eye, gives you a little
          wave, and disappears into a cloud of violet magic.
        </p>

        <p>
          The search for the Cornucopia will have to wait.
          After all, you have a wedding reception to attend.
        </p>

        <h2>The End.</h2>

        <div className="goblin-bride-achievement">
          <span>Achievement earned</span>
          <strong>The Goblin Prince's Bride</strong>
        </div>

        <button onClick={returnHome} className="goblin-bride-return">
          Return Home
        </button>
      </div>
    </main>
  );
}
