import React from 'react';
import { TapeAudioProvider } from './context/TapeAudioContext';
import { NoiseOverlay } from './components/NoiseOverlay';
import { CassetteFilmstripController } from './components/CassetteFilmstripController';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { BeyondSection } from './components/BeyondSection';
import { SocialSection } from './components/SocialSection';
import { AboutSection } from './components/AboutSection';
import { FooterCTA } from './components/FooterCTA';
import { TapeDock } from './components/TapeDock';

export const App: React.FC = () => {
  return (
    <TapeAudioProvider>
      <div className="relative min-h-screen bg-white text-ink font-sans selection:bg-cassette-orange selection:text-white">
        {/* Subtle Paper Grain & Noise Texture */}
        <NoiseOverlay />

        {/* One responsive ribbon physically connecting the hero cassette to Story */}
        <CassetteFilmstripController />

        {/* Floating Top Navigation Header */}
        <Header />

        {/* Main Sections */}
        <main>
          {/* Section 1: Hero & Pencil Drawing Layer */}
          <Hero />

          {/* Section 2: The Story So Far (Interactive Cassette Deck) */}
          <StorySection />

          {/* Section 3: Beyond the Resume (Spotlight & Motion Craft) */}
          <BeyondSection />

          {/* Section 4: Experiments & Social (Scrapbook Grid) */}
          <SocialSection />

          {/* Section 5: About (Personal Origin Story & Archival Spread) */}
          <AboutSection />
        </main>

        {/* Section 6: Interactive CTA & Analog Footer */}
        <FooterCTA />

        {/* Sticky Bottom Tape Controls Dock */}
        <TapeDock />
      </div>
    </TapeAudioProvider>
  );
};

export default App;
