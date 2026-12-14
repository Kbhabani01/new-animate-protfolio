export interface ProjectItem {
  id: string;
  tapeNumber: string;
  category: string;
  title: string;
  subtitle: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  story: string;
  techCraft: string[];
  liveLink?: string;
  prototypeLink?: string;
  githubLink?: string;
  image: string;
  audioTrack: string;
  durationString: string;
  durationSeconds: number;
  previewType?: 'ekatraa-user' | 'ekatraa-vendor' | 'atithi' | 'cinema' | 'nalco' | 'blood';
  overview?: string;
  problem?: string;
  decisions?: string[];
  journey?: string[];
  learnings?: string;
  highlightMetric?: string;
  sideNote?: string;
}

export interface SocialItem {
  id: string;
  title: string;
  category: string;
  date: string;
  description: string;
  image: string;
  link?: string;
  tags: string[];
  rotationClass: string;
}

export interface AudioTrackInfo {
  id: string;
  tapeNumber: string;
  title: string;
  subtitle: string;
  src: string;
  durationSeconds: number;
  durationString: string;
}
