export interface SectionMeta {
  id: string;
  title: string;
  folder: string;
  intro: string;
}

export interface VideoItem {
  id: string;
  title: string;
  section: string;
  sectionTitle: string;
  description: string;
  tools: string[];
  orientation: 'vertical' | 'horizontal' | 'square';
  width: number;
  height: number;
  duration: number;
  score: number;
  featured: boolean;
  isHero?: boolean;
  src: string;
  poster: string;
  preview: string;
}

export interface VideosDataset {
  heroBg?: {
    src: string;
    poster: string;
  };
  sections: SectionMeta[];
  videos: VideoItem[];
}

export interface GraphicItem {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}
