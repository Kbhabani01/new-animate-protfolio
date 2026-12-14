import React from 'react';
import { MapPin, GraduationCap } from 'lucide-react';
import { ABOUT_NARRATIVE } from '../data/portfolioData';
import { AnalogPlaceholder } from './AnalogPlaceholder';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-8 bg-[#F7F5F0] border-t border-[#E3DFD5]">
      <div className="max-w-6xl mx-auto w-full">
        
        <Reveal>
        {/* Section Tag */}
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cassette-orange font-semibold mb-3">
          <span className="w-2 h-2 rounded-full bg-cassette-orange" />
          <span>ORIGIN &amp; PHILOSOPHY</span>
        </div>

        {/* Section Headline */}
        <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-ink font-normal tracking-tight pb-12 border-b border-[#E3DFD5]">
          I've always thought <span className="editorial-italic text-cassette-orange">in frames &amp; systems.</span>
        </h2>
        </Reveal>

        {/* Asymmetric 3-Column Editorial Spread */}
        <Reveal className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start" delay={0.05}>
          
          {/* Left Column: Tilted Archival Photo 1 (Childhood / Roots in Udala) */}
          <div className="lg:col-span-3 flex flex-col items-center">
            <div className="w-full max-w-xs -rotate-2 hover:rotate-0 transition-all duration-300 rounded-2xl bg-[#FAF7F0] p-4 border border-[#E3DFD5] shadow-paper">
              {/* Paper Clip / Tape accent */}
              <div className="w-16 h-4 bg-[#E85D2A]/20 mx-auto -mt-6 mb-2 rounded-sm border border-[#E85D2A]/30 shadow-sm" />
              
              <AnalogPlaceholder
                src="/images/about-childhood.webp"
                alt="Bhabani's Roots in Udala, Odisha"
                aspectRatio="aspect-[4/5]"
                badge="ROOTS • UDALA"
                previewType="childhood"
              />

              <div className="pt-3 text-center space-y-1">
                <p className="font-serif italic text-sm text-ink">Udala, Mayurbhanj</p>
                <p className="text-[11px] font-mono text-ink-muted">Where curiosity started with logic &amp; pencils</p>
              </div>
            </div>

            {/* Quick Geo Pill */}
            <div className="mt-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFECE4] text-[11px] font-mono text-ink-muted border border-[#DDD8CD]">
              <MapPin className="w-3 h-3 text-cassette-orange" />
              <span>Odisha, India</span>
            </div>
          </div>

          {/* Center Column: Narrative Copy (4 authentic paragraphs) */}
          <div className="lg:col-span-6 space-y-6">
            
            <p className="font-serif text-xl sm:text-2xl text-ink leading-snug font-normal text-balance border-l-2 border-cassette-orange pl-4 py-1">
              "{ABOUT_NARRATIVE[0]}"
            </p>

            <div className="space-y-4 font-sans text-base text-ink-muted leading-relaxed">
              <p>
                {ABOUT_NARRATIVE[1]}
              </p>

              <p>
                {ABOUT_NARRATIVE[2]}
              </p>

              <p className="font-medium text-ink">
                {ABOUT_NARRATIVE[3]}
              </p>
            </div>

            {/* Editorial Metadata Block */}
            <div className="mt-8 p-4 rounded-xl bg-[#EFECE4]/80 border border-[#E3DFD5] grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <span className="text-ink-muted block text-[10px] uppercase">Craft Focus</span>
                <span className="text-ink font-semibold">Full-Stack &amp; Product Motion</span>
              </div>
              <div>
                <span className="text-ink-muted block text-[10px] uppercase">Education</span>
                <span className="text-ink font-semibold">B.Tech CS, GITA '27</span>
              </div>
            </div>

          </div>

          {/* Right Column: Tilted Archival Photo 2 (Workspace / Bhubaneswar) */}
          <div className="lg:col-span-3 flex flex-col items-center">
            <div className="w-full max-w-xs rotate-2 hover:rotate-0 transition-all duration-300 rounded-2xl bg-[#FAF7F0] p-4 border border-[#E3DFD5] shadow-paper">
              {/* Paper Clip / Tape accent */}
              <div className="w-16 h-4 bg-[#E85D2A]/20 mx-auto -mt-6 mb-2 rounded-sm border border-[#E85D2A]/30 shadow-sm" />
              
              <AnalogPlaceholder
                src="/images/about-workspace.webp"
                alt="Bhabani's Lab & College at Bhubaneswar"
                aspectRatio="aspect-[4/5]"
                badge="STUDIO • BHUBANESWAR"
                previewType="workspace"
              />

              <div className="pt-3 text-center space-y-1">
                <p className="font-serif italic text-sm text-ink">GITA Autonomous</p>
                <p className="text-[11px] font-mono text-ink-muted">Computer Science &amp; Engineering Lab</p>
              </div>
            </div>

            {/* Quick Degree Pill */}
            <div className="mt-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFECE4] text-[11px] font-mono text-ink-muted border border-[#DDD8CD]">
              <GraduationCap className="w-3 h-3 text-cassette-orange" />
              <span>B.Tech CSE '27</span>
            </div>
          </div>

        </Reveal>

      </div>
    </section>
  );
};
