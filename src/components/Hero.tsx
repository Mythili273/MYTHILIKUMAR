import {motion} from 'framer-motion';
import {ArrowRight, FileText, Mail, User} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {SOCIAL_ICON_MAP} from '@/src/components/SocialIcons';
import {PROFILE} from '@/src/data/portfolioData';
import {ROUTES} from '@/src/utils/navigation';

interface HeroProps {
  onViewResume: () => void;
}

export function Hero({onViewResume}: HeroProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative overflow-x-clip">
      {/* Main Hero split matching reference studio aesthetic */}
      <section className="mx-auto flex min-h-[calc(100svh-64px)] max-w-6xl items-center px-5 py-12 sm:px-6 lg:py-16">
        <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left column */}
          <div className="min-w-0 md:col-span-7">
            <motion.p
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
              className="font-mono text-sm font-medium text-accent"
            >
              &gt; Hello, world. I&apos;m
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              <span className="text-gradient">{PROFILE.name}</span>
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.46, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
              className="mt-4 text-base font-medium text-foreground/90 sm:text-lg"
            >
              {PROFILE.role}
            </motion.p>

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.46, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
              className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground"
            >
              {PROFILE.introduction}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.46, delay: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to={ROUTES.projects}
                className="btn-brand group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>Explore My Portfolio</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={onViewResume}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-2.5 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>View Resume</span>
              </button>
            </motion.div>

            {/* Social icon row */}
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.42, delay: 0.3, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 flex items-center gap-3"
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
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/50 text-muted-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Mythili Kumar"
                title={PROFILE.email}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/50 text-muted-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right column: Clean centered portrait frame with single unboxed caption */}
          <motion.div
            initial={{opacity: 0, scale: 0.96, y: 16}}
            animate={{opacity: 1, scale: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
            className="min-w-0 md:col-span-5 flex flex-col items-center"
          >
            <div className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[350px]">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-full bg-brand opacity-20 blur-3xl"
                />

                <div className="relative rounded-full bg-brand p-[3px] shadow-2xl">
                  <div className="aspect-square w-full overflow-hidden rounded-full bg-secondary">
                    {!imageFailed ? (
                      <img
                        src={PROFILE.photoUrl}
                        alt={PROFILE.photoAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setImageFailed(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-secondary p-6 text-center">
                        <User className="h-12 w-12 text-accent" aria-hidden="true" />
                        <p className="font-display text-sm font-semibold text-foreground">
                          {PROFILE.name}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted-foreground tabular-nums">
                <span className="font-semibold text-accent">B.E. CSE</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.education.period}</span>
                <span aria-hidden="true">·</span>
                <span>CGPA {PROFILE.education.cgpa}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reference-style "Let's Collaborate" closing band */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6">
        <div className="glass rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-accent">
            Let&apos;s Collaborate
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl">
            Let&apos;s Build Something <span className="text-gradient">Great.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Have a project idea, collaboration, or opportunity? I&apos;d love to hear from you.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to={ROUTES.contact}
              className="btn-brand group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={onViewResume}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-secondary/50 px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>View Resume</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
