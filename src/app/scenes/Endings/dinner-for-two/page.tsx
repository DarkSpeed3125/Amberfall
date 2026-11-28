
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function DinnerForTwoEnding() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("dinner-for-two");
    router.push("/");
  };

  return (
    <main className="dinner-ending">
      <div className="dinner-ending-content">
        <img
          src="/EndingCards/DinnerForTwo.png"
          alt="Dinner for Two ending card"
          className="dinner-ending-card"
        />

        <p className="dinner-ending-label">A Feast to Remember</p>

        <h1>Dinner for Two</h1>

        <div className="dinner-ending-story">
          <p>
            Somewhere in Amberfall, an ancient Beast of Feast was
            laying waste to the kingdom.
          </p>

          <p>
            Cast into the kingdom by Midknight's questionable
            spellcasting, the creature was free to unleash its
            fury upon everything in sight.
          </p>

          <p>
            But at the temple, two unlikely companions had
            discovered something far more important.
          </p>

          <p>
            Dinner.
          </p>

          <p>
            With the Cornucopia safely in their possession,
            the protagonist and Midknight prepared themselves
            a magnificent feast. Roasted turkey, fresh fruit,
            pastries, and enough food to feed an entire kingdom.
          </p>

          <p>
            Every now and then, distant explosions could be heard.
            The occasional roar echoed across the land.
            Neither seemed particularly concerned.
          </p>

          <p>
            Midknight raised his goblet.
          </p>

          <p className="dinner-ending-quote">
            "To a successful adventure!"
          </p>

          <p>
            The protagonist raised hers in return.
          </p>

          <p className="dinner-ending-quote">
            "And to a very successful dinner."
          </p>

          <p>
            And so, while Amberfall descended into chaos,
            the two enjoyed a meal fit for royalty.
          </p>

          <p className="dinner-ending-final">
            After all, what could possibly go wrong?
          </p>
        </div>

        <div className="dinner-ending-the-end">The End</div>

        <div className="dinner-ending-achievement">
          <span className="dinner-achievement-icon">🏆</span>
          <div>
            <h3>Achievement Discovered</h3>
            <p>Dinner for Two</p>
            <span>Enjoy a peaceful meal while the kingdom burns.</span>
          </div>
        </div>

        <button
          className="dinner-ending-home"
          onClick={returnHome}
        >
          Return Home
        </button>
      </div>
    </main>
  );
}
