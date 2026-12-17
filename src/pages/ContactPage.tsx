import { useState, useEffect, useRef, FormEvent } from 'react';
import { Copy, Check, ArrowUpRight, Send, CheckCircle2, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const TOPICS = [
  'Web / Backend Role (PHP, Laravel, CodeIgniter)',
  'Python / Junior Django Role',
  'Full-Stack React / PWA Engineering',
  'AI-Assisted Web & App Development',
  'General Inquiry',
];

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rotation: number;
  vr: number;
  opacity: number;
}

export function ContactPage() {
  const [copyStatus, setCopyStatus] = useState('');
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);

  const [toastSender, setToastSender] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!toastSender) return;
    const timer = window.setTimeout(() => setToastSender(null), 6500);
    return () => window.clearTimeout(timer);
  }, [toastSender]);

  useEffect(() => {
    if (!showConfetti) return;
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShowConfetti(false);
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#B7C4FF', '#FFB77D', '#0037B0', '#904D00', '#1D4ED8', '#FFB59C'];
    const pieces: ConfettiPiece[] = Array.from({ length: 75 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35 + (Math.random() - 0.5) * 80,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 10 - 3,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.2,
      opacity: 1,
    }));

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28; // gravity
        p.vx *= 0.99;
        p.rotation += p.vr;
        if (elapsed > 1600) {
          p.opacity = Math.max(0, p.opacity - 0.025);
        }
        if (p.opacity > 0 && p.y < canvas.height + 40) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }

      if (alive && elapsed < 3000) {
        frameId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setShowConfetti(false);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [showConfetti]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyStatus('Email address copied to clipboard.');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyStatus(`Email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honey) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFeedback('Please complete your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFeedback('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    setFallbackMailto(null);
    setFeedback('Sending message...');

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `Portfolio inquiry — ${topic}`
    )}&body=${encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    )}`;

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _replyto: trimmedEmail,
          topic,
          message: trimmedMessage,
          _subject: `New portfolio message — ${topic}`,
          _template: 'table',
        }),
      });

      const data = await res.json().catch(() => null);
      const isSuccess =
        res.ok && (data?.success === true || data?.success === 'true');

      if (!isSuccess) {
        throw new Error(data?.message || 'Request failed');
      }

      setFeedback(`Message sent — thank you, ${trimmedName}.`);
      setToastSender(trimmedName);
      setShowConfetti(true);
      setName('');
      setEmail('');
      setTopic(TOPICS[0]);
      setMessage('');
    } catch {
      setFallbackMailto(mailtoHref);
      setFeedback(
        `Could not send right now — please email ${PROFILE.email} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main id="main" className="flex-1">
      {showConfetti && (
        <canvas
          ref={confettiCanvasRef}
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-50"
        />
      )}

      {toastSender && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-40 max-w-sm rounded-md border border-dark-primary bg-dark-surface-container-low p-gutter-md shadow-lg flex items-start gap-gutter-md"
        >
          <CheckCircle2
            className="w-5 h-5 text-dark-primary shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-gutter-xs flex-1">
            <strong className="font-title text-title-md text-dark-on-surface">
              Message delivered
            </strong>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Thank you, {toastSender}. Your inquiry was sent to {PROFILE.email}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setToastSender(null)}
            aria-label="Dismiss notification"
            className="text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer p-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <section className="max-w-[1200px] mx-auto px-gutter-md lg:px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Direct Details & Availability */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-dark-secondary uppercase">
                Let’s connect
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-balance">
                Start a conversation
              </h1>
              <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                Looking for someone to join your development team? I’m open to PHP, Laravel,
                CodeIgniter, web and backend roles, Python and junior Django opportunities, and
                full-stack React / AI-assisted web development.
              </p>
            </div>

            <article className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-primary uppercase">
                  Direct email
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-headline text-headline-md text-dark-on-surface underline underline-offset-4 hover:text-dark-primary transition-colors duration-state-change ease-state-change break-all"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <Check className="w-[18px] h-[18px]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-[18px] h-[18px]" aria-hidden="true" />
                  )}
                  <span className="font-body text-label-lg">Copy email address</span>
                </button>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-dark-primary hover:underline underline-offset-4 whitespace-nowrap"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-dark-on-surface hover:text-dark-primary hover:underline underline-offset-4 whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.gumroadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-dark-on-surface hover:text-dark-primary hover:underline underline-offset-4 whitespace-nowrap"
                >
                  <span>Gumroad</span>
                  <ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>
              </div>

              {copyStatus && (
                <span
                  role="status"
                  aria-live="polite"
                  className="font-label text-label-md text-dark-secondary"
                >
                  {copyStatus}
                </span>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-dark-outline-variant">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-dark-secondary uppercase">
                    Location
                  </span>
                  <p className="font-body text-body-md text-dark-on-surface">{PROFILE.location}</p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-dark-secondary uppercase">
                    Availability
                  </span>
                  <p className="font-body text-body-md text-dark-on-surface-variant text-balance">
                    Open to remote &amp; on-site roles
                  </p>
                </div>
              </div>
            </article>
          </div>

          {/* Right Column: Message Form */}
          <div className="lg:col-span-7">
            <article
              id="contact-form"
              className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg"
            >
              <header className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-dark-outline-variant">
                <h2 className="font-headline text-headline-md text-dark-on-surface">
                  Send a message
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Share a role, project scope, or question and I’ll respond by email.
                </p>
              </header>

              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="senderName"
                      className="font-label text-label-md text-dark-on-surface"
                    >
                      Your name
                    </label>
                    <input
                      id="senderName"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ananya Menon"
                      className="w-full rounded border border-dark-outline-variant bg-dark-surface text-dark-on-surface placeholder:text-dark-on-surface-variant/60 px-gutter-md py-gutter-sm font-body text-body-md focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="senderEmail"
                      className="font-label text-label-md text-dark-on-surface"
                    >
                      Email address
                    </label>
                    <input
                      id="senderEmail"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded border border-dark-outline-variant bg-dark-surface text-dark-on-surface placeholder:text-dark-on-surface-variant/60 px-gutter-md py-gutter-sm font-body text-body-md focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="inquiryTopic"
                    className="font-label text-label-md text-dark-on-surface"
                  >
                    Role or topic
                  </label>
                  <select
                    id="inquiryTopic"
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded border border-dark-outline-variant bg-dark-surface text-dark-on-surface px-gutter-md py-gutter-sm font-body text-body-md focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="senderMessage"
                    className="font-label text-label-md text-dark-on-surface"
                  >
                    Message
                  </label>
                  <textarea
                    id="senderMessage"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me a little about the team, role, or timeline..."
                    className="w-full rounded border border-dark-outline-variant bg-dark-surface text-dark-on-surface placeholder:text-dark-on-surface-variant/60 px-gutter-md py-gutter-sm font-body text-body-md focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container hover:text-dark-on-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-[18px] h-[18px]" aria-hidden="true" />
                    <span className="font-body text-label-lg">Send message</span>
                  </button>

                  <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-wrap items-center gap-gutter-sm font-label text-label-md text-dark-secondary"
                  >
                    <span>{feedback}</span>
                    {fallbackMailto && (
                      <a
                        href={fallbackMailto}
                        className="text-dark-primary underline underline-offset-4 hover:text-dark-on-surface"
                      >
                        Open in email app
                      </a>
                    )}
                  </div>
                </div>
              </form>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
