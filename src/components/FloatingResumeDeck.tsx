import {motion} from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Code2,
  Cpu,
  FolderGit2,
  GraduationCap,
  Mail,
  Trophy,
  User,
} from 'lucide-react';
import {useNavigate} from 'react-router-dom';
import {TiltCard3D} from '@/src/components/TiltCard3D';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  RESEARCH_PUBLICATION,
  SKILL_CATEGORIES,
} from '@/src/data/portfolioData';
import {ROUTES} from '@/src/utils/navigation';

interface DeckCard {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  targetId: string;
  icon: typeof User;
  floatOffset: number;
  floatDuration: number;
  accentClass: string;
}

const RESUME_DECK_CARDS: DeckCard[] = [
  {
    id: 'deck-about',
    title: 'About Me',
    subtitle: 'Profile Summary',
    summary:
      'CSE student passionate about software development, web technologies, data visualization & AI solutions.',
    targetId: ROUTES.about,
    icon: User,
    floatOffset: -8,
    floatDuration: 5.2,
    accentClass: 'from-blue-500/25 to-indigo-500/20 text-blue-300 border-blue-400/25',
  },
  {
    id: 'deck-education',
    title: 'Education',
    subtitle: `${PROFILE.education.period} · CGPA ${PROFILE.education.cgpa}`,
    summary: `${PROFILE.education.degree} at ${PROFILE.education.institution}.`,
    targetId: ROUTES.education,
    icon: GraduationCap,
    floatOffset: -10,
    floatDuration: 6.0,
    accentClass: 'from-indigo-500/25 to-purple-500/20 text-indigo-300 border-indigo-400/25',
  },
  {
    id: 'deck-skills',
    title: 'Technical Skills',
    subtitle: `${SKILL_CATEGORIES.length} Skill Categories`,
    summary:
      'Python, Java, JavaScript, HTML, CSS, SQL, MySQL, Power BI, Git, and GitHub.',
    targetId: ROUTES.skills,
    icon: Code2,
    floatOffset: -7,
    floatDuration: 5.5,
    accentClass: 'from-blue-500/25 to-cyan-500/20 text-blue-300 border-blue-400/25',
  },
  {
    id: 'deck-projects',
    title: 'Projects',
    subtitle: `${PROJECTS.length} Selected Works`,
    summary:
      'MediSetu AI Triage, Shadow Vision (SIH 2026 Concept), Chatbot, and Chemical Fleet Manager.',
    targetId: ROUTES.projects,
    icon: FolderGit2,
    floatOffset: -9,
    floatDuration: 6.4,
    accentClass: 'from-purple-500/25 to-blue-500/20 text-purple-300 border-purple-400/25',
  },
  {
    id: 'deck-certifications',
    title: 'Certifications',
    subtitle: `${CERTIFICATIONS.length} Verified Programs`,
    summary:
      'Case Consilium – 2026, TVS Credit E.P.I.C 8.0 (Analytics & IT), and Forage Solutions Architecture.',
    targetId: ROUTES.certifications,
    icon: Award,
    floatOffset: -8,
    floatDuration: 5.8,
    accentClass: 'from-violet-500/25 to-indigo-500/20 text-purple-300 border-purple-400/25',
  },
  {
    id: 'deck-research',
    title: 'Research Publication',
    subtitle: `${RESEARCH_PUBLICATION.year} · IJDDT`,
    summary:
      'Humanity Lifeline: A Resilient Communication and Sensor Network Framework for Disaster Response.',
    targetId: ROUTES.research,
    icon: BookOpen,
    floatOffset: -11,
    floatDuration: 6.2,
    accentClass: 'from-blue-500/25 to-purple-500/25 text-blue-200 border-blue-400/30',
  },
  {
    id: 'deck-achievements',
    title: 'Achievements',
    subtitle: `${ACHIEVEMENTS.length} Key Milestones`,
    summary:
      '8.89 CGPA standing, peer-reviewed IJDDT research publication, and national challenge milestones.',
    targetId: ROUTES.achievements,
    icon: Trophy,
    floatOffset: -7,
    floatDuration: 5.4,
    accentClass: 'from-indigo-500/25 to-blue-500/20 text-indigo-300 border-indigo-400/25',
  },
  {
    id: 'deck-contact',
    title: 'Contact Information',
    subtitle: 'Direct & Social Profiles',
    summary: `Reach out via ${PROFILE.email}, LinkedIn, GitHub (Mythili273), or LeetCode.`,
    targetId: ROUTES.contact,
    icon: Mail,
    floatOffset: -9,
    floatDuration: 6.1,
    accentClass: 'from-purple-500/25 to-indigo-500/20 text-purple-300 border-purple-400/25',
  },
];

export function FloatingResumeDeck() {
  const navigate = useNavigate();
  const handleNavigate = (targetPath: string) => {
    navigate(targetPath);
  };

  return (
    <section
      id="floating-resume"
      className="scroll-mt-20 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col gap-3 max-w-2xl"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-blue-300">
            <Cpu className="h-4 w-4" aria-hidden="true" />
            <span>Interactive Resume Experience</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Explore the floating resume deck
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Select any floating card below to glide directly to its complete, verified
            resume section.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RESUME_DECK_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{opacity: 0, y: 28, scale: 0.96}}
                whileInView={{opacity: 1, y: 0, scale: 1}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <motion.div
                  animate={{y: [0, card.floatOffset, 0]}}
                  transition={{
                    repeat: Infinity,
                    duration: card.floatDuration,
                    ease: 'easeInOut',
                    delay: index * 0.25,
                  }}
                >
                  <TiltCard3D maxTilt={10} className="group h-full">
                    <button
                      type="button"
                      onClick={() => handleNavigate(card.targetId)}
                      className="glass-surface-interactive flex h-full w-full flex-col justify-between rounded-2xl p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${card.accentClass} transition-transform duration-200 group-hover:scale-110`}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>

                          <ArrowUpRight
                            className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-300"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="mt-5 font-display text-lg font-semibold text-white">
                          {card.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-blue-300/90 tabular-nums">
                          {card.subtitle}
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-slate-300">
                          {card.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center gap-1.5 border-t border-white/[0.07] pt-3.5 text-xs font-medium text-slate-300 transition-colors group-hover:text-white">
                        <span>Open Section</span>
                      </div>
                    </button>
                  </TiltCard3D>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
