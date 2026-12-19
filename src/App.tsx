import {CheckCircle2} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {About} from '@/src/components/About';
import {Achievements} from '@/src/components/Achievements';
import {BackToTop} from '@/src/components/BackToTop';
import {Certifications} from '@/src/components/Certifications';
import {Contact} from '@/src/components/Contact';
import {CustomCursor} from '@/src/components/CustomCursor';
import {FloatingResumeDeck} from '@/src/components/FloatingResumeDeck';
import {Hero} from '@/src/components/Hero';
import {LoadingScreen} from '@/src/components/LoadingScreen';
import {Navbar} from '@/src/components/Navbar';
import {Projects} from '@/src/components/Projects';
import {ResearchPublication} from '@/src/components/ResearchPublication';
import {ResumeModal} from '@/src/components/ResumeModal';
import {Skills} from '@/src/components/Skills';
import {ThreeParticleField} from '@/src/components/ThreeParticleField';
import {PROFILE} from '@/src/data/portfolioData';
import {navigateToSection} from '@/src/utils/navigation';
import {triggerResumePdfDownload} from '@/src/utils/resumePdf';

const MARQUEE_ITEMS = [
  'Software Development',
  'Web Technologies',
  'Data Visualization',
  'AI-Powered Solutions',
  'B.E. Computer Science & Engineering',
  'IJDDT 2026 Research Publication',
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [downloadToastVisible, setDownloadToastVisible] = useState(false);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !spotlightRef.current) return;
      const x = event.clientX;
      const y = event.clientY;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (spotlightRef.current) {
          spotlightRef.current.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`;
          spotlightRef.current.style.opacity = '1';
        }
      });
    };

    const handlePointerLeave = () => {
      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    document.addEventListener('mouseleave', handlePointerLeave);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  const handleDownloadResume = () => {
    triggerResumePdfDownload();
    setDownloadToastVisible(true);
    setTimeout(() => setDownloadToastVisible(false), 4500);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050816] text-slate-100">
      <LoadingScreen visible={loading} onFinish={() => setLoading(false)} />
      <CustomCursor />

      {/* 3D WebGL Particle Constellation & Orbital Rings */}
      <ThreeParticleField />

      {/* Ambient drifting gradient fields + mouse-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="animate-drift-a absolute -top-48 left-1/4 h-[520px] w-[520px] rounded-full bg-blue-600/[0.14] blur-[140px]" />
        <div className="animate-drift-b absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full bg-purple-600/[0.13] blur-[140px]" />
        <div
          ref={spotlightRef}
          style={{opacity: 0, transition: 'opacity 300ms ease'}}
          className="hidden md:block absolute top-0 left-0 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-blue-500/[0.1] via-indigo-500/[0.07] to-purple-500/[0.1] blur-[110px] will-change-transform"
        />
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero onDownloadResume={handleDownloadResume} />

        {/* Subtle editorial marquee ribbon */}
        <div
          aria-hidden="true"
          className="marquee-wrapper overflow-hidden border-y border-white/[0.07] bg-[#070b1d]/80 py-3.5"
        >
          <div className="animate-marquee flex w-max items-center gap-8 text-xs font-medium tracking-wide text-slate-400">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-blue-400/60" />
              </div>
            ))}
          </div>
        </div>

        <FloatingResumeDeck />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <ResearchPublication />
        <Achievements />
        <Contact />
      </main>

      <footer className="relative z-10 border-t border-white/[0.07] bg-[#050816]/90 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; <span className="tabular-nums">2026</span> {PROFILE.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="#floating-resume"
              onClick={(event) => {
                event.preventDefault();
                navigateToSection('floating-resume');
              }}
              className="transition-colors hover:text-slate-200"
            >
              Resume Deck
            </a>
            <a
              href="#about"
              onClick={(event) => {
                event.preventDefault();
                navigateToSection('about');
              }}
              className="transition-colors hover:text-slate-200"
            >
              About
            </a>
            <a
              href="#skills"
              onClick={(event) => {
                event.preventDefault();
                navigateToSection('skills');
              }}
              className="transition-colors hover:text-slate-200"
            >
              Skills
            </a>
            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                navigateToSection('projects');
              }}
              className="transition-colors hover:text-slate-200"
            >
              Projects
            </a>
            <a
              href="#research"
              onClick={(event) => {
                event.preventDefault();
                navigateToSection('research');
              }}
              className="transition-colors hover:text-slate-200"
            >
              Research
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="transition-colors hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
            >
              Preview Resume
            </button>
          </div>
        </div>
      </footer>

      <BackToTop />

      {/* Non-blocking PDF download toast */}
      {downloadToastVisible && (
        <div
          role="status"
          className="fixed left-5 bottom-5 z-50 flex items-center gap-3 rounded-xl border border-blue-400/35 bg-[#0b1228] px-4 py-3 text-xs text-slate-100 shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 text-blue-300 shrink-0" aria-hidden="true" />
          <span>Resume PDF downloaded.</span>
          <button
            type="button"
            onClick={() => {
              setDownloadToastVisible(false);
              setResumeOpen(true);
            }}
            className="font-semibold text-blue-300 underline-offset-2 hover:underline whitespace-nowrap"
          >
            Preview
          </button>
        </div>
      )}

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onDownloadPdf={handleDownloadResume}
      />
    </div>
  );
}
