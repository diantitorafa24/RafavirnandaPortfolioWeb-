import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Copy, Download, Terminal, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profileData';

interface CommandTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  cvUrl?: string;
}

interface TerminalLine {
  id: number;
  kind: 'cmd' | 'out';
  text: string;
}

const SECTION_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'service', label: 'Service' },
  { id: 'contact', label: 'Contact' },
];

export function CommandTerminalModal({ isOpen, onClose, cvUrl }: CommandTerminalModalProps) {
  const { t } = useLanguage();
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      kind: 'out',
      text: 'Rafavirnanda NOC Console v2.0 — ketik "help" untuk daftar perintah.',
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  const appendOutput = (cmd: string, outputs: string[]) => {
    setLines((prev) => {
      const base = Date.now();
      return [
        ...prev,
        { id: base, kind: 'cmd', text: cmd },
        ...outputs.map((text, idx) => ({ id: base + idx + 1, kind: 'out' as const, text })),
      ];
    });
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setInput('');

    if (cmd === 'clear' || cmd === 'cls') {
      setLines([]);
      return;
    }
    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }
    if (cmd === 'help') {
      appendOutput(raw, [
        'Available commands:',
        '  whoami      - Profil singkat & status saat ini',
        '  skills      - Core stack (NOC, Web Dev, Automation)',
        '  ping        - Uji latensi ke rafavirnanda.my.id',
        '  contact     - Info kontak & email',
        '  goto <sec>  - Lompat ke section (misal: goto projects)',
        '  clear       - Bersihkan layar terminal',
      ]);
      return;
    }
    if (cmd === 'whoami') {
      appendOutput(raw, [
        `${profileData.fullName} (${profileData.brandName})`,
        'Role    : NOC Engineer @ PT DISA & Web Developer',
        'Edu     : SMKN 6 Kota Bekasi — Rekayasa Perangkat Lunak',
      ]);
      return;
    }
    if (cmd === 'skills') {
      appendOutput(raw, [
        'Network : MikroTik Winbox, OLT/ONT, BGP/OSPF Basics, Troubleshooting ISP',
        'Web Dev : React, TypeScript, Tailwind CSS, PHP, Laravel, MySQL, Supabase',
        'Auto    : n8n Workflow, Telegram Bot API, Linux CLI',
      ]);
      return;
    }
    if (cmd.startsWith('ping')) {
      appendOutput(raw, [
        'PING rafavirnanda.my.id (76.76.21.21): 56 data bytes',
        '64 bytes from edge-vercel: icmp_seq=0 ttl=57 time=11.4 ms',
        '64 bytes from edge-vercel: icmp_seq=1 ttl=57 time=10.8 ms',
        '--- rafavirnanda.my.id ping statistics: 0.0% packet loss ---',
      ]);
      return;
    }
    if (cmd === 'contact') {
      appendOutput(raw, [
        `Email    : ${profileData.personalDetails.email}`,
        `WhatsApp : ${profileData.personalDetails.whatsapp}`,
        `Domisili : ${profileData.personalDetails.domicile}`,
      ]);
      return;
    }
    if (cmd.startsWith('goto ')) {
      const target = cmd.replace('goto ', '').trim();
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        onClose();
        return;
      }
      appendOutput(raw, [`Section "${target}" tidak ditemukan.`]);
      return;
    }
    appendOutput(raw, [`Command not found: "${cmd}". Ketik "help" untuk bantuan.`]);
  };

  const handleJump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    onClose();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.personalDetails.email);
      appendOutput('copy email', [`Copied: ${profileData.personalDetails.email}`]);
    } catch {
      appendOutput('copy email', [profileData.personalDetails.email]);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[#0e1017] border border-white/15 shadow-2xl overflow-hidden text-slate-100"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#141824]">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                <Terminal className="w-4 h-4" />
                <span>rafa@noc-console:~#</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('Tutup terminal', 'Close terminal')}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {SECTION_LINKS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleJump(s.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-medium text-slate-200 transition-colors"
                  >
                    <span>#{s.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-xs font-medium text-cyan-200 transition-colors"
                >
                  <Copy className="w-3 h-3" />
                  <span>{t('Salin Email', 'Copy Email')}</span>
                </button>
                {cvUrl && (
                  <a
                    href={cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
                  >
                    <Download className="w-3 h-3" />
                    <span>CV</span>
                  </a>
                )}
              </div>

              <div className="h-52 overflow-y-auto custom-scrollbar rounded-xl bg-black/50 border border-white/10 p-3 font-mono text-xs space-y-1.5">
                {lines.map((line) => (
                  <div
                    key={line.id}
                    className={line.kind === 'cmd' ? 'text-cyan-300 font-semibold' : 'text-slate-300 whitespace-pre-wrap'}
                  >
                    {line.kind === 'cmd' ? `$ ${line.text}` : line.text}
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(input);
                }}
                className="flex items-center gap-2 rounded-xl bg-[#141824] border border-white/15 px-3 py-2"
              >
                <span className="font-mono text-xs text-cyan-300 font-bold">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t(
                    'Ketik perintah (help, whoami, skills, ping, contact)...',
                    'Type a command (help, whoami, skills, ping, contact)...'
                  )}
                  className="flex-1 bg-transparent text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none"
                />
                <div className="hidden sm:flex items-center gap-1">
                  {['help', 'whoami', 'ping'].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => runCommand(q)}
                      className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/15 text-[10px] font-mono text-slate-300"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
