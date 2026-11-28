
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function RunawayEnding() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("runaway");
    router.push("/");
  };

  return (
    <main className="runaway-ending">
      <div className="runaway-content">
        <p className="runaway-label">Chapter Four — The Ruins</p>

        <div className="runaway-illustration">
          <img
            src="/EndingCards/Runaway.png"
            alt="The protagonist reaches toward fleeing thieves while Midknight facepalms."
          />
        </div>

        <h1>Runaway</h1>

        <p>
          For a moment, everything seemed salvageable. The trap
          was unstable, but Midknight was doing his best to hold
          the illusion together.
        </p>

        <p>
          Unfortunately, one of the thieves noticed the strange
          distortions and immediately sounded the alarm.
        </p>

        <p>
          Before either adventurer could react, the entire group
          scattered. They disappeared between the ancient pillars
          and vanished into the surrounding forest.
        </p>

        <p>
          The protagonist could only watch as their chance
          disappeared along with them. The Cornucopia was still
          in the thieves' possession, and the trap had caught
          absolutely nobody.
        </p>

        <p>
          Midknight, meanwhile, seemed mildly inconvenienced
          rather than particularly concerned.
        </p>

        <p className="runaway-final-line">
          "We tried. We failed. And now there's no dinner for anyone."
        </p>

        <h2>The End.</h2>

        <div className="runaway-achievement">
          <span>Achievement Unlocked</span>
          <strong>Runaway</strong>
          <p>They were faster than expected. Much faster.</p>
        </div>

        <button className="runaway-return" onClick={returnHome}>
          Return Home
        </button>
      </div>
    </main>
  );
}
