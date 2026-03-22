'use client';

import { useEffect, useRef, useState } from 'react';

interface AudioPlayerProps {
  audioUrl: string | null;
  onTimeUpdate?: (timeMs: number) => void;
  onGenerateAudio?: () => void;
  generating?: boolean;
}

export function AudioPlayer({ audioUrl, onTimeUpdate, onGenerateAudio, generating }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);

  useEffect(() => {
    if (!audioUrl) return;

    const audio = new Audio(audioUrl);
    audioRef.current = audio;

    audio.addEventListener('loadedmetadata', () => setDuration(audio.duration));
    audio.addEventListener('timeupdate', () => {
      setCurrentTime(audio.currentTime);
      onTimeUpdate?.(audio.currentTime * 1000);
    });
    audio.addEventListener('ended', () => setIsPlaying(false));

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, [audioUrl, onTimeUpdate]);

  function togglePlay() {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  }

  function handleSeek(e: React.ChangeEvent<HTMLInputElement>) {
    if (!audioRef.current) return;
    const time = Number(e.target.value);
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  }

  function cycleSpeed() {
    const speeds = [0.8, 1, 1.2];
    const nextIndex = (speeds.indexOf(playbackRate) + 1) % speeds.length;
    const newRate = speeds[nextIndex];
    setPlaybackRate(newRate);
    if (audioRef.current) audioRef.current.playbackRate = newRate;
  }

  function formatTime(seconds: number) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  if (!audioUrl) {
    return (
      <div className="flex items-center justify-center gap-3 p-4">
        <button
          onClick={onGenerateAudio}
          disabled={generating}
          className="rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 px-5 text-sm transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {generating ? (
            <>
              <span className="animate-spin">🔄</span> Generating Audio...
            </>
          ) : (
            <>🔊 Read Story Aloud</>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 p-4">
      <button
        onClick={togglePlay}
        className="w-11 h-11 rounded-full bg-primary hover:bg-primary-dark text-white flex items-center justify-center transition-colors shrink-0"
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? '⏸' : '▶️'}
      </button>

      <div className="flex-1 space-y-1">
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          className="w-full h-1.5 rounded-full appearance-none bg-surface-light cursor-pointer accent-primary"
        />
        <div className="flex justify-between text-xs text-muted">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <button
        onClick={cycleSpeed}
        className="text-xs font-bold text-muted hover:text-foreground bg-surface-light rounded-lg px-2 py-1 min-w-[40px] transition-colors"
      >
        {playbackRate}x
      </button>
    </div>
  );
}
