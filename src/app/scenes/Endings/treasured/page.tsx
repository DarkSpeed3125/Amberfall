
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("treasured");
    router.push("/");
  };

  return (
    <main className="dragon-ending">
      <div className="dragon-content">
        <p className="dragon-label">A Most Precious Addition</p>

        <div className="dragon-illustration">
          <img
            src="/EndingCards/Treasured.png"
            alt="The red dragon cuddling the protagonist among its treasures while Midknight leaves with the Cornucopia"
          />
        </div>

        <h1>Treasured</h1>

        <p>
          Well, congratulations! You've managed to impress
          a dragon.
        </p>

        <p>
          Unfortunately, perhaps a little too much.
        </p>

        <p>
          The dragon gazes at you with enormous golden eyes.
          Your courage, your appearance, your very presence...
          apparently, you're the most fascinating thing it
          has seen in centuries.
        </p>

        <p>
          "You would make a fine addition to my collection!"
        </p>

        <p>
          Before you can properly question what that means,
          the dragon scoops you up and places you among its
          enormous mountain of treasure.
        </p>

        <p>
          You're not being eaten. That's good, right?
        </p>

        <p>
          You look toward Midknight, hoping he'll have
          something useful to say.
        </p>

        <p>
          Instead, he casually retrieves the Cornucopia
          and begins making his way toward the exit.
        </p>

        <p>
          "Oh, my dear. I would love to help, but someone
          has to return this little trinket."
        </p>

        <p>
          "MIDKNIGHT! YOU'RE JUST GOING TO LEAVE ME HERE?!"
        </p>

        <p>
          He waves goodbye with a grin. You'll deal with
          him later. Right now, you have a dragon to
          negotiate with... and apparently a new home.
        </p>

        <p>
          At least the Cornucopia is on its way back
          to Amberfall.
        </p>

        <h2>The End.</h2>

        <div className="dragon-achievement">
          <span>Achievement earned</span>
          <strong>Treasured</strong>
        </div>

        <button onClick={returnHome} className="dragon-return">
          Return Home
        </button>
      </div>
    </main>
  );
}
