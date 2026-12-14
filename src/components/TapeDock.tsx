import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTapeAudio } from '../hooks/useTapeAudio';
import { SPRING } from '../lib/motion';

export const TapeDock: React.FC = () => {
  const [heroCleared, setHeroCleared] = useState(false);
  const {
    currentTrack,
    isPlaying,
    isMuted,
    isRewinding,
    currentTime,
    togglePlayPause,
    rewindToTop,
    toggleMute,
  } = useTapeAudio();

  useEffect(() => {
    const update = () => {
      const story = document.querySelector<HTMLElement>('#story');
      const storyStart = story ? story.offsetTop : window.innerHeight;
      setHeroCleared(window.scrollY > storyStart - window.innerHeight * 0.55);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const dockVisible = heroCleared || isPlaying || currentTime > 0;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Short status for narrow screens, where the LCD only has room for one word
  const shortText = isPlaying ? currentTrack?.title.toUpperCase() || 'PLAYING' : currentTime > 0 ? 'PAUSED' : 'READY';

  const displayText = isPlaying
    ? currentTrack?.title.toUpperCase() || 'PLAYING TAPE'
    : currentTime > 0
    ? 'PAUSED - CLICK TO RESUME'
    : 'READY - PICK A TAPE';

  return (
    <nav
      aria-label="Tape controls"
      className="fixed bottom-5 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none flex justify-center"
    >
      <motion.div
        initial={{ y: 96, opacity: 0 }}
        animate={{ y: dockVisible ? 0 : 96, opacity: dockVisible ? 1 : 0 }}
        transition={{ ...SPRING, delay: 0.9 }}
        className="pointer-events-auto max-w-xl w-full rounded-2xl bg-gradient-to-b from-[#DDD9D0] via-[#C8C3B8] to-[#B2ADA2] p-2.5 sm:p-3 shadow-[0_16px_36px_rgba(0,0,0,0.22),0_2px_4px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-1px_2px_rgba(0,0,0,0.3)] border border-[#AAA498] flex items-center justify-between gap-3 sm:gap-4 select-none">
        
        {/* Left: Recessed Black Glass LCD / VFD Display */}
        <div className="flex-1 h-11 sm:h-12 rounded-xl bg-[#0F1012] border-2 border-[#5C5750] shadow-[inset_0_2px_6px_rgba(0,0,0,0.8)] px-3 sm:px-4 flex items-center justify-between overflow-hidden">
          
          {/* Status Dot + Amber LED Matrix Text */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <span
              className={`w-2 h-2 rounded-full flex-shrink-0 ${
                isPlaying
                  ? 'bg-[#39FF14] shadow-[0_0_8px_#39FF14] animate-pulse'
                  : 'bg-[#2E7D32] opacity-80'
              }`}
            />
            <span aria-live="polite" className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#F59E0B] drop-shadow-[0_0_4px_rgba(245,158,11,0.5)] truncate">
              <span className="sm:hidden">{shortText}</span>
              <span className="hidden sm:inline">{displayText}</span>
            </span>
          </div>

          {/* Green Digital Timer Display */}
          <div className="font-mono text-xs sm:text-sm font-bold tracking-widest text-[#39FF14] drop-shadow-[0_0_6px_rgba(57,255,20,0.6)] ml-2 flex-shrink-0">
            {formatTime(currentTime)}
          </div>

        </div>

        {/* Right: Tactile Hi-Fi Mechanical Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          
          {/* REWIND Button */}
          <button
            onClick={rewindToTop}
            disabled={isRewinding}
            className="h-11 sm:h-12 px-3 sm:px-3.5 rounded-lg bg-gradient-to-b from-[#EAE6DD] to-[#C4BEB2] hover:from-[#F0ECE4] hover:to-[#CDC7BB] active:from-[#BEB8AC] active:to-[#D2CCC0] text-[10px] sm:text-[11px] font-mono font-bold text-[#3A3834] uppercase tracking-wider shadow-[0_2px_4px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_1px_rgba(0,0,0,0.2)] border border-[#9E988C] flex items-center gap-1 transition-all active:translate-y-0.5"
            title="Rewind to Top with Mechanical SFX"
          >
            <span>◀◀<span className="hidden sm:inline">/REWIND</span></span>
          </button>

          {/* STOP Button (With iconic vivid orange square) */}
          <button
            onClick={togglePlayPause}
            className="h-11 sm:h-12 px-3 sm:px-4 rounded-lg bg-gradient-to-b from-[#EAE6DD] to-[#C4BEB2] hover:from-[#F0ECE4] hover:to-[#CDC7BB] active:from-[#BEB8AC] active:to-[#D2CCC0] text-[10px] sm:text-[11px] font-mono font-bold text-[#3A3834] uppercase tracking-wider shadow-[0_2px_4px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_1px_rgba(0,0,0,0.2)] border border-[#9E988C] flex items-center gap-1.5 transition-all active:translate-y-0.5"
            title={isPlaying ? 'Stop Voiceover' : 'Play Tape'}
          >
            <span className="w-2.5 h-2.5 bg-[#E85D2A] rounded-sm shadow-sm inline-block" />
            <span>{isPlaying ? 'STOP' : 'PLAY'}</span>
          </button>

          {/* SOUND Toggle Button */}
          <button
            onClick={toggleMute}
            className="h-11 sm:h-12 px-3 sm:px-3.5 rounded-lg bg-gradient-to-b from-[#EAE6DD] to-[#C4BEB2] hover:from-[#F0ECE4] hover:to-[#CDC7BB] active:from-[#BEB8AC] active:to-[#D2CCC0] text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider shadow-[0_2px_4px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_1px_rgba(0,0,0,0.2)] border border-[#9E988C] flex items-center gap-1 transition-all active:translate-y-0.5"
            aria-pressed={isMuted}
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isMuted ? 'bg-red-500' : 'bg-emerald-500 animate-pulse'}`} />
            <span className={isMuted ? 'text-red-700' : 'text-[#3A3834]'}>SOUND</span>
          </button>

        </div>

      </motion.div>
    </nav>
  );
};
