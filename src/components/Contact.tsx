import {motion} from 'framer-motion';
import {Check, Copy, Mail, Send} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import {SOCIAL_ICON_MAP} from '@/src/components/SocialIcons';
import {PROFILE} from '@/src/data/portfolioData';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatusMessage(`Email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatusMessage('Please fill in your name, email, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatusMessage('Your email client has been prepared with this message.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={{opacity: 0, y: 16}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      >
        <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent">
          07 · Contact
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
          Let&apos;s build something <span className="text-gradient">together</span>
        </h1>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Direct Channels */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.46, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
          className="glass flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-5"
        >
          <div>
            <p className="font-mono text-xs text-accent">Direct Channels</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
              Connect
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Reach out directly via email or social profiles for software development
              collaborations, web projects, or opportunities.
            </p>

            <div className="mt-8 border-t border-border pt-6">
              <p className="font-mono text-xs text-muted-foreground">Email</p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="break-all">{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <p className="font-mono text-xs text-muted-foreground">Profiles</p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              {PROFILE.socials.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Send a Message */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.46, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
          className="glass rounded-3xl p-7 sm:p-8 lg:col-span-7"
        >
          <h2 className="font-display text-xl font-bold text-foreground">
            Send a Message
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Fill out the fields below to open a pre-addressed email draft.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-foreground">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                className="mt-2 w-full rounded-xl border border-input bg-background/70 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/40"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-foreground">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-input bg-background/70 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/40"
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="contact-message" className="block text-xs font-medium text-foreground">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write your message here..."
              className="mt-2 w-full rounded-xl border border-input bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              className="btn-brand inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Message</span>
            </button>

            {statusMessage && (
              <p role="status" className="text-xs font-medium text-accent">
                {statusMessage}
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
