import React, { useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useTapeAudio } from '../hooks/useTapeAudio';
import { Reveal } from './Reveal';
import { TapeCard } from './TapeCard';
import { CaseStudy } from './CaseStudy';
import type { ProjectItem } from '../types';

const STORY_IDS = ['ekatraa-user', 'ekatraa-vendor', 'atithi-ekatraa', 'cinema-ux', 'nalco-complaint', 'blood-disease-ai'];
const AUDIO_IDS = ['tape-01', 'tape-02', 'tape-03', 'tape-03', 'tape-01', 'tape-02'];

export const StorySection: React.FC = () => {
  const projects = useMemo(() => STORY_IDS.map((id) => PROJECTS.find((item) => item.id === id)).filter(Boolean) as ProjectItem[], []);
  const [active, setActive] = useState<ProjectItem | null>(null);
  const [activeStory, setActiveStory] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { playMechanicalClick, playTrack } = useTapeAudio();
  const reduce = useReducedMotion();
  const activeIndex = active ? projects.findIndex((item) => item.id === active.id) : -1;
  const nextProject = activeIndex >= 0 ? projects[(activeIndex + 1) % projects.length] : undefined;

  const scrollRail = (direction: number) => {
    sectionRef.current?.querySelector<HTMLElement>('.tape-rail')?.scrollBy({ left: direction * 590, behavior: reduce ? 'auto' : 'smooth' });
  };

  const hearStory = (project: ProjectItem, index: number) => {
    playMechanicalClick();
    setActiveStory(project.id);
    playTrack(AUDIO_IDS[index] || 'tape-01');
  };

  return <section ref={sectionRef} id="story" className="story-archive relative overflow-hidden">
    <div className="story-content relative z-10">
      <Reveal className="archive-heading">
        <div><h2>The Story <em>So Far</em></h2><p>Six professional chapters in product design, interface systems and motion.</p></div>
      </Reveal>
      <div className="archive-toolbar"><span>Scroll through the work</span><div><button aria-label="Previous project" onClick={() => { playMechanicalClick(); scrollRail(-1); }}><ChevronLeft size={16} /></button><button aria-label="Next project" onClick={() => { playMechanicalClick(); scrollRail(1); }}><ChevronRight size={16} /></button></div></div>
      <div className="tape-rail" tabIndex={0} aria-label="Professional design projects">
        {projects.map((project, index) => <Reveal key={project.id} delay={reduce ? 0 : index * .05} className="tape-rail-item"><TapeCard index={index} project={project} active={activeStory === project.id} onHear={() => hearStory(project, index)} onExplore={() => { playMechanicalClick(); setActive(project); }} /></Reveal>)}
      </div>
    </div>
    <CaseStudy project={active} nextProject={nextProject} onClose={() => setActive(null)} onNext={(project) => { setActive(project); setActiveStory(project.id); }} />
  </section>;
};
