import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTapeAudio } from '../hooks/useTapeAudio';

interface HeroCassetteDeckProps {
  onPencilInsert?: (inserted: boolean) => void;
  isInserted?: boolean;
  className?: string;
}

export const HeroCassetteDeck: React.FC<HeroCassetteDeckProps> = ({
  onPencilInsert,
  isInserted: externalInserted,
  className = '',
}) => {
  const [internalInserted, setInternalInserted] = useState<boolean>(false);
  const isInserted = externalInserted !== undefined ? externalInserted : internalInserted;
  const { playTrack, playMechanicalClick } = useTapeAudio();

  const handlePencilClick = () => {
    playMechanicalClick();
    const nextState = !isInserted;
    setInternalInserted(nextState);
    if (onPencilInsert) onPencilInsert(nextState);

    // If inserted, automatically engage the tape audio intro
    if (nextState) {
      setTimeout(() => {
        playTrack('intro');
      }, 500);
    }
  };

  return (
    <div className={`hero-deck relative w-full max-w-[640px] sm:max-w-[700px] lg:max-w-[740px] mx-auto select-none flex items-center justify-center py-4 sm:py-6 ${className}`}>
      
      {/* Tape Cassette Shell (Angled at ~-26.5deg to match reference) */}
      <motion.div
        className="relative w-full aspect-[1.58/1] z-10"
        initial={{ rotate: 20 }}
        animate={{ rotate: isInserted ? 18 : 20 }}
        transition={{ type: 'spring', stiffness: 180, damping: 20 }}
      >
        {/* Cassette Outer Body (Rich retro indigo/purple with 3D bevels) */}
        <div className="relative w-full h-full rounded-[28px] sm:rounded-[34px] bg-gradient-to-b from-[#413E85] via-[#35326D] to-[#272554] p-3.5 sm:p-4 shadow-[0_28px_60px_-10px_rgba(25,23,55,0.45),0_10px_20px_rgba(0,0,0,0.18)] border-2 border-[#5853A3]/50 overflow-hidden">
          
          {/* Cassette 4 Corner Screws */}
          <div className="cassette-screw absolute top-3 left-3" />
          <div className="cassette-screw absolute top-3 right-3" />
          <div className="cassette-screw absolute bottom-3 left-3" />
          <div className="cassette-screw absolute bottom-3 right-3" />

          {/* Left and Right Side Ribbed Grips */}
          <div className="absolute left-1.5 top-1/2 -translate-y-1/2 flex flex-col gap-1 w-1 opacity-45">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="h-1 bg-white/40 rounded-full" />
            ))}
          </div>
          <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex flex-col gap-1 w-1 opacity-45">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="h-1 bg-white/40 rounded-full" />
            ))}
          </div>

          {/* Main Paper Label */}
          <div className="relative w-full h-full rounded-[20px] sm:rounded-[24px] bg-[#FFFBF0] flex flex-col justify-between overflow-hidden shadow-inner border border-[#E8E2D5]">
            
            {/* Top Label Area: "Bhabani's Story" Handwritten (Exact match to reference) */}
            <div className="pt-2 sm:pt-3.5 px-6 text-center">
              <span className="font-handwriting text-3xl sm:text-[42px] text-[#33313B] font-semibold tracking-wide inline-block transform -rotate-[1.5deg]">
                Bhabani's Story
              </span>
            </div>

            {/* Middle Section: Recessed Window with Spools */}
            <div className="relative mx-auto w-[68%] h-14 sm:h-[68px] bg-[#FFF8D9] rounded-[14px] border-2 border-[#E2D7AA] shadow-[0_5px_10px_rgba(20,18,38,0.18),inset_0_1px_0_rgba(255,255,255,0.8)] flex items-center justify-between px-3 sm:px-6">
              
              {/* Left Spool (Target for the pencil tip!) */}
              <div
                id="cassette-left-spool"
                className="relative w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Cassette reel: click to insert the pencil"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handlePencilClick();
                  }
                }}
                onClick={handlePencilClick}
              >
                <svg
                  viewBox="0 0 100 100"
                  className="hero-reel w-full h-full text-white"
                >
                  <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#D3CFE0" strokeWidth="3" />
                  {/* 6 Teeth */}
                  {[...Array(6)].map((_, i) => (
                    <rect
                      key={i}
                      x="45"
                      y="4"
                      width="10"
                      height="20"
                      rx="3"
                      fill="#2B2957"
                      transform={`rotate(${i * 60} 50 50)`}
                    />
                  ))}
                  {/* Center Hole for Pencil Tip */}
                  <circle cx="50" cy="50" r="24" fill="#1C182B" />
                  <circle cx="50" cy="50" r="14" fill="#0A0812" />
                </svg>

                {/* Subtle highlight ring if pencil not inserted yet */}
                {!isInserted && (
                  <span className="absolute inset-0 rounded-full border-2 border-dashed border-amber-400/70 animate-ping opacity-40 pointer-events-none" />
                )}
              </div>

              {/* Tape Center Level Window */}
              <div className="flex-1 mx-2 sm:mx-4 h-4 sm:h-5 bg-[#231F2E] rounded flex items-center justify-center border border-white/5 relative overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-[#3D2517] border-r-2 border-amber-500/80 transition-all duration-700"
                  style={{ width: isInserted ? '65%' : '40%' }}
                />
                <div className="relative z-10 flex gap-1.5 items-center opacity-60">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  <div className="w-8 h-0.5 bg-white" />
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
              </div>

              {/* Right Spool */}
              <div className="relative w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="hero-reel w-full h-full text-white"
                >
                  <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#D3CFE0" strokeWidth="3" />
                  {[...Array(6)].map((_, i) => (
                    <rect
                      key={i}
                      x="45"
                      y="4"
                      width="10"
                      height="20"
                      rx="3"
                      fill="#2B2957"
                      transform={`rotate(${i * 60} 50 50)`}
                    />
                  ))}
                  <circle cx="50" cy="50" r="24" fill="#1C182B" />
                  <circle cx="50" cy="50" r="14" fill="#0A0812" />
                </svg>
              </div>

            </div>

            {/* Bottom Retro Color Stripes Band (Yellow, Orange, Red, Magenta) */}
            <div className="w-full">
              <div className="h-2.5 sm:h-3 bg-[#F1C40F]" />
              <div className="h-2.5 sm:h-3 bg-[#F39C12]" />
              <div className="h-2.5 sm:h-3 bg-[#E8513E]" />
              <div className="h-1.5 sm:h-2 bg-[#B12D67]" />
              
              {/* Lower Navy Bar: Side A & C60 */}
              <div className="bg-[#2D2A54] px-5 py-1.5 flex items-center justify-between text-white text-[11px] sm:text-xs font-mono font-bold tracking-wider">
                <span className="text-[#F1C40F] font-black text-xs">A</span>
                <span className="text-white/95">Side A</span>
                <span className="text-[#F1C40F] font-black text-xs">C60</span>
              </div>
            </div>

          </div>

          {/* Lower Trapezoid Face with Head Opening */}
          <div className="absolute z-20 bottom-2 inset-x-14 sm:inset-x-20 h-12 sm:h-16 bg-[#FFF8D9] border border-[#E2D7AA] shadow-[0_3px_5px_rgba(20,18,38,0.2)] flex items-center justify-around px-4" style={{ clipPath: 'polygon(12% 0, 88% 0, 100% 100%, 0 100%)' }}>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#5A5870] shadow-inner" />
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#5A5870] shadow-inner" />
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#5A5870] shadow-inner" />
          </div>

          <span className="cassette-film-origin" aria-hidden="true" />
        </div>

      </motion.div>

      {/* The Slender Graphite Pencil (Proportioned accurately to the reference image) */}
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={isInserted}
        aria-label={isInserted ? 'Detach the pencil from the tape' : 'Insert the pencil into the tape'}
        onClick={handlePencilClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handlePencilClick();
          }
        }}
        className="absolute z-30 cursor-pointer hero-pencil"
        initial={false}
        animate={
          isInserted
            ? {
                // Anchored directly into the left spool hole!
                top: '-2%',
                left: '26%',
                rotate: -47,
                scale: 1,
              }
            : {
                // Slender pencil standing on the right, pointing down towards the cassette bottom-right
                top: '8%',
                left: 'calc(100% + 222px)',
                rotate: -18,
                scale: 1,
              }
        }
        style={{
          transformOrigin: '50% 95%', // Rotate around the tip!
        }}
        transition={{
          type: 'spring',
          stiffness: 140,
          damping: 16,
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        title={isInserted ? 'Click to detach pencil' : 'Click to insert pencil into tape'}
      >
        {/* Slender Pencil Graphic (Narrow 16px body, 280px tall) */}
        <div className="relative w-4 sm:w-[17px] h-64 sm:h-[285px] flex flex-col items-center drop-shadow-xl">
          {/* Pencil Black Eraser Cap */}
          <div className="w-full h-4 rounded-t-sm bg-[#1A191C] border border-black/40 shadow-inner" />
          
          {/* Metallic Ferrule Collar */}
          <div className="w-full h-3 bg-gradient-to-r from-[#98958E] via-[#E2DED4] to-[#7D7971] border-y border-black/30 shadow-sm" />
          
          {/* Slender Hexagonal Graphite Pencil Shaft */}
          <div className="w-full flex-1 bg-gradient-to-r from-[#1E1D20] via-[#38363C] to-[#18171A] relative shadow-md flex justify-between px-[1px]">
            <div className="w-[1px] h-full bg-white/25" />
            <div className="w-[1px] h-full bg-black/40" />
          </div>

          {/* Sharpened Natural Wood Cone */}
          <div className="w-0 h-0 border-l-[8px] sm:border-l-[8.5px] border-l-transparent border-r-[8px] sm:border-r-[8.5px] border-r-transparent border-t-[30px] sm:border-t-[34px] border-t-[#E5C99F]" />
          
          {/* Fine Graphite Point */}
          <div className="w-0 h-0 -mt-[1px] border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-t-[12px] border-t-[#161618]" />
        </div>

        {/* "click me first" handwritten cue & cursor arrow (Exact match to reference image) */}
        <AnimatePresence mode="wait">
          <motion.div
              key={isInserted ? 'scroll-hint' : 'click-me-hint'}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              className="absolute top-28 left-full ml-4 hidden sm:flex items-center gap-2 pointer-events-none select-none"
            >
              {/* Outlined Pointer Cursor Icon (↖ pointing at the pencil) */}
              <svg
                viewBox="0 0 24 24"
                className="w-7 h-7 text-[#2C3875] fill-white stroke-[#2C3875] -rotate-12 drop-shadow-sm flex-shrink-0"
                strokeWidth="2"
                strokeLinejoin="round"
              >
                <path d="M4 4l7 17 2.5-6.5L20 12z" />
              </svg>

              {/* Handwritten interaction cue */}
              <span className="font-handwriting text-2xl sm:text-[28px] text-[#2C3875] font-bold whitespace-nowrap tracking-wide leading-none">
                {isInserted ? 'Scroll to unwind.' : 'click me first'}
              </span>
            </motion.div>
        </AnimatePresence>
      </motion.div>

    </div>
  );
};
