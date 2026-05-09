"use client";

import React, { useState } from 'react';

/* ============================================================
   ILANT HEALTH - SENIOR PM TAKE-HOME PROTOTYPE
   Food Logging Pre-Consult Experience
   Drop-in Next.js App Router page.tsx for Vercel deployment
   ============================================================ */

// Ilant brand palette (pulled from app screenshots)
const COLORS = {
  teal: '#0D4F4E',          // Primary deep teal
  tealDeep: '#083633',      // Darker teal
  tealMid: '#1A6E6B',       // Hover/active mid teal
  tealSoft: '#E5EFEC',      // Tinted card background
  tealPale: '#F1F7F5',      // Subtle background
  cream: '#F5EFE3',         // Background cream (warm)
  creamDeep: '#EAE2D2',     // Deeper cream for tonal contrast
  yellow: '#C8D982',        // Accent yellow-green (HEALTH text)
  yellowSoft: '#EDF2DA',
  ink: '#1A1F1E',
  inkSoft: '#4F5755',
  inkMuted: '#8E9591',
  border: '#E2DAC9',
  borderLight: '#EFE9DC',
  card: '#FFFFFF',
  green: '#5A8F4D',
  greenLight: '#E1EEDB',
  greenPale: '#EFF6EB',
  yellow2: '#D9A521',
  red: '#C8553C',
  redLight: '#F9E4DD',
  blue: '#3B7FCC',
  bluePale: '#E8F0FB',
  purple: '#8C7CB8',
  purplePale: '#EFEBF7',
};

const SERIF = 'ui-serif, Georgia, "Times New Roman", serif';

/* ===========================
   PHONE FRAME with Member/RD toggle
   =========================== */

function PhoneFrame({ children, mode, setMode }: any) {
  return (
    <div
      style={{ background: COLORS.creamDeep }}
      className="min-h-screen flex flex-col items-center justify-start p-4 pt-8"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="text-xs tracking-widest uppercase" style={{ color: COLORS.inkSoft }}>
          Ilant · Member Engagement Prototype
        </div>
        <div className="flex rounded-full overflow-hidden" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
          <button
            onClick={() => setMode('member')}
            className="px-3 py-1.5 text-xs font-medium transition"
            style={{
              background: mode === 'member' ? COLORS.teal : 'transparent',
              color: mode === 'member' ? '#FFF' : COLORS.inkSoft,
            }}
          >
            Member
          </button>
          <button
            onClick={() => setMode('rd')}
            className="px-3 py-1.5 text-xs font-medium transition"
            style={{
              background: mode === 'rd' ? COLORS.teal : 'transparent',
              color: mode === 'rd' ? '#FFF' : COLORS.inkSoft,
            }}
          >
            Dietitian View
          </button>
        </div>
      </div>

      {mode === 'member' ? (
        <div className="relative origin-top scale-[0.7] sm:scale-[0.8] md:scale-[0.9] lg:scale-100 transition-transform">
          <div className="w-[400px] h-[860px] bg-black rounded-[55px] p-3 shadow-2xl">
            <div className="w-full h-full rounded-[44px] overflow-hidden relative" style={{ background: COLORS.cream }}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl z-50" />
              <div className="w-full h-full overflow-y-auto overflow-x-hidden flex flex-col relative">
                {children}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-5xl mt-2">{children}</div>
      )}
    </div>
  );
}

/* ===========================
   ICONS (inline SVG)
   =========================== */

const IlantMark = ({ size = 28, color = '#FFF' }: any) => (
  <div className="flex flex-col items-start leading-none">
    <span style={{ color, fontSize: size, fontWeight: 300, letterSpacing: '-0.02em', fontFamily: SERIF }}>ilant</span>
    <span style={{ color: COLORS.yellow, fontSize: size * 0.32, fontWeight: 600, letterSpacing: '0.18em', marginTop: 2 }}>HEALTH</span>
  </div>
);

const Icon = ({ name, size = 22, color = 'currentColor', strokeWidth = 1.6 }: any) => {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (name) {
    case 'home': return <svg {...props}><path d="M3 12L12 4l9 8" /><path d="M5 10v10h14V10" /></svg>;
    case 'log': return <svg {...props}><path d="M9 4h6l1 3h3v13H5V7h3l1-3z" /><path d="M9 12h6M9 16h4" /></svg>;
    case 'progress': return <svg {...props}><path d="M4 19V9M10 19V5M16 19v-7M22 19V13" /></svg>;
    case 'user': return <svg {...props}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>;
    case 'sparkle': return <svg {...props}><path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3z" /><path d="M19 4v3M21 5h-3" /></svg>;
    case 'check': return <svg {...props}><path d="M5 12l5 5L20 7" /></svg>;
    case 'flame': return <svg {...props}><path d="M12 2c1 4-2 5-2 8a4 4 0 008 0c0-1.5-.5-2.5-1.5-3.5C16 9 13 6 12 2z" /></svg>;
    case 'arrow-right': return <svg {...props}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case 'arrow-left': return <svg {...props}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>;
    case 'chevron-left': return <svg {...props}><path d="M15 18l-6-6 6-6" /></svg>;
    case 'chevron-right': return <svg {...props}><path d="M9 6l6 6-6 6" /></svg>;
    case 'chevron-down': return <svg {...props}><path d="M6 9l6 6 6-6" /></svg>;
    case 'plus': return <svg {...props}><path d="M12 5v14M5 12h14" /></svg>;
    case 'camera': return <svg {...props}><path d="M3 8h3l2-3h8l2 3h3v11H3V8z" /><circle cx="12" cy="13" r="4" /></svg>;
    case 'mic': return <svg {...props}><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3" /></svg>;
    case 'edit': return <svg {...props}><path d="M4 20h4l11-11-4-4L4 16v4z" /></svg>;
    case 'clock': return <svg {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
    case 'bell': return <svg {...props}><path d="M6 19h12l-1.4-1.4c-.4-.4-.6-.9-.6-1.4V11a4 4 0 00-3-3.9V6a2 2 0 10-4 0v1.1A4 4 0 007 11v5.2c0 .5-.2 1-.6 1.4L5 19h1z" /><path d="M10 21a2 2 0 004 0" /></svg>;
    case 'eye': return <svg {...props}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></svg>;
    case 'flag': return <svg {...props}><path d="M5 21V4M5 4h11l-2 4 2 4H5" /></svg>;
    case 'close': return <svg {...props}><path d="M6 6l12 12M6 18L18 6" /></svg>;
    case 'phone': return <svg {...props}><path d="M22 17v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 17z" /></svg>;
    case 'utensils': return <svg {...props}><path d="M5 3v6c0 1 .5 2 2 2v10M9 3v8M14 3c-1 2-2 4-2 6s1 3 2 3v9" /></svg>;
    default: return null;
  }
};

/* ===========================
   MAIN APP - ROUTING
   =========================== */

export default function IlantPrototype() {
  const [mode, setMode] = useState<'member' | 'rd'>('member');
  const [screen, setScreen] = useState('welcome');
  const [data, setData] = useState({
    name: 'Maxwell',
    rdName: 'Laura Morris',
    nextCallDay: 'Wed',
    nextCallTime: '2:00pm',
    daysUntilCall: 3,
    loggingStyle: '' as 'quick' | 'detailed' | '',
    reminderPrefs: ['48h', '24h'] as string[],
    streakDays: 5,
    streakWeek: [true, true, false, true, true, false, false],
    todayLogged: [
      { id: 't1', meal: 'Breakfast', name: 'Greek yogurt with berries', time: '7:42am', method: 'photo', cal: 280, p: 18, c: 32, f: 8 },
      { id: 't2', meal: 'Lunch', name: 'Grilled chicken salad', time: '12:18pm', method: 'voice', cal: 410, p: 38, c: 22, f: 18 },
    ],
    targets: { cal: 1850, p: 130, c: 180, f: 65 },
    targetsConfirmedByRD: false,
    captureMode: 'photo' as 'photo' | 'voice' | 'text',
    pendingLog: null as any,
    rdReviewed: false,
  });

  const navigate = (s: string) => setScreen(s);
  const update = (k: string, v: any) => setData(prev => ({ ...prev, [k]: v }));

  const renderMember = () => {
    switch (screen) {
      case 'welcome': return <WelcomeScreen navigate={navigate} />;
      case 'onboarding-how': return <OnboardingHowItWorks navigate={navigate} data={data} />;
      case 'onboarding-call': return <OnboardingCall navigate={navigate} data={data} update={update} />;
      case 'onboarding-style': return <OnboardingStyle navigate={navigate} data={data} update={update} />;
      case 'home': return <HomeScreen navigate={navigate} data={data} update={update} />;
      case 'capture': return <CaptureScreen navigate={navigate} data={data} update={update} />;
      case 'capture-photo': return <CapturePhoto navigate={navigate} data={data} update={update} />;
      case 'capture-voice': return <CaptureVoice navigate={navigate} data={data} update={update} />;
      case 'smart-suggest': return <SmartSuggest navigate={navigate} data={data} update={update} />;
      case 'detailed-entry': return <DetailedEntry navigate={navigate} data={data} update={update} />;
      case 'rd-preview': return <RDPreview navigate={navigate} data={data} />;
      default: return <WelcomeScreen navigate={navigate} />;
    }
  };

  return (
    <PhoneFrame mode={mode} setMode={setMode}>
      {mode === 'member' ? renderMember() : <RDPreCallBrief data={data} update={update} />}
    </PhoneFrame>
  );
}

/* ===========================
   SHARED COMPONENTS
   =========================== */

function StatusBar({ light }: any) {
  return (
    <div className="flex items-center justify-between px-7 pt-4 pb-2 text-xs font-semibold" style={{ color: light ? '#FFF' : COLORS.ink }}>
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <span className="text-[10px]">●●●●</span>
        <span>WiFi</span>
      </span>
    </div>
  );
}

function ProgressBar({ pct, color = COLORS.teal }: any) {
  return (
    <div className="w-full h-1 rounded-full" style={{ background: COLORS.borderLight }}>
      <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

function PrimaryButton({ children, onClick, disabled, style }: any) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full py-4 rounded-2xl font-medium text-base transition active:scale-[0.98]"
      style={{
        background: disabled ? COLORS.border : COLORS.teal,
        color: disabled ? COLORS.inkMuted : '#FFF',
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function SecondaryButton({ children, onClick, style }: any) {
  return (
    <button
      onClick={onClick}
      className="w-full py-3.5 rounded-2xl font-medium text-[14px] transition active:scale-[0.98]"
      style={{
        background: '#FFF',
        color: COLORS.teal,
        border: `1.5px solid ${COLORS.teal}`,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function BottomNav({ active, navigate }: any) {
  const items = [
    { key: 'home', label: 'Home', screen: 'home', icon: 'home' },
    { key: 'log', label: 'Log', screen: 'capture', icon: 'log' },
    { key: 'progress', label: 'Progress', screen: '__progress', icon: 'progress' },
    { key: 'user', label: 'Profile', screen: '__profile', icon: 'user' },
  ];
  return (
    <div className="sticky bottom-0 left-0 right-0 px-3 pt-2 pb-6 flex items-center justify-around z-30" style={{ background: COLORS.cream, borderTop: `1px solid ${COLORS.border}` }}>
      {items.map((item, i) => {
        const isActive = active === item.key;
        return (
          <button
            key={i}
            onClick={() => !item.screen.startsWith('__') && navigate(item.screen)}
            className="flex flex-col items-center gap-1 py-2 px-3"
          >
            <Icon name={item.icon} size={22} color={isActive ? COLORS.teal : COLORS.inkMuted} strokeWidth={isActive ? 2 : 1.5} />
            <span className="text-[10px]" style={{ color: isActive ? COLORS.teal : COLORS.inkMuted, fontWeight: isActive ? 600 : 400 }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ===========================
   1. WELCOME SCREEN
   =========================== */

function WelcomeScreen({ navigate }: any) {
  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.teal }}>
      <StatusBar light />
      <div className="flex-1 px-6 pt-6 flex flex-col">
        <IlantMark size={56} />

        <div className="mt-16">
          <h1 className="text-[32px] leading-[1.15] mb-3" style={{ color: '#FFF', fontFamily: SERIF, fontWeight: 400 }}>
            Help your dietitian<br />help you.
          </h1>
          <p className="text-[15px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.78)' }}>
            Log meals on your terms throughout the week. We'll prep your dietitian so your call is all coaching, no recall.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          <ValueRow num="1" title="Log how you live" subtitle="Snap a photo, leave a voice note, or type a few words." />
          <ValueRow num="2" title="Your dietitian sees the week" subtitle="A clean 7-day picture lands in their queue before each call." />
          <ValueRow num="3" title="Spend the call on you" subtitle="Less data entry. More coaching. Better outcomes." />
        </div>
      </div>

      <div className="px-6 pb-8 pt-6">
        <button
          onClick={() => navigate('onboarding-how')}
          className="w-full py-4 rounded-2xl font-medium text-base transition active:scale-[0.98]"
          style={{ background: COLORS.yellow, color: COLORS.tealDeep }}
        >
          Get started
        </button>
      </div>
    </div>
  );
}

function ValueRow({ num, title, subtitle }: any) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.08)', border: `1px solid rgba(255,255,255,0.12)` }}>
      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: COLORS.yellow, color: COLORS.tealDeep }}>
        <span className="text-[13px] font-bold">{num}</span>
      </div>
      <div className="flex-1">
        <div className="text-[14px] font-semibold" style={{ color: '#FFF' }}>{title}</div>
        <div className="text-[12.5px] mt-0.5" style={{ color: 'rgba(255,255,255,0.7)' }}>{subtitle}</div>
      </div>
    </div>
  );
}

/* ===========================
   2. ONBOARDING - HOW IT WORKS
   =========================== */

function OnboardingHowItWorks({ navigate, data }: any) {
  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-6 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('welcome')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1"><ProgressBar pct={33} /></div>
      </div>

      <div className="flex-1 px-6 pt-4 overflow-y-auto">
        <div className="text-[11px] font-semibold tracking-widest uppercase mb-2" style={{ color: COLORS.teal }}>
          Step 1 of 3
        </div>
        <h2 className="text-[26px] leading-[1.2] mb-2" style={{ color: COLORS.ink, fontFamily: SERIF, fontWeight: 500 }}>
          The cycle that makes this work.
        </h2>
        <p className="text-[14px] leading-relaxed mb-7" style={{ color: COLORS.inkSoft }}>
          Every dietitian call begins with a clean 7-day picture of what you ate.
        </p>

        <div className="space-y-3">
          <CycleStep
            num="1"
            title="You log throughout the week"
            sub="A few seconds at a time. Photo, voice, or text."
            color={COLORS.teal}
          />
          <CycleStep
            num="2"
            title="We summarize for your RD"
            sub="Our AI compresses your week into a clean clinical snapshot."
            color={COLORS.tealMid}
            accent
          />
          <CycleStep
            num="3"
            title="Laura reviews before your call"
            sub="She arrives prepared. The 30 minutes is yours."
            color={COLORS.green}
          />
          <CycleStep
            num="4"
            title="Your plan adapts each cycle"
            sub="Targets and tasks evolve based on what's actually happening."
            color={COLORS.teal}
            last
          />
        </div>
      </div>

      <div className="px-6 pb-8 pt-4">
        <PrimaryButton onClick={() => navigate('onboarding-call')}>Continue</PrimaryButton>
      </div>
    </div>
  );
}

function CycleStep({ num, title, sub, color, accent, last }: any) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex flex-col items-center">
        <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: accent ? COLORS.yellow : color, color: accent ? COLORS.tealDeep : '#FFF' }}>
          <span className="text-[13px] font-bold">{num}</span>
        </div>
        {!last && <div className="w-px h-6 mt-1" style={{ background: COLORS.border }} />}
      </div>
      <div className="flex-1 pb-1">
        <div className="text-[14px] font-semibold" style={{ color: COLORS.ink }}>{title}</div>
        <div className="text-[12.5px] mt-0.5" style={{ color: COLORS.inkSoft }}>{sub}</div>
      </div>
    </div>
  );
}

/* ===========================
   3. ONBOARDING - CALL & REMINDERS
   =========================== */

function OnboardingCall({ navigate, data, update }: any) {
  const reminderOptions = [
    { id: '48h', label: '48 hours before', sub: 'Gentle heads-up' },
    { id: '24h', label: '1 day before', sub: 'Final push' },
    { id: 'morning', label: 'Morning of call', sub: 'Last chance log' },
  ];

  const toggleReminder = (id: string) => {
    if (data.reminderPrefs.includes(id)) {
      update('reminderPrefs', data.reminderPrefs.filter((x: string) => x !== id));
    } else {
      update('reminderPrefs', [...data.reminderPrefs, id]);
    }
  };

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-6 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('onboarding-how')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1"><ProgressBar pct={66} /></div>
      </div>

      <div className="flex-1 px-6 pt-4 overflow-y-auto">
        <div className="text-[11px] font-semibold tracking-widest uppercase mb-2" style={{ color: COLORS.teal }}>
          Step 2 of 3
        </div>
        <h2 className="text-[26px] leading-[1.2] mb-2" style={{ color: COLORS.ink, fontFamily: SERIF, fontWeight: 500 }}>
          When should we nudge you?
        </h2>
        <p className="text-[14px] leading-relaxed mb-6" style={{ color: COLORS.inkSoft }}>
          Your next call with Laura is <span className="font-semibold" style={{ color: COLORS.ink }}>Wed at 2:00pm</span>. We'll remind you to log so she has a complete picture.
        </p>

        <div className="p-4 rounded-2xl mb-5" style={{ background: COLORS.tealSoft, border: `1px solid ${COLORS.tealMid}33` }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: COLORS.teal }}>
              <Icon name="phone" size={18} color="#FFF" strokeWidth={1.8} />
            </div>
            <div className="flex-1">
              <div className="text-[13px] font-semibold" style={{ color: COLORS.ink }}>Laura Morris, RD</div>
              <div className="text-[11.5px] mt-0.5" style={{ color: COLORS.inkSoft }}>Wed · 2:00pm · 30 min · Phone</div>
            </div>
            <button className="text-[11.5px] font-semibold" style={{ color: COLORS.teal }}>Edit</button>
          </div>
        </div>

        <div className="text-[12px] font-semibold tracking-wider uppercase mb-2.5" style={{ color: COLORS.inkSoft }}>
          Reminder timing
        </div>
        <div className="space-y-2">
          {reminderOptions.map(opt => {
            const selected = data.reminderPrefs.includes(opt.id);
            return (
              <button
                key={opt.id}
                onClick={() => toggleReminder(opt.id)}
                className="w-full p-3.5 rounded-xl text-left transition"
                style={{
                  background: selected ? COLORS.tealSoft : '#FFF',
                  border: `1.5px solid ${selected ? COLORS.teal : COLORS.border}`,
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0"
                    style={{
                      background: selected ? COLORS.teal : '#FFF',
                      border: `1.5px solid ${selected ? COLORS.teal : COLORS.border}`,
                    }}
                  >
                    {selected && <Icon name="check" size={12} color="#FFF" strokeWidth={3} />}
                  </div>
                  <div className="flex-1">
                    <div className="text-[14px] font-medium" style={{ color: selected ? COLORS.teal : COLORS.ink }}>{opt.label}</div>
                    <div className="text-[12px]" style={{ color: COLORS.inkMuted }}>{opt.sub}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="text-[11.5px] mt-4" style={{ color: COLORS.inkMuted }}>
          We'll send via push and SMS. You can change these any time.
        </p>
      </div>

      <div className="px-6 pb-8 pt-4">
        <PrimaryButton onClick={() => navigate('onboarding-style')}>Continue</PrimaryButton>
      </div>
    </div>
  );
}

/* ===========================
   4. ONBOARDING - LOGGING STYLE
   =========================== */

function OnboardingStyle({ navigate, data, update }: any) {
  const styles = [
    {
      id: 'quick',
      emoji: '⚡',
      title: 'Quick Capture',
      sub: 'A photo, voice note, or a few words. Done in seconds.',
      bullets: ['Best for busy days', 'No macros to think about', 'AI fills in details for your RD'],
      color: COLORS.yellow,
    },
    {
      id: 'detailed',
      emoji: '📋',
      title: 'Detailed Entry',
      sub: 'Track macros, calories, and portions yourself.',
      bullets: ['Best if you like dashboards', 'See targets in real time', 'Switch to Quick any meal'],
      color: COLORS.teal,
    },
  ];

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-6 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('onboarding-call')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1"><ProgressBar pct={100} /></div>
      </div>

      <div className="flex-1 px-6 pt-4 overflow-y-auto">
        <div className="text-[11px] font-semibold tracking-widest uppercase mb-2" style={{ color: COLORS.teal }}>
          Step 3 of 3
        </div>
        <h2 className="text-[26px] leading-[1.2] mb-2" style={{ color: COLORS.ink, fontFamily: SERIF, fontWeight: 500 }}>
          How do you want to log?
        </h2>
        <p className="text-[14px] leading-relaxed mb-5" style={{ color: COLORS.inkSoft }}>
          Pick a default. You can always switch on a meal-by-meal basis.
        </p>

        <div className="space-y-3">
          {styles.map(s => {
            const selected = data.loggingStyle === s.id;
            return (
              <button
                key={s.id}
                onClick={() => update('loggingStyle', s.id)}
                className="w-full p-4 rounded-2xl text-left transition active:scale-[0.99]"
                style={{
                  background: selected ? COLORS.tealSoft : '#FFF',
                  border: `2px solid ${selected ? COLORS.teal : COLORS.border}`,
                }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-[24px]" style={{ background: selected ? '#FFF' : COLORS.tealSoft }}>
                    {s.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="text-[16px] font-semibold" style={{ color: COLORS.ink, fontFamily: SERIF }}>{s.title}</div>
                    <div className="text-[12.5px] mt-0.5" style={{ color: COLORS.inkSoft }}>{s.sub}</div>
                  </div>
                  {selected && (
                    <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: COLORS.teal }}>
                      <Icon name="check" size={14} color="#FFF" strokeWidth={3} />
                    </div>
                  )}
                </div>
                <div className="space-y-1 pl-15">
                  {s.bullets.map((b, i) => (
                    <div key={i} className="text-[12px] flex items-center gap-2" style={{ color: COLORS.inkSoft }}>
                      <span style={{ color: COLORS.teal }}>·</span>
                      {b}
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 p-3 rounded-xl flex items-start gap-2.5" style={{ background: COLORS.yellowSoft, border: `1px solid ${COLORS.yellow}66` }}>
          <Icon name="sparkle" size={16} color={COLORS.tealDeep} strokeWidth={1.8} />
          <p className="text-[12px] leading-relaxed" style={{ color: COLORS.tealDeep }}>
            Both styles produce the same clinical record for Laura. Pick whichever you'll actually use.
          </p>
        </div>
      </div>

      <div className="px-6 pb-8 pt-4">
        <PrimaryButton onClick={() => navigate('home')} disabled={!data.loggingStyle}>
          Take me home
        </PrimaryButton>
      </div>
    </div>
  );
}

/* ===========================
   5. HOME SCREEN
   =========================== */

function HomeScreen({ navigate, data, update }: any) {
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const todayIndex = 4; // Friday
  const completedDays = data.streakWeek;
  const daysLogged = completedDays.filter(Boolean).length;

  // Today's totals from logged
  const totals = data.todayLogged.reduce((acc: any, m: any) => ({
    cal: acc.cal + m.cal,
    p: acc.p + m.p,
    c: acc.c + m.c,
    f: acc.f + m.f,
  }), { cal: 0, p: 0, c: 0, f: 0 });

  const calPct = Math.min(100, (totals.cal / data.targets.cal) * 100);

  const macroData = [
    { label: 'Protein', val: totals.p, target: data.targets.p, color: COLORS.teal, key: 'P' },
    { label: 'Carbs', val: totals.c, target: data.targets.c, color: COLORS.yellow2, key: 'C' },
    { label: 'Fat', val: totals.f, target: data.targets.f, color: COLORS.purple, key: 'F' },
  ];

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />

      {/* Header */}
      <div className="px-5 pt-2 pb-4">
        <div className="flex items-center justify-between mb-1">
          <div>
            <div className="text-[12px]" style={{ color: COLORS.inkSoft }}>Hi, Maxwell</div>
            <h1 className="text-[22px] font-semibold" style={{ color: COLORS.ink, fontFamily: SERIF }}>Friday</h1>
          </div>
          <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
            <Icon name="bell" size={16} color={COLORS.inkSoft} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-28 space-y-3">
        {/* Pre-call awareness card (the differentiator) */}
        <div className="rounded-2xl p-4 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${COLORS.teal}, ${COLORS.tealDeep})` }}>
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10" style={{ background: COLORS.yellow, transform: 'translate(40%, -40%)' }} />
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="phone" size={14} color={COLORS.yellow} strokeWidth={2} />
              <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: COLORS.yellow }}>
                Next call · in {data.daysUntilCall} days
              </span>
            </div>
            <div className="text-[18px] font-semibold mb-0.5" style={{ fontFamily: SERIF }}>
              {data.rdName} · {data.nextCallDay} {data.nextCallTime}
            </div>
            <div className="text-[12.5px]" style={{ color: 'rgba(255,255,255,0.78)' }}>
              {daysLogged} of 7 days logged this week
            </div>
            <button
              onClick={() => navigate('rd-preview')}
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[12px] font-semibold"
              style={{ background: 'rgba(255,255,255,0.15)', color: '#FFF', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              <Icon name="eye" size={13} color="#FFF" strokeWidth={1.8} />
              See what Laura will see
            </button>
          </div>
        </div>

        {/* Streak strip */}
        <div className="p-4 rounded-2xl" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <Icon name="flame" size={14} color={COLORS.teal} strokeWidth={2} />
              <span className="text-[13px] font-semibold" style={{ color: COLORS.ink }}>This week</span>
            </div>
            <span className="text-[11.5px] font-semibold px-2.5 py-1 rounded-full" style={{ background: COLORS.tealSoft, color: COLORS.teal }}>
              {daysLogged}/7 days
            </span>
          </div>
          <div className="flex justify-between">
            {weekDays.map((d, i) => {
              const done = completedDays[i];
              const isToday = i === todayIndex;
              const isFuture = i > todayIndex;
              return (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center"
                    style={{
                      background: done ? COLORS.teal : isToday ? COLORS.cream : 'transparent',
                      border: `1.5px solid ${done ? COLORS.teal : isToday ? COLORS.teal : COLORS.border}`,
                    }}
                  >
                    {done && <Icon name="check" size={14} color="#FFF" strokeWidth={3} />}
                    {isToday && !done && <span className="text-[11px] font-bold" style={{ color: COLORS.teal }}>·</span>}
                  </div>
                  <span className="text-[10px]" style={{ color: isToday ? COLORS.teal : COLORS.inkMuted, fontWeight: isToday ? 600 : 400 }}>
                    {d}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] mt-3 text-center" style={{ color: COLORS.inkMuted }}>
            Log just one item today to keep your week going
          </p>
        </div>

        {/* Today's tracking - calories + macros (Empowered Achiever surface) */}
        <div className="p-4 rounded-2xl" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-[15px] font-semibold" style={{ color: COLORS.ink, fontFamily: SERIF }}>Today's intake</h3>
              <div className="text-[11px] mt-0.5 flex items-center gap-1" style={{ color: COLORS.inkMuted }}>
                {data.targetsConfirmedByRD ? (
                  <>
                    <Icon name="check" size={11} color={COLORS.green} strokeWidth={2.5} />
                    Targets set with Laura
                  </>
                ) : (
                  <>
                    <Icon name="sparkle" size={11} color={COLORS.purple} strokeWidth={2} />
                    AI-suggested · Laura confirms Wednesday
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Calorie ring + main value */}
          <div className="flex items-center gap-4 mb-4">
            <div className="relative w-[88px] h-[88px] flex-shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke={COLORS.borderLight} strokeWidth="8" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke={COLORS.teal}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${calPct * 2.64} 264`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-[18px] font-semibold leading-none" style={{ color: COLORS.ink, fontFamily: SERIF }}>{totals.cal}</div>
                <div className="text-[9px] mt-0.5" style={{ color: COLORS.inkMuted }}>of {data.targets.cal}</div>
              </div>
            </div>

            <div className="flex-1 space-y-2">
              {macroData.map(m => {
                const pct = Math.min(100, (m.val / m.target) * 100);
                return (
                  <div key={m.key}>
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-[11.5px] font-medium" style={{ color: COLORS.inkSoft }}>{m.label}</span>
                      <span className="text-[11px]" style={{ color: COLORS.inkMuted }}>
                        <span className="font-semibold" style={{ color: COLORS.ink }}>{m.val}g</span> / {m.target}g
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: COLORS.borderLight }}>
                      <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: m.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-[11.5px] leading-relaxed flex items-start gap-2 p-2.5 rounded-lg" style={{ background: COLORS.greenPale, color: COLORS.green }}>
            <Icon name="sparkle" size={13} color={COLORS.green} strokeWidth={1.8} />
            <span><span className="font-semibold">On track.</span> You're pacing well on protein. A snack with carbs after your afternoon walk would round out the day.</span>
          </div>
        </div>

        {/* Today's logs */}
        <div>
          <div className="flex items-center justify-between px-1 mb-2.5">
            <h3 className="text-[15px] font-semibold" style={{ color: COLORS.ink, fontFamily: SERIF }}>Logged today</h3>
            <button onClick={() => navigate('capture')} className="text-[12px] font-semibold flex items-center gap-1" style={{ color: COLORS.teal }}>
              <Icon name="plus" size={13} color={COLORS.teal} strokeWidth={2} />
              Add meal
            </button>
          </div>
          <div className="space-y-2">
            {data.todayLogged.map((m: any) => (
              <LogCard key={m.id} m={m} />
            ))}
            <button
              onClick={() => navigate('capture')}
              className="w-full p-3.5 rounded-2xl flex items-center justify-center gap-2 text-[13px] font-medium border-2 border-dashed transition"
              style={{ borderColor: COLORS.border, color: COLORS.inkSoft, background: 'transparent' }}
            >
              <Icon name="plus" size={15} color={COLORS.inkSoft} strokeWidth={2} />
              Log dinner or snack
            </button>
          </div>
        </div>
      </div>

      {/* Floating capture button */}
      <button
        onClick={() => navigate('capture')}
        className="absolute right-4 z-40 w-14 h-14 rounded-full shadow-lg flex items-center justify-center active:scale-95 transition"
        style={{ bottom: '92px', background: COLORS.teal }}
        aria-label="Quick log"
      >
        <Icon name="plus" size={26} color="#FFF" strokeWidth={2.5} />
      </button>

      <BottomNav active="home" navigate={navigate} />
    </div>
  );
}

function LogCard({ m }: any) {
  const methodIcon = m.method === 'photo' ? 'camera' : m.method === 'voice' ? 'mic' : 'edit';
  const methodColor = m.method === 'photo' ? COLORS.teal : m.method === 'voice' ? COLORS.purple : COLORS.yellow2;
  const methodBg = m.method === 'photo' ? COLORS.tealSoft : m.method === 'voice' ? COLORS.purplePale : COLORS.yellowSoft;

  return (
    <div className="p-3.5 rounded-2xl" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: methodBg }}>
          <Icon name={methodIcon} size={16} color={methodColor} strokeWidth={1.8} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: methodColor }}>{m.meal}</span>
            <span className="text-[11px]" style={{ color: COLORS.inkMuted }}>· {m.time}</span>
          </div>
          <div className="text-[13.5px] font-medium" style={{ color: COLORS.ink }}>{m.name}</div>
          <div className="text-[11px] mt-0.5" style={{ color: COLORS.inkMuted }}>
            {m.cal} cal · {m.p}p / {m.c}c / {m.f}f
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===========================
   6. CAPTURE - mode picker
   =========================== */

function CaptureScreen({ navigate, data, update }: any) {
  const modes = [
    { id: 'photo', icon: 'camera', label: 'Snap a photo', sub: 'Fastest. We compress for Laura.', color: COLORS.teal, route: 'capture-photo' },
    { id: 'voice', icon: 'mic', label: 'Leave a voice note', sub: 'Talk it out. AI summarizes for the RD.', color: COLORS.purple, route: 'capture-voice' },
    { id: 'text', icon: 'edit', label: 'Quick text', sub: 'A few words. We figure out the rest.', color: COLORS.yellow2, route: 'smart-suggest' },
  ];

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('home')}><Icon name="close" size={22} color={COLORS.ink} /></button>
        <div className="flex-1 text-center text-[14px] font-semibold" style={{ color: COLORS.ink }}>Log a meal</div>
        <div className="w-6" />
      </div>

      <div className="flex-1 px-5 pt-4 overflow-y-auto pb-6">
        <h2 className="text-[24px] leading-[1.2] mb-2" style={{ color: COLORS.ink, fontFamily: SERIF, fontWeight: 500 }}>
          What works right now?
        </h2>
        <p className="text-[13px] leading-relaxed mb-5" style={{ color: COLORS.inkSoft }}>
          Any of these creates the same record for Laura.
        </p>

        <div className="space-y-2.5">
          {modes.map(m => (
            <button
              key={m.id}
              onClick={() => {
                update('captureMode', m.id);
                navigate(m.route);
              }}
              className="w-full p-4 rounded-2xl text-left transition active:scale-[0.99]"
              style={{ background: '#FFF', border: `1.5px solid ${COLORS.border}` }}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: m.id === 'photo' ? COLORS.tealSoft : m.id === 'voice' ? COLORS.purplePale : COLORS.yellowSoft }}>
                  <Icon name={m.icon} size={22} color={m.color} strokeWidth={1.8} />
                </div>
                <div className="flex-1">
                  <div className="text-[15px] font-semibold" style={{ color: COLORS.ink }}>{m.label}</div>
                  <div className="text-[12px] mt-0.5" style={{ color: COLORS.inkSoft }}>{m.sub}</div>
                </div>
                <Icon name="chevron-right" size={18} color={COLORS.inkMuted} strokeWidth={1.8} />
              </div>
            </button>
          ))}
        </div>

        <div className="my-5 flex items-center gap-3">
          <div className="flex-1 h-px" style={{ background: COLORS.border }} />
          <span className="text-[11px] uppercase tracking-wider" style={{ color: COLORS.inkMuted }}>or</span>
          <div className="flex-1 h-px" style={{ background: COLORS.border }} />
        </div>

        <button
          onClick={() => navigate('detailed-entry')}
          className="w-full p-4 rounded-2xl text-left transition active:scale-[0.99]"
          style={{ background: COLORS.tealSoft, border: `1.5px solid ${COLORS.teal}` }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: '#FFF' }}>
              <Icon name="utensils" size={22} color={COLORS.teal} strokeWidth={1.8} />
            </div>
            <div className="flex-1">
              <div className="text-[15px] font-semibold" style={{ color: COLORS.ink }}>Detailed Entry</div>
              <div className="text-[12px] mt-0.5" style={{ color: COLORS.inkSoft }}>Search foods, set portions, see macros live.</div>
            </div>
            <Icon name="chevron-right" size={18} color={COLORS.teal} strokeWidth={1.8} />
          </div>
        </button>
      </div>
    </div>
  );
}

/* ===========================
   7. CAPTURE - PHOTO
   =========================== */

function CapturePhoto({ navigate, data, update }: any) {
  const [stage, setStage] = useState<'capture' | 'preview'>('capture');

  return (
    <div className="flex flex-col h-full" style={{ background: '#000' }}>
      <StatusBar light />
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('capture')}><Icon name="close" size={22} color="#FFF" /></button>
        <div className="flex-1 text-center text-[14px] font-semibold" style={{ color: '#FFF' }}>Photo</div>
        <div className="w-6" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 relative">
        {stage === 'capture' ? (
          <>
            <div className="w-full aspect-[3/4] rounded-3xl flex items-center justify-center relative overflow-hidden" style={{ background: '#1a1a1a', border: '2px dashed rgba(255,255,255,0.2)' }}>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <Icon name="camera" size={36} color="#FFF" strokeWidth={1.4} />
                </div>
                <p className="text-[13px] mb-1" style={{ color: 'rgba(255,255,255,0.85)' }}>Frame your meal</p>
                <p className="text-[11.5px]" style={{ color: 'rgba(255,255,255,0.5)' }}>Camera preview</p>
              </div>
            </div>

            <button
              onClick={() => setStage('preview')}
              className="mt-6 w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: '#FFF', boxShadow: '0 0 0 4px rgba(255,255,255,0.2)' }}
              aria-label="Capture"
            >
              <div className="w-16 h-16 rounded-full" style={{ background: COLORS.yellow }} />
            </button>
            <p className="mt-4 text-[11.5px]" style={{ color: 'rgba(255,255,255,0.5)' }}>Tap to capture</p>
          </>
        ) : (
          <>
            <div className="w-full aspect-[3/4] rounded-3xl relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${COLORS.tealMid}, ${COLORS.green})` }}>
              <div className="absolute inset-0 flex items-center justify-center text-[80px]">
                🍽️
              </div>
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold" style={{ background: 'rgba(0,0,0,0.5)', color: '#FFF' }}>
                CAPTURED
              </div>
            </div>

            <div className="w-full mt-4 p-3.5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <div className="flex items-center gap-2 mb-1.5">
                <Icon name="sparkle" size={14} color={COLORS.yellow} strokeWidth={2} />
                <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: COLORS.yellow }}>Smart suggestion</span>
              </div>
              <p className="text-[13.5px] mb-1" style={{ color: '#FFF' }}>
                Looks similar to <span className="font-semibold">Tuesday's lunch</span>: grilled salmon, rice, vegetables.
              </p>
              <p className="text-[11.5px]" style={{ color: 'rgba(255,255,255,0.7)' }}>
                Confirm on the next screen or add detail.
              </p>
            </div>

            <button
              onClick={() => {
                update('pendingLog', { name: 'Grilled salmon, rice, broccoli', meal: 'Dinner', method: 'photo' });
                navigate('smart-suggest');
              }}
              className="w-full mt-4 py-3.5 rounded-2xl font-semibold text-[14px]"
              style={{ background: COLORS.yellow, color: COLORS.tealDeep }}
            >
              Looks right
            </button>
            <button
              onClick={() => setStage('capture')}
              className="w-full mt-2 py-3 rounded-2xl font-medium text-[13px]"
              style={{ background: 'transparent', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              Retake
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ===========================
   8. CAPTURE - VOICE
   =========================== */

function CaptureVoice({ navigate, data, update }: any) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);

  React.useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [recording]);

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('capture')}><Icon name="close" size={22} color={COLORS.ink} /></button>
        <div className="flex-1 text-center text-[14px] font-semibold" style={{ color: COLORS.ink }}>Voice note</div>
        <div className="w-6" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 relative">
        <div className="text-[32px] font-semibold tabular-nums" style={{ color: COLORS.ink, fontFamily: SERIF }}>
          {fmt(seconds)}
        </div>
        <div className="mt-2 text-[12px] mb-10" style={{ color: COLORS.inkMuted }}>
          {recording ? 'Recording' : seconds > 0 ? 'Stopped' : 'Ready'}
        </div>

        {/* Animated bars */}
        <div className="flex items-center justify-center gap-1.5 mb-12 h-16">
          {Array.from({ length: 25 }).map((_, i) => {
            const h = recording
              ? 8 + Math.abs(Math.sin((i + seconds) * 0.6)) * 50
              : 8 + Math.abs(Math.sin(i * 0.4)) * 16;
            return (
              <div
                key={i}
                className="w-1 rounded-full transition-all duration-150"
                style={{
                  height: `${h}px`,
                  background: recording ? COLORS.purple : COLORS.border,
                }}
              />
            );
          })}
        </div>

        <button
          onClick={() => {
            if (recording) {
              setRecording(false);
            } else {
              setSeconds(0);
              setRecording(true);
            }
          }}
          className="w-20 h-20 rounded-full flex items-center justify-center transition active:scale-95"
          style={{
            background: recording ? COLORS.red : COLORS.purple,
            boxShadow: `0 0 0 4px ${recording ? COLORS.redLight : COLORS.purplePale}`,
          }}
        >
          {recording ? (
            <div className="w-6 h-6 rounded" style={{ background: '#FFF' }} />
          ) : (
            <Icon name="mic" size={32} color="#FFF" strokeWidth={1.8} />
          )}
        </button>

        <p className="mt-6 text-[12px] text-center max-w-[260px]" style={{ color: COLORS.inkSoft }}>
          Just describe what you ate. We'll structure it for Laura before your call.
        </p>

        {seconds > 0 && !recording && (
          <button
            onClick={() => {
              update('pendingLog', { name: 'Voice note · 0:18', meal: 'Lunch', method: 'voice' });
              navigate('smart-suggest');
            }}
            className="mt-8 w-full py-3.5 rounded-2xl font-semibold text-[14px]"
            style={{ background: COLORS.teal, color: '#FFF' }}
          >
            Save voice note
          </button>
        )}
      </div>
    </div>
  );
}

/* ===========================
   9. SMART SUGGESTION CONFIRM
   =========================== */

function SmartSuggest({ navigate, data, update }: any) {
  const log = data.pendingLog || { name: 'Quick lunch', meal: 'Lunch', method: 'text' };

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('capture')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1 text-center text-[14px] font-semibold" style={{ color: COLORS.ink }}>Confirm log</div>
        <div className="w-6" />
      </div>

      <div className="flex-1 px-5 pt-4 overflow-y-auto pb-8">
        <div className="rounded-2xl p-4 mb-3" style={{ background: COLORS.tealSoft, border: `1px solid ${COLORS.teal}33` }}>
          <div className="flex items-center gap-2 mb-1.5">
            <Icon name="sparkle" size={14} color={COLORS.teal} strokeWidth={2} />
            <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: COLORS.teal }}>
              We think this is
            </span>
          </div>
          <div className="text-[20px] font-semibold mb-1" style={{ color: COLORS.ink, fontFamily: SERIF }}>
            {log.name}
          </div>
          <div className="text-[12px]" style={{ color: COLORS.inkSoft }}>
            {log.meal} · {log.method === 'photo' ? 'From photo' : log.method === 'voice' ? 'From voice note' : 'From text'}
          </div>
        </div>

        {/* Macros estimate */}
        <div className="rounded-2xl p-4 mb-3" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
          <div className="flex items-center justify-between mb-3">
            <div className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: COLORS.inkSoft }}>Estimated macros</div>
            <span className="text-[10px] font-medium px-2 py-1 rounded-full" style={{ background: COLORS.purplePale, color: COLORS.purple }}>
              AI · medium confidence
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            <MacroChip label="Cal" value="520" color={COLORS.teal} />
            <MacroChip label="P" value="42g" color={COLORS.teal} />
            <MacroChip label="C" value="48g" color={COLORS.yellow2} />
            <MacroChip label="F" value="18g" color={COLORS.purple} />
          </div>
        </div>

        {/* Editable details */}
        <div className="rounded-2xl p-4 mb-3" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
          <div className="text-[12px] font-semibold uppercase tracking-wider mb-3" style={{ color: COLORS.inkSoft }}>Details · tap to adjust</div>
          <DetailRow label="Meal" value={log.meal} />
          <DetailRow label="Time" value="now" />
          <DetailRow label="Portion" value="Medium · 1 plate" />
          <DetailRow label="Notes" value="Add context for Laura" placeholder />
        </div>

        {/* What RD will see preview */}
        <div className="rounded-2xl p-4 mb-3" style={{ background: COLORS.yellowSoft, border: `1px solid ${COLORS.yellow}66` }}>
          <div className="flex items-center gap-2 mb-2">
            <Icon name="eye" size={14} color={COLORS.tealDeep} strokeWidth={1.8} />
            <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: COLORS.tealDeep }}>
              Your RD will see
            </span>
          </div>
          <p className="text-[12.5px] leading-relaxed" style={{ color: COLORS.tealDeep }}>
            "{log.name}" logged at {log.meal.toLowerCase()}. Captured via {log.method}. AI confidence: medium. Macros estimated.
          </p>
        </div>

        <p className="text-[11.5px] text-center" style={{ color: COLORS.inkMuted }}>
          You can edit any of this until your call with Laura.
        </p>
      </div>

      <div className="px-5 pb-8 pt-3 space-y-2">
        <PrimaryButton onClick={() => {
          update('pendingLog', null);
          navigate('home');
        }}>
          Save log
        </PrimaryButton>
        <SecondaryButton onClick={() => navigate('detailed-entry')}>Edit in detail</SecondaryButton>
      </div>
    </div>
  );
}

function MacroChip({ label, value, color }: any) {
  return (
    <div className="rounded-xl p-2.5 text-center" style={{ background: COLORS.tealPale }}>
      <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: COLORS.inkSoft }}>{label}</div>
      <div className="text-[15px] font-semibold mt-0.5" style={{ color, fontFamily: SERIF }}>{value}</div>
    </div>
  );
}

function DetailRow({ label, value, placeholder }: any) {
  return (
    <div className="flex items-center justify-between py-2.5" style={{ borderBottom: `1px solid ${COLORS.borderLight}` }}>
      <span className="text-[12.5px]" style={{ color: COLORS.inkSoft }}>{label}</span>
      <button className="flex items-center gap-1.5 text-[13px]" style={{ color: placeholder ? COLORS.inkMuted : COLORS.ink }}>
        <span style={{ fontWeight: placeholder ? 400 : 500 }}>{value}</span>
        <Icon name="chevron-right" size={13} color={COLORS.inkMuted} strokeWidth={1.8} />
      </button>
    </div>
  );
}

/* ===========================
   10. DETAILED ENTRY
   =========================== */

function DetailedEntry({ navigate, data, update }: any) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<any[]>([
    { id: 'f1', name: 'Grilled salmon · 4oz', cal: 240, p: 28, c: 0, f: 14 },
    { id: 'f2', name: 'Brown rice · 1 cup', cal: 215, p: 5, c: 45, f: 2 },
  ]);

  const totals = selected.reduce((acc, i) => ({
    cal: acc.cal + i.cal,
    p: acc.p + i.p,
    c: acc.c + i.c,
    f: acc.f + i.f,
  }), { cal: 0, p: 0, c: 0, f: 0 });

  const suggestions = [
    { id: 's1', name: 'Steamed broccoli · 1 cup', cal: 55, p: 4, c: 11, f: 1 },
    { id: 's2', name: 'Avocado · ½ medium', cal: 120, p: 1, c: 6, f: 11 },
    { id: 's3', name: 'Olive oil · 1 tbsp', cal: 120, p: 0, c: 0, f: 14 },
  ];

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('capture')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1 text-center text-[14px] font-semibold" style={{ color: COLORS.ink }}>Detailed entry</div>
        <button className="text-[12px] font-semibold" style={{ color: COLORS.teal }}>Switch</button>
      </div>

      <div className="px-5 pt-2 pb-3">
        <div className="relative">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search foods or scan barcode"
            className="w-full px-4 py-3 rounded-xl outline-none text-[13.5px]"
            style={{ background: '#FFF', border: `1px solid ${COLORS.border}`, color: COLORS.ink }}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-8 space-y-3">
        {/* Running totals */}
        <div className="rounded-2xl p-3.5" style={{ background: COLORS.tealSoft, border: `1px solid ${COLORS.teal}33` }}>
          <div className="text-[11px] font-semibold tracking-wider uppercase mb-2" style={{ color: COLORS.teal }}>This meal · running total</div>
          <div className="grid grid-cols-4 gap-2">
            <MacroChip label="Cal" value={totals.cal.toString()} color={COLORS.teal} />
            <MacroChip label="P" value={`${totals.p}g`} color={COLORS.teal} />
            <MacroChip label="C" value={`${totals.c}g`} color={COLORS.yellow2} />
            <MacroChip label="F" value={`${totals.f}g`} color={COLORS.purple} />
          </div>
        </div>

        {/* Selected items */}
        <div>
          <div className="text-[12px] font-semibold tracking-wider uppercase mb-2" style={{ color: COLORS.inkSoft }}>In this meal</div>
          <div className="space-y-2">
            {selected.map(item => (
              <div key={item.id} className="rounded-xl p-3 flex items-center gap-3" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
                <div className="flex-1">
                  <div className="text-[13.5px] font-medium" style={{ color: COLORS.ink }}>{item.name}</div>
                  <div className="text-[11px] mt-0.5" style={{ color: COLORS.inkMuted }}>
                    {item.cal} cal · {item.p}p / {item.c}c / {item.f}f
                  </div>
                </div>
                <button onClick={() => setSelected(selected.filter(i => i.id !== item.id))}>
                  <Icon name="close" size={16} color={COLORS.inkMuted} strokeWidth={2} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* AI suggestions */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <Icon name="sparkle" size={13} color={COLORS.purple} strokeWidth={2} />
            <span className="text-[12px] font-semibold tracking-wider uppercase" style={{ color: COLORS.purple }}>Often together</span>
          </div>
          <div className="space-y-2">
            {suggestions.map(s => (
              <button
                key={s.id}
                onClick={() => setSelected([...selected, s])}
                className="w-full rounded-xl p-3 flex items-center gap-3 text-left transition active:scale-[0.99]"
                style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}
              >
                <div className="flex-1">
                  <div className="text-[13.5px] font-medium" style={{ color: COLORS.ink }}>{s.name}</div>
                  <div className="text-[11px] mt-0.5" style={{ color: COLORS.inkMuted }}>
                    {s.cal} cal · {s.p}p / {s.c}c / {s.f}f
                  </div>
                </div>
                <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: COLORS.tealSoft }}>
                  <Icon name="plus" size={14} color={COLORS.teal} strokeWidth={2} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 pb-8 pt-2">
        <PrimaryButton onClick={() => navigate('home')}>Save meal</PrimaryButton>
      </div>
    </div>
  );
}

/* ===========================
   11. RD PREVIEW (member-side, "what RD will see")
   =========================== */

function RDPreview({ navigate, data }: any) {
  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('home')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1 text-center text-[14px] font-semibold" style={{ color: COLORS.ink }}>What Laura will see</div>
        <div className="w-6" />
      </div>

      <div className="flex-1 overflow-y-auto px-5 pt-3 pb-8 space-y-3">
        <div className="text-[12.5px] leading-relaxed p-3 rounded-xl flex items-start gap-2" style={{ background: COLORS.yellowSoft, border: `1px solid ${COLORS.yellow}66`, color: COLORS.tealDeep }}>
          <Icon name="eye" size={14} color={COLORS.tealDeep} strokeWidth={1.8} />
          <span>This is the snapshot Laura reviews before your Wednesday call. You can edit any log until then.</span>
        </div>

        {/* 7-day rollup */}
        <div className="rounded-2xl p-4" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
          <div className="text-[11px] font-semibold tracking-wider uppercase mb-3" style={{ color: COLORS.inkSoft }}>7-day average</div>
          <div className="grid grid-cols-2 gap-2">
            <SummaryStat label="Daily calories" value="1,840" sub="vs 1,850 target" />
            <SummaryStat label="Protein" value="118g" sub="vs 130g target" />
            <SummaryStat label="Carbs" value="195g" sub="trending high" warn />
            <SummaryStat label="Fat" value="62g" sub="vs 65g target" />
          </div>
        </div>

        {/* Logging consistency */}
        <div className="rounded-2xl p-4" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
          <div className="text-[11px] font-semibold tracking-wider uppercase mb-2" style={{ color: COLORS.inkSoft }}>Consistency</div>
          <div className="text-[15px] font-semibold mb-1" style={{ color: COLORS.ink }}>5 of 7 days · 18 entries</div>
          <div className="text-[12px]" style={{ color: COLORS.inkSoft }}>
            10 photos · 4 voice notes · 4 detailed
          </div>
        </div>

        {/* Frequent foods */}
        <div className="rounded-2xl p-4" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
          <div className="text-[11px] font-semibold tracking-wider uppercase mb-3" style={{ color: COLORS.inkSoft }}>Most-logged foods</div>
          <div className="space-y-2">
            {[
              { name: 'Greek yogurt with berries', count: 4 },
              { name: 'Grilled chicken salad', count: 3 },
              { name: 'White rice (≥1 cup)', count: 5, flag: true },
              { name: 'Black coffee', count: 6 },
              { name: 'Almonds', count: 3 },
            ].map((f, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <span className="text-[13px] truncate" style={{ color: COLORS.ink }}>{f.name}</span>
                  {f.flag && <span className="text-[9px] px-1.5 py-0.5 rounded font-semibold" style={{ background: COLORS.redLight, color: COLORS.red }}>FLAG</span>}
                </div>
                <span className="text-[12px] font-medium" style={{ color: COLORS.inkSoft }}>{f.count}x</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl p-4" style={{ background: COLORS.tealSoft, border: `1px solid ${COLORS.teal}33` }}>
          <div className="flex items-center gap-2 mb-2">
            <Icon name="sparkle" size={14} color={COLORS.teal} strokeWidth={1.8} />
            <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: COLORS.teal }}>What you've told Laura</span>
          </div>
          <p className="text-[12.5px] leading-relaxed" style={{ color: COLORS.tealDeep }}>
            "Afternoons are tough. I get tired around 3pm and end up snacking on whatever's around."
          </p>
          <button className="mt-3 text-[12px] font-semibold flex items-center gap-1" style={{ color: COLORS.teal }}>
            <Icon name="edit" size={12} color={COLORS.teal} strokeWidth={2} />
            Add a note
          </button>
        </div>
      </div>
    </div>
  );
}

function SummaryStat({ label, value, sub, warn }: any) {
  return (
    <div className="p-3 rounded-xl" style={{ background: COLORS.cream, border: `1px solid ${COLORS.borderLight}` }}>
      <div className="text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: COLORS.inkMuted }}>{label}</div>
      <div className="text-[20px] font-semibold mt-0.5" style={{ color: COLORS.ink, fontFamily: SERIF }}>{value}</div>
      <div className="text-[10.5px] mt-0.5" style={{ color: warn ? COLORS.red : COLORS.inkSoft }}>{sub}</div>
    </div>
  );
}

/* ===========================
   12. RD PRE-CALL BRIEF (Dietitian view)
   =========================== */

function RDPreCallBrief({ data, update }: any) {
  return (
    <div className="rounded-3xl p-8 shadow-sm" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-6" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: COLORS.teal }}>
            <Icon name="utensils" size={22} color="#FFF" strokeWidth={1.8} />
          </div>
          <div>
            <div className="text-[18px] font-semibold" style={{ color: COLORS.ink, fontFamily: SERIF }}>Pre-call brief · {data.name}</div>
            <div className="text-[12px]" style={{ color: COLORS.inkSoft }}>Logged in as Laura Morris, RD · Foundations program</div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="px-3 py-1.5 rounded-full text-[11.5px] font-semibold" style={{ background: COLORS.tealSoft, color: COLORS.teal }}>
            Call in 3 days · Wed 2:00pm
          </div>
          {data.rdReviewed ? (
            <div className="px-3 py-1.5 rounded-full text-[11.5px] font-semibold flex items-center gap-1.5" style={{ background: COLORS.greenLight, color: COLORS.green }}>
              <Icon name="check" size={12} color={COLORS.green} strokeWidth={2.5} />
              Reviewed
            </div>
          ) : (
            <button
              onClick={() => update('rdReviewed', true)}
              className="px-3 py-1.5 rounded-full text-[11.5px] font-semibold"
              style={{ background: COLORS.teal, color: '#FFF' }}
            >
              Mark reviewed
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left col - context + AI summary */}
        <div className="col-span-2 space-y-5">
          {/* Member context */}
          <div className="p-4 rounded-2xl" style={{ background: COLORS.cream, border: `1px solid ${COLORS.border}` }}>
            <div className="text-[11px] font-semibold tracking-wider uppercase mb-2" style={{ color: COLORS.inkSoft }}>Member context</div>
            <div className="grid grid-cols-4 gap-3">
              <ContextCell label="Condition" value="Cardiometabolic obesity" />
              <ContextCell label="A1c" value="6.2%" sub="last 30d" />
              <ContextCell label="BMI" value="32.1" />
              <ContextCell label="GLP-1" value="Semaglutide" sub="2.4mg · wk 6" />
            </div>
          </div>

          {/* AI summary - the core value */}
          <div className="p-5 rounded-2xl" style={{ background: '#FFF', border: `2px solid ${COLORS.teal}` }}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Icon name="sparkle" size={16} color={COLORS.teal} strokeWidth={1.8} />
                <span className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: COLORS.teal }}>AI 7-day summary</span>
              </div>
              <span className="text-[10.5px] font-semibold px-2.5 py-1 rounded-full" style={{ background: COLORS.purplePale, color: COLORS.purple }}>
                Confidence: high · 22 entries
              </span>
            </div>

            <p className="text-[14px] leading-relaxed mb-4" style={{ color: COLORS.ink }}>
              Maxwell logged 5 of 7 days, averaging 1,840 cal/day, slightly under his estimated TDEE. Protein consistent (~118g/day). Carbs trended high on weekends, primarily white rice (5x) and pasta (2x). Three voice notes mention afternoon fatigue and snacking on "whatever's around." Photo logs show consistent breakfast pattern (Greek yogurt + berries) but irregular dinners. No reported GLP-1 side effects this week.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-4" style={{ borderTop: `1px solid ${COLORS.borderLight}` }}>
              <BriefStat label="Adherence" value="71%" sub="5/7 days" color={COLORS.teal} />
              <BriefStat label="Protein avg" value="118g" sub="target: 130g" color={COLORS.teal} />
              <BriefStat label="Recall time saved" value="≥10 min" sub="vs blank intake" color={COLORS.green} />
            </div>
          </div>

          {/* Flags + member self-notes */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl" style={{ background: COLORS.redLight, border: `1px solid ${COLORS.red}33` }}>
              <div className="flex items-center gap-2 mb-2">
                <Icon name="flag" size={14} color={COLORS.red} strokeWidth={2} />
                <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: COLORS.red }}>Worth discussing</span>
              </div>
              <ul className="text-[12.5px] leading-relaxed space-y-1" style={{ color: COLORS.tealDeep }}>
                <li>· Carb load on weekends</li>
                <li>· 3pm energy crashes (3 voice notes)</li>
                <li>· No dinner logged 2 nights this week</li>
              </ul>
            </div>
            <div className="p-4 rounded-2xl" style={{ background: COLORS.yellowSoft, border: `1px solid ${COLORS.yellow}66` }}>
              <div className="flex items-center gap-2 mb-2">
                <Icon name="utensils" size={14} color={COLORS.tealDeep} strokeWidth={1.8} />
                <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: COLORS.tealDeep }}>Member-noted</span>
              </div>
              <p className="text-[12.5px] leading-relaxed italic" style={{ color: COLORS.tealDeep }}>
                "Afternoons are tough. I get tired around 3pm and end up snacking on whatever's around."
              </p>
            </div>
          </div>

          {/* Confirm/edit AI summary - human-in-loop training */}
          <div className="p-4 rounded-2xl" style={{ background: COLORS.purplePale, border: `1px solid ${COLORS.purple}33` }}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Icon name="sparkle" size={14} color={COLORS.purple} strokeWidth={1.8} />
                <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: COLORS.purple }}>Train the model</span>
              </div>
              <span className="text-[10px]" style={{ color: COLORS.inkSoft }}>Internal only · V1</span>
            </div>
            <p className="text-[12px] leading-relaxed mb-3" style={{ color: COLORS.tealDeep }}>
              Confirming this summary improves AI accuracy for future briefs. We'll release member-facing AI summaries once we hit 95% RD-confirmation across cohort.
            </p>
            <div className="flex gap-2">
              <button className="px-3.5 py-2 rounded-full text-[11.5px] font-semibold" style={{ background: COLORS.green, color: '#FFF' }}>
                Confirm summary
              </button>
              <button className="px-3.5 py-2 rounded-full text-[11.5px] font-semibold" style={{ background: '#FFF', color: COLORS.ink, border: `1px solid ${COLORS.border}` }}>
                Edit before confirming
              </button>
            </div>
          </div>
        </div>

        {/* Right col - daily breakdown */}
        <div className="col-span-1 space-y-4">
          <div>
            <div className="text-[11px] font-semibold tracking-wider uppercase mb-3" style={{ color: COLORS.inkSoft }}>Daily breakdown</div>
            <div className="space-y-2">
              {[
                { day: 'Mon', logged: true, entries: 4, cal: 1820, flag: false },
                { day: 'Tue', logged: true, entries: 3, cal: 1750, flag: false },
                { day: 'Wed', logged: false, entries: 0, cal: 0, flag: true },
                { day: 'Thu', logged: true, entries: 4, cal: 1910, flag: false },
                { day: 'Fri', logged: true, entries: 4, cal: 1880, flag: false },
                { day: 'Sat', logged: false, entries: 0, cal: 0, flag: true },
                { day: 'Sun', logged: true, entries: 3, cal: 1840, flag: false },
              ].map((d, i) => (
                <div key={i} className="p-2.5 rounded-lg flex items-center gap-2.5" style={{ background: d.logged ? '#FFF' : COLORS.cream, border: `1px solid ${COLORS.borderLight}` }}>
                  <div className="w-7 h-7 rounded-md flex items-center justify-center text-[11px] font-bold" style={{ background: d.logged ? COLORS.tealSoft : COLORS.borderLight, color: d.logged ? COLORS.teal : COLORS.inkMuted }}>
                    {d.day}
                  </div>
                  <div className="flex-1 min-w-0">
                    {d.logged ? (
                      <>
                        <div className="text-[12px] font-medium" style={{ color: COLORS.ink }}>{d.cal} cal · {d.entries} entries</div>
                      </>
                    ) : (
                      <div className="text-[12px]" style={{ color: COLORS.inkMuted }}>No logs</div>
                    )}
                  </div>
                  {d.flag && <Icon name="flag" size={12} color={COLORS.red} strokeWidth={2} />}
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl" style={{ background: COLORS.tealSoft }}>
            <div className="text-[10.5px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: COLORS.teal }}>Talking points</div>
            <ol className="text-[12px] leading-relaxed space-y-1.5" style={{ color: COLORS.tealDeep }}>
              <li>1. Weekend carb spikes</li>
              <li>2. 3pm energy and snacking</li>
              <li>3. Two missed-dinner days</li>
              <li>4. Set personalized macro targets</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContextCell({ label, value, sub }: any) {
  return (
    <div>
      <div className="text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: COLORS.inkMuted }}>{label}</div>
      <div className="text-[15px] font-semibold mt-0.5" style={{ color: COLORS.ink }}>{value}</div>
      {sub && <div className="text-[10.5px]" style={{ color: COLORS.inkSoft }}>{sub}</div>}
    </div>
  );
}

function BriefStat({ label, value, sub, color }: any) {
  return (
    <div>
      <div className="text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: COLORS.inkMuted }}>{label}</div>
      <div className="text-[22px] font-semibold mt-0.5" style={{ color, fontFamily: SERIF }}>{value}</div>
      <div className="text-[10.5px]" style={{ color: COLORS.inkSoft }}>{sub}</div>
    </div>
  );
}