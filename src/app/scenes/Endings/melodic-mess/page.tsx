
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("melodic-mess");
    router.push("/");
  };

  return (
    <main className="dragon-ending">
      <div className="dragon-content">
        <p className="dragon-label">A Performance to Remember</p>

        <div className="dragon-illustration">
          <img
            src="/EndingCards/MelodicMess.png"
            alt="Midknight arguing about his music while a dragon burns the kingdom in the background"
          />
        </div>

        <h1>Melodic Mess</h1>

        <p>
          Well... that was certainly a performance.
        </p>

        <p>
          Midknight confidently produces an enchanted lyre.
          Apparently, he believes that a little music is
          exactly what this situation needs.
        </p>

        <p>
          You watch as he begins playing.
        </p>

        <p>
          The first note is questionable. The second is
          considerably worse. By the third, you're beginning
          to wonder whether the instrument is cursed.
        </p>

        <p>
          The dragon, meanwhile, looks absolutely horrified.
        </p>

        <p>
          "STOP! I WILL NOT ENDURE ANOTHER MOMENT OF THAT
          HORRIBLE NOISE!"
        </p>

        <p>
          Rather than calming down, the dragon storms out
          of its lair, determined to find the source of
          the dreadful music and destroy it.
        </p>

        <p>
          Unfortunately, its destination is Amberfall.
        </p>

        <p>
          You stare after the departing dragon, slowly
          realizing that an entire kingdom may soon pay
          the price for Midknight's musical talents.
        </p>

        <p>
          "MIDKNIGHT! THE DRAGON IS GOING TO DESTROY
          THE KINGDOM!"
        </p>

        <p>
          Midknight looks down at his lyre, visibly
          disappointed.
        </p>

        <p>
          "Well... everybody's a critic."
        </p>

        <p>
          Somehow, the impending destruction of Amberfall
          isn't even the thing bothering him most.
        </p>

        <p>
          You can only wonder what the king will say
          when he finds out how this happened.
        </p>

        <h2>The End.</h2>

        <div className="dragon-achievement">
          <span>Achievement earned</span>
          <strong>Melodic Mess</strong>
        </div>

        <button onClick={returnHome} className="dragon-return">
          Return Home
        </button>
      </div>
    </main>
  );
}
