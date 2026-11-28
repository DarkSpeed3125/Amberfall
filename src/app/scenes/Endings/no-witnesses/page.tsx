
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("no-witnesses");
    router.push("/");
  };

  return (
    <main className="no-witnesses-ending">
      <div className="no-witnesses-content">
        <p className="no-witnesses-label">Ending 07</p>

        <div className="no-witnesses-illustration">
          <img
            src="/EndingCards/NoWitnesses.png"
            alt="Midknight grinning mischievously as the protagonist realizes the consequences of his actions"
          />
        </div>

        <h1>No Witnesses</h1>

        <p>
          "Annihilight."
        </p>

        <p>
          A brilliant flash of light fills the tavern.
          When it fades, the bartender is simply... gone.
        </p>

        <p>
          You stare at the empty space behind the counter,
          slowly processing what just happened.
        </p>

        <p>
          "Midknight... what did you just do?"
        </p>

        <p>
          "I solved the problem. He was being rather difficult."
        </p>

        <p>
          Unfortunately, there is one small detail neither
          of you considered.
        </p>

        <p>
          The other patrons witnessed everything. Several
          are frozen in shock, while one has already begun
          backing toward the door.
        </p>

        <p>
          "There are witnesses!"
        </p>

        <p>
          Midknight pauses.
        </p>

        <p>
          "...Ah."
        </p>

        <p>
          His expression quickly changes as a familiar grin
          spreads across his face.
        </p>

        <p>
          "Well, that's rather inconvenient."
        </p>

        <p>
          A moment passes. Violet magic begins gathering
          around his fingertips.
        </p>

        <p>
          "No witnesses."
        </p>

        <p>
          You suddenly realize that asking the chaos-loving
          wizard to handle a simple conversation may have
          been the worst decision you've ever made.
        </p>

        <p>
          One brilliant flash later, the tavern falls silent.
          The bartender, the patrons, and even you are gone.
        </p>

        <p>
          Midknight dusts off his gloves, glances around
          the empty tavern, and gives a satisfied smile.
        </p>

        <p>
          "There. Much better."
        </p>

        <p>
          The search for the Cornucopia comes to an abrupt
          end. Though, to be fair, there isn't anyone left
          to continue it.
        </p>

        <h2>The End.</h2>

        <div className="no-witnesses-achievement">
          <span>Achievement earned</span>
          <strong>No Witnesses</strong>
        </div>

        <button
          onClick={returnHome}
          className="no-witnesses-return"
        >
          Return Home
        </button>
      </div>
    </main>
  );
}
