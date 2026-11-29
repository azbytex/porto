import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { m } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { useMotionPrefs } from './MotionProvider';

interface ContactSectionProps {
  prefilledMessage: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SendStage = 'idle' | 'sending' | 'sent';

export function ContactSection({ prefilledMessage }: ContactSectionProps) {
  const { motionLevel } = useMotionPrefs();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(prefilledMessage);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sendStage, setSendStage] = useState<SendStage>('idle');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
    }
  }, [prefilledMessage]);

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Isi nama Anda (minimal 2 karakter).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Masukkan alamat email yang valid.';
    }
    if (message.trim().length < 10) {
      next.message = 'Tulis pesan minimal 10 karakter.';
    }
    return next;
  }

  function handleCopyEmail() {
    navigator.clipboard?.writeText(portfolioData.profile.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  }

  const mailtoHref = `mailto:${portfolioData.profile.email}?subject=${encodeURIComponent(
    'Kontak dari Portofolio'
  )}&body=${encodeURIComponent(message.trim())}`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback(null);

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSendStage('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (response.ok) {
        setSendStage('sent');
        setFeedback({
          type: 'success',
          text: 'Pesan terkirim. Terima kasih sudah menghubungi.',
        });
        setName('');
        setEmail('');
        setMessage('');
        setErrors({});
        window.setTimeout(() => setSendStage('idle'), 2000);
      } else {
        setSendStage('idle');
        setFeedback({
          type: 'error',
          text: `Pesan belum terkirim. Tulis langsung ke ${portfolioData.profile.email}.`,
        });
      }
    } catch {
      setSendStage('idle');
      setFeedback({
        type: 'error',
        text: `Pesan belum terkirim. Tulis langsung ke ${portfolioData.profile.email}.`,
      });
    }
  }

  const canReveal = motionLevel !== 'none';

  return (
    <m.section
      id="kontak"
      className="page-section contact-section"
      aria-labelledby="kontak-heading"
      initial={canReveal ? { opacity: 0, y: 12 } : false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: canReveal ? 0.4 : 0, ease: [0.2, 0, 0, 1] }}
    >
      <div className="container">
        <h2 id="kontak-heading" className="section-heading">
          Hubungi saya.
        </h2>

        <div className="contact-wrap">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="field-group">
              <label htmlFor="contact-name">Nama</label>
              <input
                id="contact-name"
                className="field-input"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'error-name' : undefined}
                required
              />
              {errors.name && (
                <p id="error-name" className="field-error">
                  <AlertCircle size={15} aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                className="field-input"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
                required
              />
              {errors.email && (
                <p id="error-email" className="field-error">
                  <AlertCircle size={15} aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="contact-message">Pesan</label>
              <textarea
                id="contact-message"
                className="field-textarea"
                enterKeyHint="send"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                required
              />
              {errors.message && (
                <p id="error-message" className="field-error">
                  <AlertCircle size={15} aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {feedback && (
              <div
                className={`form-feedback ${feedback.type === 'error' ? 'is-error' : 'is-success'}`}
                role="status"
              >
                {feedback.text}{' '}
                {feedback.type === 'error' && (
                  <a href={mailtoHref}>Buka email dengan pesan ini</a>
                )}
              </div>
            )}

            <div className="form-actions">
              {/* M6: label -> spinner -> drawn SVG checkmark */}
              <button
                type="submit"
                className="btn-primary m6-btn"
                disabled={sendStage === 'sending'}
              >
                {sendStage === 'sending' && (
                  <>
                    <span className="m6-spinner" aria-hidden="true" />
                    <span>Mengirim…</span>
                  </>
                )}
                {sendStage === 'sent' && (
                  <>
                    <svg className="m6-check" width="18" height="18" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10.5L8.2 14.5L16 6"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>Terkirim</span>
                  </>
                )}
                {sendStage === 'idle' && <span>Kirim pesan</span>}
              </button>

              <button type="button" className="btn-text" onClick={handleCopyEmail}>
                {copiedEmail ? 'Email disalin' : 'Salin email'}
              </button>

              <a href={mailtoHref} className="btn-text">
                Buka aplikasi email
              </a>
            </div>
          </form>

          <div className="contact-links">
            <a href={`mailto:${portfolioData.profile.email}`}>{portfolioData.profile.email}</a>
            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {portfolioData.profile.githubHandle}
            </a>
            <a
              href={portfolioData.profile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {portfolioData.profile.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </m.section>
  );
}
