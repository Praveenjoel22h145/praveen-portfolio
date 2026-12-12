import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import videosPayload from './data/videos.json';
import graphicsPayload from './data/graphics.json';
import type { GraphicItem, VideoItem, VideosDataset } from './types';
import { CustomCursor } from './components/CustomCursor';
import { FilmGrain } from './components/FilmGrain';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WorkSection } from './components/WorkSection';
import { GraphicDesign } from './components/GraphicDesign';
import { Skills } from './components/Skills';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { VideoLightbox } from './components/VideoLightbox';
import { GraphicLightbox } from './components/GraphicLightbox';

const dataset = videosPayload as VideosDataset;
const graphics = graphicsPayload as GraphicItem[];

export function App() {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [activeGraphicId, setActiveGraphicId] = useState<string | null>(null);

  const orderedVideos = useMemo(() => dataset.videos, []);

  const heroVideo = useMemo(
    () => orderedVideos.find((v) => v.isHero) ?? orderedVideos[0],
    [orderedVideos]
  );

  const activeVideoIndex = useMemo(
    () => (activeVideoId ? orderedVideos.findIndex((v) => v.id === activeVideoId) : -1),
    [activeVideoId, orderedVideos]
  );
  const activeVideo: VideoItem | null =
    activeVideoIndex >= 0 ? orderedVideos[activeVideoIndex] : null;

  const activeGraphicIndex = useMemo(
    () => (activeGraphicId ? graphics.findIndex((g) => g.id === activeGraphicId) : -1),
    [activeGraphicId]
  );
  const activeGraphic: GraphicItem | null =
    activeGraphicIndex >= 0 ? graphics[activeGraphicIndex] : null;

  const handlePrevVideo = useCallback(() => {
    if (orderedVideos.length === 0 || activeVideoIndex < 0) return;
    const prevIdx = (activeVideoIndex - 1 + orderedVideos.length) % orderedVideos.length;
    setActiveVideoId(orderedVideos[prevIdx].id);
  }, [activeVideoIndex, orderedVideos]);

  const handleNextVideo = useCallback(() => {
    if (orderedVideos.length === 0 || activeVideoIndex < 0) return;
    const nextIdx = (activeVideoIndex + 1) % orderedVideos.length;
    setActiveVideoId(orderedVideos[nextIdx].id);
  }, [activeVideoIndex, orderedVideos]);

  const handlePrevGraphic = useCallback(() => {
    if (graphics.length === 0 || activeGraphicIndex < 0) return;
    const prevIdx = (activeGraphicIndex - 1 + graphics.length) % graphics.length;
    setActiveGraphicId(graphics[prevIdx].id);
  }, [activeGraphicIndex]);

  const handleNextGraphic = useCallback(() => {
    if (graphics.length === 0 || activeGraphicIndex < 0) return;
    const nextIdx = (activeGraphicIndex + 1) % graphics.length;
    setActiveGraphicId(graphics[nextIdx].id);
  }, [activeGraphicIndex]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080D1A] text-[#F8FAFC]">
        <FilmGrain />
        <CustomCursor />
        <Navbar />

        <main>
          {heroVideo && (
            <Hero
              heroVideo={heroVideo}
              heroBg={dataset.heroBg}
              onWatchShowreel={(video) => setActiveVideoId(video.id)}
            />
          )}
          <About />
          <WorkSection
            sections={dataset.sections}
            videos={orderedVideos}
            onSelectVideo={(video) => setActiveVideoId(video.id)}
          />
          <GraphicDesign
            graphics={graphics}
            onSelectGraphic={(item) => setActiveGraphicId(item.id)}
          />
          <Skills />
          <Process />
          <Contact />
        </main>

        <Footer />

        <VideoLightbox
          video={activeVideo}
          onClose={() => setActiveVideoId(null)}
          onPrev={handlePrevVideo}
          onNext={handleNextVideo}
          hasMultiple={orderedVideos.length > 1}
        />

        <GraphicLightbox
          graphic={activeGraphic}
          onClose={() => setActiveGraphicId(null)}
          onPrev={handlePrevGraphic}
          onNext={handleNextGraphic}
          hasMultiple={graphics.length > 1}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
