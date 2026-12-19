import {motion, useScroll, useTransform} from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Code2,
  Download,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  User,
} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {TiltCard3D} from '@/src/components/TiltCard3D';
import {PROFILE} from '@/src/data/portfolioData';
import {navigateToSection} from '@/src/utils/navigation';

interface HeroProps {
  onDownloadResume: () => void;
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function LeetCodeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

const SOCIAL_ICON_MAP = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  leetcode: LeetCodeIcon,
} as const;

const FLOATING_BADGE_CONFIG = [
  {
    label: 'Computer Science Student',
    icon: GraduationCap,
    duration: 5.2,
    yOffset: -4,
  },
  {
    label: 'Web Developer',
    icon: Globe,
    duration: 6.1,
    yOffset: -5,
  },
  {
    label: 'Python & Java',
    icon: Code2,
    duration: 5.6,
    yOffset: -4,
  },
  {
    label: 'Project Builder',
    icon: Layers,
    duration: 6.5,
    yOffset: -5,
  },
  {
    label: 'Data Visualization',
    icon: BarChart3,
    duration: 5.9,
    yOffset: -4,
  },
];

function TypingIntroduction({text}: {text: string}) {
  const [displayedCount, setDisplayedCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) {
      setDisplayedCount(text.length);
      setDone(true);
      return;
    }

    let index = 0;
    const interval = window.setInterval(() => {
      index += 2;
      if (index >= text.length) {
        setDisplayedCount(text.length);
        setDone(true);
        window.clearInterval(interval);
      } else {
        setDisplayedCount(index);
      }
    }, 24);

    return () => window.clearInterval(interval);
  }, [text]);

  return (
    <p className="mt-5 min-h-[4.75rem] max-w-[60ch] text-base leading-relaxed text-slate-300 sm:text-[17px]">
      <span>{text.slice(0, displayedCount)}</span>
      <span
        aria-hidden="true"
        className={`ml-1 inline-block h-4 w-0.5 align-middle bg-blue-400 ${
          done ? 'opacity-0 transition-opacity duration-500' : 'animate-pulse'
        }`}
      />
    </p>
  );
}

export function Hero({onDownloadResume}: HeroProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const visualParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const copyParallaxY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-x-clip pt-8 pb-12 sm:pt-10 sm:pb-14 lg:flex lg:min-h-[calc(100svh-68px)] lg:items-center lg:py-10"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left column: Heading, Subtitle, Typing Intro, 3 CTAs, Socials */}
          <motion.div
            style={{y: copyParallaxY}}
            className="min-w-0 md:col-span-7 lg:col-span-7"
          >
            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="text-xs font-semibold tracking-[0.18em] text-blue-300"
            >
              Interactive Digital Portfolio
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl xl:text-[3.35rem] lg:leading-[1.08]"
            >
              <span className="gradient-accent-text">{PROFILE.heroHeading}</span>
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="mt-3.5 font-display text-base font-medium text-slate-200 sm:text-lg"
            >
              {PROFILE.role}
            </motion.p>

            <TypingIntroduction text={PROFILE.introduction} />

            {/* Three action buttons: stacked full-width on mobile, 1+2 balanced grid on tablet, single clean row on desktop */}
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-nowrap lg:items-center lg:gap-2.5"
            >
              <a
                href="#floating-resume"
                onClick={(event) => {
                  event.preventDefault();
                  navigateToSection('floating-resume');
                }}
                className="group inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-white gradient-accent-button whitespace-nowrap shrink-0 sm:col-span-2 lg:w-auto xl:gap-2 xl:px-4 xl:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816]"
              >
                <span>Explore My Portfolio</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="group inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#0c142e]/85 px-3.5 py-2.5 text-[13px] font-medium text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/50 hover:shadow-[0_10px_28px_-10px_rgba(59,130,246,0.45)] whitespace-nowrap shrink-0 lg:w-auto xl:gap-2 xl:px-4 xl:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Download
                  className="h-4 w-4 shrink-0 text-blue-300 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Download My Resume</span>
              </button>

              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  navigateToSection('contact');
                }}
                className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-transparent px-3.5 py-2.5 text-[13px] font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400/50 hover:bg-white/[0.04] hover:text-white whitespace-nowrap shrink-0 lg:w-auto xl:gap-2 xl:px-4 xl:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Mail className="h-4 w-4 shrink-0 text-purple-300" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.32, ease: [0.16, 1, 0.3, 1]}}
              className="mt-7 flex items-center gap-3"
            >
              {PROFILE.socials.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-[#0c142e]/75 text-slate-300 transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:border-blue-400/50 hover:text-white hover:shadow-[0_12px_28px_-8px_rgba(59,130,246,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Icon />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right column: Centered floating 3D portrait frame + neatly spaced non-overlapping role badges */}
          <motion.div
            style={{y: visualParallaxY}}
            className="min-w-0 md:col-span-5 lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="flex w-full max-w-[300px] sm:max-w-[320px] lg:max-w-[340px] xl:max-w-[360px] flex-col items-center">
              {/* Slow vertical floating 3D portrait container */}
              <motion.div
                animate={{y: [0, -7, 0]}}
                transition={{
                  repeat: Infinity,
                  duration: 5.5,
                  ease: 'easeInOut',
                }}
                className="w-full"
              >
                <TiltCard3D maxTilt={7} className="group w-full rounded-3xl">
                  {/* Breathing electric blue + purple aura */}
                  <div
                    aria-hidden="true"
                    className="animate-aura pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-blue-600/35 via-indigo-500/20 to-purple-600/35 blur-2xl"
                  />

                  {/* Elegant rounded-rectangle card frame with subtle gradient border */}
                  <div className="relative rounded-3xl bg-gradient-to-br from-blue-400/70 via-indigo-400/45 to-purple-500/70 p-[2px] shadow-[0_24px_60px_-20px_rgba(59,130,246,0.5)]">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-[#090f24]">
                      {!imageFailed ? (
                        <img
                          src={PROFILE.photoUrl}
                          alt={PROFILE.photoAlt}
                          referrerPolicy="no-referrer"
                          onError={() => setImageFailed(true)}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 to-[#0d142c] p-6 text-center">
                          <User className="h-12 w-12 text-blue-400/70" aria-hidden="true" />
                          <p className="font-display text-base font-medium text-slate-200">
                            {PROFILE.name}
                          </p>
                        </div>
                      )}

                      {/* Subtle animated light reflection overlay */}
                      <motion.div
                        aria-hidden="true"
                        animate={{x: ['-120%', '180%']}}
                        transition={{
                          repeat: Infinity,
                          repeatDelay: 4.5,
                          duration: 2.4,
                          ease: 'easeInOut',
                        }}
                        className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050816]/45 to-transparent"
                      />
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            </div>

            {/* Properly spaced floating skill badges neatly arranged below portrait (zero face/image overlap) */}
            <div className="mt-5 flex w-full max-w-[440px] flex-wrap items-center justify-center gap-2">
              {FLOATING_BADGE_CONFIG.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{opacity: 0, scale: 0.92, y: 8}}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: [0, item.yOffset, 0],
                    }}
                    transition={{
                      opacity: {duration: 0.45, delay: 0.25 + idx * 0.06},
                      scale: {duration: 0.45, delay: 0.25 + idx * 0.06},
                      y: {
                        repeat: Infinity,
                        duration: item.duration,
                        ease: 'easeInOut',
                        delay: idx * 0.3,
                      },
                    }}
                    whileHover={{scale: 1.04}}
                    className="glass-surface-interactive inline-flex max-w-full items-center gap-1.5 rounded-xl px-3 py-1.5 shadow-[0_10px_24px_-12px_rgba(59,130,246,0.4)]"
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-blue-300"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium text-slate-100 leading-tight whitespace-nowrap">
                      {item.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
