import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Mail,
  User,
  Tag,
  MessageSquare,
  Send,
  Copy,
  Check,
  Sparkles,
  MapPin,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { personalInfo } from '../../constants';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import NotificationToast from '../ui/NotificationToast';

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | 'unconfigured' | null
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [toast, setToast] = useState({
    show: false,
    type: 'info',
    title: '',
    message: '',
  });

  // Validation logic
  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Full name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      case 'email':
        if (!value.trim()) return 'Email address is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
          return 'Please enter a valid email address';
        }
        return '';
      case 'subject':
        if (!value.trim()) return 'Subject is required';
        if (value.trim().length < 3) return 'Subject must be at least 3 characters';
        return '';
      case 'message':
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 10) return 'Message must be at least 10 characters';
        return '';
      default:
        return '';
    }
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key]);
      if (err) newErrors[key] = err;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  // Copy email to clipboard
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setToast({
        show: true,
        type: 'success',
        title: 'Email Copied!',
        message: `${personalInfo.email} copied to your clipboard.`,
      });
      setTimeout(() => setCopiedEmail(false), 3000);
    } catch {
      setToast({
        show: true,
        type: 'error',
        title: 'Copy Failed',
        message: 'Could not copy email to clipboard. Please copy manually.',
      });
    }
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all touched
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    if (!validateForm()) {
      setToast({
        show: true,
        type: 'error',
        title: 'Validation Error',
        message: 'Please resolve the highlighted form fields before submitting.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Environment variables
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Check if credentials exist and are not default placeholder strings
    const isConfigured =
      serviceId &&
      templateId &&
      publicKey &&
      serviceId !== 'your_service_id_here' &&
      templateId !== 'your_template_id_here' &&
      publicKey !== 'your_public_key_here';

    if (!isConfigured) {
      // Prompt requirement: "Do not show fake success messages. If email provider credentials are unavailable, prepare a clearly documented integration placeholder."
      setIsSubmitting(false);
      setSubmitStatus('unconfigured');
      setToast({
        show: true,
        type: 'info',
        title: 'EmailJS Configuration Required',
        message:
          'EmailJS credentials are not yet set in .env. You can send this message right now using your default email client via mailto fallback below.',
      });
      return;
    }

    try {
      const templateParams = {
        from_name: formData.name.trim(),
        from_email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        to_name: personalInfo.name,
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTouched({});
      setErrors({});
      setToast({
        show: true,
        type: 'success',
        title: 'Message Delivered!',
        message: `Thank you, ${formData.name}. Your message has been sent successfully.`,
      });
    } catch (err) {
      setSubmitStatus('error');
      setToast({
        show: true,
        type: 'error',
        title: 'Transmission Failed',
        message:
          err?.text ||
          'Failed to send message via EmailJS. Please try again or use direct email.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Direct Mailto Fallback Action
  const generateMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name || 'Website Visitor'}`
    );
    const body = encodeURIComponent(
      `Hello Saeed,\n\n${formData.message || ''}\n\nFrom: ${formData.name || ''}\nEmail: ${formData.email || ''}`
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const leftVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="contact" className="py-20 md:py-32 px-4 relative overflow-hidden">
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[150px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading title="Get In Touch" subtitle="Let's build something extraordinary" />

        <motion.div
          ref={sectionRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12 items-start"
        >
          {/* ────── Left Column: Contact Info & Direct Links (5 cols) ────── */}
          <motion.div variants={leftVariants} className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-mono text-blue-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>DIRECT CHANNELS // OPEN TO COLLABORATION</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Connect with M. Saeed Uz Zaman
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Whether you have an upcoming full-stack web project, software engineering
                opportunity, mobile app concept, or technical inquiry, I would love to hear from you.
              </p>
            </div>

            {/* Contact Details Cards */}
            <div className="space-y-3">
              {/* Email Card with Copy Button */}
              <GlassCard hover={false} className="!p-4 border-slate-800/80 bg-slate-950/60">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20 shrink-0">
                      <Mail className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-mono">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-slate-100 text-sm font-medium hover:text-blue-400 transition-colors truncate block"
                        title="Send email"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email to clipboard"
                    className="p-2.5 rounded-xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-blue-400 hover:border-blue-500/40 transition-all shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </GlassCard>

              {/* Location Card */}
              <GlassCard hover={false} className="!p-4 border-slate-800/80 bg-slate-950/60">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20 shrink-0">
                    <MapPin className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-mono">
                      Location
                    </p>
                    <p className="text-slate-100 text-sm font-medium">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Social Network Integrations */}
            <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Professional Profiles
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {/* GitHub */}
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Saeed's GitHub Profile"
                  className="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.25)] transition-all duration-300"
                >
                  <GithubIcon className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors" />
                  <span className="text-xs font-medium">GitHub</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-slate-300 transition-colors" />
                </a>

                {/* LinkedIn */}
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Saeed's LinkedIn Profile"
                  className="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.25)] transition-all duration-300"
                >
                  <LinkedinIcon className="w-4 h-4 text-slate-400 group-hover:text-purple-400 transition-colors" />
                  <span className="text-xs font-medium">LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-slate-300 transition-colors" />
                </a>

                {/* Mailto Direct */}
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send direct email to Saeed"
                  className="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all duration-300"
                >
                  <Mail className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                  <span className="text-xs font-medium">Email Me</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* ────── Right Column: Premium Contact Form (7 cols) ────── */}
          <motion.div variants={rightVariants} className="lg:col-span-7">
            <GlassCard
              hover={false}
              className="relative p-6 sm:p-8 border-slate-800/80 bg-slate-950/70 shadow-[0_0_40px_rgba(59,130,246,0.08)]"
            >
              <div className="mb-6">
                <h4 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  Send a Message
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Fill out the form below. Messages are validated in real-time and delivered directly.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                    >
                      Full Name <span className="text-rose-400">*</span>
                    </label>
                    <div
                      className={`group relative rounded-xl p-[1px] bg-slate-800 transition-all duration-300 ${
                        errors.name && touched.name
                          ? 'bg-rose-500/80 shadow-[0_0_15px_rgba(244,63,94,0.3)]'
                          : 'focus-within:bg-gradient-to-r focus-within:from-blue-500 focus-within:via-indigo-500 focus-within:to-purple-600 focus-within:shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                      }`}
                    >
                      <div className="flex items-center rounded-[11px] bg-slate-950/90 px-3 py-1">
                        <User className="w-4 h-4 text-slate-500 mr-2.5 shrink-0" />
                        <input
                          type="text"
                          id="contact-name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="e.g. John Doe"
                          aria-invalid={errors.name && touched.name ? 'true' : 'false'}
                          aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
                          className="w-full py-2 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
                        />
                      </div>
                    </div>
                    {errors.name && touched.name && (
                      <p id="name-error" className="mt-1 text-xs text-rose-400 font-mono flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                    >
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <div
                      className={`group relative rounded-xl p-[1px] bg-slate-800 transition-all duration-300 ${
                        errors.email && touched.email
                          ? 'bg-rose-500/80 shadow-[0_0_15px_rgba(244,63,94,0.3)]'
                          : 'focus-within:bg-gradient-to-r focus-within:from-blue-500 focus-within:via-indigo-500 focus-within:to-purple-600 focus-within:shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                      }`}
                    >
                      <div className="flex items-center rounded-[11px] bg-slate-950/90 px-3 py-1">
                        <Mail className="w-4 h-4 text-slate-500 mr-2.5 shrink-0" />
                        <input
                          type="email"
                          id="contact-email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="name@example.com"
                          aria-invalid={errors.email && touched.email ? 'true' : 'false'}
                          aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
                          className="w-full py-2 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
                        />
                      </div>
                    </div>
                    {errors.email && touched.email && (
                      <p id="email-error" className="mt-1 text-xs text-rose-400 font-mono flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Subject <span className="text-rose-400">*</span>
                  </label>
                  <div
                    className={`group relative rounded-xl p-[1px] bg-slate-800 transition-all duration-300 ${
                      errors.subject && touched.subject
                        ? 'bg-rose-500/80 shadow-[0_0_15px_rgba(244,63,94,0.3)]'
                        : 'focus-within:bg-gradient-to-r focus-within:from-blue-500 focus-within:via-indigo-500 focus-within:to-purple-600 focus-within:shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                    }`}
                  >
                    <div className="flex items-center rounded-[11px] bg-slate-950/90 px-3 py-1">
                      <Tag className="w-4 h-4 text-slate-500 mr-2.5 shrink-0" />
                      <input
                        type="text"
                        id="contact-subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Project Inquiry / Job Opportunity / Collaboration"
                        aria-invalid={errors.subject && touched.subject ? 'true' : 'false'}
                        aria-describedby={errors.subject && touched.subject ? 'subject-error' : undefined}
                        className="w-full py-2 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
                      />
                    </div>
                  </div>
                  {errors.subject && touched.subject && (
                    <p id="subject-error" className="mt-1 text-xs text-rose-400 font-mono flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Message <span className="text-rose-400">*</span>
                  </label>
                  <div
                    className={`group relative rounded-xl p-[1px] bg-slate-800 transition-all duration-300 ${
                      errors.message && touched.message
                        ? 'bg-rose-500/80 shadow-[0_0_15px_rgba(244,63,94,0.3)]'
                        : 'focus-within:bg-gradient-to-r focus-within:from-blue-500 focus-within:via-indigo-500 focus-within:to-purple-600 focus-within:shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                    }`}
                  >
                    <div className="flex items-start rounded-[11px] bg-slate-950/90 px-3 py-2">
                      <MessageSquare className="w-4 h-4 text-slate-500 mr-2.5 mt-2 shrink-0" />
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Tell me about your project, goals, or timeline..."
                        aria-invalid={errors.message && touched.message ? 'true' : 'false'}
                        aria-describedby={errors.message && touched.message ? 'message-error' : undefined}
                        className="w-full py-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none resize-none leading-relaxed"
                      />
                    </div>
                  </div>
                  {errors.message && touched.message && (
                    <p id="message-error" className="mt-1 text-xs text-rose-400 font-mono flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 hover:from-blue-600 hover:via-indigo-700 hover:to-purple-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/35 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>

              {/* Status and Fallback Guidance */}
              <AnimatePresence>
                {submitStatus === 'unconfigured' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-amber-300">
                          Email Service Integration Placeholder
                        </p>
                        <p className="mt-1 text-slate-300 leading-relaxed">
                          Your message is validated and ready. Since EmailJS service credentials
                          have not yet been added to your local <code className="text-amber-300 font-mono">.env</code>,
                          you can launch your email client with your filled details or copy your message:
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      <a
                        href={generateMailtoHref()}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-md transition-all"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Send via Email Client (mailto)
                      </a>
                      <button
                        type="button"
                        onClick={async () => {
                          const fullText = `From: ${formData.name} <${formData.email}>\nSubject: ${formData.subject}\n\n${formData.message}`;
                          await navigator.clipboard.writeText(fullText);
                          setToast({
                            show: true,
                            type: 'success',
                            title: 'Message Copied!',
                            message: 'Full message text copied to clipboard.',
                          });
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-300 text-xs transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Copy Form Text
                      </button>
                    </div>
                  </motion.div>
                )}

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-emerald-300">
                        Thank you for reaching out!
                      </p>
                      <p className="mt-0.5 text-slate-300">
                        Your message was transmitted successfully. I will get back to you as soon as possible.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>

      {/* Reusable Toast Notification */}
      <NotificationToast
        show={toast.show}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
        type={toast.type}
        title={toast.title}
        message={toast.message}
      />
    </section>
  );
}
