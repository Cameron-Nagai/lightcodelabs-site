import { useState, type FormEvent, type ReactNode } from 'react';
import { Send, Mail } from 'lucide-react';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

interface EmailFormProps {
  subject: string;
  submitLabel: string;
  confirmation: string;
  children: ReactNode;
}

export default function EmailForm({ subject, submitLabel, confirmation, children }: EmailFormProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!accessKey || status === 'sending') return;

    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus('sending');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...fields,
          access_key: accessKey,
          subject: `${subject} via lightcodelabs.studio`,
          from_name: 'LightCode Labs Website',
          page: window.location.pathname,
          botcheck: fields.botcheck || ''
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        form.reset();
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Something went wrong. Please try again or email us directly.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please try again or email us directly.');
    }
  };

  if (!accessKey) {
    return (
      <div className="lc-card lc-card--static p-8">
        <div className="text-center py-8">
          <Mail className="w-12 h-12 text-teal-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-3">Get in touch</h3>
          <p className="text-white/70 mb-2">
            Email us at{' '}
            <a
              href="mailto:hello@lightcodelabs.studio"
              className="text-teal-400 hover:text-teal-300 transition-colors font-semibold"
            >
              hello@lightcodelabs.studio
            </a>
          </p>
          <p className="text-sm text-white/40 mt-4">
            The contact form will be available shortly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      aria-label={subject}
      onSubmit={handleSubmit}
      onChange={() => setStatus('idle')}
      className="lc-card lc-card--static p-5 sm:p-8 space-y-5"
    >
      <fieldset disabled={status === 'sending'} className="lc-fields grid sm:grid-cols-2 gap-5 min-w-0">
        <input name="botcheck" type="checkbox" hidden tabIndex={-1} />
        {children}
      </fieldset>

      {status === 'success' && (
        <div role="status" className="p-4 bg-emerald-500/20 border border-emerald-500 rounded-lg text-emerald-300">
          {confirmation}
        </div>
      )}

      {status === 'error' && (
        <div role="alert" className="p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-300">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="lc-btn w-full px-8 py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {status === 'sending' ? (
          <>
            <div className="w-5 h-5 border-2 border-black/60 border-t-transparent rounded-full animate-spin"></div>
            Sending...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" aria-hidden="true" />
            {submitLabel}
          </>
        )}
      </button>

      <p className="text-center text-sm text-white/60">
        Or email us directly at{' '}
        <a
          href="mailto:hello@lightcodelabs.studio"
          className="text-teal-400 hover:text-teal-300 transition-colors"
        >
          hello@lightcodelabs.studio
        </a>
      </p>
    </form>
  );
}