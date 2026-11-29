import { FormEvent, MouseEvent, useEffect, useState } from 'react';
import { AlertCircle, Check, Copy } from 'lucide-react';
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
  const { motionLevel, supportsFinePointer } = useMotionPrefs();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(prefilledMessage);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sendStage, setSendStage] = useState<SendStage>('idle');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });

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

  function handleMagnetMove(e: MouseEvent<HTMLButtonElement>) {
    if (motionLevel !== 'full' || !supportsFinePointer || sendStage !== 'idle') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 8;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 6;
    setMagnet({ x: Math.max(-8, Math.min(8, dx)), y: Math.max(-6, Math.min(6, dy)) });
  }

  function resetMagnet() {
    setMagnet({ x: 0, y: 0 });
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
    resetMagnet();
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
          text: `Pesan belum terkirim. Periksa sambungan, atau tulis langsung ke ${portfolioData.profile.email}.`,
        });
      }
    } catch {
      setSendStage('idle');
      setFeedback({
        type: 'error',
        text: `Pesan belum terkirim. Periksa sambungan, atau tulis langsung ke ${portfolioData.profile.email}.`,
      });
    }
  }

  const titleWords = ['Mari', 'bicara.'];

  return (
    <section id="kontak" className="contact-section" aria-labelledby="kontak-heading">
      <div className="container">
        <h2 id="kontak-heading" className="section-heading">
          {titleWords.map((word, idx) => (
            <m.span
              key={word}
              style={{ display: 'inline-block', marginRight: '0.25em' }}
              initial={motionLevel === 'none' ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: motionLevel === 'none' ? 0 : 0.28,
                delay: motionLevel === 'full' ? idx * 0.08 : 0,
              }}
            >
              {word}
            </m.span>
          ))}
        </h2>

        <div className="contact-wrap">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className={`m14-field ${errors.name ? 'has-error' : ''}`}>
              <label htmlFor="contact-name" className="m14-label">
                Nama
              </label>
              <div className="m14-input-box">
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
                <span className="m14-underline" aria-hidden="true" />
              </div>
              {errors.name && (
                <p id="error-name" className="field-error">
                  <AlertCircle size={15} aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div className={`m14-field ${errors.email ? 'has-error' : ''}`}>
              <label htmlFor="contact-email" className="m14-label">
                Email
              </label>
              <div className="m14-input-box">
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
                <span className="m14-underline" aria-hidden="true" />
              </div>
              {errors.email && (
                <p id="error-email" className="field-error">
                  <AlertCircle size={15} aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className={`m14-field ${errors.message ? 'has-error' : ''}`}>
              <label htmlFor="contact-message" className="m14-label">
                Pesan
              </label>
              <div className="m14-input-box">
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
                <span className="m14-underline" aria-hidden="true" />
              </div>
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
                  <a href={mailtoHref}>Buka email dengan isi pesan ini</a>
                )}
              </div>
            )}

            <div className="form-actions">
              {/* M10 Send button morph + fine pointer magnetic pull */}
              <m.button
                type="submit"
                className="btn-primary m10-btn"
                disabled={sendStage === 'sending'}
                onMouseMove={handleMagnetMove}
                onMouseLeave={resetMagnet}
                animate={
                  motionLevel === 'full'
                    ? {
                        x: magnet.x,
                        y: magnet.y,
                        clipPath:
                          sendStage === 'sending' || sendStage === 'sent'
                            ? 'inset(0% 34% 0% 34% round 99px)'
                            : 'inset(0% 0% 0% 0% round 4px)',
                      }
                    : undefined
                }
                transition={{ duration: motionLevel === 'full' ? 0.24 : 0 }}
              >
                {sendStage === 'sending' && <span className="m10-spinner" aria-label="Mengirim" />}
                {sendStage === 'sent' && (
                  <svg className="m10-check" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M4 10.5L8.2 14.5L16 6"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                {sendStage === 'idle' && <span>Kirim pesan</span>}
              </m.button>

              {/* M11 Copy <-> Check icon */}
              <button type="button" className="btn-text" onClick={handleCopyEmail}>
                {copiedEmail ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span>{copiedEmail ? 'Email disalin' : 'Salin email'}</span>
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
    </section>
  );
}
