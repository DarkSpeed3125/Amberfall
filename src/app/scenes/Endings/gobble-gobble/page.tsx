
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function GobbleGobbleEnding() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("gobble-gobble");
    router.push("/");
  };

  return (
    <main className="gobble-ending">
      <div className="gobble-ending-content">
        <img
          src="/EndingCards/GobbleGobble.png"
          alt="Gobble Gobble ending card"
          className="gobble-ending-card"
        />

        <p className="gobble-ending-label">A Most Unfortunate Transformation</p>

        <h1>Gobble Gobble</h1>

        <div className="gobble-ending-story">
          <p>
            And so, the would-be hero of Amberfall met a rather
            unexpected fate.
          </p>

          <p>
            After failing to defeat the Beast of Feast, the ancient
            creature's magic transformed her into a turkey. Her
            heroic journey had officially taken a turn for the poultry.
          </p>

          <p>
            Midknight, naturally, found the entire situation
            absolutely hilarious. He would be telling this story
            for years to come.
          </p>

          <p>
            The Cornucopia remained in the temple, the Beast of Feast
            remained free, and Amberfall's future was left hanging
            by a very questionable thread.
          </p>

          <p className="gobble-ending-final">
            At least Thanksgiving was going to be interesting.
          </p>
        </div>

        <div className="gobble-ending-the-end">The End</div>

        <div className="gobble-ending-achievement">
          <span className="gobble-achievement-icon">🏆</span>
          <div>
            <h3>Achievement Discovered</h3>
            <p>Gobble Gobble</p>
            <span>Become the Beast of Feast's favorite poultry.</span>
          </div>
        </div>

        <button
          className="gobble-ending-home"
          onClick={returnHome}
        >
          Return Home
        </button>
      </div>
    </main>
  );
}
