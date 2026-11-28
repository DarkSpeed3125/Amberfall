
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function CatastrophicMistakeEnding() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("a-catastrophic-mistake");
    router.push("/");
  };

  return (
    <main className="catastrophic-ending">
      <div className="catastrophic-content">
        <p className="catastrophic-label">Chapter Four Ending</p>

        <div className="catastrophic-illustration">
          <img
            src="/EndingCards/CatastrophicMistake.png"
            alt="The protagonist desperately reaching for the falling Cornucopia as an angry cat-form Midknight tumbles through the air"
          />
        </div>

        <h1>A Catastrophic Mistake</h1>

        <div className="catastrophic-story">
          <p>
            The plan had seemed brilliant at the time.
          </p>

          <p>
            A simple throw. A direct hit. What could possibly
            go wrong?
          </p>

          <p>
            As it turns out, quite a lot.
          </p>

          <p>
            Midknight collided with the thief, sending both
            tumbling over the mountain's edge. The Cornucopia
            followed close behind, disappearing into the
            endless valley below.
          </p>

          <p>
            A few moments later, a familiar little black cat
            floated back into view, his tiny wizard hat still
            somehow in place.
          </p>

          <p>
            He was furious. Understandably so.
          </p>

          <p>
            You apologized, then cautiously asked about the
            Cornucopia.
          </p>

          <p>
            Midknight went silent.
          </p>

          <p>
            He had forgotten about it.
          </p>

          <p>
            ...Me-ow.
          </p>
        </div>

        <h2>The End.</h2>

        <div className="catastrophic-achievement">
          <span>Achievement Earned</span>
          <strong>A Catastrophic Mistake</strong>
          <p>
            Perhaps throwing your companion wasn't the best idea.
          </p>
        </div>

        <button
          onClick={returnHome}
          className="catastrophic-return"
        >
          Return Home
        </button>
      </div>
    </main>
  );
}
