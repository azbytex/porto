import { FormEvent, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Mail,
  MapPin,
} from 'lucide-react';
import { m } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { MagneticButton, SectionHeading } from './AnimatedMotionPrimitives';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SendStage = 'idle' | 'sending' | 'sent';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sendStage, setSendStage] = useState<SendStage>('idle');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Galat: isi nama Anda (minimal 2 karakter).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Galat: masukkan alamat email yang valid.';
    }
    if (message.trim().length < 10) {
      next.message = 'Galat: tulis pesan minimal 10 karakter.';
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
          text: `Galat: pesan belum terkirim. Tulis langsung ke ${portfolioData.profile.email}.`,
        });
      }
    } catch {
      setSendStage('idle');
      setFeedback({
        type: 'error',
        text: `Galat: pesan belum terkirim. Tulis langsung ke ${portfolioData.profile.email}.`,
      });
    }
  }

  return (
    <section
      id="kontak"
      className="band-section contact-section"
      aria-labelledby="kontak-heading"
    >
      <div className="container">
        <SectionHeading id="kontak-heading" text="Hubungi saya." />

        <div className="contact-grid">
          <m.div
            className="contact-info-card"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="contact-info-top">
              <h3 className="contact-card-title">Mari berdiskusi.</h3>
              <p className="contact-lead">
                Terbuka untuk diskusi proyek pengembangan web, aplikasi mobile, maupun kolaborasi teknis.
              </p>
              <div className="contact-location">
                <MapPin size={15} aria-hidden="true" />
                <span>Bandung · Belitung, Indonesia</span>
              </div>
            </div>

            <div className="contact-channel-list">
              <button type="button" className="contact-channel-row" onClick={handleCopyEmail}>
                <span className="channel-left">
                  {copiedEmail ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  <span>{copiedEmail ? 'Email berhasil disalin' : portfolioData.profile.email}</span>
                </span>
                <span className="channel-hint">{copiedEmail ? 'Disalin' : 'Salin'}</span>
              </button>

              <a href={mailtoHref} className="contact-channel-row">
                <span className="channel-left">
                  <Mail size={16} aria-hidden="true" />
                  <span>Buka aplikasi email</span>
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href={portfolioData.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-row"
              >
                <span className="channel-left">
                  <Github size={16} aria-hidden="true" />
                  <span>{portfolioData.profile.githubHandle}</span>
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href={portfolioData.profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-row"
              >
                <span className="channel-left">
                  <Instagram size={16} aria-hidden="true" />
                  <span>{portfolioData.profile.instagramHandle}</span>
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </m.div>

          <m.form
            className="contact-form-card"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.42, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="field-group">
              <label htmlFor="contact-name">Nama</label>
              <input
                id="contact-name"
                className="field-input"
                type="text"
                autoComplete="name"
                placeholder="Nama Anda"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'error-name' : undefined}
                required
              />
              {errors.name && (
                <p id="error-name" className="field-error">
                  <AlertTriangle size={15} aria-hidden="true" />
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
                placeholder="nama@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
                required
              />
              {errors.email && (
                <p id="error-email" className="field-error">
                  <AlertTriangle size={15} aria-hidden="true" />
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
                placeholder="Tulis pesan atau detail proyek Anda..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                required
              />
              {errors.message && (
                <p id="error-message" className="field-error">
                  <AlertTriangle size={15} aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {feedback && (
              <div className="form-feedback" role="status">
                {feedback.type === 'error' ? (
                  <AlertTriangle size={16} aria-hidden="true" />
                ) : (
                  <Check size={16} aria-hidden="true" />
                )}
                <span>{feedback.text}</span>
                {feedback.type === 'error' && (
                  <a href={mailtoHref}>Buka email</a>
                )}
              </div>
            )}

            <div className="form-actions">
              <MagneticButton
                type="submit"
                className="btn-primary m11-btn"
                disabled={sendStage === 'sending'}
              >
                {sendStage === 'sending' && (
                  <>
                    <span className="m11-spinner" aria-hidden="true" />
                    <span>Mengirim…</span>
                  </>
                )}
                {sendStage === 'sent' && (
                  <>
                    <svg className="m11-check" width="18" height="18" viewBox="0 0 20 20" fill="none">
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
              </MagneticButton>
            </div>
          </m.form>
        </div>
      </div>
    </section>
  );
}
