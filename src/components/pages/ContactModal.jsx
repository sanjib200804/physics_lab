import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { GlassDialog } from '../glass/GlassDialog';

export const ContactModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Mechanics',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email format';
    }
    if (!formData.message.trim() || formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', topic: 'Mechanics', message: '' });
        onClose();
      }, 2500);
    }
  };

  return (
    <GlassDialog
      isOpen={isOpen}
      onClose={onClose}
      title="Laboratory Feedback & Scientific Inquiry"
      subtitle="Connect with the PHYSICA editorial & scientific advisory board"
      maxWidth="max-w-lg"
    >
      {submitted ? (
        <div className="py-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-bold text-[#121212] dark:text-white font-sans">
            Transmission Received
          </h4>
          <p className="text-xs text-[#787672] max-w-xs mx-auto">
            Thank you for reaching out. A laboratory coordinator will review your inquiry and follow up within 24 hours.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-[#121212] dark:text-white block mb-1 font-scientific-mono">
              Your Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Dr. Jane Doe / Physics Student"
              className={`w-full px-4 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 text-xs sm:text-sm text-[#121212] dark:text-white placeholder-[#787672] focus:outline-none focus:ring-2 focus:ring-[#2563EB] border ${
                errors.name ? 'border-red-500' : 'border-black/10 dark:border-white/10'
              }`}
            />
            {errors.name && (
              <span className="text-[10px] text-red-500 mt-1 block">{errors.name}</span>
            )}
          </div>

          <div>
            <label className="text-xs font-bold text-[#121212] dark:text-white block mb-1 font-scientific-mono">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="e.g. student@university.edu"
              className={`w-full px-4 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 text-xs sm:text-sm text-[#121212] dark:text-white placeholder-[#787672] focus:outline-none focus:ring-2 focus:ring-[#2563EB] border ${
                errors.email ? 'border-red-500' : 'border-black/10 dark:border-white/10'
              }`}
            />
            {errors.email && (
              <span className="text-[10px] text-red-500 mt-1 block">{errors.email}</span>
            )}
          </div>

          <div>
            <label className="text-xs font-bold text-[#121212] dark:text-white block mb-1 font-scientific-mono">
              Discipline of Inquiry
            </label>
            <select
              value={formData.topic}
              onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 text-xs sm:text-sm text-[#121212] dark:text-white border border-black/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#2563EB] cursor-pointer"
            >
              <option value="Mechanics" className="dark:bg-[#1E1E1C]">Classical Mechanics</option>
              <option value="Optics" className="dark:bg-[#1E1E1C]">Geometrical & Wave Optics</option>
              <option value="Electricity" className="dark:bg-[#1E1E1C]">Current Electricity</option>
              <option value="Magnetism" className="dark:bg-[#1E1E1C]">Electromagnetism</option>
              <option value="Modern Physics" className="dark:bg-[#1E1E1C]">Quantum & Modern Physics</option>
              <option value="General" className="dark:bg-[#1E1E1C]">General Inquiry</option>
            </select>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-[#121212] dark:text-white font-scientific-mono">
                Message / Feedback
              </label>
              <span className="text-[10px] text-[#787672] font-scientific-mono">
                {formData.message.length}/500
              </span>
            </div>
            <textarea
              rows={4}
              maxLength={500}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Describe your inquiry, question regarding experimental observation tables, or feedback on practicals..."
              className={`w-full px-4 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 text-xs sm:text-sm text-[#121212] dark:text-white placeholder-[#787672] focus:outline-none focus:ring-2 focus:ring-[#2563EB] border ${
                errors.message ? 'border-red-500' : 'border-black/10 dark:border-white/10'
              }`}
            />
            {errors.message && (
              <span className="text-[10px] text-red-500 mt-1 block">{errors.message}</span>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#787672] hover:text-[#121212] dark:hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#121212] hover:bg-[#262626] dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#121212] text-xs font-semibold shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Message</span>
            </button>
          </div>
        </form>
      )}
    </GlassDialog>
  );
};
