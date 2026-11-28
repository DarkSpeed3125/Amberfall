
"use client";

import { useRouter } from "next/navigation";
import { unlockAchievement } from "@/Components/utils/achievements";
import "./Ending.css";

export default function Ending() {
  const router = useRouter();

  const returnHome = () => {
    unlockAchievement("fall-goddess");
    router.push("/");
  };

  return (
    <main className="goddess-ending">
      <div className="goddess-content">
        <p className="goddess-label">Ending 08</p>

        <div className="goddess-illustration">
          <img
            src="/EndingCards/FallGoddess.png"
            alt="The protagonist crowned as the Fall Goddess by the garden gnomes, with Midknight beside her"
          />
        </div>

        <h1>The Fall Goddess</h1>

        <p>
          Incredible. Simply incredible.
        </p>

        <p>
          Your performance in the Grand Sprout-Off was nothing
          short of legendary. Every shot, every obstacle,
          every movement was executed with absolute perfection.
        </p>

        <p>
          The golden acorn sails through the course as though
          guided by fate itself, landing perfectly in the
          Golden Flowerpot.
        </p>

        <p>
          The garden gnomes fall silent.
        </p>

        <p>
          "Impossible! We've never seen anyone play like that!"
          one of them exclaims.
        </p>

        <p>
          Before you can even celebrate, the gnomes gather
          around you, cheering and chanting. One approaches
          with an ornate crown decorated with leaves, flowers,
          and golden acorns.
        </p>

        <p>
          "FROM THIS DAY FORWARD, WE SHALL KNOW YOU AS
          THE FALL GODDESS!"
        </p>

        <p>
          You glance at Midknight, hoping for some explanation.
          Instead, he's practically laughing.
        </p>

        <p>
          "My, my. You've gone from saving a kingdom to becoming
          the goddess of an entire garden. How marvelous!"
        </p>

        <p>
          The gnomes return the Cornucopia of Evermore to you
          and bow before their newly appointed goddess.
        </p>

        <p>
          Unfortunately, they have no intention of letting
          their champion leave. It seems you've acquired
          a rather unexpected responsibility.
        </p>

        <p>
          The kingdom will have to manage without you for now.
          You have a garden to rule.
        </p>

        <h2>The End.</h2>

        <div className="goddess-achievement">
          <span>Achievement earned</span>
          <strong>The Fall Goddess</strong>
        </div>

        <button onClick={returnHome} className="goddess-return">
          Return Home
        </button>
      </div>
    </main>
  );
}
