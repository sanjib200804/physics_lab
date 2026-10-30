import { useState } from 'react';
import { Mail, MapPin, Clock, Send, CheckCircle2, Sparkles } from 'lucide-react';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please provide a valid email address';
    }
    if (!formData.subject.trim()) errs.subject = 'Subject is required';
    if (!formData.message.trim()) {
      errs.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="pt-20 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      
      {/* Editorial Header */}
      <div className="mb-8 text-left">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2">
          <span className="w-5 h-px bg-[#77766F]" />
          <span>COMMUNICATION CHANNEL</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
          Get in Touch
        </h1>
        <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] mt-1.5 max-w-xl">
          Have a question, suggestion or want to contribute? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Contact Information & Floating Badge (matching reference sheet) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="tactile-card rounded-3xl p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-[#3569FF]/10 text-[#3569FF] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono block">
                  Email
                </span>
                <a
                  href="mailto:hello@physica.app"
                  className="text-base font-bold text-[#15161A] dark:text-white hover:text-[#3569FF] transition-colors"
                >
                  hello@physica.app
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-[#8055ED]/10 text-[#8055ED] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono block">
                  Location
                </span>
                <span className="text-base font-bold text-[#15161A] dark:text-white">
                  India
                </span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono block">
                  Response Time
                </span>
                <span className="text-base font-bold text-[#15161A] dark:text-white">
                  Within 24–48 hours
                </span>
              </div>
            </div>
          </div>

          {/* Floating Editorial Badge (matching reference sheet bottom left) */}
          <div className="p-6 rounded-3xl bg-white/80 dark:bg-[#141926]/80 border border-black/10 dark:border-white/10 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#3569FF] to-[#8055ED] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#15161A] dark:text-white">
                Let's Make Physics Learning Better Together.
              </p>
              <span className="text-[11px] text-[#77766F] font-scientific-mono">Open Observatory Initiative</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form (matching reference sheet form) */}
        <div className="lg:col-span-7">
          <div className="tactile-card rounded-3xl p-8 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#15161A] dark:text-white">
                  Message Prepared
                </h3>
                <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Your feedback has been validated. (Note: This is an interactive frontend demonstration; no email backend is currently connected.)
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] text-xs font-semibold cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#15161A] dark:text-white placeholder-[#77766F] focus:outline-none focus:ring-2 focus:ring-[#3569FF]"
                  />
                  {errors.name && <span className="text-[11px] text-rose-500 mt-1 block">{errors.name}</span>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#15161A] dark:text-white placeholder-[#77766F] focus:outline-none focus:ring-2 focus:ring-[#3569FF]"
                  />
                  {errors.email && <span className="text-[11px] text-rose-500 mt-1 block">{errors.email}</span>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Question regarding harmonic pendulum calculations"
                    className="w-full px-4 py-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#15161A] dark:text-white placeholder-[#77766F] focus:outline-none focus:ring-2 focus:ring-[#3569FF]"
                  />
                  {errors.subject && <span className="text-[11px] text-rose-500 mt-1 block">{errors.subject}</span>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your note, question or suggestion here..."
                    className="w-full px-4 py-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#15161A] dark:text-white placeholder-[#77766F] focus:outline-none focus:ring-2 focus:ring-[#3569FF] resize-none"
                  />
                  {errors.message && <span className="text-[11px] text-rose-500 mt-1 block">{errors.message}</span>}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-[11px] text-[#77766F] font-scientific-mono text-center sm:text-left">
                    Frontend demonstration with local client validation
                  </span>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#15161A] hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#15161A] font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
