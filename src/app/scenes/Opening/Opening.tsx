"use client";

import { useRef, useState } from "react";
import "./Opening.css";
import Link from "next/link";
import { button, main } from "framer-motion/client";

export default function Opening() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [musicPlaying, setMusicPlaying] = useState(false);
    const [started, setStarted] = useState(false);

    const toggleMusic = async () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (musicPlaying) {
        audio.pause();
        setMusicPlaying(false);
        } else {
            try {
                await audio.play();
                setMusicPlaying(true);
            } catch(error) {
                console.error("Unable to play music:", error);
            }
        }
    };

    const handlePlay = () => {
        setStarted(true);
    };

    return(
        <main className="opening">
            <audio ref={audioRef} src="/Audios/Where Wonder Begins.mp3" loop />
            <button className="audio-toggle" onClick={toggleMusic} aria-label={musicPlaying ? "Mute music" : "Play music"}>
                {musicPlaying ? "♫" : "♪"}
            </button>

            <div className="opening-content">
                <div className="opening-title">
                    <span className="title-small">
                        The Last Harvest of
                    </span>
                    <h1>Amberfall</h1>
                    <div className="title-divider">
                        ✧ ───────── ✧
                    </div>
                </div>

                <div className="opening-actions">
                    <Link href="/scenes/Invitation" className="play-button">
                        <span>Play</span>
                    </Link>

                    <div className="secondary-actions">
                        <Link href="/achievements" className="secondary-button">
                            Achievements
                        </Link>

                        <button className="secondary-button reset-button" onClick={() => {const confirmed = window.confirm("Are you sure? This will erase all your adventure progress."); if(confirmed) {
                            localStorage.clear();
                            window.location.reload();
                        }}}>
                            Reset Journey
                        </button>
                    </div>
                </div>
            </div>

            <div className="opening-footer">
                A tale of magic, misfortune, and one missing feast.
            </div>
        </main>
    );
}