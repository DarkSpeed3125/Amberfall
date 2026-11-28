
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function MoonlitDisasterEnding() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("a-moonlit-disaster");
    router.push("/");
  };

  return (
    <main className="moonlit-ending">
      <div className="moonlit-content">
        <p className="moonlit-label">Chapter Four — Goblin Den</p>

        <div className="moonlit-illustration">
          <img
            src="/EndingCards/MoonlitDisaster.png"
            alt="Midknight triumphantly admires the moon he dropped on the goblin den, while the protagonist worries about the buried Cornucopia."
          />
        </div>

        <h1>A Moonlit Disaster</h1>

        <p>
          Midknight had an idea. Unfortunately, nobody thought to ask
          whether it was a good one.
        </p>

        <p>
          With a flourish of violet magic, he summoned the moon itself
          above the goblin den. And then, with all the grace of a
          falling celestial body, he brought it crashing down.
        </p>

        <p>
          The goblin settlement was flattened. Its inhabitants were
          buried beneath the rubble, and the Cornucopia of Evermore
          disappeared somewhere beneath an enormous lunar crater.
        </p>

        <p>
          Midknight stood proudly before his handiwork, admiring the
          magnificent moon-shaped crater as though he had just
          accomplished something truly heroic.
        </p>

        <p>
          The protagonist, meanwhile, could only stare in disbelief.
          The Cornucopia was gone. The goblins were gone. And Amberfall
          was still waiting for its harvest.
        </p>

        <p className="moonlit-final-line">
          "One small step for Midknight. One giant leap back for
          Amberfall."
        </p>

        <h2>The End.</h2>

        <div className="moonlit-achievement">
          <span>Achievement Unlocked</span>
          <strong>A Moonlit Disaster</strong>
          <p>Some ideas should remain ideas.</p>
        </div>

        <button
          className="moonlit-return"
          onClick={returnHome}
        >
          Return Home
        </button>
      </div>
    </main>
  );
}
