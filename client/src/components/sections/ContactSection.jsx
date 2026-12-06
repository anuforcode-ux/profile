import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import { contactService } from '../../services/portfolioService';
import { PERSONAL_INFO } from '../../utils/constants';
import { validateContactForm } from '../../utils/validators';
import { SectionHeading } from '../common/SectionHeading';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // Honeypot field for spam bots
};

export function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [statusBanner, setStatusBanner] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusBanner(null);

    const { isValid, errors } = validateContactForm(formData);
    if (!isValid) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      await contactService.submit(formData);
      setStatusBanner({
        type: 'success',
        text: 'Thank you! Your message has been saved and delivered.',
      });
      setFormData(INITIAL_FORM);
      setFieldErrors({});
    } catch (err) {
      const isNetworkDown = err.status === 0 || err.status === 408;
      setStatusBanner({
        type: 'error',
        text: isNetworkDown
          ? 'Could not reach the backend server right now. Please verify the API server is running or email directly.'
          : err.message || 'Unable to send message right now. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let’s Build Something Meaningful"
          subtitle="Open to internships, hackathon collaborations, AI/ML discussions, and software engineering opportunities."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-textPrimary">Direct Channels</h3>
              <p className="mt-2 text-sm leading-relaxed text-textMuted">
                Prefer direct outreach? Connect through email, GitHub, or LinkedIn anytime.
              </p>

              <div className="mt-6 space-y-3.5">
                <a
                  href={`mailto:${PERSONAL_INFO.contact.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#080B14]/65 p-4 transition-all hover:border-[#8B5CF6]/55"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#C4B5FD]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase text-textMuted">Email</p>
                    <p className="truncate text-sm font-medium text-textPrimary">
                      {PERSONAL_INFO.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#080B14]/65 p-4 transition-all hover:border-[#38BDF8]/55"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#7DD3FC]">
                    <Github className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase text-textMuted">GitHub</p>
                    <p className="truncate text-sm font-medium text-textPrimary">
                      github.com/anuforcode-ux
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#080B14]/65 p-4 transition-all hover:border-[#8B5CF6]/55"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#C4B5FD]">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase text-textMuted">LinkedIn</p>
                    <p className="truncate text-sm font-medium text-textPrimary">
                      Anu Preetha T
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              {/* Hidden spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this blank</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-textSecondary">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#080B14]/80 px-4 py-3 text-sm text-textPrimary placeholder-textMuted/60 transition-colors focus:border-[#38BDF8] focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-textSecondary">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#080B14]/80 px-4 py-3 text-sm text-textPrimary placeholder-textMuted/60 transition-colors focus:border-[#38BDF8] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-2 block text-xs font-medium text-textSecondary">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship inquiry, collaboration, or feedback"
                  className="w-full rounded-xl border border-white/10 bg-[#080B14]/80 px-4 py-3 text-sm text-textPrimary placeholder-textMuted/60 transition-colors focus:border-[#38BDF8] focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-textSecondary">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#080B14]/80 px-4 py-3 text-sm text-textPrimary placeholder-textMuted/60 transition-colors focus:border-[#38BDF8] focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.message}</p>
                )}
              </div>

              {statusBanner && (
                <div
                  role="alert"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    statusBanner.type === 'success'
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                      : 'border-amber-500/35 bg-amber-500/10 text-amber-200'
                  }`}
                >
                  {statusBanner.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  )}
                  <span>{statusBanner.text}</span>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
