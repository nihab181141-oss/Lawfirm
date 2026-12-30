import {Headphones, Scale, ShieldCheck} from 'lucide-react';

interface HireExpertButtonProps {
  onClick: () => void;
  variant?: 'lightBg' | 'terracottaBg';
  className?: string;
}

/**
 * Signature editorial button matching the exact mockup:
 * organic black pebble containing "HIRE" + spaced "EXPERT" + crisp hairline rule.
 */
export function HireExpertButton({
  onClick,
  variant = 'lightBg',
  className = '',
}: HireExpertButtonProps) {
  const expertTextColor =
    variant === 'terracottaBg' ? 'text-[#111111]' : 'text-[#0B0B0B]';
  const lineBg =
    variant === 'terracottaBg' ? 'bg-[#111111]/75' : 'bg-[#0B0B0B]/70';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BD563E] transition-transform duration-200 active:scale-[0.98] whitespace-nowrap shrink-0 ${className}`}
    >
      <span className="pebble-btn inline-flex items-center justify-center bg-[#0B0B0B] text-white font-semibold tracking-[0.08em] text-[11px] uppercase w-[52px] h-[44px] -rotate-6 group-hover:rotate-0 group-hover:bg-[#1E1E1E] transition-all duration-200 shadow-sm">
        HIRE
      </span>
      <span
        className={`text-[12px] font-semibold tracking-[0.12em] uppercase ${expertTextColor}`}
      >
        EXPERT
      </span>
      <span
        aria-hidden="true"
        className={`inline-block h-[1px] w-7 ${lineBg} transition-all duration-200 group-hover:w-10`}
      />
    </button>
  );
}

/**
 * Three bespoke editorial emblems matching the circular terracotta + dark silhouette
 * icons in the reference Practice Areas card.
 */
export function PracticeEmblem({type}: {type: 'business' | 'criminal' | 'family'}) {
  if (type === 'business') {
    return (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12"
        aria-hidden="true"
        fill="none"
      >
        <circle cx="38" cy="36" r="16" fill="#BD563E" />
        <path
          d="M14 50c1.5-9.5 7.5-15 16-15s14.5 5.5 16 15H14Z"
          fill="#0B0B0B"
        />
        <circle cx="30" cy="24" r="7.5" fill="#0B0B0B" />
        <path d="M27.5 34.5 30 43l2.5-8.5h-5Z" fill="#F8F6F4" />
        <path d="M29 36.5 30 42l1-5.5h-2Z" fill="#BD563E" />
        <circle cx="29" cy="23.5" r="2.2" fill="#E3C582" opacity="0.25" />
      </svg>
    );
  }

  if (type === 'criminal') {
    return (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12"
        aria-hidden="true"
        fill="none"
      >
        <circle cx="38" cy="36" r="16" fill="#BD563E" />
        <path
          d="M13 50c1.8-9.5 8-15 16.5-15 8.5 0 14.7 5.5 16.5 15H13Z"
          fill="#0B0B0B"
        />
        <circle cx="29.5" cy="23.5" r="8" fill="#0B0B0B" />
        <path
          d="M23 22.5c2.2-1.8 10.8-1.8 13 0-.6 3.5-2.8 5.2-6.5 5.2-3.7 0-5.9-1.7-6.5-5.2Z"
          fill="#F1ECE9"
        />
        <circle cx="27" cy="23" r="1.2" fill="#0B0B0B" />
        <circle cx="32" cy="23" r="1.2" fill="#0B0B0B" />
        <path
          d="M22.5 36.5h14l-1.5 10h-11l-1.5-10Z"
          fill="#1E1E1E"
          opacity="0.35"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      className="w-12 h-12"
      aria-hidden="true"
      fill="none"
    >
      <circle cx="38" cy="36" r="16" fill="#BD563E" />
      <path
        d="M13 50c1.8-9.5 8-15 16.5-15 8.5 0 14.7 5.5 16.5 15H13Z"
        fill="#0B0B0B"
      />
      <circle cx="29.5" cy="23.5" r="7.5" fill="#0B0B0B" />
      <path d="M26 35.5 29.5 41l3.5-5.5h-7Z" fill="#F8F6F4" />
      <path
        d="M36 28c0 4.5 2.5 7 4.5 9.5"
        stroke="#0B0B0B"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="26.8" cy="24" r="1.1" fill="#F1ECE9" opacity="0.7" />
      <circle cx="32.2" cy="24" r="1.1" fill="#F1ECE9" opacity="0.7" />
      <circle cx="37.5" cy="37" r="3" fill="#E3C582" />
    </svg>
  );
}

/**
 * Small crisp terracotta icons inside the right ochre blob of the Service section.
 */
export function PillarIcon({type}: {type: 'expert' | 'allegations' | 'support'}) {
  const iconClass = 'w-4 h-4 text-[#A6402B]';
  if (type === 'expert') {
    return <ShieldCheck className={iconClass} strokeWidth={1.8} />;
  }
  if (type === 'allegations') {
    return <Scale className={iconClass} strokeWidth={1.8} />;
  }
  return <Headphones className={iconClass} strokeWidth={1.8} />;
}

/**
 * Editorial circular avatar portraits matching Leslie Alexander & Randy Elliot
 * in the reference testimonial strip.
 */
export function TestimonialAvatar({
  id,
  name,
  bg,
}: {
  id: 'leslie' | 'randy';
  name: string;
  bg: string;
}) {
  return (
    <div
      className="w-11 h-11 rounded-full overflow-hidden shrink-0 flex items-end justify-center ring-2 ring-white/70"
      style={{backgroundColor: bg}}
      role="img"
      aria-label={`Portrait of ${name}`}
    >
      {id === 'leslie' ? (
        <svg viewBox="0 0 44 44" className="w-full h-full" aria-hidden="true">
          <path
            d="M11 44c1.2-8.2 5.4-12.5 11-12.5S31.8 35.8 33 44H11Z"
            fill="#1D2B34"
          />
          <path d="M19 31.8 22 38l3-6.2h-6Z" fill="#F4EDE8" />
          <circle cx="22" cy="18.5" r="7.5" fill="#F0C7A9" />
          <path
            d="M14 18.5c0-5.4 3.5-9.5 8.5-9.5s8.5 4 8.5 9.2c-1.8-2.6-4.5-4.1-7.8-4.1-3.5 0-6.5 1.7-9.2 4.4Z"
            fill="#4A2E20"
          />
          <path
            d="M14.5 19c0 3 .8 6 2 8.2-.4-2.5-.4-5.2.3-7.4L14.5 19Z"
            fill="#4A2E20"
          />
          <circle cx="19.5" cy="18.8" r="0.9" fill="#2A1D16" />
          <circle cx="24.5" cy="18.8" r="0.9" fill="#2A1D16" />
          <path
            d="M19.8 22.3c1.3 1.1 3.1 1.1 4.4 0"
            stroke="#9B523E"
            strokeWidth="1.1"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 44 44" className="w-full h-full" aria-hidden="true">
          <path
            d="M10 44c1.3-8.5 5.6-12.8 12-12.8s10.7 4.3 12 12.8H10Z"
            fill="#191919"
          />
          <path d="M18.5 31.4 22 39l3.5-7.6h-7Z" fill="#FFFFFF" />
          <circle cx="22" cy="18.5" r="7.4" fill="#E8B896" />
          <path
            d="M14.6 17.5c.3-5.2 3.2-8.4 7.4-8.4 4.2 0 7.1 3.2 7.4 8.4-1.5-2.6-3.8-3.7-7.4-3.7-3.6 0-5.9 1.1-7.4 3.7Z"
            fill="#1E1815"
          />
          <path
            d="M16.5 21.5c1.1 3.4 3.3 4.8 5.5 4.8s4.4-1.4 5.5-4.8c-1.5 1.3-3.2 1.8-5.5 1.8s-4-.5-5.5-1.8Z"
            fill="#2B211C"
            opacity="0.35"
          />
          <circle cx="19.5" cy="18.8" r="0.9" fill="#1F1814" />
          <circle cx="24.5" cy="18.8" r="0.9" fill="#1F1814" />
          <path
            d="M19.8 22.3c1.3.9 3.1.9 4.4 0"
            stroke="#8A4B38"
            strokeWidth="1.1"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      )}
    </div>
  );
}
