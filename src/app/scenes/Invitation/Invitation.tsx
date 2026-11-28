"use client";

import { useState } from "react";
import "./Invitation.css";
import { useRouter } from "next/navigation";

export default function Invitation() {
  const [letterOpened, setLetterOpened] = useState(false);
    const router = useRouter();

  return (
    <main className="invitation">

      {!letterOpened ? (
        <div className="envelope-container">

          <p className="invitation-prompt">
            A royal invitation awaits...
          </p>

          <button
            className="envelope"
            onClick={() => setLetterOpened(true)}
            aria-label="Open the royal invitation"
          >
            <div className="envelope-flap" />

            <div className="envelope-seal">
              ✦
            </div>
          </button>

          <p className="envelope-hint">
            Click to open
          </p>

        </div>
      ) : (
        <div className="letter-container">

          <div className="letter">

            <p className="letter-heading">
              By Royal Decree of His Majesty
            </p>

            <h1>A Royal Invitation</h1>

            <p>To our esteemed adventurer,</p>

            <p>
              As the golden leaves descend and the season
              of harvest draws near, the Kingdom of Amberfall
              prepares for its annual Thanksgiving Feast.
            </p>

            <p>
              Your courage, your wisdom, and your many deeds
              have not gone unnoticed. Through your adventures
              and unwavering spirit, you have brought hope to
              places that needed it most.
            </p>

            <p>
              And so, it would be a great honor to welcome
              you as our guest.
            </p>

            <p>
              You have more than earned your place at our table.
            </p>

            <p className="letter-signature">
              With deepest gratitude,
              <br />
              His Majesty, King of Amberfall
            </p>

          </div>

          <div className="invitation-choices">
            <button className="choice-button accept-choice" onClick={() => router.push("/scenes/chapter-one")}>
                <span className="choice-title">Accept the Invitation</span>
                <span className="choice-description">Accept the invite, and attend the feast.</span>
            </button>

            <button className="choice-button decline-choice" onClick={() => { router.push("/scenes/Endings/a-royal-inconvenience");}}>
                <span className="choice-title">Politely Decline</span>
                <span className="choice-description">You have better things to do.</span>
            </button>
          </div>

        </div>
      )}

    </main>
  );
}