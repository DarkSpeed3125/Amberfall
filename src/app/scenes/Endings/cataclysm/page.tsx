
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function CataclysmEnding() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("cataclysm");
    router.push("/");
  };

  return (
    <main className="cataclysm-ending">
      <div className="cataclysm-content">
        <p className="cataclysm-label">Chapter Four — The Ruins</p>

        <div className="cataclysm-illustration">
          <img
            src="/EndingCards/Cataclysm.png"
            alt="The protagonist and Midknight panic as a massive violet magical explosion consumes the ruins."
          />
        </div>

        <h1>Cataclysm</h1>

        <p>
          It was supposed to be a flawless trap. A masterpiece of
          illusion, misdirection, and magical precision.
        </p>

        <p>
          Unfortunately, Midknight had neglected one rather
          important detail: how much magic he had poured into
          every single enchantment.
        </p>

        <p>
          As the thieves entered the ruins, the Arcana cards began
          flickering uncontrollably. One enchantment fed into
          another, the illusion shattered, and the entire magical
          formation collapsed.
        </p>

        <p>
          What followed was a spectacular explosion of violet
          energy. The ancient courtyard was consumed in a brilliant
          flash, leaving little more than rubble and a rather
          unfortunate silence.
        </p>

        <p>
          The Cornucopia was lost. The thieves were lost. And the
          protagonist was left wondering why she ever trusted
          Midknight's ideas.
        </p>

        <p className="cataclysm-final-line">
          "Midknight... remind me never to let you set another trap."
        </p>

        <h2>The End.</h2>

        <div className="cataclysm-achievement">
          <span>Achievement Unlocked</span>
          <strong>Cataclysm</strong>
          <p>Perhaps a little less magic next time?</p>
        </div>

        <button className="cataclysm-return" onClick={returnHome}>
          Return Home
        </button>
      </div>
    </main>
  );
}
