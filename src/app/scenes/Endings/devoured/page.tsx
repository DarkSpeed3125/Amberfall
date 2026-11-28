
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("devoured");
    router.push("/");
  };

  return (
    <main className="dragon-ending">
      <div className="dragon-content">
        <p className="dragon-label">A Dragon's Hoard</p>

        <div className="dragon-illustration">
          <img
            src="/EndingCards/Devoured.png"
            alt="The red dragon swallowing the protagonist while Midknight escapes with the Cornucopia"
          />
        </div>

        <h1>Devoured</h1>

        <p>
          Well... that could have gone better.
        </p>

        <p>
          The dragon has heard quite enough of your
          explanations. Its enormous jaws open wide,
          revealing rows of rather unpleasant teeth.
        </p>

        <p>
          Before you can even think of running, the dragon
          lunges forward and swallows you in a single bite.
        </p>

        <p>
          No dramatic battle. No daring escape. Not even
          a particularly heroic last stand.
        </p>

        <p>
          You're simply... gone.
        </p>

        <p>
          Midknight watches the entire thing in silence.
          He glances at the dragon, then at the Cornucopia
          still resting nearby.
        </p>

        <p>
          "Well. That was unfortunate."
        </p>

        <p>
          Deciding that he has absolutely no intention of
          becoming the dragon's next meal, Midknight
          retrieves the Cornucopia and quietly makes
          his escape.
        </p>

        <p>
          And so, your adventure comes to an abrupt end.
          At least the kingdom might still be saved.
        </p>

        <h2>The End.</h2>

        <div className="dragon-achievement">
          <span>Achievement earned</span>
          <strong>Devoured</strong>
        </div>

        <button onClick={returnHome} className="dragon-return">
          Return Home
        </button>
      </div>
    </main>
  );
}
