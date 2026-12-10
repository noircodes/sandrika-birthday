import React from "react";
import { PolaroidMemory } from "../data/memories";

interface StemProps {
  className?: string;
}

/** Pressed wildflower sprig used as the recurring herbarium motif. */
export const WildflowerSprig: React.FC<StemProps> = ({ className }) => (
  <svg
    viewBox="0 0 64 96"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M32 90C31 68 32 45 34 22"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M32 68C22 63 16 54 14 46C22 48 28 56 32 68Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M32 52C42 46 49 38 51 30C42 32 36 40 32 52Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="34" cy="18" r="4" fill="#9E4733" />
    <path
      d="M34 8C37 12 37 15 34 18C31 15 31 12 34 8Z"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path
      d="M44 18C40 21 37 21 34 18C37 15 40 15 44 18Z"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path
      d="M34 28C31 24 31 21 34 18C37 21 37 24 34 28Z"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path
      d="M24 18C28 15 31 15 34 18C31 21 28 21 24 18Z"
      stroke="currentColor"
      strokeWidth="1.4"
    />
  </svg>
);

export const PolaroidBotanicalSketch: React.FC<{
  variant: PolaroidMemory["botanicalVariant"];
}> = ({ variant }) => {
  switch (variant) {
    case "wildflower":
      return <WildflowerSprig className="polaroid-sketch" />;
    case "fern":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="polaroid-sketch">
          <path d="M40 72C40 50 40 28 40 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M40 58C30 55 24 49 22 43M40 58C50 55 56 49 58 43" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M40 44C31 41 26 36 24 30M40 44C49 41 54 36 56 30" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M40 30C33 27 29 23 28 18M40 30C47 27 51 23 52 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "olive":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="polaroid-sketch">
          <path d="M18 66C32 50 46 34 62 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="32" cy="40" rx="8" ry="4" transform="rotate(-35 32 40)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="48" cy="42" rx="8" ry="4" transform="rotate(20 48 42)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="46" cy="24" rx="7" ry="3.5" transform="rotate(-30 46 24)" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="38" cy="52" r="3" fill="#9E4733" />
        </svg>
      );
    case "clover":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="polaroid-sketch">
          <path d="M40 70C39 56 40 46 40 36" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="33" cy="30" r="7" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="47" cy="30" r="7" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="40" cy="20" r="7" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="40" cy="31" r="2.5" fill="#9E4733" />
        </svg>
      );
    case "lavender":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="polaroid-sketch">
          <path d="M40 70V16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="35" cy="24" rx="4" ry="2.6" transform="rotate(-25 35 24)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="45" cy="24" rx="4" ry="2.6" transform="rotate(25 45 24)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="34" cy="35" rx="4.5" ry="2.8" transform="rotate(-25 34 35)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="46" cy="35" rx="4.5" ry="2.8" transform="rotate(25 46 35)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="35" cy="46" rx="4" ry="2.6" transform="rotate(-25 35 46)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="45" cy="46" rx="4" ry="2.6" transform="rotate(25 45 46)" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "eucalyptus":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="polaroid-sketch">
          <path d="M40 70C38 52 42 32 40 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="31" cy="48" r="6.5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="49" cy="42" r="6.5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="32" cy="31" r="5.5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="48" cy="24" r="5.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
  }
};

export const PlayIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M6.2 4.3a.8.8 0 0 1 1.2-.68l8.6 5.2a.8.8 0 0 1 0 1.36l-8.6 5.2a.8.8 0 0 1-1.2-.68V4.3Z" />
  </svg>
);

export const PauseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
    <rect x="5.2" y="4.2" width="3.4" height="11.6" rx="1" />
    <rect x="11.4" y="4.2" width="3.4" height="11.6" rx="1" />
  </svg>
);

export const PrevIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
    <rect x="4" y="4.5" width="2.2" height="11" rx="0.8" />
    <path d="M15.4 4.7a.8.8 0 0 0-1.23-.67l-7.1 4.6a.8.8 0 0 0 0 1.34l7.1 4.6a.8.8 0 0 0 1.23-.67V4.7Z" />
  </svg>
);

export const NextIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
    <rect x="13.8" y="4.5" width="2.2" height="11" rx="0.8" />
    <path d="M4.6 4.7a.8.8 0 0 1 1.23-.67l7.1 4.6a.8.8 0 0 1 0 1.34l-7.1 4.6a.8.8 0 0 1-1.23-.67V4.7Z" />
  </svg>
);

export const HeartIcon: React.FC<{ filled?: boolean; className?: string }> = ({
  filled = false,
  className,
}) => (
  <svg
    viewBox="0 0 20 20"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.7"
    aria-hidden="true"
    className={className}
  >
    <path
      strokeLinejoin="round"
      d="M10 16.5s-6.2-3.9-6.2-8.4A3.6 3.6 0 0 1 10 5.6a3.6 3.6 0 0 1 6.2 2.5c0 4.5-6.2 8.4-6.2 8.4Z"
    />
  </svg>
);

export const FlipIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M4 8a6.5 6.5 0 0 1 11.2-3.2L16.5 6" />
    <path d="M16.5 2.8V6h-3.2" />
    <path d="M16 12a6.5 6.5 0 0 1-11.2 3.2L3.5 14" />
    <path d="M3.5 17.2V14h3.2" />
  </svg>
);

