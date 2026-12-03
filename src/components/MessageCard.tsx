"use client";

import { useRef, useState } from "react";
import { AudioLines, Pause, Play } from "lucide-react";
import type { StudentMessage } from "@/data/messages";
import styles from "./MessageCard.module.css";

type Props = {
  message: StudentMessage;
  index: number;
};

/** A single class message, with an optional locally hosted voice note. */
export default function MessageCard({ message, index }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play();
    } else {
      audio.pause();
    }
  };

  const seek = (value: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = (value / 100) * audio.duration;
    setProgress(value);
  };

  return (
    <article className={styles.card}>
      <header className={styles.head}>
        <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
        <div className={styles.identity}>
          <h3 className={styles.name}>{message.name}</h3>
          {message.note ? <p className={styles.note}>{message.note}</p> : null}
        </div>
        {message.audioSrc ? (
          <span className={styles.badge} title="Voice note">
            <AudioLines size={16} strokeWidth={1.6} aria-hidden="true" />
          </span>
        ) : null}
      </header>

      <p className={styles.message}>{message.message}</p>

      {message.audioSrc ? (
        <div className={styles.player}>
          <button
            type="button"
            className={styles.playButton}
            onClick={togglePlay}
            aria-label={
              playing
                ? `Pause ${message.name}'s voice note`
                : `Play ${message.name}'s voice note`
            }
          >
            {playing ? (
              <Pause size={14} strokeWidth={1.8} fill="currentColor" aria-hidden="true" />
            ) : (
              <Play size={14} strokeWidth={1.8} fill="currentColor" aria-hidden="true" />
            )}
          </button>
          <input
            className={styles.track}
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={progress}
            onChange={(event) => seek(Number(event.target.value))}
            aria-label={`${message.name} voice note progress`}
          />
          <span className={styles.duration}>{message.audioDuration}</span>
          <audio
            ref={audioRef}
            src={message.audioSrc}
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              setPlaying(false);
              setProgress(0);
            }}
            onTimeUpdate={(event) => {
              const audio = event.currentTarget;
              if (Number.isFinite(audio.duration) && audio.duration > 0) {
                setProgress((audio.currentTime / audio.duration) * 100);
              }
            }}
          />
        </div>
      ) : null}
    </article>
  );
}
