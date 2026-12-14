import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Sliders, Zap } from 'lucide-react';
import { BEYOND_SHOWCASE } from '../data/portfolioData';
import { AnalogPlaceholder } from './AnalogPlaceholder';
import { Reveal } from './Reveal';
import { useTapeAudio } from '../hooks/useTapeAudio';

/** Real spring configs, so the lab demonstrates exactly what the label says. */
const PHYSICS_MODES = [
  { id: 'spring', label: 'Spring (Bouncy)', desc: 'stiffness 300 · damping 15', transition: { type: 'spring', stiffness: 300, damping: 15 } },
  { id: 'damped', label: 'Critical Damped', desc: 'stiffness 170 · damping 26, no overshoot', transition: { type: 'spring', stiffness: 170, damping: 26 } },
  { id: 'magnetic', label: 'Magnetic Pull', desc: 'stiffness 520 · damping 32, snappy', transition: { type: 'spring', stiffness: 520, damping: 32 } },
] as const;

type PhysicsId = (typeof PHYSICS_MODES)[number]['id'];

export const BeyondSection: React.FC = () => {
  const { playMechanicalClick } = useTapeAudio();
  const [mode, setMode] = useState<PhysicsId>('spring');
  const [boxActive, setBoxActive] = useState(false);

  const activeMode = PHYSICS_MODES.find((m) => m.id === mode) ?? PHYSICS_MODES[0];

  return (
    <section id="beyond" className="py-20 sm:py-28 px-4 sm:px-8 bg-[#F2EFE8] border-t border-[#E3DFD5]">
      <div className="max-w-6xl mx-auto w-full">
        <Reveal className="pb-10 border-b border-[#DDD8CD]">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-ink-muted mb-3">
            <span className="uppercase tracking-wider font-semibold text-cassette-orange flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{BEYOND_SHOWCASE.microTop}</span>
            </span>
            <span>{BEYOND_SHOWCASE.microSub}</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-ink font-normal tracking-tight">
            {BEYOND_SHOWCASE.headlinePre}
            <span className="editorial-italic text-cassette-orange">{BEYOND_SHOWCASE.headlineItalic}</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-ink-muted mt-4 max-w-2xl leading-relaxed">{BEYOND_SHOWCASE.description}</p>
        </Reveal>

        <Reveal className="mt-12 relative" delay={0.05}>
          <div className="absolute -top-4 right-4 sm:right-8 z-20 px-3.5 py-1.5 rounded-full bg-[#1C1A18] text-[#F7F5F0] border border-white/15 shadow-paper text-xs font-mono flex items-center gap-2 rotate-2 hover:rotate-0 transition-transform">
            <span className="w-2 h-2 rounded-full bg-cassette-orange animate-pulse" />
            <span>{BEYOND_SHOWCASE.badgeText}</span>
          </div>

          <div className="rounded-2xl bg-[#FAF7F0] border border-[#E3DFD5] p-6 sm:p-10 shadow-paper-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: media + physics lab */}
              <div className="lg:col-span-7 min-w-0">
                <AnalogPlaceholder
                  src={BEYOND_SHOWCASE.image}
                  alt="Beyond the Resume Showcase"
                  aspectRatio="aspect-[4/3] sm:aspect-[16/10]"
                  badge="MOTION CRAFT & ARCHITECTURE"
                  previewType="beyond"
                  className="shadow-paper"
                />

                <div className="mt-6 p-4 rounded-xl bg-[#EFECE4] border border-[#E3DFD5]">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DDD8CD] text-xs font-mono">
                    <span className="font-semibold text-ink flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-cassette-orange" />
                      <span>Interactive Motion Physics Lab</span>
                    </span>
                    <span className="text-ink-muted">Tap the element below</span>
                  </div>

                  <div role="radiogroup" aria-label="Spring preset" className="flex flex-wrap gap-2 py-3">
                    {PHYSICS_MODES.map((m) => (
                      <button
                        key={m.id}
                        role="radio"
                        aria-checked={mode === m.id}
                        onClick={() => {
                          playMechanicalClick();
                          setMode(m.id);
                        }}
                        className={`px-3 py-1 rounded-md text-xs font-mono transition-colors ${
                          mode === m.id ? 'bg-ink text-white font-bold' : 'bg-[#FAF7F0] text-ink-muted hover:text-ink border border-[#DDD8CD]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      playMechanicalClick();
                      setBoxActive((prev) => !prev);
                    }}
                    aria-pressed={boxActive}
                    className="w-full h-20 rounded-lg bg-[#FAF7F0] border border-dashed border-[#C8C4B7] flex items-center justify-center cursor-pointer select-none overflow-hidden relative"
                  >
                    <motion.div
                      animate={{ x: boxActive ? 72 : -72, scale: boxActive ? 1.08 : 1 }}
                      transition={activeMode.transition}
                      className={`px-4 py-2 rounded-lg text-xs font-mono font-medium flex items-center gap-2 text-white whitespace-nowrap ${
                        boxActive ? 'bg-cassette-orange shadow-tape' : 'bg-ink'
                      }`}
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>{boxActive ? 'Elastic Triggered!' : 'Click to test the spring'}</span>
                    </motion.div>
                  </button>
                  <p className="mt-2 text-[11px] font-mono text-ink-muted">{activeMode.desc}</p>
                </div>
              </div>

              {/* Right: philosophy + skills */}
              <div className="lg:col-span-5 space-y-6 min-w-0">
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-cassette-orange font-semibold">DUAL DISCIPLINES</span>
                  <h3 className="font-serif text-3xl text-ink font-normal tracking-tight">Full-Stack Core. Choreographed Surface.</h3>
                  <p className="font-sans text-sm text-ink-muted leading-relaxed">
                    Most developers stop at functional APIs; most designers stop at Figma frames. I operate across the seams—building robust state architectures with micro-interaction finesse.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {BEYOND_SHOWCASE.skillsGroup.map((group) => (
                    <div key={group.name} className="p-3.5 rounded-lg bg-[#FAF7F0] border border-[#E3DFD5] shadow-paper-sm">
                      <div className="font-mono text-xs font-bold text-ink mb-2 flex items-center justify-between">
                        <span>{group.name}</span>
                        <span className="text-[10px] text-ink-muted font-normal font-sans">{group.items.length} tools</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span key={skill} className="px-2 py-0.5 rounded bg-[#EFECE4] text-[11px] font-mono text-ink border border-[#DDD8CD]">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
