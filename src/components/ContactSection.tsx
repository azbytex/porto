import { FormEvent, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface ContactSectionProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

export function ContactSection({ copiedEmail, onCopyEmail }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);

    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 10) {
      setStatus({
        type: 'error',
        text: 'Mohon isi nama, alamat email valid, dan pesan minimal 10 karakter.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          text: 'Pesan berhasil dikirim melalui endpoint Vercel! Terima kasih sudah menghubungi.',
        });
        setName('');
        setEmail('');
        setMessage('');
      } else if (response.status === 404) {
        // Saat dijalankan lewat `vite dev` lokal tanpa `vercel dev`, /api/contact belum aktif
        setStatus({
          type: 'success',
          text: `Mode preview lokal: pesan siap dikirim saat di-deploy ke Vercel, atau langsung email ke ${portfolioData.profile.email}.`,
        });
      } else {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setStatus({
          type: 'error',
          text: data.error ?? 'Gagal mengirim pesan. Silakan coba lagi.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Terjadi gangguan jaringan. Anda dapat menghubungi langsung via email di samping.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="kontak" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 / Kontak</span>
          <h2 className="section-title">Mari berdiskusi &amp; berkolaborasi.</h2>
          <p className="section-subtitle">
            Terbuka untuk kolaborasi proyek web, magang di bidang IT / Sistem Informasi, maupun diskusi pengembangan aplikasi.
          </p>
        </div>

        <div className="contact-grid">
          <div className="card">
            <div className="card-label">
              <Mail size={14} />
              Kontak Langsung
            </div>
            <h3 className="card-heading">Kirim email atau terhubung langsung</h3>
            <p className="card-body" style={{ marginBottom: 20 }}>
              Biasanya membalas dalam 1×24 jam. Formulir di samping sudah terhubung ke serverless endpoint{' '}
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--text)' }}>
                /api/contact
              </code>{' '}
              untuk deployment Vercel.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button type="button" className="btn btn-secondary" onClick={onCopyEmail}>
                {copiedEmail ? <Check size={15} color="var(--emerald)" /> : <Copy size={15} />}
                {copiedEmail ? 'Email Disalin' : portfolioData.profile.email}
              </button>
              <a href={`mailto:${portfolioData.profile.email}`} className="btn btn-primary">
                Buka Aplikasi Email
              </a>
            </div>
          </div>

          <form className="card contact-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="contact-name">Nama</label>
              <input
                id="contact-name"
                className="input"
                type="text"
                placeholder="Nama lengkap atau perusahaan"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                className="input"
                type="email"
                placeholder="nama@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message">Pesan</label>
              <textarea
                id="contact-message"
                className="textarea"
                placeholder="Ceritakan singkat tentang proyek, posisi, atau hal yang ingin didiskusikan..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            {status && (
              <div className={`form-status ${status.type}`} role="status">
                {status.text}
              </div>
            )}

            <div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <Send size={14} />
                {submitting ? 'Mengirim...' : 'Kirim Pesan'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

