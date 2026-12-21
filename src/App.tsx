import {CheckCircle2} from 'lucide-react';
import {useLayoutEffect, useState} from 'react';
import {Navigate, Route, Routes, useLocation} from 'react-router-dom';
import {About} from '@/src/components/About';
import {Achievements} from '@/src/components/Achievements';
import {BackToTop} from '@/src/components/BackToTop';
import {Certifications} from '@/src/components/Certifications';
import {Contact} from '@/src/components/Contact';
import {EducationPage} from '@/src/components/EducationPage';
import {Experience} from '@/src/components/Experience';
import {Footer} from '@/src/components/Footer';
import {Hero} from '@/src/components/Hero';
import {Navbar} from '@/src/components/Navbar';
import {Projects} from '@/src/components/Projects';
import {ResearchPublication} from '@/src/components/ResearchPublication';
import {ResumeModal} from '@/src/components/ResumeModal';
import {ResumePage} from '@/src/components/ResumePage';
import {Skills} from '@/src/components/Skills';
import {ROUTES, scrollToTopInstant} from '@/src/utils/navigation';
import {triggerResumePdfDownload} from '@/src/utils/resumePdf';

function RouteScrollReset() {
  const {pathname} = useLocation();
  useLayoutEffect(() => {
    scrollToTopInstant();
  }, [pathname]);
  return null;
}

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [downloadToastVisible, setDownloadToastVisible] = useState(false);

  const handleDownloadResume = () => {
    triggerResumePdfDownload();
    setDownloadToastVisible(true);
    setTimeout(() => setDownloadToastVisible(false), 4500);
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      {/* Subtle architectural grid & soft cool ambient radial lighting */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-primary/15 blur-[130px]" />
        <div className="absolute top-1/4 -right-32 h-[420px] w-[420px] rounded-full bg-accent/12 blur-[130px]" />
      </div>

      <a
        href="#main"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <RouteScrollReset />
      <Navbar onDownloadResume={handleDownloadResume} />

      <main id="main" className="relative z-10 flex-1">
        <Routes>
          <Route
            path={ROUTES.home}
            element={<Hero onViewResume={() => setResumeOpen(true)} />}
          />
          <Route path="/home" element={<Navigate to={ROUTES.home} replace />} />
          <Route
            path={ROUTES.about}
            element={<About onViewResume={() => setResumeOpen(true)} />}
          />
          <Route path={ROUTES.education} element={<EducationPage />} />
          <Route path={ROUTES.skills} element={<Skills />} />
          <Route path={ROUTES.projects} element={<Projects />} />
          <Route path={ROUTES.achievements} element={<Achievements />} />
          <Route path={ROUTES.experience} element={<Experience />} />
          <Route path={ROUTES.certifications} element={<Certifications />} />
          <Route path={ROUTES.research} element={<ResearchPublication />} />
          <Route path={ROUTES.contact} element={<Contact />} />
          <Route
            path={ROUTES.resume}
            element={<ResumePage onDownloadPdf={handleDownloadResume} />}
          />
          <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />

      {/* Non-blocking PDF download toast */}
      {downloadToastVisible && (
        <div
          role="status"
          className="no-print fixed left-5 bottom-5 z-50 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-xs text-foreground shadow-xl backdrop-blur-md"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span>Resume PDF downloaded.</span>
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
