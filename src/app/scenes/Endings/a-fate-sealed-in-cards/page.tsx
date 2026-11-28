"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("a-fate-sealed-in-cards");
    router.push("/");
  };

  return (
    <main className="ending-screen">
      <div className="ending-content">
        <p className="ending-label">Ending 02</p>

        <div className="ending-illustration">
            <img src="/EndingCards/FoolsGambitCard.png" alt="Midknight proudly displaying the Protagonist trapped inside a tarot card" />
        </div>

        <h1>A Fate Sealed in Cards</h1>

        <p>
          Midknight raises a hand, and a violet sigil appears
          beneath your feet.
        </p>

        <p>
          Before you can react, the world twists into a
          brilliant flash of purple light.
        </p>

        <p>
          When the dust settles, the adventurer is nowhere
          to be found.
        </p>

        <p>
          Instead, a beautifully illustrated Arcana card
          rests between Midknight's fingers. Its newest
          occupant appears rather displeased with her
          circumstances.
        </p>

        <p>
          "Well, isn't this a charming addition to my
          collection?"
        </p>

        <p>
          With a flick of his wrist, the wizard disappears.
        </p>

        <p>
          And just like that, the search for the Cornucopia
          comes to an abrupt end.
        </p>

        <h2>The End.</h2>

        <div className="ending-achievement">
          <span>Achievement earned</span>
          <strong>A Fate Sealed In Cards</strong>
        </div>

        <button onClick={returnHome} className="return-home">
          Return Home
        </button>
      </div>
    </main>
  );
}