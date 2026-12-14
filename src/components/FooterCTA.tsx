import React, { useState } from 'react';
import { Mail, Copy, Check, Phone, ArrowUp, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useTapeAudio } from '../hooks/useTapeAudio';

const LinkedInIcon = () => (
  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

const GitHubIcon = () => (
  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
  </svg>
);

export const FooterCTA: React.FC = () => {
  const { playMechanicalClick, rewindToTop } = useTapeAudio();
  const [copied, setCopied] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const handleCopyEmail = () => {
    playMechanicalClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollTo = (id: string) => {
    playMechanicalClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="relative pt-24 pb-32 sm:pb-28 px-4 sm:px-8 bg-[#181615] text-[#FAF7F0] overflow-hidden border-t-4 border-cassette-orange">
      {/* Background Subtle Tape Stripes */}
      <div className="absolute inset-0 opacity-5 tape-stripes pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        
        {/* Top CTA Block */}
        <div className="pb-16 border-b border-[#2D2A26] space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs text-cassette-orange uppercase tracking-wider font-semibold">
            <span className="w-2 h-2 rounded-full bg-cassette-orange animate-pulse" />
            <span>SIDE B • GET IN TOUCH</span>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-xs text-white/50 tracking-wide uppercase">That's the tape so far.</p>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-[#FAF7F0]">
              You were a good listener.{' '}
              <span className="editorial-italic text-cassette-orange">Your turn.</span>
            </h2>
          </div>

          <p className="font-sans text-sm sm:text-base text-white/60 max-w-xl leading-relaxed">
            I'm currently open for full-time product design and full-stack engineering roles, design engineering contracts, or early-stage sprints. Let's discuss your next release.
          </p>

          {/* Action Row: Animated Waveform Button & Copy Email Toast */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            
            {/* Primary CTA with 7 Animated Equalizer Bars */}
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={playMechanicalClick}
              className="group relative inline-flex items-center gap-3 px-7 py-4 rounded-full bg-cassette-orange hover:bg-cassette-red text-white transition-all duration-200 active:scale-95 shadow-tape font-medium text-sm sm:text-base"
            >
              <Mail className="w-5 h-5" />
              <span>Say hello to Bhabani</span>

              {/* 7 Animated Audio-Equalizer Bars */}
              <div className="flex items-end gap-[3px] h-5 pl-2 border-l border-white/20">
                <span className={`w-[2.5px] bg-white rounded-full ${isHovered ? 'eq-bar-1' : 'h-1.5'}`} />
                <span className={`w-[2.5px] bg-white rounded-full ${isHovered ? 'eq-bar-2' : 'h-3.5'}`} />
                <span className={`w-[2.5px] bg-white rounded-full ${isHovered ? 'eq-bar-3' : 'h-2'}`} />
                <span className={`w-[2.5px] bg-white rounded-full ${isHovered ? 'eq-bar-4' : 'h-[18px]'}`} />
                <span className={`w-[2.5px] bg-white rounded-full ${isHovered ? 'eq-bar-5' : 'h-2.5'}`} />
                <span className={`w-[2.5px] bg-white rounded-full ${isHovered ? 'eq-bar-6' : 'h-4'}`} />
                <span className={`w-[2.5px] bg-white rounded-full ${isHovered ? 'eq-bar-7' : 'h-1.5'}`} />
              </div>
            </a>

            {/* Quick Copy Email Button with Toast */}
            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-2 px-5 py-4 rounded-full bg-[#262320] hover:bg-[#322E2B] text-white/80 hover:text-white border border-white/10 active:scale-95 transition-all text-xs font-mono"
              title="Copy email to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-cassette-orange" />
                  <span>Copy: {PERSONAL_INFO.email}</span>
                </>
              )}
            </button>

          </div>

        </div>

        {/* Middle Navigation & Contact Links Grid */}
        <div className="py-12 border-b border-[#2D2A26] grid grid-cols-1 md:grid-cols-12 gap-8 text-xs font-mono">
          
          {/* Brand & Signature Column */}
          <div className="md:col-span-5 space-y-3">
            <span className="font-serif italic text-3xl text-[#FAF7F0] block">
              Bhabani Shankar.
            </span>
            <p className="text-white/60 font-sans text-xs max-w-sm leading-relaxed">
              Product Designer, Animator &amp; Full-Stack Builder. B.Tech Computer Science Class of 2027 at GITA Autonomous, Bhubaneswar.
            </p>
            <p className="font-serif italic text-sm text-cassette-orange pt-1">
              "Bhabani ki Kahani — Crafted in Bhubaneswar, Odisha."
            </p>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-white/40 uppercase tracking-wider block text-[10px]">Tape Index</span>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollTo('top')} className="text-white/70 hover:text-cassette-orange transition-colors">
                  01 // Home &amp; Hero
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('story')} className="text-white/70 hover:text-cassette-orange transition-colors">
                  02 // The Story So Far (Projects)
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('beyond')} className="text-white/70 hover:text-cassette-orange transition-colors">
                  03 // Beyond the Resume (Craft)
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('social')} className="text-white/70 hover:text-cassette-orange transition-colors">
                  04 // Motion Experiments
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('about')} className="text-white/70 hover:text-cassette-orange transition-colors">
                  05 // About Bhabani
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Socials Column */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-white/40 uppercase tracking-wider block text-[10px]">Direct Frequencies</span>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-cassette-orange" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-cassette-orange" />
                  <span>{PERSONAL_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
                >
                  <span className="text-cassette-orange">
                    <LinkedInIcon />
                  </span>
                  <span>{PERSONAL_INFO.linkedinDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
                >
                  <span className="text-cassette-orange">
                    <GitHubIcon />
                  </span>
                  <span>{PERSONAL_INFO.githubDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-cassette-orange" />
                  <span>View résumé (PDF)</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & End of Tape */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
          <div>
            © 2026 Bhabani Shankar Chaudhury · Built with code, motion &amp; curiosity
          </div>

          <div className="flex items-center gap-4">
            <span className="px-2.5 py-1 rounded bg-[#24211E] text-cassette-orange border border-white/5">
              End of tape
            </span>
            <button
              onClick={rewindToTop}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              title="Smooth rewind to top"
            >
              <span>Rewind</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
