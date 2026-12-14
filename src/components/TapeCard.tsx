import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import type { ProjectItem } from '../types';
import { AnalogPlaceholder } from './AnalogPlaceholder';

interface TapeCardProps {
  index: number;
  project: ProjectItem;
  active?: boolean;
  onHear: () => void;
  onExplore: () => void;
}

const STORY_COPY = [
  ['Designing for celebrations', 'Simplifying the event discovery and booking experience.'],
  ['Making complexity simple', 'Designing service management, pricing, packages and payment experiences.'],
  ['Celebrations without borders', 'Connecting international guests with Indian celebrations.'],
  ['Reimagining movie nights', 'Designing an intuitive cinema booking experience.'],
  ['Designing for efficiency', 'Contributing to complaint tracking and enterprise workflow experiences.'],
  ['Where design meets intelligence', 'Designing a user-friendly interface for AI-assisted health predictions.'],
];

const PREVIEW_TYPES: Record<string, 'nalco' | 'blood' | 'cinema' | 'default'> = {
  'nalco-complaint': 'nalco',
  'blood-disease-ai': 'blood',
  'cinema-ux': 'cinema',
};

export const TapeCard: React.FC<TapeCardProps> = ({ index, project, active = false, onHear, onExplore }) => {
  const [headline, description] = STORY_COPY[index] || [project.title, project.subtitle];
  const previewType = PREVIEW_TYPES[project.id] || 'default';
  const hasSuppliedCover = /\.(png|jpe?g)$/i.test(project.image);
  const hasIntentionalFallback = Boolean(project.previewType);

  return (
    <motion.article
      className={`story-project-card ${active ? 'is-active' : ''}`}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      aria-current={active ? 'true' : undefined}
    >
      <div className="story-cover-wrap">
        <AnalogPlaceholder
          src={project.image}
          alt={`${project.title} project cover`}
          previewType={previewType}
          className="story-cover"
        />
        <div className="story-cover-wash" aria-hidden />
        {!hasSuppliedCover && !hasIntentionalFallback && <div className="story-cover-placeholder" aria-label="Project cover placeholder">
          <span>ORIGINAL PROJECT COVER</span>
          <small>PLACEHOLDER — ADD SCREENSHOTS</small>
        </div>}
        <div className="story-card-actions">
          <button type="button" onClick={onHear} aria-label={`Hear the story of ${project.title}`}>
            <Play size={13} fill="currentColor" /> Hear it
          </button>
          <button type="button" onClick={onExplore} aria-label={`Explore ${project.title}`}>
            Explore work <ArrowUpRight size={14} />
          </button>
        </div>
        <span className="story-tape-number">TAPE {String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="story-card-copy">
        <h3>{headline}</h3>
        <p className="story-project-name">{project.title}</p>
        <p>{description}</p>
      </div>
    </motion.article>
  );
};
