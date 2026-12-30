import React, {useEffect, useState} from 'react';
import {CheckCircle2, X} from 'lucide-react';
import {
  LAWYER_DIRECTORY,
  PRACTICE_AREAS,
  type PracticeArea,
} from '../data/legalData';

export type ModalMode =
  | null
  | {type: 'hire'; specialty?: string}
  | {type: 'signup'}
  | {type: 'contact'}
  | {type: 'lawyers'}
  | {type: 'practice'; area: PracticeArea};

interface ConsultationModalProps {
  mode: ModalMode;
  onClose: () => void;
  onSwitchToHire: (specialty?: string) => void;
}

export function ConsultationModal({
  mode,
  onClose,
  onSwitchToHire,
}: ConsultationModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [specialty, setSpecialty] = useState('Criminal Law');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!mode) return;
    setError('');
    setSubmitted(false);
    if (mode.type === 'hire' && mode.specialty) {
      setSpecialty(mode.specialty);
    } else if (mode.type === 'hire') {
      setSpecialty('Criminal Law');
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, onClose]);

  if (!mode) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#F8F6F4] text-[#0B0B0B] shadow-2xl border border-[#0B0B0B]/10 max-h-[90vh] overflow-y-auto p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-[#5C5752] hover:bg-[#0B0B0B]/8 hover:text-[#0B0B0B] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {mode.type === 'practice' && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#BD563E] mb-2">
              Practice Area
            </p>
            <h3 className="font-display text-3xl font-bold leading-tight mb-4">
              {mode.area.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-[#5C5752] mb-6">
              {mode.area.fullDesc}
            </p>
            <ul className="space-y-2.5 mb-7">
              {mode.area.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#2A2623]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#BD563E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onSwitchToHire(mode.area.title)}
              className="w-full py-3 px-6 rounded-full bg-[#0B0B0B] text-white text-sm font-medium hover:bg-[#BD563E] transition-colors cursor-pointer"
            >
              Consult a {mode.area.title} Attorney
            </button>
          </div>
        )}

        {mode.type === 'lawyers' && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#BD563E] mb-2">
              Legal Team
            </p>
            <h3 className="font-display text-3xl font-bold leading-tight mb-5">
              Find Your Lawyer
            </h3>
            <div className="divide-y divide-[#0B0B0B]/10">
              {LAWYER_DIRECTORY.map((lawyer) => (
                <div
                  key={lawyer.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-display text-xl font-bold text-[#0B0B0B]">
                      {lawyer.name}
                    </p>
                    <p className="text-xs text-[#5C5752] mt-0.5">
                      {lawyer.specialty} · {lawyer.experience} ·{' '}
                      {lawyer.casesHandled}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSwitchToHire(lawyer.specialty)}
                    className="px-4 py-2 rounded-full bg-[#0B0B0B] text-white text-xs font-medium hover:bg-[#BD563E] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    Book Consultation
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {(mode.type === 'hire' ||
          mode.type === 'signup' ||
          mode.type === 'contact') && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#BD563E] mb-2">
              {mode.type === 'signup'
                ? 'Client Portal'
                : mode.type === 'contact'
                  ? 'Direct Inquiry'
                  : 'Confidential Consultation'}
            </p>
            <h3 className="font-display text-3xl font-bold leading-tight mb-2">
              {mode.type === 'signup'
                ? 'Create Your Account'
                : mode.type === 'contact'
                  ? 'Contact Our Legal Team'
                  : 'Hire an Expert Lawyer'}
            </h3>
            <p className="text-sm text-[#5C5752] mb-6">
              {mode.type === 'signup'
                ? 'Register to track case milestones and schedule direct attorney calls.'
                : 'Share a brief summary and our intake counsel will respond promptly.'}
            </p>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="w-12 h-12 rounded-full bg-[#E3C582]/45 text-[#0B0B0B] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6 text-[#BD563E]" />
                </div>
                <h4 className="font-display text-2xl font-bold mb-2">
                  Request Received
                </h4>
                <p className="text-sm text-[#5C5752] mb-6 max-w-sm mx-auto">
                  Thank you, {fullName}. Our {specialty} desk will reach out to{' '}
                  <span className="font-medium text-[#0B0B0B]">{email}</span>{' '}
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-7 py-2.5 rounded-full bg-[#0B0B0B] text-white text-sm font-medium hover:bg-[#BD563E] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="modal-fullname"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#433E3A] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="modal-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B0B0B]/15 text-sm text-[#0B0B0B] focus:outline-none focus:border-[#BD563E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#433E3A] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B0B0B]/15 text-sm text-[#0B0B0B] focus:outline-none focus:border-[#BD563E]"
                  />
                </div>
                {mode.type !== 'signup' && (
                  <>
                    <div>
                      <label
                        htmlFor="modal-specialty"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#433E3A] mb-1.5"
                      >
                        Practice Area
                      </label>
                      <select
                        id="modal-specialty"
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B0B0B]/15 text-sm text-[#0B0B0B] focus:outline-none focus:border-[#BD563E]"
                      >
                        {PRACTICE_AREAS.map((area) => (
                          <option key={area.id} value={area.title}>
                            {area.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="modal-details"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#433E3A] mb-1.5"
                      >
                        Brief Case Summary
                      </label>
                      <textarea
                        id="modal-details"
                        rows={3}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Describe your legal question..."
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B0B0B]/15 text-sm text-[#0B0B0B] focus:outline-none focus:border-[#BD563E] resize-none"
                      />
                    </div>
                  </>
                )}

                {error && (
                  <p className="text-xs font-medium text-[#BD563E]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-full bg-[#0B0B0B] text-white text-sm font-medium hover:bg-[#BD563E] transition-colors cursor-pointer"
                >
                  {mode.type === 'signup'
                    ? 'Create Client Account'
                    : 'Request Consultation'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
