import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  FolderOpen,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import siteData from '../data/site.json';

export function Contact() {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Reels & Social Ads');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteData.person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = siteData.contact.formspreeEndpoint.trim();

    if (endpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, projectType, message }),
        });
        if (res.ok) {
          setStatus('sent');
          setName('');
          setEmail('');
          setMessage('');
        } else {
          setStatus('error');
        }
      } catch {
        setStatus('error');
      }
      return;
    }

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${projectType} — ${name || 'New Project'}`);
    const body = encodeURIComponent(
      `Hi Praveen,\n\nName: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\n${message}\n`
    );
    window.location.href = `mailto:${siteData.person.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
  };

  return (
    <section id="contact" className="scroll-mt-24 border-t border-white/10 bg-[#080D1A] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="mb-2 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#00D4FF]">
            <span>Let&apos;s Collaborate</span>
            <span className="h-px w-8 bg-[#00D4FF]/60" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Start a Project
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Direct Channels */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="space-y-4">
              <p className="text-base leading-relaxed text-[#94A3B8]">
                Need scroll-stopping reels, AI commercial spots, or automated editing workflows for your brand? Reach out directly on WhatsApp, email, or send a brief below.
              </p>

              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#111827] p-4">
                <a
                  href={`mailto:${siteData.person.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-[#F8FAFC] hover:text-[#00D4FF]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00D4FF]/10 text-[#00D4FF]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="truncate">{siteData.person.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#94A3B8] transition-colors hover:border-[#00D4FF] hover:text-[#F8FAFC]"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              {/* Phone */}
              <a
                href={`tel:+91${siteData.person.phone}`}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#111827] p-4 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#00D4FF]/50 hover:text-[#00D4FF]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00D4FF]/10 text-[#00D4FF]">
                  <Phone className="h-4 w-4" />
                </span>
                <span>{siteData.person.phoneDisplay}</span>
              </a>

              {/* Primary Action Buttons */}
              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <a
                  href={siteData.person.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#00D4FF] px-5 py-3.5 text-sm font-bold text-[#04101E] transition-all hover:bg-[#33DFFF]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Me
                </a>

                <a
                  href={siteData.resumeUrl}
                  download="Praveen_Joel_P_Video_Editor_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-[#111827] px-5 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF]"
                >
                  <FileDown className="h-4 w-4" />
                  Download Resume
                </a>
              </div>

              <a
                href={siteData.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#111827] px-5 py-4 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#00D4FF]/60"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FolderOpen className="h-4 w-4 text-[#00D4FF]" />
                  Full Portfolio on Google Drive
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00D4FF]" />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="space-y-5 rounded-3xl border border-white/10 bg-[#111827] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex / Brand Team"
                  className="w-full rounded-xl border border-white/10 bg-[#080D1A] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#475569] outline-none transition-colors focus:border-[#00D4FF]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/10 bg-[#080D1A] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#475569] outline-none transition-colors focus:border-[#00D4FF]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-type" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                Project Type
              </label>
              <select
                id="contact-type"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#080D1A] px-4 py-3 text-sm text-[#F8FAFC] outline-none transition-colors focus:border-[#00D4FF]"
              >
                <option value="AI Video & Animation">AI Video &amp; Animation</option>
                <option value="AI-Automated Editing Pipeline">AI-Automated Editing Pipeline</option>
                <option value="Reels & Social Ads">Reels &amp; Social Ads</option>
                <option value="Full-Time / Retainer Role">Full-Time / Retainer Role</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                Project Brief
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the deliverables, timeline, and reference style..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#080D1A] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#475569] outline-none transition-colors focus:border-[#00D4FF]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-full bg-[#00D4FF] px-7 py-3.5 text-sm font-bold text-[#04101E] transition-all hover:bg-[#33DFFF] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'sent' && (
                <span className="text-xs font-medium text-emerald-400">
                  Ready! Your message draft has been prepared.
                </span>
              )}
              {status === 'error' && (
                <span className="text-xs font-medium text-red-400">
                  Submission failed — please use Email or WhatsApp directly.
                </span>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
