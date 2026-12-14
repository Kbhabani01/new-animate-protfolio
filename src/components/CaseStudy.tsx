import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ChevronRight, X } from 'lucide-react';
import type { ProjectItem } from '../types';
import { AnalogPlaceholder } from './AnalogPlaceholder';
import { useTapeAudio } from '../hooks/useTapeAudio';

interface CaseStudyProps {
  project: ProjectItem | null;
  nextProject?: ProjectItem;
  onClose: () => void;
  onNext: (project: ProjectItem) => void;
}

export const CaseStudy: React.FC<CaseStudyProps> = ({ project, nextProject, onClose, onNext }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { playMechanicalClick } = useTapeAudio();

  useEffect(() => {
    if (!project) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight' && nextProject) onNext(nextProject);
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', onKey); };
  }, [project, nextProject, onClose, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="case-study fixed inset-0 z-[80] overflow-y-auto bg-[#171614] text-[#F7F3E9]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#171614]/85 px-5 py-4 backdrop-blur-xl sm:px-10">
            <button ref={closeRef} onClick={() => { playMechanicalClick(); onClose(); }} className="case-back"><ArrowLeft size={16} /> Back to tapes</button>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#BDB8AD] sm:block">The Design Tapes · {project.tapeNumber}</span>
            <button onClick={() => { playMechanicalClick(); onClose(); }} aria-label="Close case study" className="case-close"><X size={18} /></button>
          </div>

          <article className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-10 lg:px-16">
            <motion.header layoutId={`project-${project.id}`} className="case-hero grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.08fr_.92fr] lg:items-end">
              <div>
                <p className="case-kicker">{project.tapeNumber} · {project.category}</p>
                <h1 className="case-display">{project.title}</h1>
                <p className="mt-6 max-w-xl font-serif text-xl italic text-[#D7D0C3]">{project.subtitle}</p>
              </div>
              <div className="case-hero-note"><span>PROJECT ARCHIVE</span><strong>{project.period}</strong><small>{project.location}</small></div>
            </motion.header>

            <div className="case-intro-grid border-y border-white/10 py-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
              <div className="case-fact-list"><span>MY ROLE</span><strong>{project.role}</strong><span>WITH</span><strong>{project.organization}</strong></div>
              <p className="max-w-3xl text-lg leading-relaxed text-[#D7D0C3]">{project.story}</p>
            </div>

            <section className="case-feature-grid py-16 sm:py-24">
              <div className="case-feature-art"><AnalogPlaceholder src={project.image} alt={`${project.title} preview`} previewType={project.previewType === 'ekatraa-user' ? 'default' : project.previewType === 'ekatraa-vendor' ? 'default' : project.previewType === 'atithi' ? 'default' : project.previewType === 'nalco' ? 'nalco' : project.previewType === 'blood' ? 'blood' : 'cinema'} aspectRatio="aspect-[16/10]" /></div>
              <div className="self-end"><p className="case-kicker">01 / Overview</p><h2 className="case-section-title">{project.overview || 'A considered product story, told through systems, screens and motion.'}</h2></div>
            </section>

            <section className="case-content-grid">
              <div><p className="case-kicker">02 / The brief</p><h2 className="case-section-title">What needed attention</h2><p className="case-copy">{project.problem || 'The work began by looking closely at the points where a useful product becomes difficult to understand.'}</p></div>
              <div><p className="case-kicker">03 / Decisions</p><ul className="case-list">{(project.decisions || []).map((item) => <li key={item}>{item}</li>)}</ul></div>
            </section>

            <section className="case-journey border-y border-white/10 py-16 sm:py-24"><p className="case-kicker">04 / User journey & information architecture</p><div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{(project.journey || []).map((step, index) => <div className="case-step" key={step}><span>0{index + 1}</span><strong>{step}</strong>{index < (project.journey?.length || 0) - 1 && <ChevronRight className="hidden lg:block" />}</div>)}</div></section>

            <section className="case-reflection grid gap-8 py-16 sm:py-24 lg:grid-cols-[.8fr_1.2fr]"><div><p className="case-kicker">05 / Learnings</p><h2 className="case-section-title">The part I carry forward</h2></div><div><p className="case-copy">{project.learnings || project.sideNote || 'A project is never only the final screen. It is the reasoning that makes the screen feel inevitable.'}</p><div className="mt-8 flex flex-wrap gap-2">{project.techCraft.map((tech) => <span className="case-chip" key={tech}>{tech}</span>)}</div></div></section>

            <footer className="case-next border-t border-white/10 pt-8"><span className="case-kicker">Next in the archive</span><div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><div><p className="font-mono text-xs text-[#BDB8AD]">{nextProject?.tapeNumber}</p><h2 className="mt-2 font-serif text-3xl">{nextProject?.title}</h2></div><div className="flex flex-wrap gap-3">{project.prototypeLink && <a className="case-link" href={project.prototypeLink} target="_blank" rel="noreferrer" onClick={playMechanicalClick}>Interactive prototype <ArrowUpRight size={15} /></a>}{project.liveLink && <a className="case-link" href={project.liveLink} target="_blank" rel="noreferrer" onClick={playMechanicalClick}>View live project <ArrowUpRight size={15} /></a>}{nextProject && <button className="case-link case-link-accent" onClick={() => { playMechanicalClick(); onNext(nextProject); }}>Next project <ChevronRight size={15} /></button>}</div></div></footer>
          </article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
