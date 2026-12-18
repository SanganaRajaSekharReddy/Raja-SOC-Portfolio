import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { person, violetAssets } from '../../data/socPortfolioAdapter';
import MagneticButton from '../common/MagneticButton';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // honeypot trap for automated spam
};

const COOLDOWN_MS = 60_000;
const WINDOW_MS = 15 * 60_000;
const MAX_SUBMISSIONS_PER_WINDOW = 3;
const MIN_FILL_TIME_MS = 1_500;
const RATE_STORAGE_KEY = 'raja_soc_contact_timestamps';

function readRecentTimestamps() {
  try {
    const raw = window.localStorage.getItem(RATE_STORAGE_KEY);
    if (!raw) return [];
    const now = Date.now();
    return JSON.parse(raw).filter(
      (ts) => typeof ts === 'number' && now - ts < WINDOW_MS
    );
  } catch {
    return [];
  }
}

function recordSubmissionTimestamp(ts) {
  try {
    const next = [...readRecentTimestamps(), ts].slice(-MAX_SUBMISSIONS_PER_WINDOW);
    window.localStorage.setItem(RATE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / privacy mode restrictions
  }
}

export default function ContactSection({ sendMessage }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copied, setCopied] = useState(false);
  const [cooldownSec, setCooldownSec] = useState(0);
  const mountedAtRef = useRef(Date.now());

  useEffect(() => {
    const syncCooldown = () => {
      const timestamps = readRecentTimestamps();
      if (!timestamps.length) {
        setCooldownSec(0);
        return;
      }
      const lastTs = timestamps[timestamps.length - 1];
      const elapsed = Date.now() - lastTs;
      if (timestamps.length >= MAX_SUBMISSIONS_PER_WINDOW) {
        const oldest = timestamps[0];
        const remaining = Math.max(0, Math.ceil((WINDOW_MS - (Date.now() - oldest)) / 1000));
        setCooldownSec(remaining);
      } else if (elapsed < COOLDOWN_MS) {
        setCooldownSec(Math.ceil((COOLDOWN_MS - elapsed) / 1000));
      } else {
        setCooldownSec(0);
      }
    };

    syncCooldown();
    const id = setInterval(syncCooldown, 1000);
    return () => clearInterval(id);
  }, [status.type]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(person.email);
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = person.email;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const validate = () => {
    const next = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || name.length < 2 || name.length > 100) {
      next.name = 'Enter your full name (2–100 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 180) {
      next.email = 'Enter a valid email address.';
    }
    if (!subject || subject.length < 3 || subject.length > 150) {
      next.subject = 'Enter a concise subject (3–150 characters).';
    }
    if (!message || message.length < 10 || message.length > 2000) {
      next.message = 'Enter a message (10–2000 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (status.type !== 'idle') setStatus({ type: 'idle', text: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!sendMessage) return;

    // Honeypot check (silent rejection of automated bots)
    if (form.website.trim() !== '') {
      setForm(INITIAL_FORM);
      return;
    }

    // Minimum human interaction time check
    if (Date.now() - mountedAtRef.current < MIN_FILL_TIME_MS) {
      setStatus({
        type: 'error',
        text: 'Please wait a moment before submitting your message.',
      });
      return;
    }

    // Rate-limiting check (cooldown + sliding 15-min window)
    const timestamps = readRecentTimestamps();
    if (timestamps.length >= MAX_SUBMISSIONS_PER_WINDOW) {
      const waitSec = Math.max(
        1,
        Math.ceil((WINDOW_MS - (Date.now() - timestamps[0])) / 1000)
      );
      setCooldownSec(waitSec);
      setStatus({
        type: 'error',
        text: `Rate limit reached. Please try again in ${Math.ceil(waitSec / 60)} minute(s) or use direct email.`,
      });
      return;
    }
    if (timestamps.length > 0 && Date.now() - timestamps[timestamps.length - 1] < COOLDOWN_MS) {
      const waitSec = Math.ceil(
        (COOLDOWN_MS - (Date.now() - timestamps[timestamps.length - 1])) / 1000
      );
      setCooldownSec(waitSec);
      setStatus({
        type: 'error',
        text: `Please wait ${waitSec}s before sending another message.`,
      });
      return;
    }

    if (!validate()) return;

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    setStatus({ type: 'sending', text: '' });
    try {
      const result = await sendMessage(payload);
      if (!result || result.status < 200 || result.status >= 300) {
        throw new Error(`Delivery unconfirmed (status ${result?.status ?? 'unknown'})`);
      }
      recordSubmissionTimestamp(Date.now());
      setStatus({
        type: 'success',
        text: 'Message delivered successfully. Thank you for reaching out!',
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      console.error('[ContactForm] EmailJS delivery failed:', {
        status: err?.status ?? null,
        text: err?.text || err?.message || 'Unknown error',
      });
      setStatus({
        type: 'error',
        text: 'Delivery could not be confirmed. Please try again or use the direct email link.',
      });
    }
  };

  const shieldSignature = (
    <div className="flex flex-col items-center text-center pt-2">
      {violetAssets['sr-shield.webp'] && (
        <img
          src={violetAssets['sr-shield.webp']}
          alt=""
          width={1254}
          height={1254}
          loading="lazy"
          decoding="async"
          className="w-24 h-24 md:w-[116px] md:h-[116px] object-contain mb-2.5"
        />
      )}
      <strong className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
        {person.name}
      </strong>
      <small className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C4B5FD] mt-0.5">
        SOC Analyst
      </small>
    </div>
  );

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4B5FD]">
            // 06 &nbsp; CONTACT
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Get in Touch
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl">
            Open to SOC internships and entry-level security operations roles.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Direct Contact Channels */}
          <div className="lg:col-span-5 soc-glass rounded-2xl p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="space-y-2">
                <p className="font-mono text-xs text-[#C4B5FD] uppercase tracking-wider">
                  Direct Email
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-[#0D0B16] border border-[#8B5CF6]/30">
                  <a
                    href={`mailto:${person.email}`}
                    className="text-sm font-mono text-white hover:text-[#C4B5FD] truncate"
                  >
                    {person.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#8B5CF6]/20 hover:bg-[#8B5CF6]/35 text-[#C4B5FD] border border-[#8B5CF6]/40 shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#22C55E]" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={person.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0D0B16] border border-white/10 hover:border-[#8B5CF6]/60 transition-colors"
                >
                  <Github className="w-4 h-4 text-[#C4B5FD]" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] text-[#A1A1AA]">GITHUB</span>
                    <span className="block text-xs sm:text-sm text-white truncate">
                      github.com/SanganaRajaSekharReddy
                    </span>
                  </div>
                </a>

                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0D0B16] border border-white/10 hover:border-[#8B5CF6]/60 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#C4B5FD]" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] text-[#A1A1AA]">LINKEDIN</span>
                    <span className="block text-xs sm:text-sm text-white truncate">
                      Sangana Raja Sekhar Reddy
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {sendMessage && (
              <div className="border-t border-white/[0.06] pt-4">
                {shieldSignature}
              </div>
            )}
          </div>

          {/* Right Form (when EmailJS env vars configured) OR SR Shield 02 Signature Card */}
          {sendMessage ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 soc-glass rounded-2xl p-6 sm:p-8 space-y-4"
            >
              {/* Off-screen honeypot anti-spam trap */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="soc-contact-website">Leave empty</label>
                <input
                  id="soc-contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange('website')}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="soc-contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-[#C4B5FD] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="soc-contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0B16] border border-[#433453] focus:border-[#A855F7] focus:outline-none text-sm text-white"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#EF4444]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="soc-contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-[#C4B5FD] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="soc-contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={180}
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0B16] border border-[#433453] focus:border-[#A855F7] focus:outline-none text-sm text-white"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#EF4444]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="soc-contact-subject"
                  className="block font-mono text-xs uppercase tracking-wider text-[#C4B5FD] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="soc-contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={150}
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="SOC Internship / Security Opportunity"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0B16] border border-[#433453] focus:border-[#A855F7] focus:outline-none text-sm text-white"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-[#EF4444]">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="soc-contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-[#C4B5FD] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="soc-contact-message"
                  name="message"
                  rows={4}
                  required
                  maxLength={2000}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Write your message..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0B16] border border-[#433453] focus:border-[#A855F7] focus:outline-none text-sm text-white resize-y"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#EF4444]">{errors.message}</p>
                )}
              </div>

              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2 p-3 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/40 text-xs sm:text-sm text-[#22C55E]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-3 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/40 text-xs sm:text-sm text-[#EF4444]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'info' && (
                <div
                  role="status"
                  className="flex items-start gap-2 p-3 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 text-xs sm:text-sm text-[#C4B5FD]"
                >
                  <Mail className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <MagneticButton
                  type="submit"
                  disabled={status.type === 'sending' || cooldownSec > 0}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] hover:brightness-110 disabled:opacity-60 shadow-purple-soft"
                >
                  {status.type === 'sending' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                    </>
                  ) : cooldownSec > 0 ? (
                    <>
                      <ShieldCheck className="w-4 h-4" /> Wait {cooldownSec}s
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Send Message
                    </>
                  )}
                </MagneticButton>

                <span className="font-mono text-[11px] text-[#A1A1AA] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                  Rate-limited &amp; validated
                </span>
              </div>
            </form>
          ) : (
            <div
              className="lg:col-span-7 soc-glass rounded-2xl p-8 flex flex-col items-center justify-center text-center"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 53%, rgba(38, 23, 56, 0.72) 0%, rgba(13, 11, 22, 0.92) 78%)',
              }}
            >
              {shieldSignature}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
