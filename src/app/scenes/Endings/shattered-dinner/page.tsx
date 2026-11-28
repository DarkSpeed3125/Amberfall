
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("shattered-dinner");
    router.push("/");
  };

  return (
    <main className="shattered-ending">
      <div className="shattered-content">
        <p className="shattered-label">Ending 07</p>

        <div className="shattered-illustration">
          <img
            src="/EndingCards/ShatteredDinner.png"
            alt="The protagonist and Midknight witnessing the destruction of the Cornucopia"
          />
        </div>

        <h1>Shattered Dinner</h1>

        <p>
          Well... that was absolutely dreadful.
        </p>

        <p>
          Your performance in the Grand Sprout-Off has been
          nothing short of disastrous. The gnomes have watched
          in disbelief as shot after shot goes horribly wrong.
        </p>

        <p>
          "Have you NEVER touched a golf club before?!" one
          of the gnomes exclaims.
        </p>

        <p>
          Determined to salvage what little dignity remains,
          you prepare for your final shot.
        </p>

        <p>
          Unfortunately, you swing with far too much force.
          The enchanted golden acorn flies wildly through
          the air, completely missing the course.
        </p>

        <p>
          "Oh. That's... not where it's supposed to go,"
          Midknight remarks.
        </p>

        <p>
          Before anyone can react, the acorn strikes the
          Cornucopia of Evermore.
        </p>

        <p>
          A terrible crack echoes throughout the Sacred Garden.
          Fractures spread across the ancient relic before it
          shatters into countless pieces.
        </p>

        <p>
          The goblins stare in horror. The gnomes fall silent.
          Even Midknight seems to have run out of things to say.
        </p>

        <p>
          You can only stand there, looking at the remains
          of the kingdom's most treasured artifact.
        </p>

        <p>
          Well... at least nobody can steal it anymore.
        </p>

        <h2>The End.</h2>

        <div className="shattered-achievement">
          <span>Achievement earned</span>
          <strong>Shattered Dinner</strong>
        </div>

        <button onClick={returnHome} className="shattered-return">
          Return Home
        </button>
      </div>
    </main>
  );
}
