/// <reference path="../vite-env.d.ts" />

import { type FormEvent, useState } from 'react';
import { MessageSquareText, Send } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';

export function Feedback() {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [submissionStatus, setSubmissionStatus] = useState<{
    state: 'idle' | 'submitting' | 'success' | 'error';
    message: string;
  }>({ state: 'idle', message: '' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();

    if (!endpoint) {
      setSubmissionStatus({
        state: 'error',
        message: 'Feedback is not configured yet. Add the Formspree endpoint to .env.local.',
      });
      return;
    }

    let endpointUrl: URL;
    try {
      endpointUrl = new URL(endpoint);
    } catch {
      setSubmissionStatus({
        state: 'error',
        message: 'The Formspree endpoint is invalid. Check VITE_FORMSPREE_ENDPOINT in .env.local.',
      });
      return;
    }

    if (
      endpointUrl.origin !== 'https://formspree.io' ||
      !/^\/f\/[\w-]+\/?$/.test(endpointUrl.pathname)
    ) {
      setSubmissionStatus({
        state: 'error',
        message: 'Use a Formspree endpoint in the format https://formspree.io/f/your-form-id.',
      });
      return;
    }

    setSubmissionStatus({ state: 'submitting', message: 'Sending your feedback…' });

    try {
      const response = await fetch(endpointUrl.toString(), {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: String(formData.get('name') || 'Anonymous'),
          email: String(formData.get('email') || ''),
          rating,
          message: String(formData.get('message') || '').trim(),
        }),
      });

      if (!response.ok) {
        setSubmissionStatus({
          state: 'error',
          message: `Formspree could not send your feedback (HTTP ${response.status}). Check the endpoint and Formspree form settings.`,
        });
        return;
      }

      form.reset();
      setRating(5);
      setSubmissionStatus({ state: 'success', message: 'Thanks! Your feedback was sent.' });
    } catch (error) {
      setSubmissionStatus({
        state: 'error',
        message: error instanceof Error
          ? `Could not connect to Formspree: ${error.message}`
          : 'Could not connect to Formspree. Please try again.',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="transition-all duration-300 hover:-translate-y-1 hover:border-[#00ff88] hover:text-[#00ff88]"
          aria-label="Open feedback form"
          style={{
            position: 'fixed',
            right: '1.25rem',
            bottom: '1.25rem',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1rem',
            border: '1px solid rgba(0, 255, 136, 0.5)',
            borderRadius: '9999px',
            background: 'rgba(2, 6, 23, 0.95)',
            color: '#f1f5f9',
            fontSize: '0.875rem',
            fontWeight: 600,
            boxShadow: '0 10px 40px rgba(0, 255, 136, 0.18)',
            backdropFilter: 'blur(12px)',
            cursor: 'pointer',
          }}
        >
          <MessageSquareText className="h-5 w-5" />
          <span>Feedback</span>
        </button>
      </DialogTrigger>

      <DialogContent
        className="border-slate-700 bg-slate-950 text-slate-100 sm:max-w-md"
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          zIndex: 50,
          width: 'calc(100% - 2rem)',
          maxWidth: '28rem',
          maxHeight: 'calc(100dvh - 2rem)',
          overflowY: 'auto',
          transform: 'translate(-50%, -50%)',
          border: '1px solid #334155',
          borderRadius: '0.75rem',
          padding: '1.5rem',
          background: '#020617',
          color: '#f1f5f9',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.45)',
        }}
      >
        <DialogHeader style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
          <DialogTitle className="text-xl text-[#00ff88]" style={{ fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.25 }}>
            Share your feedback
          </DialogTitle>
          <DialogDescription className="text-slate-400" style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.5 }}>
            Tell me what you liked or how the portfolio can improve.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              <span>Name</span>
              <input
                name="name"
                type="text"
                placeholder="Your name"
                className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2.5 text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-[#00d9ff]"
              />
            </label>

            <label className="space-y-2 text-sm text-slate-300">
              <span>Email</span>
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2.5 text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-[#00d9ff]"
              />
            </label>
          </div>

          <fieldset>
            <legend className="mb-2 text-sm text-slate-300">Rating</legend>
            <div className="flex gap-2" aria-label="Portfolio rating">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg border font-mono transition-all ${
                    rating >= value
                      ? 'border-[#00ff88] bg-[#00ff88]/10 text-[#00ff88]'
                      : 'border-slate-700 bg-slate-900/70 text-slate-500'
                  }`}
                  style={{
                    width: '2.5rem',
                    height: '2.5rem',
                    borderRadius: '0.5rem',
                    border: `1px solid ${rating >= value ? '#00ff88' : '#334155'}`,
                    background: rating >= value ? 'rgba(0, 255, 136, 0.1)' : '#0f172a',
                    color: rating >= value ? '#00ff88' : '#94a3b8',
                    cursor: 'pointer',
                  }}
                  aria-label={`${value} out of 5`}
                  aria-pressed={rating === value}
                >
                  {value}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="block space-y-2 text-sm text-slate-300">
            <span>Feedback</span>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Write your feedback..."
              className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2.5 text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-[#00d9ff]"
            />
          </label>

          {submissionStatus.state !== 'idle' && (
            <p
              role={submissionStatus.state === 'error' ? 'alert' : 'status'}
              aria-live="polite"
              style={{
                color: submissionStatus.state === 'error'
                  ? '#fca5a5'
                  : submissionStatus.state === 'success'
                    ? '#00ff88'
                    : '#94a3b8',
                fontSize: '0.875rem',
              }}
            >
              {submissionStatus.message}
            </p>
          )}

          <DialogFooter style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="submit"
              disabled={submissionStatus.state === 'submitting'}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#00ff88]/50 bg-[#00ff88]/10 px-4 py-3 font-semibold text-[#00ff88] transition-all hover:bg-[#00ff88] hover:text-slate-950 sm:w-auto"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1rem',
                border: '1px solid #00ff88',
                borderRadius: '0.5rem',
                background: 'rgba(0, 255, 136, 0.1)',
                color: '#00ff88',
                fontWeight: 600,
                cursor: submissionStatus.state === 'submitting' ? 'wait' : 'pointer',
                opacity: submissionStatus.state === 'submitting' ? 0.65 : 1,
              }}
            >
              <Send className="h-4 w-4" />
              {submissionStatus.state === 'submitting' ? 'Sending…' : 'Send feedback'}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
