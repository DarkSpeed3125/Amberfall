"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("a-royal-inconvenience");
    router.push("/");
  };

  return (
    <main className="ending-screen">
      <div className="ending-content">
        <p className="ending-label">Ending 01</p>

        <h1>A Royal Inconvenience</h1>

        <p>
          The protagonist politely declines the King's invitation.
          The royal messenger accepts the response, bows, and
          departs.
        </p>

        <p>
          Perhaps there are other things to attend to.
          Other places to be. Other adventures waiting.
        </p>

        <p>
          Meanwhile, the annual feast approaches.
        </p>

        <p>
          The Cornucopia of Evermore is stolen. Panic spreads
          through Amberfall. The King calls for help, the guards
          search desperately, and the kingdom's most celebrated
          adventurer is nowhere to be found.
        </p>

        <p>
          Because, well...
        </p>

        <p>
          She wasn't invited to save the kingdom.
          She was invited to dinner.
        </p>

        <p>And she declined.</p>

        <h2>The End.</h2>

        <div className="ending-achievement">
          <span>Achievement earned</span>
          <strong>A Royal Inconvenience</strong>
        </div>

        <button onClick={returnHome} className="return-home">
          Return Home
        </button>
      </div>
    </main>
  );
}