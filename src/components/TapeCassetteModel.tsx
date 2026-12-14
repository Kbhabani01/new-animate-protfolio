import React from 'react';
import { Play, Pause } from 'lucide-react';
import { useTapeAudio } from '../hooks/useTapeAudio';

interface TapeCassetteModelProps {
  tapeTitle?: string;
  tapeNumber?: string;
  side?: string;
  isCurrentPlaying?: boolean;
  onPlay?: () => void;
  className?: string;
}

export const TapeCassetteModel: React.FC<TapeCassetteModelProps> = ({
  tapeTitle = "Side A • Portfolio Overview",
  tapeNumber = "TAPE 01",
  side = "A",
  isCurrentPlaying = false,
  onPlay,
  className = "",
}) => {
  const { playMechanicalClick, isRewinding } = useTapeAudio();

  const handleTapeClick = () => {
    playMechanicalClick();
    if (onPlay) onPlay();
  };

  return (
    <div
      onClick={handleTapeClick}
      className={`group cursor-pointer select-none relative transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      {/* Cassette Shell Exterior */}
      <div className="relative w-full aspect-[16/10] max-w-md mx-auto rounded-xl bg-gradient-to-b from-[#2B2724] via-[#211E1C] to-[#171514] p-3 sm:p-4 border border-[#3E3832] shadow-paper-lg group-hover:border-cassette-orange/60 transition-colors">
        
        {/* Cassette Screws in 4 Corners */}
        <div className="cassette-screw absolute top-2.5 left-2.5" />
        <div className="cassette-screw absolute top-2.5 right-2.5" />
        <div className="cassette-screw absolute bottom-2.5 left-2.5" />
        <div className="cassette-screw absolute bottom-2.5 right-2.5" />

        {/* Paper Label (Editorial Sticker) */}
        <div className="relative w-full h-full rounded-lg bg-[#FAF7F0] p-3 sm:p-4 flex flex-col justify-between overflow-hidden shadow-inner border border-[#E3DFD5]">
          
          {/* Label Header */}
          <div className="flex items-center justify-between border-b border-[#E3DFD5] pb-2">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-cassette-orange text-white text-[11px] font-mono font-bold flex items-center justify-center">
                {side}
              </span>
              <span className="font-mono text-xs font-semibold tracking-wider text-ink">
                {tapeNumber}
              </span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-ink-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-cassette-orange" />
              <span>HIGH BIAS / CrO2</span>
            </div>
          </div>

          {/* Tape Title Line (Pencil handwriting look) */}
          <div className="my-auto py-1">
            <p className="font-serif italic text-lg sm:text-xl text-ink font-semibold tracking-tight line-clamp-1">
              {tapeTitle}
            </p>
            <div className="w-full h-[1px] bg-ink/15 mt-1" />
          </div>

          {/* Cassette Center Window with Spools & Ribbon */}
          <div className="relative mx-auto w-3/4 sm:w-2/3 h-12 sm:h-14 bg-[#141312] rounded-md border-2 border-[#2E2822] flex items-center justify-between px-3 sm:px-6 shadow-inner">
            
            {/* Left Spool */}
            <div className="relative w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className={`w-full h-full text-cassette-orange ${
                  isRewinding ? 'animate-reel-fast' : isCurrentPlaying ? 'animate-reel-spin' : ''
                }`}
              >
                <circle cx="50" cy="50" r="46" fill="#1C1814" stroke="#7D7A73" strokeWidth="4" />
                {[...Array(6)].map((_, i) => (
                  <rect
                    key={i}
                    x="46"
                    y="6"
                    width="8"
                    height="18"
                    rx="3"
                    fill="#FAF7F0"
                    transform={`rotate(${i * 60} 50 50)`}
                  />
                ))}
                <circle cx="50" cy="50" r="22" fill="#E85D2A" />
                <circle cx="50" cy="50" r="10" fill="#FAF7F0" />
              </svg>
            </div>

            {/* Magnetic Tape Level in Window */}
            <div className="flex-1 mx-2 sm:mx-4 h-3 bg-[#241D17] rounded-sm relative overflow-hidden flex items-center justify-center border border-white/5">
              <div
                className="absolute inset-y-0 left-0 bg-[#3D2817] border-r border-[#E85D2A]/60 transition-all duration-500"
                style={{ width: isCurrentPlaying ? '65%' : '45%' }}
              />
              <span className="relative z-10 font-mono text-[8px] text-white/50 tracking-widest">
                MAGNETIC TAPE
              </span>
            </div>

            {/* Right Spool */}
            <div className="relative w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className={`w-full h-full text-cassette-orange ${
                  isRewinding ? 'animate-reel-fast' : isCurrentPlaying ? 'animate-reel-spin' : ''
                }`}
              >
                <circle cx="50" cy="50" r="46" fill="#1C1814" stroke="#7D7A73" strokeWidth="4" />
                {[...Array(6)].map((_, i) => (
                  <rect
                    key={i}
                    x="46"
                    y="6"
                    width="8"
                    height="18"
                    rx="3"
                    fill="#FAF7F0"
                    transform={`rotate(${i * 60} 50 50)`}
                  />
                ))}
                <circle cx="50" cy="50" r="22" fill="#E85D2A" />
                <circle cx="50" cy="50" r="10" fill="#FAF7F0" />
              </svg>
            </div>
          </div>

          {/* Label Bottom Details */}
          <div className="flex items-center justify-between pt-1 border-t border-[#E3DFD5] text-[9px] font-mono text-ink-muted">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>RECORDED STEREO</span>
            </span>
            <div className="flex items-center gap-1 text-ink group-hover:text-cassette-orange font-semibold transition-colors">
              {isCurrentPlaying ? (
                <>
                  <Pause className="w-2.5 h-2.5 fill-current" />
                  <span>PLAYING</span>
                </>
              ) : (
                <>
                  <Play className="w-2.5 h-2.5 fill-current" />
                  <span>CLICK TO INSERT</span>
                </>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
