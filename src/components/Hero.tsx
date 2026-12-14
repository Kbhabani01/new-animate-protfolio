import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HeroCassetteDeck } from './HeroCassetteDeck';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const reduce = useReducedMotion();
  const [isPencilInserted, setIsPencilInserted] = useState(false);

  return (
    <section id="top" className="hero-editorial">
      <div className="hero-editorial-inner">
        <div className="hero-instructions">
          <div className="hero-instruction-copy">
            <span>Pick up the pencil.</span>
            <span>Scroll to unwind.</span>
            <span>Every design has a story.</span>
            <span>Here's mine.</span>
          </div>
          <span className="hero-instruction-rule" aria-hidden />
          <button className="hero-skip-intro" type="button" onClick={() => document.querySelector('#story')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })}>
            Skip introduction <span aria-hidden>↘</span>
          </button>
        </div>

        <motion.div className="hero-cassette-stage" initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, ease: [0.16, 1, 0.3, 1] }}>
          <HeroCassetteDeck isInserted={isPencilInserted} onPencilInsert={setIsPencilInserted} className="hero-cassette-deck" />
        </motion.div>

        <div className="hero-introduction">
          <h1>Hey, I'm <em>Bhabani.</em></h1>
          <p className="hero-intro-lede">I turn complex problems into meaningful digital experiences.</p>
          <p className="sr-only">{PERSONAL_INFO.name}, {PERSONAL_INFO.title}, based in {PERSONAL_INFO.location}.</p>
        </div>
      </div>
    </section>
  );
};
