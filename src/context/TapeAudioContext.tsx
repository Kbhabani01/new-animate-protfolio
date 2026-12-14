import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { AUDIO_TRACKS } from '../data/portfolioData';
import type { AudioTrackInfo } from '../types';

interface TapeAudioContextType {
  currentTrack: AudioTrackInfo | null;
  isPlaying: boolean;
  isMuted: boolean;
  isRewinding: boolean;
  currentTime: number;
  duration: number;
  reelSpeed: number; // 0 = stopped, 1 = normal, 4 = rewinding
  isSynthesizedFallback: boolean;
  audioPromptDismissed: boolean;
  playTrack: (trackId: string) => void;
  togglePlayPause: () => void;
  pause: () => void;
  rewindToTop: () => void;
  toggleMute: () => void;
  dismissAudioPrompt: () => void;
  playMechanicalClick: () => void;
}

const TapeAudioContext = createContext<TapeAudioContextType | undefined>(undefined);

export const TapeAudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState<AudioTrackInfo | null>(AUDIO_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isRewinding, setIsRewinding] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(AUDIO_TRACKS[0]?.durationSeconds || 42);
  const [isSynthesizedFallback, setIsSynthesizedFallback] = useState<boolean>(false);
  const [audioPromptDismissed, setAudioPromptDismissed] = useState<boolean>(false);

  // Audio elements & Web Audio API synthesis refs
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<number | null>(null);
  const synthNodesRef = useRef<{ osc?: OscillatorNode; gain?: GainNode; noise?: AudioNode }[]>([]);

  // Init AudioContext on user interaction
  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioContextRef.current = new AudioCtx();
      }
    }
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
    return audioContextRef.current;
  }, []);

  // Web Audio Mechanical Solenoid Click (for tactile cassette button presses)
  const playMechanicalClick = useCallback(() => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Sharp click transient
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.04);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, ctx.currentTime);

      gain.gain.setValueAtTime(0.35, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);

      // Secondary plastic tap
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'square';
      osc2.frequency.setValueAtTime(800, ctx.currentTime + 0.01);
      gain2.gain.setValueAtTime(0.1, ctx.currentTime + 0.01);
      gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(ctx.currentTime + 0.01);
      osc2.stop(ctx.currentTime + 0.05);
    } catch {
      // Audio context might not be allowed before first user gesture
    }
  }, [getAudioContext, isMuted]);

  // Web Audio Mechanical Rewind SFX (rising pitch whoosh and tape squeal)
  const playRewindSFX = useCallback(() => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(120, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(950, ctx.currentTime + 0.9);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 1.2);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(600, ctx.currentTime);
      filter.Q.setValueAtTime(3, ctx.currentTime);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 0.7);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.25);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 1.3);
    } catch {
      // audio error handling
    }
  }, [getAudioContext, isMuted]);

  // Web Audio Tape Reel Motor Hum & Synthetic Ambient Chord (fallback)
  const startSyntheticAudio = useCallback((_trackTitle?: string) => {
    const ctx = getAudioContext();
    if (!ctx) return;

    // Clean up previous synth
    synthNodesRef.current.forEach(node => {
      try {
        node.osc?.stop();
        node.osc?.disconnect();
        node.gain?.disconnect();
      } catch {
        // ignore
      }
    });
    synthNodesRef.current = [];

    // Subtle 55Hz tape motor hum with flutter
    const motorOsc = ctx.createOscillator();
    const motorGain = ctx.createGain();
    const motorFilter = ctx.createBiquadFilter();

    motorOsc.type = 'triangle';
    motorOsc.frequency.setValueAtTime(55, ctx.currentTime);
    motorFilter.type = 'lowpass';
    motorFilter.frequency.setValueAtTime(160, ctx.currentTime);

    motorGain.gain.setValueAtTime(0.05, ctx.currentTime);

    motorOsc.connect(motorFilter);
    motorFilter.connect(motorGain);
    motorGain.connect(ctx.destination);
    motorOsc.start();
    synthNodesRef.current.push({ osc: motorOsc, gain: motorGain });

    // Warm chord notes (analog Rhodes tone) based on track
    const chordFrequencies = [220, 277.18, 329.63, 440]; // A major / warmth
    chordFrequencies.forEach((freq, idx) => {
      const noteOsc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      noteOsc.type = 'sine';
      noteOsc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Gentle tremolo/flutter
      noteGain.gain.setValueAtTime(0.025 / (idx + 1), ctx.currentTime);

      noteOsc.connect(noteGain);
      noteGain.connect(ctx.destination);
      noteOsc.start();
      synthNodesRef.current.push({ osc: noteOsc, gain: noteGain });
    });

    setIsSynthesizedFallback(true);
  }, [getAudioContext]);

  const stopSyntheticAudio = useCallback(() => {
    synthNodesRef.current.forEach(node => {
      try {
        node.osc?.stop();
        node.osc?.disconnect();
        node.gain?.disconnect();
      } catch {
        // ignore
      }
    });
    synthNodesRef.current = [];
    if (synthIntervalRef.current) {
      window.clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
  }, []);

  // Timer interval for synthetic or real audio playback
  useEffect(() => {
    let interval: number | null = null;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            stopSyntheticAudio();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, duration, stopSyntheticAudio]);

  // Handle Play / Pause logic
  const togglePlayPause = useCallback(() => {
    playMechanicalClick();
    if (isPlaying) {
      setIsPlaying(false);
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopSyntheticAudio();
    } else {
      setIsPlaying(true);
      const track = currentTrack || AUDIO_TRACKS[0];
      
      // Try HTML5 Audio element first
      if (!audioRef.current) {
        audioRef.current = new Audio(track.src);
      } else {
        audioRef.current.src = track.src;
      }

      audioRef.current.muted = isMuted;

      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsSynthesizedFallback(false);
          })
          .catch(() => {
            // Audio file not found or browser blocked; fallback gracefully to synthetic Web Audio!
            startSyntheticAudio(track.title);
          });
      }
    }
  }, [isPlaying, currentTrack, isMuted, playMechanicalClick, startSyntheticAudio, stopSyntheticAudio]);

  // Play a specific track (e.g. from "Insert Tape" button)
  const playTrack = useCallback((trackId: string) => {
    playMechanicalClick();
    const track = AUDIO_TRACKS.find(t => t.id === trackId) || AUDIO_TRACKS[0];
    setCurrentTrack(track);
    setCurrentTime(0);
    setDuration(track.durationSeconds);
    setIsPlaying(true);

    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSyntheticAudio();

    audioRef.current = new Audio(track.src);
    audioRef.current.muted = isMuted;
    
    audioRef.current.play()
      .then(() => {
        setIsSynthesizedFallback(false);
      })
      .catch(() => {
        startSyntheticAudio(track.title);
      });
  }, [isMuted, playMechanicalClick, startSyntheticAudio, stopSyntheticAudio]);

  const pause = useCallback(() => {
    playMechanicalClick();
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSyntheticAudio();
  }, [playMechanicalClick, stopSyntheticAudio]);

  // Rewind to top mechanics
  const rewindToTop = useCallback(() => {
    playRewindSFX();
    playMechanicalClick();
    setIsRewinding(true);
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSyntheticAudio();

    // Smooth scroll page to #top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Rapidly rewind current time back to 0
    const rewindTimer = setInterval(() => {
      setCurrentTime(prev => {
        if (prev <= 1) {
          clearInterval(rewindTimer);
          setIsRewinding(false);
          return 0;
        }
        return Math.max(0, prev - 4);
      });
    }, 50);

    setTimeout(() => {
      setIsRewinding(false);
      setCurrentTime(0);
    }, 1200);
  }, [playMechanicalClick, playRewindSFX, stopSyntheticAudio]);

  // Mute toggle
  const toggleMute = useCallback(() => {
    playMechanicalClick();
    setIsMuted(prev => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      if (next) {
        stopSyntheticAudio();
      } else if (isPlaying && isSynthesizedFallback && currentTrack) {
        startSyntheticAudio(currentTrack.title);
      }
      return next;
    });
  }, [isPlaying, isSynthesizedFallback, currentTrack, playMechanicalClick, startSyntheticAudio, stopSyntheticAudio]);

  const dismissAudioPrompt = useCallback(() => {
    playMechanicalClick();
    setAudioPromptDismissed(true);
  }, [playMechanicalClick]);

  // Reel speed calculation
  const reelSpeed = isRewinding ? 5 : isPlaying ? 1 : 0;

  return (
    <TapeAudioContext.Provider
      value={{
        currentTrack,
        isPlaying,
        isMuted,
        isRewinding,
        currentTime,
        duration,
        reelSpeed,
        isSynthesizedFallback,
        audioPromptDismissed,
        playTrack,
        togglePlayPause,
        pause,
        rewindToTop,
        toggleMute,
        dismissAudioPrompt,
        playMechanicalClick,
      }}
    >
      {children}
    </TapeAudioContext.Provider>
  );
};

// The hook intentionally lives beside its provider to keep the audio API private to this context.
// oxlint-disable-next-line react/only-export-components
export const useTapeAudio = () => {
  const context = useContext(TapeAudioContext);
  if (!context) {
    throw new Error('useTapeAudio must be used within a TapeAudioProvider');
  }
  return context;
};
