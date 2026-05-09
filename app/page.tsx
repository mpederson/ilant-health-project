"use client";

import React, { useState, useEffect } from 'react';

/* ============================================================
   ILANT HEALTH - SENIOR PM TAKE-HOME PROTOTYPE (v2)
   Food Logging Pre-Consult Experience
   Drop-in Next.js App Router page.tsx for Vercel deployment
   ============================================================ */

const COLORS = {
  teal: '#0D4F4E',
  tealDeep: '#083633',
  tealMid: '#1A6E6B',
  tealSoft: '#E5EFEC',
  tealPale: '#F1F7F5',
  cream: '#F5EFE3',
  creamDeep: '#EAE2D2',
  yellow: '#C8D982',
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

/* PHONE FRAME with Member/RD toggle */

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

/* ICONS */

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
    case 'arrow-left': return <svg {...props}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>;
    case 'chevron-right': return <svg {...props}><path d="M9 6l6 6-6 6" /></svg>;
    case 'plus': return <svg {...props}><path d="M12 5v14M5 12h14" /></svg>;
    case 'camera': return <svg {...props}><path d="M3 8h3l2-3h8l2 3h3v11H3V8z" /><circle cx="12" cy="13" r="4" /></svg>;
    case 'mic': return <svg {...props}><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3" /></svg>;
    case 'edit': return <svg {...props}><path d="M4 20h4l11-11-4-4L4 16v4z" /></svg>;
    case 'bell': return <svg {...props}><path d="M6 19h12l-1.4-1.4c-.4-.4-.6-.9-.6-1.4V11a4 4 0 00-3-3.9V6a2 2 0 10-4 0v1.1A4 4 0 007 11v5.2c0 .5-.2 1-.6 1.4L5 19h1z" /><path d="M10 21a2 2 0 004 0" /></svg>;
    case 'flag': return <svg {...props}><path d="M5 21V4M5 4h11l-2 4 2 4H5" /></svg>;
    case 'close': return <svg {...props}><path d="M6 6l12 12M6 18L18 6" /></svg>;
    case 'phone': return <svg {...props}><path d="M22 17v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 17z" /></svg>;
    case 'utensils': return <svg {...props}><path d="M5 3v6c0 1 .5 2 2 2v10M9 3v8M14 3c-1 2-2 4-2 6s1 3 2 3v9" /></svg>;
    case 'trophy': return <svg {...props}><path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 01-10 0V4z" /><path d="M5 4H3v3a3 3 0 003 3M19 4h2v3a3 3 0 01-3 3" /></svg>;
    default: return null;
  }
};

/* MAIN APP - ROUTING */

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
    mealNudges: { breakfast: '7:30am', lunch: '12:30pm', dinner: '6:30pm', snack: '3:00pm' },
    nudgeEnabled: { breakfast: true, lunch: true, dinner: true, snack: false },
    streakDays: 5,
    streakWeek: [true, true, false, true, true, false, false],
    todayLogged: [
      { id: 't1', meal: 'Breakfast', name: 'Greek yogurt with berries and granola', time: '7:42am', method: 'detailed', cal: 320, p: 22, c: 38, f: 9 },
      { id: 't2', meal: 'Lunch', name: 'Grilled chicken salad with avocado', time: '12:18pm', method: 'detailed', cal: 480, p: 42, c: 24, f: 22 },
    ],
    targets: { cal: 1850, p: 130, c: 180, f: 65 },
    targetsConfirmedByRD: false,
    captureMode: 'photo' as 'photo' | 'voice' | 'text',
    pendingMealType: 'Lunch',
    isOnboarding: false,
    firstLogDone: false,
    rdReviewed: false,
  });

  const navigate = (s: string) => setScreen(s);
  const update = (k: string, v: any) => setData(prev => ({ ...prev, [k]: v }));
  const updateMany = (patch: any) => setData(prev => ({ ...prev, ...patch }));

  const renderMember = () => {
    switch (screen) {
      case 'welcome': return <WelcomeScreen navigate={navigate} />;
      case 'onboarding-how': return <OnboardingHowItWorks navigate={navigate} />;
      case 'onboarding-style': return <OnboardingStyle navigate={navigate} data={data} update={update} />;
      case 'onboarding-nudges': return <OnboardingNudges navigate={navigate} data={data} update={update} />;
      case 'onboarding-firstlog': return <OnboardingFirstLog navigate={navigate} data={data} updateMany={updateMany} />;
      case 'first-log-celebration': return <FirstLogCelebration navigate={navigate} updateMany={updateMany} />;
      case 'home': return <HomeScreen navigate={navigate} data={data} />;
      case 'capture': return <CaptureScreen navigate={navigate} update={update} />;
      case 'capture-photo': return <CapturePhoto navigate={navigate} data={data} updateMany={updateMany} />;
      case 'capture-voice': return <CaptureVoice navigate={navigate} data={data} updateMany={updateMany} />;
      case 'capture-text': return <CaptureText navigate={navigate} data={data} updateMany={updateMany} />;
      case 'detailed-entry': return <DetailedEntry navigate={navigate} data={data} updateMany={updateMany} />;
      default: return <WelcomeScreen navigate={navigate} />;
    }
  };

  return (
    <PhoneFrame mode={mode} setMode={setMode}>
      {mode === 'member' ? renderMember() : <RDPreCallBrief data={data} update={update} />}
    </PhoneFrame>
  );
}

/* SHARED COMPONENTS */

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

function ProgressBar({ pct }: any) {
  return (
    <div className="w-full h-1 rounded-full" style={{ background: COLORS.borderLight }}>
      <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: COLORS.teal }} />
    </div>
  );
}

function PrimaryButton({ children, onClick, disabled }: any) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full py-4 rounded-2xl font-medium text-base transition active:scale-[0.98]"
      style={{
        background: disabled ? COLORS.border : COLORS.teal,
        color: disabled ? COLORS.inkMuted : '#FFF',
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

/* WELCOME SCREEN */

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
          <ValueRow emoji="🍽️" title="Log how you live" subtitle="Snap a photo, leave a voice note, or type a few words." />
          <ValueRow emoji="📋" title="Your dietitian sees the week" subtitle="A clean 7-day picture lands in their queue before each call." />
          <ValueRow emoji="🌱" title="Spend the call on you" subtitle="Less data entry. More coaching. Better outcomes." />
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

function ValueRow({ emoji, title, subtitle }: any) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.08)', border: `1px solid rgba(255,255,255,0.12)` }}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-[20px]" style={{ background: 'rgba(255,255,255,0.12)' }}>
        {emoji}
      </div>
      <div className="flex-1">
        <div className="text-[14px] font-semibold" style={{ color: '#FFF' }}>{title}</div>
        <div className="text-[12.5px] mt-0.5" style={{ color: 'rgba(255,255,255,0.7)' }}>{subtitle}</div>
      </div>
    </div>
  );
}

/* HOW IT WORKS (intro before steps) */

function OnboardingHowItWorks({ navigate }: any) {
  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-6 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('welcome')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1" />
      </div>

      <div className="flex-1 px-6 pt-4 overflow-y-auto">
        <h2 className="text-[26px] leading-[1.2] mb-2" style={{ color: COLORS.ink, fontFamily: SERIF, fontWeight: 500 }}>
          The cycle that makes this work.
        </h2>
        <p className="text-[14px] leading-relaxed mb-7" style={{ color: COLORS.inkSoft }}>
          Every dietitian call begins with a clean 7-day picture of what you ate.
        </p>

        <div className="space-y-3">
          <CycleStep emoji="📱" title="You log throughout the week" sub="A few seconds at a time. Photo, voice, or text." />
          <CycleStep emoji="🧪" title="We prep your RD" sub="Your week is summarized into a clean clinical snapshot." />
          <CycleStep emoji="👩🏻‍⚕️" title="Laura reviews before your call" sub="She arrives prepared. The 30 minutes is yours." />
          <CycleStep emoji="📈" title="Your plan adapts each cycle" sub="Targets and tasks evolve based on what's actually happening." last />
        </div>
      </div>

      <div className="px-6 pb-8 pt-4">
        <PrimaryButton onClick={() => navigate('onboarding-style')}>Let's set you up</PrimaryButton>
      </div>
    </div>
  );
}

function CycleStep({ emoji, title, sub, last }: any) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex flex-col items-center">
        <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 text-[20px]" style={{ background: COLORS.tealSoft, border: `1.5px solid ${COLORS.teal}33` }}>
          {emoji}
        </div>
        {!last && <div className="w-px h-5 mt-1" style={{ background: COLORS.border }} />}
      </div>
      <div className="flex-1 pb-2 pt-1.5">
        <div className="text-[14px] font-semibold" style={{ color: COLORS.ink }}>{title}</div>
        <div className="text-[12.5px] mt-0.5" style={{ color: COLORS.inkSoft }}>{sub}</div>
      </div>
    </div>
  );
}

/* STEP 1 - LOGGING STYLE */

function OnboardingStyle({ navigate, data, update }: any) {
  const styles = [
    { id: 'quick', emoji: '⚡', title: 'Quick Capture', sub: 'A photo, voice note, or a few words. Done in seconds.', bullets: ['Best for busy days', 'No macros to think about', 'Your RD pieces it together'] },
    { id: 'detailed', emoji: '📋', title: 'Detailed Entry', sub: 'Track macros, calories, and portions yourself.', bullets: ['Best if you want a dashboard', 'See targets in real time', 'Switch to Quick any meal'] },
  ];

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-6 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('onboarding-how')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1"><ProgressBar pct={33} /></div>
      </div>

      <div className="flex-1 px-6 pt-4 overflow-y-auto">
        <div className="text-[11px] font-semibold tracking-widest uppercase mb-2" style={{ color: COLORS.teal }}>Step 1 of 3</div>
        <h2 className="text-[26px] leading-[1.2] mb-2" style={{ color: COLORS.ink, fontFamily: SERIF, fontWeight: 500 }}>How do you want to log?</h2>
        <p className="text-[14px] leading-relaxed mb-5" style={{ color: COLORS.inkSoft }}>Pick a default. You can switch on a meal-by-meal basis any time.</p>

        <div className="space-y-3">
          {styles.map(s => {
            const selected = data.loggingStyle === s.id;
            return (
              <button
                key={s.id}
                onClick={() => update('loggingStyle', s.id)}
                className="w-full p-4 rounded-2xl text-left transition active:scale-[0.99]"
                style={{ background: selected ? COLORS.tealSoft : '#FFF', border: `2px solid ${selected ? COLORS.teal : COLORS.border}` }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-[24px]" style={{ background: selected ? '#FFF' : COLORS.tealSoft }}>{s.emoji}</div>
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
                <div className="space-y-1">
                  {s.bullets.map((b, i) => (
                    <div key={i} className="text-[12px] flex items-center gap-2" style={{ color: COLORS.inkSoft }}>
                      <span style={{ color: COLORS.teal }}>·</span>{b}
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-6 pb-8 pt-4">
        <PrimaryButton onClick={() => navigate('onboarding-nudges')} disabled={!data.loggingStyle}>Continue</PrimaryButton>
      </div>
    </div>
  );
}

/* STEP 2 - MEAL NUDGES */

function OnboardingNudges({ navigate, data, update }: any) {
  const meals = [
    { id: 'breakfast', emoji: '🍳', label: 'Breakfast' },
    { id: 'lunch', emoji: '🥗', label: 'Lunch' },
    { id: 'dinner', emoji: '🍽️', label: 'Dinner' },
    { id: 'snack', emoji: '🥨', label: 'Snack' },
  ];

  const toggle = (id: string) => update('nudgeEnabled', { ...data.nudgeEnabled, [id]: !data.nudgeEnabled[id] });
  const updateTime = (id: string, time: string) => update('mealNudges', { ...data.mealNudges, [id]: time });

  const timeOptions = ['6:00am', '6:30am', '7:00am', '7:30am', '8:00am', '8:30am', '9:00am', '11:30am', '12:00pm', '12:30pm', '1:00pm', '1:30pm', '2:00pm', '3:00pm', '3:30pm', '4:00pm', '4:30pm', '5:30pm', '6:00pm', '6:30pm', '7:00pm', '7:30pm', '8:00pm'];

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-6 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('onboarding-style')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1"><ProgressBar pct={66} /></div>
      </div>

      <div className="flex-1 px-6 pt-4 overflow-y-auto">
        <div className="text-[11px] font-semibold tracking-widest uppercase mb-2" style={{ color: COLORS.teal }}>Step 2 of 3</div>
        <h2 className="text-[26px] leading-[1.2] mb-2" style={{ color: COLORS.ink, fontFamily: SERIF, fontWeight: 500 }}>When do you usually eat?</h2>
        <p className="text-[14px] leading-relaxed mb-5" style={{ color: COLORS.inkSoft }}>We'll send a gentle nudge so logging stays a habit, not homework.</p>

        <div className="space-y-2.5">
          {meals.map(m => {
            const enabled = data.nudgeEnabled[m.id];
            return (
              <div
                key={m.id}
                className="p-3.5 rounded-2xl"
                style={{ background: enabled ? '#FFF' : COLORS.tealPale, border: `1.5px solid ${enabled ? COLORS.teal + '33' : COLORS.border}`, opacity: enabled ? 1 : 0.65 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-[20px]" style={{ background: COLORS.tealSoft }}>{m.emoji}</div>
                  <div className="flex-1">
                    <div className="text-[14px] font-semibold" style={{ color: COLORS.ink }}>{m.label}</div>
                    <div className="text-[11.5px] mt-0.5" style={{ color: COLORS.inkSoft }}>
                      {enabled ? `Nudge at ${data.mealNudges[m.id]}` : 'Off'}
                    </div>
                  </div>

                  {enabled && (
                    <select
                      value={data.mealNudges[m.id]}
                      onChange={e => updateTime(m.id, e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg text-[12px] font-medium outline-none"
                      style={{ background: COLORS.tealSoft, border: `1px solid ${COLORS.teal}33`, color: COLORS.teal }}
                    >
                      {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  )}

                  <button
                    onClick={() => toggle(m.id)}
                    className="w-11 h-6 rounded-full flex items-center transition flex-shrink-0"
                    style={{ background: enabled ? COLORS.teal : COLORS.border, padding: 2 }}
                  >
                    <div className="w-5 h-5 rounded-full bg-white transition-transform" style={{ transform: enabled ? 'translateX(20px)' : 'translateX(0)' }} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 p-3 rounded-xl flex items-start gap-2.5" style={{ background: COLORS.tealSoft, border: `1px solid ${COLORS.teal}33` }}>
          <Icon name="bell" size={14} color={COLORS.teal} strokeWidth={1.8} />
          <p className="text-[12px] leading-relaxed" style={{ color: COLORS.tealDeep }}>
            We'll automatically remind you to log before your dietitian calls. No setup needed.
          </p>
        </div>
      </div>

      <div className="px-6 pb-8 pt-4">
        <PrimaryButton onClick={() => navigate('onboarding-firstlog')}>Continue</PrimaryButton>
      </div>
    </div>
  );
}

/* STEP 3 - FIRST LOG INTRO */

function OnboardingFirstLog({ navigate, data, updateMany }: any) {
  const isQuick = data.loggingStyle === 'quick';

  const startFirstLog = () => {
    updateMany({ isOnboarding: true });
    if (isQuick) navigate('capture');
    else navigate('detailed-entry');
  };

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-6 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('onboarding-nudges')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1"><ProgressBar pct={100} /></div>
      </div>

      <div className="flex-1 px-6 pt-4 flex flex-col">
        <div className="text-[11px] font-semibold tracking-widest uppercase mb-2" style={{ color: COLORS.teal }}>Step 3 of 3</div>
        <h2 className="text-[26px] leading-[1.2] mb-2" style={{ color: COLORS.ink, fontFamily: SERIF, fontWeight: 500 }}>Try your first log.</h2>
        <p className="text-[14px] leading-relaxed mb-6" style={{ color: COLORS.inkSoft }}>
          Whatever you ate (or are about to eat). You're set up for {isQuick ? 'Quick Capture' : 'Detailed Entry'}.
        </p>

        <div className="rounded-2xl p-6 mb-5" style={{ background: '#FFF', border: `1.5px solid ${COLORS.border}` }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-[28px]" style={{ background: COLORS.tealSoft }}>
              {isQuick ? '⚡' : '📋'}
            </div>
            <div>
              <div className="text-[16px] font-semibold" style={{ color: COLORS.ink, fontFamily: SERIF }}>
                {isQuick ? 'Quick Capture' : 'Detailed Entry'}
              </div>
              <div className="text-[12px]" style={{ color: COLORS.inkSoft }}>Your default · change any time</div>
            </div>
          </div>

          <div className="space-y-2.5">
            <FirstLogStep num="1" text={isQuick ? 'Pick how to capture' : 'Search what you ate'} />
            <FirstLogStep num="2" text={isQuick ? 'Snap, speak, or type' : 'Set your portion'} />
            <FirstLogStep num="3" text="Save and you're done" />
          </div>
        </div>

        <div className="flex-1" />

        <div className="p-3 rounded-xl flex items-start gap-2.5 mb-4" style={{ background: COLORS.yellowSoft, border: `1px solid ${COLORS.yellow}66` }}>
          <span className="text-[14px]">🏆</span>
          <p className="text-[12px] leading-relaxed" style={{ color: COLORS.tealDeep }}>
            Complete your first log to unlock your <span className="font-semibold">First Log</span> badge.
          </p>
        </div>
      </div>

      <div className="px-6 pb-8 pt-2">
        <PrimaryButton onClick={startFirstLog}>Start logging</PrimaryButton>
      </div>
    </div>
  );
}

function FirstLogStep({ num, text }: any) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: COLORS.tealSoft }}>
        <span className="text-[12px] font-bold" style={{ color: COLORS.teal }}>{num}</span>
      </div>
      <span className="text-[13px]" style={{ color: COLORS.ink }}>{text}</span>
    </div>
  );
}

/* FIRST LOG CELEBRATION */

function FirstLogCelebration({ navigate, updateMany }: any) {
  const [stage, setStage] = useState<'saving' | 'done'>('saving');

  useEffect(() => {
    const t1 = setTimeout(() => setStage('done'), 1400);
    const t2 = setTimeout(() => {
      updateMany({ firstLogDone: true, isOnboarding: false });
      navigate('home');
    }, 4200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.teal }}>
      <StatusBar light />
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center relative">
        <style>{`
          @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes pop { 0% { transform: scale(0); } 60% { transform: scale(1.15); } 100% { transform: scale(1); } }
          @keyframes shimmer { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        `}</style>

        {stage === 'saving' ? (
          <>
            <div className="relative w-24 h-24 mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-white/20" />
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-white animate-spin" style={{ animationDuration: '1.2s' }} />
            </div>
            <div className="text-[18px] font-medium" style={{ color: '#FFF', fontFamily: SERIF }}>Saving your first log</div>
            <div className="text-[13px] mt-2" style={{ color: 'rgba(255,255,255,0.7)' }}>Tagging meal · Stamping time · Ready for Laura</div>
          </>
        ) : (
          <div className="flex flex-col items-center" style={{ animation: 'fadeUp 0.6s ease-out' }}>
            <div className="relative mb-6" style={{ animation: 'pop 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
              <div className="w-32 h-32 rounded-full flex items-center justify-center" style={{ background: `radial-gradient(circle, ${COLORS.yellow}, ${COLORS.yellow}cc)` }}>
                <Icon name="trophy" size={56} color={COLORS.tealDeep} strokeWidth={1.6} />
              </div>
              <div className="absolute -top-2 -right-2 text-[24px]" style={{ animation: 'shimmer 1.5s infinite' }}>✨</div>
              <div className="absolute -bottom-1 -left-2 text-[20px]" style={{ animation: 'shimmer 2s infinite 0.5s' }}>🎉</div>
            </div>
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase mb-1" style={{ color: COLORS.yellow }}>Badge unlocked</div>
            <div className="text-[28px] mb-2" style={{ color: '#FFF', fontFamily: SERIF, fontWeight: 500 }}>First Log!</div>
            <p className="text-[14px] leading-relaxed max-w-[280px]" style={{ color: 'rgba(255,255,255,0.8)' }}>
              You've started your week. Keep it going before Wednesday's call with Laura.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* HOME SCREEN */

function HomeScreen({ navigate, data }: any) {
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const todayIndex = 4;
  const completedDays = data.streakWeek;
  const daysLogged = completedDays.filter(Boolean).length;

  // Today's totals from Detailed Entry only - V1 honesty
  const detailedToday = data.todayLogged.filter((m: any) => m.method === 'detailed');
  const totals = detailedToday.reduce((acc: any, m: any) => ({
    cal: acc.cal + m.cal,
    p: acc.p + m.p,
    c: acc.c + m.c,
    f: acc.f + m.f,
  }), { cal: 0, p: 0, c: 0, f: 0 });

  const calPct = Math.min(100, (totals.cal / data.targets.cal) * 100);
  const hasQuickToday = data.todayLogged.some((m: any) => m.method !== 'detailed');

  const macroData = [
    { label: 'Protein', val: totals.p, target: data.targets.p, color: COLORS.teal },
    { label: 'Carbs', val: totals.c, target: data.targets.c, color: COLORS.yellow2 },
    { label: 'Fat', val: totals.f, target: data.targets.f, color: COLORS.purple },
  ];

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />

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
        {/* Pre-call card - call info only, no RD-preview CTA */}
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
          </div>
        </div>

        {/* Streak card with fire emoji + 1 week streak */}
        <div className="p-4 rounded-2xl" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <span className="text-[15px]">🔥</span>
              <span className="text-[13px] font-semibold" style={{ color: COLORS.ink }}>This week</span>
            </div>
            <span className="text-[11.5px] font-semibold px-2.5 py-1 rounded-full" style={{ background: COLORS.yellowSoft, color: COLORS.tealDeep }}>
              1 week streak
            </span>
          </div>
          <div className="flex justify-between">
            {weekDays.map((d, i) => {
              const done = completedDays[i];
              const isToday = i === todayIndex;
              return (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ background: done ? COLORS.teal : isToday ? COLORS.cream : 'transparent', border: `1.5px solid ${done ? COLORS.teal : isToday ? COLORS.teal : COLORS.border}` }}
                  >
                    {done && <Icon name="check" size={14} color="#FFF" strokeWidth={3} />}
                    {isToday && !done && <span className="text-[11px] font-bold" style={{ color: COLORS.teal }}>·</span>}
                  </div>
                  <span className="text-[10px]" style={{ color: isToday ? COLORS.teal : COLORS.inkMuted, fontWeight: isToday ? 600 : 400 }}>{d}</span>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] mt-3 text-center" style={{ color: COLORS.inkMuted }}>
            Log just one item today to keep your week going
          </p>
        </div>

        {/* Today's intake - data only, no AI commentary */}
        <div className="p-4 rounded-2xl" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-[15px] font-semibold" style={{ color: COLORS.ink, fontFamily: SERIF }}>Today's intake</h3>
              <div className="text-[11px] mt-0.5" style={{ color: COLORS.inkMuted }}>
                {data.targetsConfirmedByRD ? 'Targets set with Laura' : 'Default targets · Laura sets yours Wednesday'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-3">
            <div className="relative w-[88px] h-[88px] flex-shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke={COLORS.borderLight} strokeWidth="8" />
                <circle cx="50" cy="50" r="42" fill="none" stroke={COLORS.teal} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${calPct * 2.64} 264`} />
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
                  <div key={m.label}>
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

          {hasQuickToday && (
            <div className="text-[11px] flex items-start gap-1.5 pt-2" style={{ color: COLORS.inkMuted, borderTop: `1px solid ${COLORS.borderLight}` }}>
              <span className="mt-0.5">·</span>
              <span>Quick logs not counted in macros · Switch to Detailed Entry for live tracking</span>
            </div>
          )}
        </div>

        {/* Today's logs */}
        <div>
          <div className="flex items-center justify-between px-1 mb-2.5">
            <h3 className="text-[15px] font-semibold" style={{ color: COLORS.ink, fontFamily: SERIF }}>Logged today</h3>
            <button onClick={() => navigate('capture')} className="text-[12px] font-semibold flex items-center gap-1" style={{ color: COLORS.teal }}>
              <Icon name="plus" size={13} color={COLORS.teal} strokeWidth={2} />Add meal
            </button>
          </div>
          <div className="space-y-2">
            {data.todayLogged.map((m: any) => <LogCard key={m.id} m={m} />)}
            <button
              onClick={() => navigate('capture')}
              className="w-full p-3.5 rounded-2xl flex items-center justify-center gap-2 text-[13px] font-medium border-2 border-dashed transition"
              style={{ borderColor: COLORS.border, color: COLORS.inkSoft, background: 'transparent' }}
            >
              <Icon name="plus" size={15} color={COLORS.inkSoft} strokeWidth={2} />Log dinner or snack
            </button>
          </div>
        </div>
      </div>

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
  const isDetailed = m.method === 'detailed';
  const methodIcon = m.method === 'photo' ? 'camera' : m.method === 'voice' ? 'mic' : m.method === 'text' ? 'edit' : 'utensils';
  const methodColor = isDetailed ? COLORS.teal : m.method === 'photo' ? COLORS.teal : m.method === 'voice' ? COLORS.purple : COLORS.yellow2;
  const methodBg = isDetailed ? COLORS.tealSoft : m.method === 'photo' ? COLORS.tealSoft : m.method === 'voice' ? COLORS.purplePale : COLORS.yellowSoft;
  const methodLabel = isDetailed ? 'Detailed' : m.method === 'photo' ? 'Photo' : m.method === 'voice' ? 'Voice' : 'Text';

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
            <span className="text-[9px] font-medium px-1.5 py-0.5 rounded ml-auto" style={{ background: methodBg, color: methodColor }}>{methodLabel}</span>
          </div>
          <div className="text-[13.5px] font-medium" style={{ color: COLORS.ink }}>{m.name}</div>
          <div className="text-[11px] mt-0.5" style={{ color: COLORS.inkMuted }}>
            {isDetailed ? `${m.cal} cal · ${m.p}p / ${m.c}c / ${m.f}f` : 'Macros not tracked · ready for Laura'}
          </div>
        </div>
      </div>
    </div>
  );
}

/* CAPTURE - mode picker */

function CaptureScreen({ navigate, update }: any) {
  const modes = [
    { id: 'photo', icon: 'camera', label: 'Snap a photo', sub: 'Fastest. We pass it to Laura as-is.', color: COLORS.teal, route: 'capture-photo' },
    { id: 'voice', icon: 'mic', label: 'Leave a voice note', sub: 'Talk it out. Saved for Laura to review.', color: COLORS.purple, route: 'capture-voice' },
    { id: 'text', icon: 'edit', label: 'Quick text', sub: 'A few words. We save the description.', color: COLORS.yellow2, route: 'capture-text' },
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
        <h2 className="text-[24px] leading-[1.2] mb-2" style={{ color: COLORS.ink, fontFamily: SERIF, fontWeight: 500 }}>What works right now?</h2>
        <p className="text-[13px] leading-relaxed mb-5" style={{ color: COLORS.inkSoft }}>
          Quick Capture stores your raw log. Detailed Entry tracks macros live.
        </p>

        <div className="text-[11px] font-semibold tracking-wider uppercase mb-2.5" style={{ color: COLORS.inkSoft }}>Quick Capture</div>

        <div className="space-y-2.5 mb-5">
          {modes.map(m => (
            <button
              key={m.id}
              onClick={() => { update('captureMode', m.id); navigate(m.route); }}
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

        <div className="text-[11px] font-semibold tracking-wider uppercase mb-2.5" style={{ color: COLORS.inkSoft }}>Detailed Entry</div>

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
              <div className="text-[15px] font-semibold" style={{ color: COLORS.ink }}>Build the meal</div>
              <div className="text-[12px] mt-0.5" style={{ color: COLORS.inkSoft }}>Search foods, set portions, see macros live.</div>
            </div>
            <Icon name="chevron-right" size={18} color={COLORS.teal} strokeWidth={1.8} />
          </div>
        </button>
      </div>
    </div>
  );
}

/* CAPTURE - PHOTO (no AI estimation) */

function CapturePhoto({ navigate, data, updateMany }: any) {
  const [stage, setStage] = useState<'capture' | 'tag'>('capture');
  const [meal, setMeal] = useState(data.pendingMealType || 'Lunch');
  const [note, setNote] = useState('');

  const handleSave = () => {
    const newLog = { id: `log-${Date.now()}`, meal, name: note || 'Photo · meal logged', time: 'now', method: 'photo', cal: 0, p: 0, c: 0, f: 0 };
    if (data.isOnboarding && !data.firstLogDone) {
      updateMany({ todayLogged: [...data.todayLogged, newLog] });
      navigate('first-log-celebration');
    } else {
      updateMany({ todayLogged: [...data.todayLogged, newLog] });
      navigate('home');
    }
  };

  if (stage === 'capture') {
    return (
      <div className="flex flex-col h-full" style={{ background: '#000' }}>
        <StatusBar light />
        <div className="px-5 pt-2 pb-3 flex items-center gap-3">
          <button onClick={() => navigate('capture')}><Icon name="close" size={22} color="#FFF" /></button>
          <div className="flex-1 text-center text-[14px] font-semibold" style={{ color: '#FFF' }}>Photo</div>
          <div className="w-6" />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 relative">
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
            onClick={() => setStage('tag')}
            className="mt-6 w-20 h-20 rounded-full flex items-center justify-center"
            style={{ background: '#FFF', boxShadow: '0 0 0 4px rgba(255,255,255,0.2)' }}
          >
            <div className="w-16 h-16 rounded-full" style={{ background: COLORS.yellow }} />
          </button>
          <p className="mt-4 text-[11.5px]" style={{ color: 'rgba(255,255,255,0.5)' }}>Tap to capture</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => setStage('capture')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1 text-center text-[14px] font-semibold" style={{ color: COLORS.ink }}>Save log</div>
        <div className="w-6" />
      </div>

      <div className="flex-1 px-5 pt-3 overflow-y-auto pb-8">
        <div className="w-full aspect-[4/3] rounded-2xl mb-4 flex items-center justify-center text-[80px] relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${COLORS.tealMid}, ${COLORS.green})` }}>
          🍽️
          <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: 'rgba(0,0,0,0.5)', color: '#FFF' }}>CAPTURED</div>
        </div>

        <MealPicker meal={meal} setMeal={setMeal} />

        <div className="mt-4">
          <label className="block text-[12px] font-semibold tracking-wider uppercase mb-2" style={{ color: COLORS.inkSoft }}>
            Optional note for Laura
          </label>
          <textarea
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="e.g. ate after workout, felt full after"
            rows={3}
            className="w-full px-4 py-3 rounded-xl outline-none text-[13px] resize-none"
            style={{ background: '#FFF', border: `1px solid ${COLORS.border}`, color: COLORS.ink }}
          />
        </div>

        <div className="mt-4 p-3 rounded-xl flex items-start gap-2.5" style={{ background: COLORS.tealSoft, border: `1px solid ${COLORS.teal}33` }}>
          <Icon name="utensils" size={14} color={COLORS.teal} strokeWidth={1.8} />
          <p className="text-[12px] leading-relaxed" style={{ color: COLORS.tealDeep }}>
            Macros aren't tracked for Quick logs. Laura builds the picture from your photo before your call.
          </p>
        </div>
      </div>

      <div className="px-5 pb-8 pt-3">
        <PrimaryButton onClick={handleSave}>Save log</PrimaryButton>
      </div>
    </div>
  );
}

/* CAPTURE - VOICE */

function CaptureVoice({ navigate, data, updateMany }: any) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [stage, setStage] = useState<'record' | 'tag'>('record');
  const [meal, setMeal] = useState(data.pendingMealType || 'Lunch');

  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [recording]);

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  const handleSave = () => {
    const newLog = { id: `log-${Date.now()}`, meal, name: `Voice note · ${fmt(seconds)}`, time: 'now', method: 'voice', cal: 0, p: 0, c: 0, f: 0 };
    if (data.isOnboarding && !data.firstLogDone) {
      updateMany({ todayLogged: [...data.todayLogged, newLog] });
      navigate('first-log-celebration');
    } else {
      updateMany({ todayLogged: [...data.todayLogged, newLog] });
      navigate('home');
    }
  };

  if (stage === 'record') {
    return (
      <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
        <StatusBar />
        <div className="px-5 pt-2 pb-3 flex items-center gap-3">
          <button onClick={() => navigate('capture')}><Icon name="close" size={22} color={COLORS.ink} /></button>
          <div className="flex-1 text-center text-[14px] font-semibold" style={{ color: COLORS.ink }}>Voice note</div>
          <div className="w-6" />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 relative">
          <div className="text-[32px] font-semibold tabular-nums" style={{ color: COLORS.ink, fontFamily: SERIF }}>{fmt(seconds)}</div>
          <div className="mt-2 text-[12px] mb-10" style={{ color: COLORS.inkMuted }}>
            {recording ? 'Recording' : seconds > 0 ? 'Stopped' : 'Ready'}
          </div>

          <div className="flex items-center justify-center gap-1.5 mb-12 h-16">
            {Array.from({ length: 25 }).map((_, i) => {
              const h = recording ? 8 + Math.abs(Math.sin((i + seconds) * 0.6)) * 50 : 8 + Math.abs(Math.sin(i * 0.4)) * 16;
              return <div key={i} className="w-1 rounded-full transition-all duration-150" style={{ height: `${h}px`, background: recording ? COLORS.purple : COLORS.border }} />;
            })}
          </div>

          <button
            onClick={() => { if (recording) setRecording(false); else { setSeconds(0); setRecording(true); } }}
            className="w-20 h-20 rounded-full flex items-center justify-center transition active:scale-95"
            style={{ background: recording ? COLORS.red : COLORS.purple, boxShadow: `0 0 0 4px ${recording ? COLORS.redLight : COLORS.purplePale}` }}
          >
            {recording ? <div className="w-6 h-6 rounded" style={{ background: '#FFF' }} /> : <Icon name="mic" size={32} color="#FFF" strokeWidth={1.8} />}
          </button>

          <p className="mt-6 text-[12px] text-center max-w-[260px]" style={{ color: COLORS.inkSoft }}>
            Just describe what you ate. Laura listens to it before your call.
          </p>

          {seconds > 0 && !recording && (
            <button
              onClick={() => setStage('tag')}
              className="mt-8 w-full py-3.5 rounded-2xl font-semibold text-[14px]"
              style={{ background: COLORS.teal, color: '#FFF' }}
            >
              Continue
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => setStage('record')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1 text-center text-[14px] font-semibold" style={{ color: COLORS.ink }}>Save voice note</div>
        <div className="w-6" />
      </div>

      <div className="flex-1 px-5 pt-3 overflow-y-auto pb-8">
        <div className="rounded-2xl p-4 mb-4 flex items-center gap-3" style={{ background: COLORS.purplePale, border: `1px solid ${COLORS.purple}33` }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: '#FFF' }}>
            <Icon name="mic" size={20} color={COLORS.purple} strokeWidth={1.8} />
          </div>
          <div className="flex-1">
            <div className="text-[14px] font-semibold" style={{ color: COLORS.ink }}>Voice note · {fmt(seconds)}</div>
            <div className="text-[11.5px] mt-0.5" style={{ color: COLORS.inkSoft }}>Stored as audio · ready for Laura</div>
          </div>
          <button className="px-3 py-1.5 rounded-full text-[11px] font-semibold" style={{ background: '#FFF', color: COLORS.purple, border: `1px solid ${COLORS.purple}33` }}>Replay</button>
        </div>

        <MealPicker meal={meal} setMeal={setMeal} />

        <div className="mt-4 p-3 rounded-xl flex items-start gap-2.5" style={{ background: COLORS.tealSoft, border: `1px solid ${COLORS.teal}33` }}>
          <Icon name="utensils" size={14} color={COLORS.teal} strokeWidth={1.8} />
          <p className="text-[12px] leading-relaxed" style={{ color: COLORS.tealDeep }}>
            Macros aren't tracked for Quick logs. Laura builds the picture from your voice note before your call.
          </p>
        </div>
      </div>

      <div className="px-5 pb-8 pt-3">
        <PrimaryButton onClick={handleSave}>Save log</PrimaryButton>
      </div>
    </div>
  );
}

/* CAPTURE - TEXT */

function CaptureText({ navigate, data, updateMany }: any) {
  const [text, setText] = useState('');
  const [meal, setMeal] = useState(data.pendingMealType || 'Lunch');

  const handleSave = () => {
    const newLog = { id: `log-${Date.now()}`, meal, name: text.trim() || 'Quick text log', time: 'now', method: 'text', cal: 0, p: 0, c: 0, f: 0 };
    if (data.isOnboarding && !data.firstLogDone) {
      updateMany({ todayLogged: [...data.todayLogged, newLog] });
      navigate('first-log-celebration');
    } else {
      updateMany({ todayLogged: [...data.todayLogged, newLog] });
      navigate('home');
    }
  };

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('capture')}><Icon name="close" size={22} color={COLORS.ink} /></button>
        <div className="flex-1 text-center text-[14px] font-semibold" style={{ color: COLORS.ink }}>Quick text</div>
        <div className="w-6" />
      </div>

      <div className="flex-1 px-5 pt-3 overflow-y-auto pb-8">
        <MealPicker meal={meal} setMeal={setMeal} />

        <div className="mt-4">
          <label className="block text-[12px] font-semibold tracking-wider uppercase mb-2" style={{ color: COLORS.inkSoft }}>Describe your meal</label>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="e.g. Greek salad with chicken, side of bread, water"
            rows={5}
            autoFocus
            className="w-full px-4 py-3 rounded-xl outline-none text-[14px] resize-none"
            style={{ background: '#FFF', border: `1px solid ${COLORS.border}`, color: COLORS.ink }}
          />
          <div className="text-[11px] mt-1.5 text-right" style={{ color: COLORS.inkMuted }}>{text.length} characters</div>
        </div>

        <div className="mt-4 p-3 rounded-xl flex items-start gap-2.5" style={{ background: COLORS.tealSoft, border: `1px solid ${COLORS.teal}33` }}>
          <Icon name="utensils" size={14} color={COLORS.teal} strokeWidth={1.8} />
          <p className="text-[12px] leading-relaxed" style={{ color: COLORS.tealDeep }}>
            Macros aren't tracked for Quick logs. Laura reads it before your call.
          </p>
        </div>
      </div>

      <div className="px-5 pb-8 pt-3">
        <PrimaryButton onClick={handleSave} disabled={text.trim().length < 3}>Save log</PrimaryButton>
      </div>
    </div>
  );
}

/* MEAL PICKER */

function MealPicker({ meal, setMeal }: any) {
  const meals = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
  return (
    <div>
      <label className="block text-[12px] font-semibold tracking-wider uppercase mb-2" style={{ color: COLORS.inkSoft }}>Meal</label>
      <div className="grid grid-cols-4 gap-2">
        {meals.map(m => {
          const selected = meal === m;
          return (
            <button
              key={m}
              onClick={() => setMeal(m)}
              className="py-2.5 rounded-xl text-[12px] font-medium transition active:scale-[0.97]"
              style={{ background: selected ? COLORS.teal : '#FFF', color: selected ? '#FFF' : COLORS.ink, border: `1.5px solid ${selected ? COLORS.teal : COLORS.border}` }}
            >
              {m}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* DETAILED ENTRY */

function DetailedEntry({ navigate, data, updateMany }: any) {
  const [search, setSearch] = useState('');
  const [meal, setMeal] = useState(data.pendingMealType || 'Lunch');
  const [selected, setSelected] = useState<any[]>([
    { id: 'f1', name: 'Grilled salmon · 4oz', cal: 240, p: 28, c: 0, f: 14 },
    { id: 'f2', name: 'Brown rice · 1 cup', cal: 215, p: 5, c: 45, f: 2 },
  ]);

  const totals = selected.reduce((acc, i) => ({ cal: acc.cal + i.cal, p: acc.p + i.p, c: acc.c + i.c, f: acc.f + i.f }), { cal: 0, p: 0, c: 0, f: 0 });

  const oftenTogether = [
    { id: 's1', name: 'Steamed broccoli · 1 cup', cal: 55, p: 4, c: 11, f: 1 },
    { id: 's2', name: 'Avocado · ½ medium', cal: 120, p: 1, c: 6, f: 11 },
    { id: 's3', name: 'Olive oil · 1 tbsp', cal: 120, p: 0, c: 0, f: 14 },
  ];

  const handleSave = () => {
    const newLog = {
      id: `log-${Date.now()}`,
      meal,
      name: selected.map(s => s.name.split('·')[0].trim()).join(', '),
      time: 'now',
      method: 'detailed',
      cal: totals.cal, p: totals.p, c: totals.c, f: totals.f,
    };
    if (data.isOnboarding && !data.firstLogDone) {
      updateMany({ todayLogged: [...data.todayLogged, newLog] });
      navigate('first-log-celebration');
    } else {
      updateMany({ todayLogged: [...data.todayLogged, newLog] });
      navigate('home');
    }
  };

  return (
    <div className="flex flex-col h-full" style={{ background: COLORS.cream }}>
      <StatusBar />
      <div className="px-5 pt-2 pb-3 flex items-center gap-3">
        <button onClick={() => navigate(data.isOnboarding ? 'onboarding-firstlog' : 'capture')}><Icon name="arrow-left" size={22} color={COLORS.ink} /></button>
        <div className="flex-1 text-center text-[14px] font-semibold" style={{ color: COLORS.ink }}>Detailed entry</div>
        <div className="w-6" />
      </div>

      <div className="px-5 pt-2 pb-3">
        <MealPicker meal={meal} setMeal={setMeal} />
      </div>

      <div className="px-5 pb-3">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search foods or scan barcode"
          className="w-full px-4 py-3 rounded-xl outline-none text-[13.5px]"
          style={{ background: '#FFF', border: `1px solid ${COLORS.border}`, color: COLORS.ink }}
        />
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-8 space-y-3">
        <div className="rounded-2xl p-3.5" style={{ background: COLORS.tealSoft, border: `1px solid ${COLORS.teal}33` }}>
          <div className="text-[11px] font-semibold tracking-wider uppercase mb-2" style={{ color: COLORS.teal }}>Running total</div>
          <div className="grid grid-cols-4 gap-2">
            <MacroChip label="Cal" value={totals.cal.toString()} color={COLORS.teal} />
            <MacroChip label="P" value={`${totals.p}g`} color={COLORS.teal} />
            <MacroChip label="C" value={`${totals.c}g`} color={COLORS.yellow2} />
            <MacroChip label="F" value={`${totals.f}g`} color={COLORS.purple} />
          </div>
        </div>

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

        <div>
          <div className="text-[12px] font-semibold tracking-wider uppercase mb-2" style={{ color: COLORS.inkSoft }}>Often together</div>
          <div className="space-y-2">
            {oftenTogether.map(s => (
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
        <PrimaryButton onClick={handleSave} disabled={selected.length === 0}>Save meal</PrimaryButton>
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

/* RD PRE-CALL BRIEF (Dietitian view) */

function RDPreCallBrief({ data, update }: any) {
  const [editingTalking, setEditingTalking] = useState(false);
  const [talkingPoints, setTalkingPoints] = useState([
    'Weekend carb spikes',
    '3pm energy and snacking',
    'Two missed-dinner days',
    'Set personalized macro targets',
  ]);

  const dailyBreakdown = [
    { day: 'Mon', logged: true, entries: 4, cal: 1820, p: 115, c: 178, f: 60 },
    { day: 'Tue', logged: true, entries: 3, cal: 1750, p: 120, c: 165, f: 58 },
    { day: 'Wed', logged: false, entries: 0, cal: 0, p: 0, c: 0, f: 0 },
    { day: 'Thu', logged: true, entries: 4, cal: 1910, p: 122, c: 195, f: 64 },
    { day: 'Fri', logged: true, entries: 4, cal: 1880, p: 118, c: 188, f: 62 },
    { day: 'Sat', logged: false, entries: 0, cal: 0, p: 0, c: 0, f: 0 },
    { day: 'Sun', logged: true, entries: 3, cal: 1840, p: 110, c: 220, f: 65 },
  ];

  return (
    <div className="rounded-3xl p-8 shadow-sm" style={{ background: '#FFF', border: `1px solid ${COLORS.border}` }}>
      <div className="flex items-center justify-between mb-6 pb-6" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: COLORS.teal }}>
            <Icon name="utensils" size={22} color="#FFF" strokeWidth={1.8} />
          </div>
          <div>
            <div className="text-[18px] font-semibold" style={{ color: COLORS.ink, fontFamily: SERIF }}>Pre-call brief · {data.name}</div>
            <div className="text-[12px]" style={{ color: COLORS.inkSoft }}>Logged in as Laura Morris, RD</div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="px-3 py-1.5 rounded-full text-[11.5px] font-semibold" style={{ background: COLORS.tealSoft, color: COLORS.teal }}>
            Call in 3 days · Wed 2:00pm
          </div>
          {data.rdReviewed ? (
            <div className="px-3 py-1.5 rounded-full text-[11.5px] font-semibold flex items-center gap-1.5" style={{ background: COLORS.greenLight, color: COLORS.green }}>
              <Icon name="check" size={12} color={COLORS.green} strokeWidth={2.5} />Reviewed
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
        <div className="col-span-2 space-y-5">
          <div className="p-4 rounded-2xl" style={{ background: COLORS.cream, border: `1px solid ${COLORS.border}` }}>
            <div className="text-[11px] font-semibold tracking-wider uppercase mb-2" style={{ color: COLORS.inkSoft }}>Member context</div>
            <div className="grid grid-cols-4 gap-3">
              <ContextCell label="Condition" value="Cardiometabolic obesity" />
              <ContextCell label="A1c" value="6.2%" sub="last 30d" />
              <ContextCell label="BMI" value="32.1" />
              <ContextCell label="GLP-1" value="Semaglutide" sub="2.4mg · wk 6" />
            </div>
          </div>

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

          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl" style={{ background: COLORS.redLight, border: `1px solid ${COLORS.red}33` }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon name="flag" size={14} color={COLORS.red} strokeWidth={2} />
                  <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: COLORS.red }}>Worth discussing</span>
                </div>
                <span className="text-[9.5px] font-semibold px-1.5 py-0.5 rounded" style={{ background: COLORS.purplePale, color: COLORS.purple }}>AI</span>
              </div>
              <ul className="text-[12.5px] leading-relaxed space-y-1" style={{ color: COLORS.tealDeep }}>
                <li>· Carb load on weekends</li>
                <li>· 3pm energy crashes (3 voice notes)</li>
                <li>· No dinner logged 2 nights this week</li>
              </ul>
              <button className="mt-2.5 text-[11px] font-semibold flex items-center gap-1" style={{ color: COLORS.red }}>
                <Icon name="edit" size={11} color={COLORS.red} strokeWidth={2} />Edit / dismiss
              </button>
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

        <div className="col-span-1 space-y-4">
          <div>
            <div className="text-[11px] font-semibold tracking-wider uppercase mb-3" style={{ color: COLORS.inkSoft }}>Daily breakdown</div>
            <div className="space-y-2">
              {dailyBreakdown.map((d, i) => (
                <div key={i} className="p-2.5 rounded-lg" style={{ background: d.logged ? '#FFF' : COLORS.cream, border: `1px solid ${COLORS.borderLight}` }}>
                  <div className="flex items-center gap-2.5 mb-1">
                    <div className="w-7 h-7 rounded-md flex items-center justify-center text-[11px] font-bold" style={{ background: d.logged ? COLORS.tealSoft : COLORS.borderLight, color: d.logged ? COLORS.teal : COLORS.inkMuted }}>
                      {d.day}
                    </div>
                    {d.logged ? (
                      <div className="flex-1 text-[11.5px] font-semibold" style={{ color: COLORS.ink }}>
                        {d.cal} cal · {d.entries} entries
                      </div>
                    ) : (
                      <div className="flex-1 flex items-center gap-1.5">
                        <span className="text-[12px]" style={{ color: COLORS.inkMuted }}>No logs</span>
                        <Icon name="flag" size={11} color={COLORS.red} strokeWidth={2} />
                      </div>
                    )}
                  </div>
                  {d.logged && (
                    <div className="text-[10.5px] pl-9" style={{ color: COLORS.inkSoft }}>
                      {d.p}p · {d.c}c · {d.f}f
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl" style={{ background: COLORS.tealSoft }}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: COLORS.teal }}>Talking points</span>
                <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded" style={{ background: COLORS.purplePale, color: COLORS.purple }}>AI · editable</span>
              </div>
              <button onClick={() => setEditingTalking(!editingTalking)} className="text-[11px] font-semibold" style={{ color: COLORS.teal }}>
                {editingTalking ? 'Done' : 'Edit'}
              </button>
            </div>
            <ol className="text-[12px] leading-relaxed space-y-1.5" style={{ color: COLORS.tealDeep }}>
              {talkingPoints.map((tp, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-semibold flex-shrink-0">{i + 1}.</span>
                  {editingTalking ? (
                    <input
                      value={tp}
                      onChange={e => {
                        const next = [...talkingPoints];
                        next[i] = e.target.value;
                        setTalkingPoints(next);
                      }}
                      className="flex-1 bg-white px-2 py-0.5 rounded text-[12px] outline-none"
                      style={{ border: `1px solid ${COLORS.teal}33`, color: COLORS.tealDeep }}
                    />
                  ) : (
                    <span className="flex-1">{tp}</span>
                  )}
                  {editingTalking && (
                    <button onClick={() => setTalkingPoints(talkingPoints.filter((_, idx) => idx !== i))}>
                      <Icon name="close" size={12} color={COLORS.teal} strokeWidth={2} />
                    </button>
                  )}
                </li>
              ))}
            </ol>
            {editingTalking && (
              <button
                onClick={() => setTalkingPoints([...talkingPoints, 'New talking point'])}
                className="mt-2 text-[11px] font-semibold flex items-center gap-1"
                style={{ color: COLORS.teal }}
              >
                <Icon name="plus" size={11} color={COLORS.teal} strokeWidth={2} />Add point
              </button>
            )}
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