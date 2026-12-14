import React, { useState } from 'react';
import { Sparkles, FolderArchive } from 'lucide-react';
import { AVAILABLE_IMAGE_PATHS } from '../data/portfolioData';

interface AnalogPlaceholderProps {
  src: string;
  alt: string;
  label?: string;
  aspectRatio?: string;
  className?: string;
  badge?: string;
  caption?: string;
  previewType?: 'nalco' | 'blood' | 'cinema' | 'sahnar' | 'beyond' | 'social1' | 'social2' | 'social3' | 'childhood' | 'workspace' | 'default';
}

/** Small mono chip used in the top row of every illustrated fallback. */
const Chip: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <span className={`font-mono text-[10px] uppercase tracking-wide px-2 py-1 rounded font-medium truncate min-w-0 ${className}`}>
    {children}
  </span>
);

export const AnalogPlaceholder: React.FC<AnalogPlaceholderProps> = ({
  src,
  alt,
  label: _label,
  aspectRatio = 'aspect-[16/10]',
  className = '',
  badge,
  caption,
  previewType = 'default',
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const hasAsset = AVAILABLE_IMAGE_PATHS.has(src);
  const showingImage = hasAsset && imageLoaded && !imageError;

  // Illustrated fallbacks. Each one is a flex column that fits its frame, so nothing can overlap.
  const renderArtGraphic = () => {
    switch (previewType) {
      case 'nalco':
        return (
          <div className="w-full h-full bg-[#181C24] p-4 flex flex-col gap-2 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="relative z-10 flex items-center justify-between gap-2">
              <Chip className="bg-cassette-orange text-white">NALCO · MERN</Chip>
              <span className="font-mono text-[10px] text-emerald-400 flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
              </span>
            </div>
            <div className="relative z-10 my-auto space-y-1.5">
              <div className="font-serif italic text-xl leading-tight text-[#E8E6DF]">Smart Complaint System</div>
              <p className="text-[11px] leading-snug text-slate-400 max-w-sm">Automated intake, SLA tracking &amp; a supervisor analytics dashboard</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <div className="bg-[#242A38] px-2 py-1 rounded text-[10px] font-mono border border-slate-700 whitespace-nowrap">99.8% uptime</div>
                <div className="bg-[#242A38] px-2 py-1 rounded text-[10px] font-mono border border-slate-700 whitespace-nowrap">REST API</div>
                <div className="bg-[#242A38] px-2 py-1 rounded text-[10px] font-mono border border-slate-700 whitespace-nowrap">Odisha Smelter</div>
              </div>
            </div>
            <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] text-slate-500 font-mono border-t border-slate-800 pt-2">
              <span className="truncate">DB: MongoDB Cluster</span>
              <span className="shrink-0 whitespace-nowrap">Full-Stack Eng</span>
            </div>
          </div>
        );

      case 'blood':
        return (
          <div className="w-full h-full bg-[#1A1821] p-4 flex flex-col gap-2 text-white relative overflow-hidden">
            <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-rose-900/30 blur-2xl pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between gap-2">
              <Chip className="bg-rose-600 text-white">Applied ML · Diagnostic UI</Chip>
              <span className="font-mono text-[10px] text-rose-300 shrink-0 whitespace-nowrap">Python + SciKit</span>
            </div>
            <div className="relative z-10 my-auto space-y-1.5">
              <div className="font-serif italic text-xl leading-tight text-[#F5E6E8]">Blood Disease Support System</div>
              <p className="text-[11px] leading-snug text-rose-200/70 max-w-sm">Multivariate blood-cell evaluation &amp; algorithmic prescription triage</p>
              <div className="grid grid-cols-3 gap-1.5 pt-1 text-center">
                {[
                  { k: 'WBC/RBC', v: '4.82k/µL', c: 'text-white' },
                  { k: 'Platelets', v: 'Normal', c: 'text-emerald-400' },
                  { k: 'Confidence', v: '96.4%', c: 'text-white' },
                ].map((s) => (
                  <div key={s.k} className="bg-white/5 px-1.5 py-1.5 rounded border border-white/10 min-w-0">
                    <div className="text-[9px] text-rose-300 font-mono truncate">{s.k}</div>
                    <div className={`text-xs font-semibold font-mono whitespace-nowrap ${s.c}`}>{s.v}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] text-rose-300/60 font-mono border-t border-white/10 pt-2">
              <span className="truncate">Health Tech Pipeline</span>
              <span className="shrink-0 whitespace-nowrap">Stratified K-Fold</span>
            </div>
          </div>
        );

      case 'cinema':
        return (
          <div className="w-full h-full bg-[#12131C] p-4 flex flex-col gap-2 text-white relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-500 via-cassette-orange to-red-500" />
            <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
              <Chip className="bg-amber-500 text-black font-semibold">Figma · Kinetic UI/UX</Chip>
              <span className="font-mono text-[10px] text-amber-300 shrink-0 whitespace-nowrap">Motion prototype</span>
            </div>
            <div className="relative z-10 my-auto space-y-1.5">
              <div className="font-serif italic text-xl leading-tight text-amber-50">Cinema Booking App</div>
              <p className="text-[11px] leading-snug text-slate-400 max-w-sm">Spatial seat selection, micro-haptics &amp; a dynamic digital ticket wallet</p>
              <div className="flex gap-1.5 pt-1" aria-hidden>
                {[...Array(9)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-5 h-5 rounded-t-sm flex items-center justify-center text-[9px] font-mono ${
                      i === 4 ? 'bg-cassette-orange text-white shadow-lg shadow-orange-500/40 ring-2 ring-white/50' : i % 3 === 0 ? 'bg-slate-700 text-slate-400' : 'bg-[#252836] text-slate-300'
                    }`}
                  >
                    {i === 4 ? 'E5' : ''}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] text-slate-400 font-mono border-t border-slate-800 pt-2">
              <span className="truncate">Search → Seat → Pass</span>
              <span className="shrink-0 whitespace-nowrap">60 FPS springs</span>
            </div>
          </div>
        );

      case 'beyond':
        return (
          <div className="w-full h-full bg-[#1A1917] p-5 sm:p-8 flex flex-col gap-3 text-white relative overflow-hidden">
            <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-cassette-orange/20 blur-3xl pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between gap-3">
              <Chip className="bg-[#2D2A26] border border-white/10 text-cassette-orange tracking-wider">Craft reel</Chip>
              <span className="hidden sm:inline font-mono text-[11px] text-slate-400 shrink-0 whitespace-nowrap">Full-Stack × Motion Design</span>
            </div>
            <div className="relative z-10 my-auto text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-[11px] sm:text-xs font-mono text-amber-200 max-w-full">
                <Sparkles className="w-3.5 h-3.5 text-cassette-orange shrink-0" />
                <span className="truncate">Code Feels Better When It Moves</span>
              </div>
              <h4 className="font-serif text-2xl sm:text-4xl leading-tight italic text-paper text-balance">Where Architecture Meets Delight</h4>
              <p className="text-xs text-slate-300 max-w-md mx-auto">React 19 • Framer Motion • Node.js • Tailwind • Canvas Physics • Figma</p>
            </div>
            <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400 border-t border-white/10 pt-3">
              <span className="truncate">Bhubaneswar, Odisha</span>
              <span className="shrink-0 whitespace-nowrap">Interactive Portfolio Reel</span>
            </div>
          </div>
        );

      case 'childhood':
        return (
          <div className="w-full h-full bg-[#ECE8DF] p-6 flex flex-col items-center justify-center text-center text-ink relative">
            <div className="w-16 h-16 rounded-full bg-[#DDD7CA] flex items-center justify-center mb-3 text-ink-muted">
              <span className="font-serif italic text-2xl">Udala</span>
            </div>
            <p className="font-serif italic text-lg text-ink">Mayurbhanj, Odisha</p>
            <p className="text-xs text-ink-muted max-w-[200px] mt-1 font-mono">Roots, curiosity &amp; first lines of code in C &amp; Java</p>
          </div>
        );

      case 'workspace':
        return (
          <div className="w-full h-full bg-[#E5E1D6] p-6 flex flex-col items-center justify-center text-center text-ink relative">
            <div className="w-16 h-16 rounded-full bg-[#D6D0C2] flex items-center justify-center mb-3 text-cassette-orange">
              <span className="font-mono text-lg font-bold">2027</span>
            </div>
            <p className="font-serif italic text-lg text-ink">GITA Autonomous College</p>
            <p className="text-xs text-ink-muted max-w-[220px] mt-1 font-mono">Bhubaneswar • B.Tech Computer Science Engineering</p>
          </div>
        );

      default:
        return (
          <div className="w-full h-full bg-[#F2EFE8] flex flex-col items-center justify-center p-6 text-center text-ink">
            <FolderArchive className="w-8 h-8 text-ink-muted mb-2 stroke-1" />
            <span className="font-serif italic text-base text-ink">{alt}</span>
            <span className="text-[11px] font-mono text-ink-muted mt-1">Interactive Case Media</span>
          </div>
        );
    }
  };

  return (
    <div
      className={`relative rounded-xl overflow-hidden border border-[#E3DFD5] bg-[#EFECE4] shadow-paper ${aspectRatio} ${className}`}
      // While the real image is missing, hover to see which file to drop in (dev only).
      title={import.meta.env.DEV && !hasAsset ? `Illustrated fallback for missing optional asset: public${src}` : undefined}
    >
      {hasAsset && !imageError && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Illustrated fallback carries its own labels, so the badge below only appears on real photos. */}
      {!showingImage && <div className="absolute inset-0 w-full h-full">{renderArtGraphic()}</div>}

      {showingImage && badge && (
        <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-[#F7F5F0]/90 backdrop-blur-md border border-[#E3DFD5] text-[11px] font-mono font-medium text-ink shadow-sm">
          {badge}
        </div>
      )}

      {showingImage && caption && (
        <div className="absolute bottom-2.5 left-2.5 z-10 px-2.5 py-1 rounded bg-[#F7F5F0]/90 backdrop-blur-md border border-[#E3DFD5] text-[11px] font-serif italic text-ink shadow-sm">
          {caption}
        </div>
      )}
    </div>
  );
};
