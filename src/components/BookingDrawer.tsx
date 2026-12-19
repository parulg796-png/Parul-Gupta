import { useEffect, useState } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/portfolioData';

type InquiryType = 'speaker' | 'coaching';

interface BookingDrawerProps {
  open: boolean;
  onClose: () => void;
  initialTopic?: string;
}

const DRAFT_KEY = 'parul_inquiry_draft_v2';

export function BookingDrawer({ open, onClose, initialTopic = '' }: BookingDrawerProps) {
  const [type, setType] = useState<InquiryType>('speaker');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Record<string, string>>;
        if (parsed.name) setName(parsed.name);
        if (parsed.email) setEmail(parsed.email);
        if (parsed.org) setOrg(parsed.org);
        if (parsed.message) setMessage(parsed.message);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (open && initialTopic) {
      setTopic(initialTopic);
      setType(initialTopic.toLowerCase().includes('coach') ? 'coaching' : 'speaker');
    }
  }, [open, initialTopic]);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ name, email, org, message }));
    } catch {
      // Ignore storage errors
    }
  }, [name, email, org, message]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const subject =
    type === 'speaker'
      ? `Speaking Inquiry${topic ? ` — ${topic}` : ''}`
      : `AI Coaching / Workshop Inquiry${topic ? ` — ${topic}` : ''}`;

  const composedBody = [
    `Hi Parul,`,
    '',
    `Name: ${name || '(not provided)'}`,
    `Email: ${email || '(not provided)'}`,
    org ? `Organization / Event: ${org}` : null,
    topic ? `Topic / Format: ${topic}` : null,
    '',
    message || 'I would love to explore working together.',
  ]
    .filter((line) => line !== null)
    .join('\n');

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composedBody)}`;

  const handleCopy = () => {
    void navigator.clipboard?.writeText(`To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${composedBody}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#17191E]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
      onClick={onClose}
    >
      <div
        className="panel-slide-in flex h-full w-full max-w-[460px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[#EBEEF3] px-6 py-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B5B8C]">
              Direct Inquiry
            </p>
            <h3
              id="booking-drawer-title"
              className="mt-1 font-display text-[22px] font-bold tracking-[-0.025em] text-[#17191E]"
            >
              Work with Parul
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#555C6B] transition hover:bg-[#EBEEF3] hover:text-[#17191E]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#EBEEF3] p-1">
            <button
              type="button"
              onClick={() => setType('speaker')}
              className={`rounded-lg py-2 text-[12.5px] font-semibold transition ${
                type === 'speaker' ? 'bg-white text-[#17191E] shadow-xs' : 'text-[#555C6B] hover:text-[#17191E]'
              }`}
            >
              Event / Keynote
            </button>
            <button
              type="button"
              onClick={() => setType('coaching')}
              className={`rounded-lg py-2 text-[12.5px] font-semibold transition ${
                type === 'coaching' ? 'bg-white text-[#17191E] shadow-xs' : 'text-[#555C6B] hover:text-[#17191E]'
              }`}
            >
              Coaching / Workshop
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="book-name" className="text-[12px] font-semibold text-[#17191E]">
                Your name
              </label>
              <input
                id="book-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="mt-1 w-full rounded-xl border border-[#DFE3EA] bg-[#F6F7F9] px-3 py-2 text-[13.5px] focus:border-[#6B5B8C] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="book-email" className="text-[12px] font-semibold text-[#17191E]">
                Your email
              </label>
              <input
                id="book-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="mt-1 w-full rounded-xl border border-[#DFE3EA] bg-[#F6F7F9] px-3 py-2 text-[13.5px] focus:border-[#6B5B8C] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="book-org" className="text-[12px] font-semibold text-[#17191E]">
              {type === 'speaker' ? 'Event / Organization & Location' : 'Team or Role'}
            </label>
            <input
              id="book-org"
              type="text"
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              placeholder={type === 'speaker' ? 'e.g., Leadership Summit · Singapore' : 'e.g., Product & Ops Team (20 people)'}
              className="mt-1 w-full rounded-xl border border-[#DFE3EA] bg-[#F6F7F9] px-3 py-2 text-[13.5px] focus:border-[#6B5B8C] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="book-topic" className="text-[12px] font-semibold text-[#17191E]">
              Focus / Talk Title
            </label>
            <input
              id="book-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={type === 'speaker' ? 'Responsible AI Compass' : '1:1 AI Clarity Session'}
              className="mt-1 w-full rounded-xl border border-[#DFE3EA] bg-[#F6F7F9] px-3 py-2 text-[13.5px] focus:border-[#6B5B8C] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="book-message" className="text-[12px] font-semibold text-[#17191E]">
              Quick note
            </label>
            <textarea
              id="book-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share target dates, timezone, or what would make this session unforgettable…"
              className="mt-1 w-full resize-none rounded-xl border border-[#DFE3EA] bg-[#F6F7F9] px-3 py-2 text-[13.5px] leading-[1.55] focus:border-[#6B5B8C] focus:bg-white focus:outline-none"
            />
          </div>
          <p className="text-[11.5px] text-[#555C6B]">
            Draft saves automatically on your device · Direct email: {CONTACT_EMAIL}
          </p>
        </div>

        <div className="flex items-center gap-2 border-t border-[#EBEEF3] px-6 py-4">
          <a
            href={mailtoHref}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#17191E] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#6B5B8C]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open in email
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DFE3EA] bg-white px-3.5 py-2.5 text-[13px] font-semibold text-[#17191E] transition hover:border-[#6B5B8C]"
          >
            {copied ? <Check className="h-4 w-4 text-[#6B5B8C]" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  );
}
