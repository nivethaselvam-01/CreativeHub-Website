import React from 'react';

export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 560 470"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="CreativeHub software engineering workspace illustration"
      className="hero-svg"
    >
      <defs>
        <linearGradient id="heroCardBg" x1="0" y1="0" x2="560" y2="470" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#022C22" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id="emeraldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="mintGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Soft Mint Decorative Backdrop */}
      <circle cx="445" cy="86" r="78" fill="#D1FAE5" opacity="0.7" />
      <circle cx="88" cy="390" r="64" fill="#A7F3D0" opacity="0.55" />

      {/* Main Browser / App Window */}
      <rect x="34" y="34" width="474" height="346" rx="22" fill="url(#heroCardBg)" />
      <rect x="34.75" y="34.75" width="472.5" height="344.5" rx="21.25" stroke="#10B981" strokeOpacity="0.35" strokeWidth="1.5" />

      {/* Window Top Bar */}
      <rect x="34" y="34" width="474" height="44" rx="22" fill="#03372B" />
      <rect x="34" y="58" width="474" height="20" fill="#03372B" />
      <circle cx="62" cy="56" r="5.5" fill="#6EE7B7" opacity="0.9" />
      <circle cx="80" cy="56" r="5.5" fill="#34D399" opacity="0.65" />
      <circle cx="98" cy="56" r="5.5" fill="#10B981" opacity="0.45" />
      <rect x="166" y="47" width="210" height="18" rx="9" fill="#064E3B" />
      <rect x="186" y="54" width="96" height="4" rx="2" fill="#A7F3D0" opacity="0.75" />

      {/* Left Code / Component Panel */}
      <rect x="56" y="98" width="206" height="256" rx="14" fill="#043D2F" stroke="#065F46" />
      <rect x="72" y="116" width="76" height="8" rx="4" fill="#6EE7B7" />
      <rect x="72" y="138" width="142" height="6" rx="3" fill="#A7F3D0" opacity="0.45" />
      <rect x="86" y="156" width="118" height="6" rx="3" fill="#34D399" opacity="0.7" />
      <rect x="86" y="174" width="148" height="6" rx="3" fill="#ECFDF5" opacity="0.35" />
      <rect x="86" y="192" width="104" height="6" rx="3" fill="#6EE7B7" opacity="0.65" />
      <rect x="72" y="214" width="132" height="6" rx="3" fill="#ECFDF5" opacity="0.3" />

      {/* Mini Architecture Blocks */}
      <rect x="72" y="242" width="80" height="46" rx="10" fill="#065F46" />
      <circle cx="90" cy="260" r="6" fill="#6EE7B7" />
      <rect x="103" y="256" width="38" height="5" rx="2.5" fill="#ECFDF5" opacity="0.85" />
      <rect x="103" y="266" width="28" height="4" rx="2" fill="#A7F3D0" opacity="0.55" />

      <rect x="164" y="242" width="82" height="46" rx="10" fill="#065F46" />
      <circle cx="182" cy="260" r="6" fill="#34D399" />
      <rect x="195" y="256" width="38" height="5" rx="2.5" fill="#ECFDF5" opacity="0.85" />
      <rect x="195" y="266" width="26" height="4" rx="2" fill="#A7F3D0" opacity="0.55" />

      <rect x="72" y="300" width="174" height="36" rx="10" fill="url(#emeraldGrad)" />
      <rect x="104" y="315" width="110" height="6" rx="3" fill="#FFFFFF" />

      {/* Right Interactive UI Preview Panel */}
      <rect x="280" y="98" width="206" height="148" rx="14" fill="#FFFFFF" />
      <rect x="296" y="114" width="68" height="8" rx="4" fill="#064E3B" />
      <rect x="296" y="129" width="112" height="5" rx="2.5" fill="#94A3B8" opacity="0.6" />

      {/* Smooth Mint Area Chart */}
      <path
        d="M296 218 L296 188 Q326 164 352 178 T406 154 T468 140 L468 218 Z"
        fill="url(#mintGlow)"
      />
      <path
        d="M296 188 Q326 164 352 178 T406 154 T468 140"
        stroke="#059669"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="352" cy="178" r="4.5" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
      <circle cx="406" cy="154" r="4.5" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
      <circle cx="468" cy="140" r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />

      {/* Bottom Right Feature Grid Card */}
      <rect x="280" y="262" width="206" height="92" rx="14" fill="#ECFDF5" />
      <rect x="296" y="278" width="52" height="58" rx="10" fill="#FFFFFF" stroke="#D1FAE5" />
      <rect x="308" y="294" width="28" height="26" rx="6" fill="#A7F3D0" />
      <rect x="358" y="278" width="112" height="24" rx="8" fill="#FFFFFF" stroke="#D1FAE5" />
      <rect x="370" y="287" width="76" height="6" rx="3" fill="#065F46" opacity="0.8" />
      <rect x="358" y="310" width="112" height="26" rx="8" fill="#D1FAE5" />
      <rect x="370" y="320" width="64" height="6" rx="3" fill="#047857" />

      {/* Floating Responsive Mobile Mockup */}
      <g filter="drop-shadow(0px 14px 24px rgba(2, 44, 34, 0.22))">
        <rect x="394" y="284" width="132" height="162" rx="22" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
        <rect x="444" y="295" width="32" height="4" rx="2" fill="#CBD5E1" />
        <rect x="410" y="312" width="100" height="46" rx="10" fill="#064E3B" />
        <rect x="422" y="325" width="54" height="6" rx="3" fill="#6EE7B7" />
        <rect x="422" y="338" width="72" height="5" rx="2.5" fill="#ECFDF5" opacity="0.7" />
        <rect x="410" y="370" width="46" height="32" rx="8" fill="#ECFDF5" />
        <rect x="464" y="370" width="46" height="32" rx="8" fill="#D1FAE5" />
        <rect x="410" y="412" width="100" height="18" rx="9" fill="#10B981" />
      </g>

      {/* Floating Status Pill */}
      <g filter="drop-shadow(0px 10px 20px rgba(2, 44, 34, 0.14))">
        <rect x="18" y="346" width="212" height="64" rx="16" fill="#FFFFFF" stroke="#D1FAE5" strokeWidth="1.5" />
        <circle cx="48" cy="378" r="15" fill="#D1FAE5" />
        <path d="M42 378L46.5 382.5L55 373.5" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="74" y="366" width="118" height="8" rx="4" fill="#064E3B" />
        <rect x="74" y="382" width="88" height="6" rx="3" fill="#64748B" opacity="0.6" />
      </g>
    </svg>
  );
}

export function AboutIllustration() {
  return (
    <svg
      viewBox="0 0 500 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="CreativeHub collaborative development process illustration"
      className="about-svg"
    >
      <rect x="16" y="24" width="468" height="372" rx="28" fill="#ECFDF5" />
      <circle cx="424" cy="84" r="56" fill="#A7F3D0" opacity="0.6" />
      <circle cx="78" cy="342" r="48" fill="#D1FAE5" />

      {/* Center Architecture Card */}
      <rect x="64" y="64" width="372" height="292" rx="22" fill="#FFFFFF" stroke="#D1FAE5" strokeWidth="2" />

      {/* Top Accent Header */}
      <rect x="88" y="88" width="144" height="12" rx="6" fill="#064E3B" />
      <rect x="88" y="108" width="210" height="7" rx="3.5" fill="#94A3B8" opacity="0.55" />
      <rect x="348" y="88" width="64" height="26" rx="13" fill="#D1FAE5" />
      <rect x="364" y="98" width="32" height="6" rx="3" fill="#047857" />

      {/* Connected Workflow Nodes */}
      <path d="M150 185 H225 M275 185 H350" stroke="#10B981" strokeWidth="3" strokeDasharray="6 6" />
      <rect x="92" y="150" width="84" height="70" rx="14" fill="#022C22" />
      <circle cx="134" cy="176" r="12" fill="#6EE7B7" opacity="0.25" />
      <circle cx="134" cy="176" r="5" fill="#6EE7B7" />
      <rect x="110" y="198" width="48" height="6" rx="3" fill="#FFFFFF" opacity="0.9" />

      <rect x="208" y="150" width="84" height="70" rx="14" fill="#059669" />
      <circle cx="250" cy="176" r="12" fill="#FFFFFF" opacity="0.25" />
      <circle cx="250" cy="176" r="5" fill="#FFFFFF" />
      <rect x="226" y="198" width="48" height="6" rx="3" fill="#FFFFFF" />

      <rect x="324" y="150" width="84" height="70" rx="14" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="2" />
      <circle cx="366" cy="176" r="12" fill="#A7F3D0" />
      <circle cx="366" cy="176" r="5" fill="#047857" />
      <rect x="342" y="198" width="48" height="6" rx="3" fill="#064E3B" />

      {/* Bottom Code & UI Preview Strip */}
      <rect x="92" y="246" width="150" height="84" rx="14" fill="#F7FCF9" stroke="#D1FAE5" />
      <rect x="108" y="264" width="68" height="7" rx="3.5" fill="#059669" />
      <rect x="108" y="280" width="114" height="6" rx="3" fill="#CBD5E1" />
      <rect x="108" y="294" width="96" height="6" rx="3" fill="#CBD5E1" />
      <rect x="108" y="308" width="76" height="6" rx="3" fill="#A7F3D0" />

      <rect x="258" y="246" width="150" height="84" rx="14" fill="#064E3B" />
      <rect x="274" y="264" width="60" height="7" rx="3.5" fill="#6EE7B7" />
      <rect x="274" y="282" width="116" height="32" rx="8" fill="#043D2F" />
      <path d="M288 302 L306 292 L324 298 L344 287 L374 294" stroke="#6EE7B7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WorkMockup({ type }) {
  switch (type) {
    case 'portal':
      return (
        <svg viewBox="0 0 400 240" fill="none" className="work-mockup-svg" aria-hidden="true">
          <rect width="400" height="240" fill="#022C22" />
          <rect x="20" y="20" width="84" height="200" rx="12" fill="#064E3B" />
          <rect x="34" y="38" width="46" height="8" rx="4" fill="#6EE7B7" />
          <rect x="34" y="64" width="56" height="6" rx="3" fill="#A7F3D0" opacity="0.55" />
          <rect x="34" y="84" width="48" height="6" rx="3" fill="#A7F3D0" opacity="0.35" />
          <rect x="34" y="104" width="52" height="6" rx="3" fill="#A7F3D0" opacity="0.35" />
          <rect x="120" y="20" width="260" height="58" rx="12" fill="#065F46" />
          <rect x="138" y="38" width="110" height="8" rx="4" fill="#FFFFFF" />
          <rect x="138" y="54" width="76" height="6" rx="3" fill="#A7F3D0" opacity="0.7" />
          <rect x="306" y="36" width="56" height="24" rx="12" fill="#10B981" />
          <rect x="120" y="92" width="124" height="128" rx="12" fill="#FFFFFF" />
          <rect x="136" y="110" width="66" height="7" rx="3.5" fill="#064E3B" />
          <rect x="136" y="130" width="92" height="12" rx="6" fill="#ECFDF5" />
          <rect x="136" y="130" width="72" height="12" rx="6" fill="#10B981" />
          <rect x="136" y="154" width="92" height="12" rx="6" fill="#ECFDF5" />
          <rect x="136" y="154" width="58" height="12" rx="6" fill="#34D399" />
          <rect x="136" y="178" width="92" height="12" rx="6" fill="#ECFDF5" />
          <rect x="136" y="178" width="80" height="12" rx="6" fill="#059669" />
          <rect x="256" y="92" width="124" height="128" rx="12" fill="#ECFDF5" />
          <circle cx="318" cy="148" r="32" stroke="#D1FAE5" strokeWidth="10" />
          <path d="M318 116 A32 32 0 1 1 289 162" stroke="#059669" strokeWidth="10" strokeLinecap="round" />
          <rect x="292" y="196" width="52" height="7" rx="3.5" fill="#064E3B" />
        </svg>
      );
    case 'clinic':
      return (
        <svg viewBox="0 0 400 240" fill="none" className="work-mockup-svg" aria-hidden="true">
          <rect width="400" height="240" fill="#ECFDF5" />
          <rect x="24" y="22" width="352" height="196" rx="16" fill="#FFFFFF" stroke="#D1FAE5" strokeWidth="2" />
          <rect x="24" y="22" width="352" height="44" rx="16" fill="#064E3B" />
          <rect x="44" y="39" width="94" height="8" rx="4" fill="#6EE7B7" />
          <rect x="300" y="34" width="56" height="20" rx="10" fill="#10B981" />
          <rect x="44" y="84" width="144" height="114" rx="12" fill="#F7FCF9" stroke="#D1FAE5" />
          <rect x="60" y="100" width="76" height="7" rx="3.5" fill="#064E3B" />
          <rect x="60" y="120" width="32" height="24" rx="6" fill="#D1FAE5" />
          <rect x="100" y="120" width="32" height="24" rx="6" fill="#10B981" />
          <rect x="140" y="120" width="32" height="24" rx="6" fill="#D1FAE5" />
          <rect x="60" y="154" width="32" height="24" rx="6" fill="#D1FAE5" />
          <rect x="100" y="154" width="32" height="24" rx="6" fill="#D1FAE5" />
          <rect x="140" y="154" width="32" height="24" rx="6" fill="#A7F3D0" />
          <rect x="204" y="84" width="152" height="50" rx="12" fill="#022C22" />
          <circle cx="228" cy="109" r="12" fill="#6EE7B7" />
          <rect x="250" y="101" width="84" height="6" rx="3" fill="#FFFFFF" />
          <rect x="250" y="113" width="58" height="5" rx="2.5" fill="#A7F3D0" opacity="0.7" />
          <rect x="204" y="146" width="152" height="52" rx="12" fill="#ECFDF5" />
          <rect x="220" y="162" width="96" height="6" rx="3" fill="#064E3B" />
          <rect x="220" y="176" width="120" height="10" rx="5" fill="#059669" />
        </svg>
      );
    case 'commerce':
      return (
        <svg viewBox="0 0 400 240" fill="none" className="work-mockup-svg" aria-hidden="true">
          <rect width="400" height="240" fill="#F0FDF4" />
          <rect x="22" y="20" width="356" height="36" rx="10" fill="#FFFFFF" stroke="#D1FAE5" />
          <rect x="38" y="34" width="70" height="8" rx="4" fill="#064E3B" />
          <rect x="266" y="30" width="94" height="16" rx="8" fill="#059669" />
          {[0, 1, 2].map((idx) => (
            <g key={idx} transform={`translate(${22 + idx * 122}, 70)`}>
              <rect width="112" height="150" rx="14" fill="#FFFFFF" stroke="#D1FAE5" />
              <rect x="12" y="12" width="88" height="72" rx="10" fill={idx === 1 ? '#064E3B' : '#D1FAE5'} />
              <circle cx="56" cy="48" r="18" fill={idx === 1 ? '#6EE7B7' : '#10B981'} opacity="0.85" />
              <rect x="12" y="96" width="68" height="7" rx="3.5" fill="#064E3B" />
              <rect x="12" y="110" width="44" height="6" rx="3" fill="#64748B" opacity="0.5" />
              <rect x="12" y="126" width="88" height="14" rx="7" fill="#ECFDF5" />
            </g>
          ))}
        </svg>
      );
    case 'analytics':
      return (
        <svg viewBox="0 0 400 240" fill="none" className="work-mockup-svg" aria-hidden="true">
          <rect width="400" height="240" fill="#064E3B" />
          <rect x="22" y="22" width="356" height="196" rx="18" fill="#022C22" stroke="#065F46" />
          <rect x="44" y="42" width="120" height="9" rx="4.5" fill="#FFFFFF" />
          <rect x="44" y="59" width="76" height="6" rx="3" fill="#6EE7B7" opacity="0.7" />
          {[
            { x: 52, h: 62, c: '#34D399' },
            { x: 96, h: 94, c: '#10B981' },
            { x: 140, h: 74, c: '#6EE7B7' },
            { x: 184, h: 108, c: '#10B981' },
            { x: 228, h: 82, c: '#34D399' },
          ].map((bar, i) => (
            <rect key={i} x={bar.x} y={196 - bar.h} width="26" height={bar.h} rx="7" fill={bar.c} />
          ))}
          <rect x="276" y="42" width="84" height="74" rx="12" fill="#065F46" />
          <rect x="290" y="58" width="44" height="6" rx="3" fill="#A7F3D0" />
          <rect x="290" y="74" width="56" height="12" rx="6" fill="#FFFFFF" />
          <rect x="290" y="94" width="38" height="6" rx="3" fill="#6EE7B7" />
          <rect x="276" y="128" width="84" height="68" rx="12" fill="#ECFDF5" />
          <rect x="290" y="144" width="52" height="7" rx="3.5" fill="#064E3B" />
          <rect x="290" y="160" width="56" height="20" rx="8" fill="#10B981" />
        </svg>
      );
    case 'uikit':
      return (
        <svg viewBox="0 0 400 240" fill="none" className="work-mockup-svg" aria-hidden="true">
          <rect width="400" height="240" fill="#ECFDF5" />
          <rect x="28" y="26" width="110" height="188" rx="20" fill="#022C22" />
          <rect x="44" y="46" width="78" height="56" rx="12" fill="#065F46" />
          <rect x="54" y="60" width="46" height="6" rx="3" fill="#6EE7B7" />
          <rect x="54" y="74" width="56" height="12" rx="6" fill="#FFFFFF" />
          <rect x="44" y="114" width="78" height="26" rx="8" fill="#10B981" />
          <rect x="44" y="150" width="78" height="46" rx="10" fill="#064E3B" />
          <rect x="158" y="26" width="214" height="86" rx="16" fill="#FFFFFF" stroke="#D1FAE5" strokeWidth="2" />
          <circle cx="192" cy="69" r="18" fill="#022C22" />
          <circle cx="238" cy="69" r="18" fill="#059669" />
          <circle cx="284" cy="69" r="18" fill="#6EE7B7" />
          <circle cx="330" cy="69" r="18" fill="#D1FAE5" />
          <rect x="158" y="128" width="214" height="86" rx="16" fill="#FFFFFF" stroke="#D1FAE5" strokeWidth="2" />
          <rect x="176" y="148" width="108" height="10" rx="5" fill="#064E3B" />
          <rect x="176" y="168" width="174" height="7" rx="3.5" fill="#94A3B8" opacity="0.55" />
          <rect x="176" y="184" width="76" height="16" rx="8" fill="#059669" />
          <rect x="262" y="184" width="76" height="16" rx="8" fill="#D1FAE5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 400 240" fill="none" className="work-mockup-svg" aria-hidden="true">
          <rect width="400" height="240" fill="#FFFFFF" />
          <rect x="20" y="20" width="360" height="200" rx="16" fill="#F7FCF9" stroke="#D1FAE5" strokeWidth="2" />
          <rect x="40" y="42" width="146" height="14" rx="7" fill="#022C22" />
          <rect x="40" y="66" width="120" height="8" rx="4" fill="#059669" />
          <rect x="40" y="88" width="150" height="6" rx="3" fill="#94A3B8" opacity="0.6" />
          <rect x="40" y="102" width="132" height="6" rx="3" fill="#94A3B8" opacity="0.45" />
          <rect x="40" y="124" width="90" height="26" rx="13" fill="#059669" />
          <rect x="214" y="40" width="146" height="160" rx="14" fill="#064E3B" />
          <rect x="230" y="58" width="114" height="74" rx="10" fill="#10B981" opacity="0.35" />
          <rect x="230" y="146" width="84" height="8" rx="4" fill="#6EE7B7" />
          <rect x="230" y="162" width="110" height="6" rx="3" fill="#ECFDF5" opacity="0.65" />
        </svg>
      );
  }
}
