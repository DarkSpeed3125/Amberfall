
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("dark-side");
    router.push("/");
  };

  return (
    <main className="dark-side-ending">
      <div className="dark-side-content">
        <p className="dark-side-label">Ending 05</p>

        <div className="dark-side-illustration">
          <img
            src="/EndingCards/DarkSide.png"
            alt="The protagonist and Midknight embracing their dark side as a town burns behind them"
          />
        </div>

        <h1>The Dark Side</h1>

        <p>
          You've had enough.
        </p>

        <p>
          The bartender's attitude, his insults, his complete
          disregard for your efforts... something inside you
          finally snaps.
        </p>

        <p>
          "You know what? I've had enough of being the hero."
        </p>

        <p>
          A dark flame flickers across your hand. Before the
          bartender can react, fire erupts throughout the tavern.
          The room is engulfed in brilliant, roaring flames.
        </p>

        <p>
          "Ahh... that felt good. Much better than heroism."
        </p>

        <p>
          Midknight watches the spectacle in silence for a moment.
          Then, a familiar grin spreads across his face.
        </p>

        <p>
          "Well, well. I must say, I didn't know you had that in you."
        </p>

        <p>
          Perhaps you've been going about this whole adventure
          the wrong way. Why bother saving a kingdom that has
          given you so much trouble?
        </p>

        <p>
          Midknight seems rather fond of the idea. In fact,
          he would be delighted to join you.
        </p>

        <p>
          Together, you leave the burning tavern behind.
          The search for the Cornucopia is forgotten, replaced
          by a much more entertaining pursuit.
        </p>

        <p>
          The kingdom has a missing treasure to worry about.
          Unfortunately, it may soon have a far greater problem.
        </p>

        <h2>The End.</h2>

        <div className="dark-side-achievement">
          <span>Achievement earned</span>
          <strong>The Dark Side</strong>
        </div>

        <button onClick={returnHome} className="dark-side-return">
          Return Home
        </button>
      </div>
    </main>
  );
}
