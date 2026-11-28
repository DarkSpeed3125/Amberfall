
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("a-fall-from-grace");
    router.push("/");
  };

  return (
    <main className="fall-ending">
      <div className="fall-content">
        <p className="fall-label">Ending 04</p>

        <div className="fall-illustration">
          <img
            src="/EndingCards/FallFromGrace.png"
            alt="The protagonist, Midknight, and the Goblin Prince falling into a dark pit"
          />
        </div>

        <h1>A Fall from Grace</h1>

        <p>
          You raise your weapon, determined to put an end
          to this ridiculous encounter.
        </p>

        <p>
          Unfortunately, your swing misses.
        </p>

        <p>
          Not by a little. Not even by a respectable amount.
          The goblins burst into laughter as your weapon
          sails harmlessly through the air.
        </p>

        <p>
          "Oh, that was magnificent!" Midknight exclaims,
          barely able to contain his amusement.
        </p>

        <p>
          Embarrassed and frustrated, you bring your weapon
          down with all your might.
        </p>

        <p>
          The ground beneath you suddenly cracks.
        </p>

        <p>
          Before anyone can react, the earth gives way.
          You, Midknight, and the Goblin Prince disappear
          into the darkness below.
        </p>

        <p>
          As you tumble into the abyss, you catch one last
          glimpse of the goblins staring down in disbelief.
        </p>

        <p>
          Somewhere in the darkness, Midknight lets out
          a rather unexpected laugh.
        </p>

        <p>
          "Well... I suppose that could have gone better."
        </p>

        <p>
          The search for the Cornucopia comes to an abrupt
          end, buried beneath the forest floor.
        </p>

        <h2>The End.</h2>

        <div className="fall-achievement">
          <span>Achievement earned</span>
          <strong>A Fall from Grace</strong>
        </div>

        <button onClick={returnHome} className="fall-return">
          Return Home
        </button>
      </div>
    </main>
  );
}
