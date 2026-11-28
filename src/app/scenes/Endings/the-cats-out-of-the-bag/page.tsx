"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("the-cats-out-of-the-bag");
    router.push("/");
  };

  return (
    <main className="ending-screen">
      <div className="ending-content">
        <p className="ending-label">Ending 03</p>

        <div className="ending-illustration">
            <img src="/EndingCards/CatOutTheBagCard.png" alt="Midknight restoring the Cornucopia before magically disappearing" />
        </div>

        <h1>The Cat's Out of the Bag</h1>

        <p>
          Midknight gives you an unusually thoughtful look.
        </p>

        <p>
          "Well... You're pretty charming... I quite like
          you. Fine. I'll do you a favor. Don't get used to
          it. And quit staring at me like that."
        </p>

        <p>
          He snaps his fingers.
        </p>

        <p>
          A brilliant violet explosion fills the chamber.
          For a moment, everything disappears behind a
          cloud of magical light.
        </p>

        <p>
          When the light fades, the Cornucopia of Evermore
          has been returned. The kingdom is saved, the feast
          is restored, and Midknight is nowhere to be found.
        </p>

        <p>
          Well... that was convenient.
        </p>

        <h2>The End.</h2>

        <div className="ending-message">
          <span>A little note from Midknight</span>

          <p>
            "P.S. You'd better enjoy this day. I went through
            quite the effort to fix it. Well... in my book,
            anyway."
          </p>

          <strong>— Midknight ♠</strong>
        </div>

        <div className="ending-achievement">
          <span>Achievement earned</span>
          <strong>The Cat's Out of the Bag</strong>
        </div>

        <button onClick={returnHome} className="return-home">
          Return Home
        </button>
      </div>
    </main>
  );
}