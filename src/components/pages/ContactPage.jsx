import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { ShimmerButton } from '../ui/shimmer-button';

export const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !/\S+@\S+\.\S+/.test(formData.email) || formData.message.trim().length < 10) {
      setError('Please enter your name, a valid email, and a message (at least 10 characters).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-16 max-w-xl mx-auto px-4 sm:px-6 min-h-[calc(100vh-4rem)] flex flex-col justify-center">
      <div className="mb-6">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#3569FF] font-scientific-mono block mb-1.5">
          Support
        </span>
        <h1 className="text-3xl font-extrabold text-[#15161A] dark:text-white tracking-tight">
          Contact
        </h1>
        <p className="text-sm text-[#77766F] dark:text-[#8E93A2] mt-1">
          Send a question or experiment request.
        </p>
      </div>

      <Card className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-bold text-[#15161A] dark:text-white">
            Send a message
          </CardTitle>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <p className="text-sm font-semibold text-[#15161A] dark:text-white">
                Message received
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', message: '' });
                }}
                className="rounded-full cursor-pointer"
              >
                Send another
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#15161A] dark:text-white">
                  Name
                </label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="rounded-xl bg-white dark:bg-[#0D111A] border-black/10 dark:border-white/10"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#15161A] dark:text-white">
                  Email
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="rounded-xl bg-white dark:bg-[#0D111A] border-black/10 dark:border-white/10"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#15161A] dark:text-white">
                  Message
                </label>
                <Textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help?"
                  className="rounded-xl bg-white dark:bg-[#0D111A] border-black/10 dark:border-white/10 resize-none"
                />
              </div>

              {error && (
                <p className="text-xs text-rose-500 font-medium">{error}</p>
              )}

              <ShimmerButton
                type="submit"
                shimmerColor="#60A5FA"
                background="#15161A"
                className="w-full h-10 text-xs font-semibold gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Message</span>
              </ShimmerButton>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
