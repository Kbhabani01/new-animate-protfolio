import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_EXPERIMENTS, PERSONAL_INFO } from '../data/portfolioData';
import { AnalogPlaceholder } from './AnalogPlaceholder';
import { Reveal } from './Reveal';
import { STAGGER } from '../lib/motion';
import { useTapeAudio } from '../hooks/useTapeAudio';

const LinkedInIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

const GitHubIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
  </svg>
);

export const SocialSection: React.FC = () => {
  const { playMechanicalClick } = useTapeAudio();
  const [hoveredLink, setHoveredLink] = useState<'linkedin' | 'github' | null>(null);

  return (
    <section id="social" className="py-20 sm:py-28 px-4 sm:px-8 border-t border-[#E3DFD5]">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 border-b border-[#E3DFD5]">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cassette-orange font-semibold mb-2">
              <span className="w-2 h-2 rounded-full bg-cassette-orange" />
              <span>EXPERIMENTS &amp; SCRAPBOOK</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ink font-normal tracking-tight">
              Me in <span className="editorial-italic text-cassette-orange">Motion &amp; Code</span>
            </h2>
          </div>

          <p className="font-sans text-sm text-ink-muted max-w-sm sm:text-right">
            "Not always on my resume, but it should be."
          </p>
        </div>

        {/* Editorial Subnote */}
        <div className="py-6 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 text-xs font-mono text-ink-muted border-b border-[#E3DFD5]/60">
          <span className="font-serif italic text-base text-ink">
            "Designed. Animated. Shipped. Iterated."
          </span>
          <span className="hidden sm:inline text-[#DDD8CD]">—</span>
          <span>Tactile UI sketches, rapid prototypes &amp; engineering experiments</span>
        </div>

        {/* Kinetic Scrapbook Polaroid Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {SOCIAL_EXPERIMENTS.map((item, index) => {
            const previewType = index === 0 ? 'cinema' : index === 1 ? 'nalco' : 'blood';

            return (
              <Reveal key={item.id} delay={index * STAGGER} className="h-full">
              <div
                className={`group relative h-full rounded-2xl bg-[#FAF7F0] p-4 sm:p-5 border border-[#E3DFD5] shadow-paper transition-all duration-300 hover:shadow-paper-lg hover:-translate-y-2 ${item.rotationClass}`}
              >
                {/* Vintage Tape Strip on Top Edge */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#E85D2A]/15 backdrop-blur-sm border border-[#E85D2A]/30 rotate-1 rounded-sm shadow-sm z-20 pointer-events-none" />

                {/* Polaroid Frame */}
                <div className="relative rounded-xl overflow-hidden bg-[#EFECE4] border border-[#DDD8CD]">
                  <AnalogPlaceholder
                    src={item.image}
                    alt={item.title}
                    aspectRatio="aspect-[4/3]"
                    badge={item.category}
                    previewType={previewType}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Polaroid Caption & Details */}
                <div className="pt-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted">
                    <span>{item.date}</span>
                    <span className="text-cassette-orange font-semibold">{item.category}</span>
                  </div>

                  <h3 className="font-serif italic text-xl text-ink font-normal group-hover:text-cassette-orange transition-colors">
                    {item.title}
                  </h3>

                  <p className="font-sans text-xs text-ink-muted leading-relaxed">
                    {item.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-[#EFECE4] text-[10px] font-mono text-ink border border-[#DDD8CD]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </Reveal>
            );
          })}
        </div>

        {/* Inline Image-Hover Links Section */}
        <div className="mt-16 p-8 rounded-2xl bg-[#FAF7F0] border border-[#E3DFD5] shadow-paper flex flex-col md:flex-row items-center justify-between gap-6 relative">
          
          <div className="space-y-1 text-center md:text-left">
            <span className="font-mono text-xs uppercase tracking-wider text-cassette-orange font-semibold">
              FIND ME ONLINE
            </span>
            <p className="font-serif text-2xl sm:text-3xl text-ink font-normal relative">
              You can explore more work on{' '}
              <span className="relative inline-block">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredLink('linkedin')}
                  onMouseLeave={() => setHoveredLink(null)}
                  onClick={playMechanicalClick}
                  className="editorial-italic underline decoration-cassette-orange decoration-2 underline-offset-4 text-ink hover:text-cassette-orange transition-colors"
                >
                  LinkedIn.
                </a>

                {/* Floating Preview Card on Hover */}
                {hoveredLink === 'linkedin' && (
                  <motion.div initial={{ opacity: 0, y: 6, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.2 }} className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-52 p-2.5 rounded-xl bg-[#1C1A18] text-[#F7F5F0] border border-white/10 shadow-tape pointer-events-none z-30">
                    <div className="flex items-center gap-2 mb-1.5 pb-1 border-b border-white/10 text-[11px] font-mono text-cassette-orange">
                      <LinkedInIcon />
                      <span>{PERSONAL_INFO.shortName}'s Profile</span>
                    </div>
                    <p className="text-[11px] font-sans text-white/80 line-clamp-2">
                      Product Designer &amp; Developer • Connect for design engineering &amp; roles
                    </p>
                  </motion.div>
                )}
              </span>{' '}
              and inspect the commits on{' '}
              <span className="relative inline-block">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredLink('github')}
                  onMouseLeave={() => setHoveredLink(null)}
                  onClick={playMechanicalClick}
                  className="editorial-italic underline decoration-cassette-orange decoration-2 underline-offset-4 text-ink hover:text-cassette-orange transition-colors"
                >
                  GitHub.
                </a>

                {/* Floating Preview Card on Hover */}
                {hoveredLink === 'github' && (
                  <motion.div initial={{ opacity: 0, y: 6, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.2 }} className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-52 p-2.5 rounded-xl bg-[#1C1A18] text-[#F7F5F0] border border-white/10 shadow-tape pointer-events-none z-30">
                    <div className="flex items-center gap-2 mb-1.5 pb-1 border-b border-white/10 text-[11px] font-mono text-cassette-orange">
                      <GitHubIcon />
                      <span>@Kbhabani01</span>
                    </div>
                    <p className="text-[11px] font-sans text-white/80 line-clamp-2">
                      MERN architecture, machine learning repos, &amp; interactive web apps
                    </p>
                  </motion.div>
                )}
              </span>
            </p>
          </div>

          {/* Social Badges */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playMechanicalClick}
              className="group flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#EFECE4] hover:bg-ink hover:text-white transition-all text-xs font-mono border border-[#DDD8CD] shadow-sm"
            >
              <span className="text-[#0077B5] group-hover:text-white transition-colors">
                <LinkedInIcon />
              </span>
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playMechanicalClick}
              className="group flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#EFECE4] hover:bg-ink hover:text-white transition-all text-xs font-mono border border-[#DDD8CD] shadow-sm"
            >
              <span className="text-ink group-hover:text-white transition-colors">
                <GitHubIcon />
              </span>
              <span>Inspect on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
