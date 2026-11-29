import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Copy,
  FolderGit2,
  Mail,
  Search,
  Sparkles,
  User,
  Briefcase,
} from 'lucide-react';
import { portfolioData, ProjectItem } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  const actions = useMemo<CommandAction[]>(() => {
    const jump = (hash: string) => {
      onClose();
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    };

    const baseActions: CommandAction[] = [
      {
        id: 'nav-about',
        label: 'Buka bagian Tentang & Tech Stack',
        hint: '#tentang',
        icon: <User size={15} />,
        run: () => jump('#tentang'),
      },
      {
        id: 'nav-projects',
        label: 'Lihat daftar Proyek Unggulan',
        hint: '#proyek',
        icon: <FolderGit2 size={15} />,
        run: () => jump('#proyek'),
      },
      {
        id: 'nav-exp',
        label: 'Lihat Pengalaman & Pendidikan',
        hint: '#pengalaman',
        icon: <Briefcase size={15} />,
        run: () => jump('#pengalaman'),
      },
      {
        id: 'nav-contact',
        label: 'Kirim pesan lewat formulir Kontak',
        hint: '#kontak',
        icon: <Mail size={15} />,
        run: () => jump('#kontak'),
      },
      {
        id: 'copy-email',
        label: `Salin email (${portfolioData.profile.email})`,
        hint: 'Clipboard',
        icon: <Copy size={15} />,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'open-github',
        label: 'Buka profil GitHub',
        hint: 'Eksternal',
        icon: <ArrowUpRight size={15} />,
        run: () => {
          window.open(portfolioData.profile.socials.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    const projectActions: CommandAction[] = portfolioData.projects.map((proj) => ({
      id: `proj-${proj.id}`,
      label: `Detail proyek: ${proj.title}`,
      hint: proj.category,
      icon: <Sparkles size={15} />,
      run: () => {
        onClose();
        onSelectProject(proj);
      },
    }));

    return [...baseActions, ...projectActions];
  }, [onClose, onCopyEmail, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Menu Cepat"
      onClick={onClose}
    >
      <div className="cmd-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-wrap">
          <Search size={16} color="var(--text-muted)" />
          <input
            ref={inputRef}
            className="cmd-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik perintah atau nama proyek..."
            onKeyDown={(e) => {
              if (e.key === 'Enter' && filtered.length > 0) {
                filtered[0].run();
              }
            }}
          />
          <kbd className="kbd">ESC</kbd>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div style={{ padding: '18px 12px', fontSize: 13, color: 'var(--text-muted)' }}>
              Tidak ada hasil untuk &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                className="cmd-item"
                onClick={item.run}
              >
                <span className="cmd-item-left">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                <span className="cmd-item-hint">{item.hint}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

