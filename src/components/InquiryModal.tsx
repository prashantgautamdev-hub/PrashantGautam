import { FormEvent, useEffect, useRef, useState } from 'react';
import { CheckCircle2, MessageCircle, Send, X } from 'lucide-react';
import { BRAND_INFO, ServiceCategory, SERVICES } from '../data/agencyData';

export interface SavedInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: ServiceCategory;
  notes: string;
  context: string;
  submittedAt: string;
}

const STORAGE_KEY = 'pg_digital_growth_inquiries_v1';

interface InquiryModalProps {
  isOpen: boolean;
  contextLabel: string;
  defaultService: ServiceCategory;
  onClose: () => void;
}

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function InquiryModal({
  isOpen,
  contextLabel,
  defaultService,
  onClose,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<ServiceCategory>(defaultService);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<SavedInquiry | null>(
    null
  );
  const [recentCount, setRecentCount] = useState(0);
  const dialogContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setService(defaultService);
      setError('');
      setSubmittedRecord(null);
      setRecentCount(loadSavedInquiries().length);
    }
  }, [isOpen, defaultService, contextLabel]);

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusFrame = window.requestAnimationFrame(() => {
      const initialFocus =
        dialogContentRef.current?.querySelector<HTMLElement>('#client-name') ??
        dialogContentRef.current?.querySelector<HTMLElement>(
          'button, input, select, textarea, a[href]'
        );
      initialFocus?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogContentRef.current) return;

      const focusableElements = Array.from(
        dialogContentRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);
      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const buildWhatsAppHref = (record?: SavedInquiry | null) => {
    const msg = record
      ? `Hi Prashant, I'm ${record.name} (${record.email}). I'm interested in ${record.service}.${
          record.notes ? ` Details: ${record.notes}` : ''
        } (Ref: ${record.id})`
      : `Hi Prashant, I'm interested in ${service} for my business.`;
    return `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(msg)}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');

    const record: SavedInquiry = {
      id: `PG-${Math.floor(1000 + Math.random() * 9000)}`,
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      service,
      notes: notes.trim(),
      context: contextLabel || 'New Project Inquiry',
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const existing = loadSavedInquiries();
    const updated = [record, ...existing].slice(0, 10);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setRecentCount(updated.length);
    setSubmittedRecord(record);
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogContentRef}
        className="bg-bg-surface text-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-border-strong flex flex-col gap-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <h3
              id="inquiry-modal-title"
              className="font-display text-[22px] leading-[30px] font-bold text-white"
            >
              Start Your Project
            </h3>
            {contextLabel && (
              <p className="text-[12px] font-medium text-text-muted">
                {contextLabel}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact form"
            className="w-9 h-9 rounded-lg bg-bg-base border border-border-subtle text-text-muted hover:text-white hover:border-accent flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {submittedRecord ? (
          <div className="flex flex-col gap-4">
            <div className="bg-accent-soft border border-accent/35 p-5 rounded-xl flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-white">
                <CheckCircle2
                  className="w-5 h-5 text-accent-bright shrink-0"
                  aria-hidden="true"
                />
                <span>Inquiry Saved</span>
              </div>
              <p className="text-[14px] leading-[22px] text-white/85">
                Thanks, {submittedRecord.name}! Your request for{' '}
                <span className="font-semibold text-white">
                  {submittedRecord.service}
                </span>{' '}
                has been saved. For the fastest response, send it directly on
                WhatsApp.
              </p>
              <p className="font-mono text-[12px] text-accent-bright pt-1">
                Reference: {submittedRecord.id} · {submittedRecord.submittedAt}
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={buildWhatsAppHref(submittedRecord)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-bright text-white px-5 py-3 rounded-lg text-[14px] font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Details on WhatsApp</span>
              </a>
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-4 py-2 text-[13px] font-semibold text-text-muted hover:text-white transition-colors cursor-pointer"
                >
                  Send Another
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2 rounded-lg bg-bg-base border border-border-strong text-white text-[13px] font-semibold hover:border-white transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="client-name"
                className="text-[12px] font-semibold text-white"
              >
                Your Name
              </label>
              <input
                id="client-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="rounded-lg border border-border-subtle bg-bg-base px-4 py-2.5 text-[14px] text-white placeholder:text-text-subtle focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="client-phone"
                  className="text-[12px] font-semibold text-white"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="client-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXX10"
                  className="rounded-lg border border-border-subtle bg-bg-base px-4 py-2.5 text-[14px] text-white placeholder:text-text-subtle focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="client-email"
                  className="text-[12px] font-semibold text-white"
                >
                  Email Address
                </label>
                <input
                  id="client-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@business.com"
                  className="rounded-lg border border-border-subtle bg-bg-base px-4 py-2.5 text-[14px] text-white placeholder:text-text-subtle focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="client-service"
                className="text-[12px] font-semibold text-white"
              >
                Service Needed
              </label>
              <select
                id="client-service"
                value={service}
                onChange={(e) => setService(e.target.value as ServiceCategory)}
                className="rounded-lg border border-border-subtle bg-bg-base px-4 py-2.5 text-[14px] text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              >
                {SERVICES.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="client-notes"
                className="text-[12px] font-semibold text-white"
              >
                Business &amp; Project Details{' '}
                <span className="font-normal text-text-muted">(Optional)</span>
              </label>
              <textarea
                id="client-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell me about your shop, clinic, salon, or website goal..."
                className="rounded-lg border border-border-subtle bg-bg-base px-4 py-2.5 text-[14px] text-white placeholder:text-text-subtle focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent resize-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-[13px] font-medium text-red-300 bg-accent-soft border border-accent/45 rounded-lg px-3.5 py-2"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-1 inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-bright text-white px-6 py-3.5 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
            >
              <span>Submit Request</span>
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={buildWhatsAppHref(null)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-[13px] font-medium text-text-muted hover:text-white transition-colors pt-1"
            >
              <MessageCircle
                className="w-4 h-4 text-accent-bright"
                aria-hidden="true"
              />
              <span>Or chat directly on WhatsApp ({BRAND_INFO.phoneDisplay})</span>
            </a>

            {recentCount > 0 && (
              <p className="text-center text-[12px] text-text-subtle tabular-nums">
                {recentCount} saved{' '}
                {recentCount === 1 ? 'inquiry' : 'inquiries'} on this device
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
