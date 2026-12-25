import React, { useId } from 'react';

export function CreativeHubLogo({ variant = 'light', showWordmark = true, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const isDark = variant === 'dark';

  const monoStart = isDark ? '#FFFFFF' : '#022C22';
  const monoEnd = isDark ? '#D1FAE5' : '#065F46';
  const accentStart = isDark ? '#6EE7B7' : '#059669';
  const accentEnd = isDark ? '#059669' : '#022C22';
  const mintAccent = '#6EE7B7';
  const codeColor = isDark ? '#6EE7B7' : '#059669';
  const bulbStroke = isDark ? '#6EE7B7' : '#059669';
  const dividerColor = isDark ? 'rgba(110, 231, 183, 0.45)' : 'rgba(5, 150, 105, 0.38)';

  return (
    <span className={`ch-logo ch-logo--${variant} ${className}`}>
      <svg
        viewBox="0 0 128 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="ch-logo__mark"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`chMono-${uid}`} x1="18" y1="24" x2="108" y2="84" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={monoStart} />
            <stop offset="100%" stopColor={monoEnd} />
          </linearGradient>
          <linearGradient id={`chSwoosh-${uid}`} x1="8" y1="78" x2="96" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={mintAccent} />
            <stop offset="50%" stopColor={accentStart} />
            <stop offset="100%" stopColor={accentEnd} />
          </linearGradient>
          <linearGradient id={`chBulb-${uid}`} x1="78" y1="6" x2="78" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={mintAccent} />
            <stop offset="100%" stopColor={bulbStroke} />
          </linearGradient>
        </defs>

        {/* 4-Point Sparkle Star (top-left of orbital swoosh) */}
        <path
          d="M23 22 L24.8 27.2 L30 29 L24.8 30.8 L23 36 L21.2 30.8 L16 29 L21.2 27.2 Z"
          fill={isDark ? mintAccent : '#059669'}
        />

        {/* Lightbulb above H with radiant rays and </> coding symbol */}
        <g stroke={`url(#chBulb-${uid})`} strokeLinecap="round" strokeLinejoin="round">
          {/* Rays */}
          <path d="M78 4.5 V8.5" strokeWidth="2.2" />
          <path d="M67.5 8.5 L70 11.2" strokeWidth="2.2" />
          <path d="M88.5 8.5 L86 11.2" strokeWidth="2.2" />
          {/* Bulb outline */}
          <path
            d="M78 12.5 C71.6 12.5 66.8 17.2 66.8 23.2 C66.8 27 68.7 29.8 71.1 32 C72.2 33 72.8 34.2 72.8 35.6 H83.2 C83.2 34.2 83.8 33 84.9 32 C87.3 29.8 89.2 27 89.2 23.2 C89.2 17.2 84.4 12.5 78 12.5 Z"
            strokeWidth="2.5"
            fill={isDark ? 'rgba(110, 231, 183, 0.08)' : 'rgba(5, 150, 105, 0.07)'}
          />
          {/* Screw base lines */}
          <path d="M74 38.8 H82" strokeWidth="2.2" />
          <path d="M75.5 41.8 H80.5" strokeWidth="2.2" />
          {/* </> inside lightbulb */}
          <path d="M74.4 20.8 L71.4 23.5 L74.4 26.2" strokeWidth="2" />
          <path d="M81.6 20.8 L84.6 23.5 L81.6 26.2" strokeWidth="2" />
          <path d="M79.2 19.8 L76.8 27.2" strokeWidth="1.9" />
        </g>

        {/* Interlocking Bold Geometric "C" */}
        <path
          d="M66.5 45.2 C61.2 37.6 52.8 33.4 43.2 33.4 C27.2 33.4 15.2 44.8 15.2 59.6 C15.2 74.4 27.2 85.8 43.2 85.8 C52.4 85.8 60.2 82.1 65.4 75.6 L55.8 68.4 C52.6 72.3 48.2 74.2 43.2 74.2 C34.4 74.2 27.6 67.9 27.6 59.6 C27.6 51.3 34.4 45 43.2 45 C48.4 45 53 47.2 56.2 51.4 L66.5 45.2 Z"
          fill={`url(#chMono-${uid})`}
        />

        {/* </> Coding Symbol inside the C */}
        <g stroke={codeColor} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40.5 53.5 L34.8 59.4 L40.5 65.3" />
          <path d="M51.5 53.5 L57.2 59.4 L51.5 65.3" />
          <path d="M47.6 52 L44.4 66.8" />
        </g>

        {/* Interlocking Bold Geometric "H" */}
        <path
          d="M62 56.2 L74.2 46.8 V55.8 H91.2 V46.2 L103.6 36.8 V84.2 H91.2 V66.8 H74.2 V84.2 H62 V56.2 Z"
          fill={`url(#chMono-${uid})`}
        />

        {/* Sweeping Orbital Swoosh around C and across H */}
        <path
          d="M55 24.5 C24 33.5 5.5 52.5 7.2 68.8 C8.8 83.2 29.2 88.2 55.6 79.4 C69.4 74.8 81.2 67.2 91.6 58.6 C79.5 65.2 66.2 70.6 52.4 73.6 C31.2 78.2 15.8 74.2 14.8 63.4 C13.8 51.8 28.4 36.8 55 24.5 Z"
          fill={`url(#chSwoosh-${uid})`}
        />

        {/* Subtle Mint Highlight along inner swoosh */}
        <path
          d="M15.8 69.5 C21.5 78.8 39.2 80.8 60.5 73.5"
          stroke={mintAccent}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Vertical Divider Line */}
        {showWordmark && (
          <line
            x1="118"
            y1="26"
            x2="118"
            y2="84"
            stroke={dividerColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        )}
      </svg>

      {showWordmark && (
        <span className="ch-logo__wordmark">
          <span className="ch-logo__creative">Creative</span>
          <span className="ch-logo__hub">Hub</span>
        </span>
      )}
    </span>
  );
}
