
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("cat-attack");
    router.push("/");
  };

  return (
    <main className="cat-ending">
      <div className="cat-content">
        <p className="cat-label">Ending 09</p>

        <div className="cat-illustration">
          <img
            src="/EndingCards/CatAttack.png"
            alt="A giant spectral cat attacking the Sacred Garden while the protagonist, Midknight, and garden gnomes panic"
          />
        </div>

        <h1>Cat Attack</h1>

        <p>
          Perhaps asking Midknight for help wasn't your
          brightest idea.
        </p>

        <p>
          With a mischievous grin, Midknight raises his hand
          and summons a gigantic circle of violet magic
          beneath the garden.
        </p>

        <p>
          The ground begins to tremble. Flowers scatter.
          The gnomes look on in confusion as something
          enormous begins to emerge.
        </p>

        <p>
          And then... a giant spectral black cat appears.
        </p>

        <p>
          "MIDKNIGHT?! YOU SUMMONED A GIANT CAT?!"
          you shout.
        </p>

        <p>
          "Indeed! Magnificent, isn't it?" he replies,
          looking rather pleased with himself.
        </p>

        <p>
          Unfortunately, the creature doesn't seem to
          understand the concept of allies and enemies.
          It immediately begins attacking anything that moves.
        </p>

        <p>
          The gnomes scatter. The goblins run for their lives.
          Flowerpots fly through the air, hedges are flattened,
          and the once peaceful Sacred Garden descends into chaos.
        </p>

        <p>
          "YOU CAN'T CONTROL IT?!" you scream.
        </p>

        <p>
          "I can control it! Mostly!" Midknight replies,
          looking considerably less confident than before.
        </p>

        <p>
          You stare at the enormous magical feline as it
          prepares to launch another attack.
        </p>

        <p>
          The Cornucopia remains on the altar, forgotten
          amid the destruction. At this point, recovering
          the relic is the least of everyone's concerns.
        </p>

        <p>
          Perhaps next time, you'll think twice before
          trusting Midknight with a magical summoning.
        </p>

        <h2>The End.</h2>

        <div className="cat-achievement">
          <span>Achievement earned</span>
          <strong>Cat Attack</strong>
        </div>

        <button onClick={returnHome} className="cat-return">
          Return Home
        </button>
      </div>
    </main>
  );
}
