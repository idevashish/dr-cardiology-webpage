import { useState } from 'react';
import { Activity, HeartPulse, ShieldCheck, Droplets, type LucideIcon } from 'lucide-react';

type HeartModeKey = 'resting' | 'active' | 'afib';

interface HeartModeConfig {
  label: string;
  bpm: number;
  status: string;
  bp: string;
  duration: string;
  anim: string;
  color: string;
  note: string;
}

const MODES: Record<HeartModeKey, HeartModeConfig> = {
  resting: {
    label: 'Resting',
    bpm: 68,
    status: 'Normal Sinus Rhythm',
    bp: '118 / 76 mmHg',
    duration: '1.1s',
    anim: 'heartbeat-lubdub',
    color: '#0D9488',
    note: 'Healthy adult resting heart rate ranges between 60–100 BPM. Strong, steady lub-dub contraction.',
  },
  active: {
    label: 'Brisk Walk',
    bpm: 114,
    status: 'Exercise Sinus Tachycardia',
    bp: '136 / 78 mmHg',
    duration: '0.62s',
    anim: 'heartbeat-fast',
    color: '#C81E3A',
    note: 'During moderate aerobic exercise, cardiac output rises smoothly to deliver oxygen to muscles.',
  },
  afib: {
    label: 'AFib Demo',
    bpm: 132,
    status: 'Irregular Rhythm Alert',
    bp: '144 / 92 mmHg',
    duration: '1.35s',
    anim: 'heartbeat-afib',
    color: '#D97706',
    note: 'Atrial fibrillation causes irregular intervals between beats. Early detection prevents stroke.',
  },
};

export function BeatingHeartMonitor() {
  const [modeKey, setModeKey] = useState<HeartModeKey>('resting');
  const mode = MODES[modeKey];

  return (
    <div className="heart-monitor-card">
      <div className="hm-header">
        <div className="hm-badge">
          <span className="hm-dot" style={{ backgroundColor: mode.color }} />
          <span className="font-mono">LIVE CARDIAC SIMULATOR</span>
        </div>
        <div className="hm-tabs" role="tablist" aria-label="Heart rhythm mode">
          {(Object.entries(MODES) as [HeartModeKey, HeartModeConfig][]).map(([key, item]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={modeKey === key}
              onClick={() => setModeKey(key)}
              className={`hm-tab ${modeKey === key ? 'is-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="hm-body">
        <div className="hm-heart-stage">
          <div
            className="hm-pulse-ring"
            style={{
              borderColor: mode.color,
              animation: `pulse-ring ${mode.duration} cubic-bezier(0.215, 0.61, 0.355, 1) infinite`,
            }}
          />
          <svg
            viewBox="0 0 120 120"
            className="hm-heart-svg"
            style={{
              animation: `${mode.anim} ${mode.duration} ease-in-out infinite`,
            }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E11D48" />
                <stop offset="100%" stopColor="#881337" />
              </linearGradient>
            </defs>
            <path
              d="M52 24 C52 14, 68 12, 72 22 L72 34"
              fill="none"
              stroke="#9F1239"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M42 26 L42 36"
              fill="none"
              stroke="#1E3A5F"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M60 98 C60 98 20 74 20 46 C20 31 32 22 45 25 C53 27 58 33 60 38 C62 33 67 27 75 25 C88 22 100 31 100 46 C100 74 60 98 60 98 Z"
              fill="url(#heartGrad)"
            />
            <path
              d="M34 38 C30 43 30 52 35 58"
              fill="none"
              stroke="rgba(255,255,255,0.38)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="hm-metrics">
          <div className="hm-bpm-row">
            <span className="hm-bpm-val font-mono" style={{ color: mode.color }}>
              {mode.bpm}
            </span>
            <span className="hm-bpm-unit font-mono">BPM</span>
          </div>
          <div className="hm-status">{mode.status}</div>
          <div className="hm-bp font-mono">BP Est: {mode.bp}</div>
        </div>
      </div>

      <div className="hm-ecg-wrap" aria-label="Animated ECG waveform">
        <svg viewBox="0 0 320 64" className="hm-ecg-svg" preserveAspectRatio="none">
          <line x1="0" y1="36" x2="320" y2="36" stroke="rgba(148,163,184,0.2)" strokeWidth="1" />
          <path
            d={
              modeKey === 'afib'
                ? 'M0,36 L18,36 L22,34 L25,38 L30,10 L34,54 L38,36 L58,36 L63,16 L67,50 L71,36 L108,36 L112,33 L116,38 L120,12 L124,52 L128,36 L152,36 L156,14 L160,48 L164,36 L205,36 L210,11 L214,54 L218,36 L248,36 L252,18 L256,48 L260,36 L320,36'
                : 'M0,36 L25,36 Q30,29 35,36 L44,36 L47,41 L52,8 L57,54 L61,36 L70,36 Q78,26 86,36 L125,36 Q130,29 135,36 L144,36 L147,41 L152,8 L157,54 L161,36 L170,36 Q178,26 186,36 L225,36 Q230,29 235,36 L244,36 L247,41 L252,8 L257,54 L261,36 L270,36 Q278,26 286,36 L320,36'
            }
            fill="none"
            stroke={mode.color}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="640"
            style={{
              animation: `ecg-scroll ${modeKey === 'active' ? '1.6s' : '2.8s'} linear infinite`,
            }}
          />
        </svg>
      </div>

      <p className="hm-note">{mode.note}</p>
    </div>
  );
}

export function ArteryFlowAnimation() {
  const [healthy, setHealthy] = useState<boolean>(true);

  const cells: number[] = [0, 1, 2, 3, 4, 5, 6];

  return (
    <div className="artery-widget">
      <div className="artery-top">
        <div>
          <span className="font-mono artery-kicker">INTERACTIVE ARTERIAL ANIMATION</span>
          <h3 className="artery-title">
            {healthy ? 'Healthy Coronary Artery' : 'Plaque-Narrowed Artery (CAD)'}
          </h3>
        </div>
        <div className="artery-toggle">
          <button
            type="button"
            className={`artery-btn ${healthy ? 'is-active' : ''}`}
            onClick={() => setHealthy(true)}
          >
            Healthy Flow
          </button>
          <button
            type="button"
            className={`artery-btn ${!healthy ? 'is-active is-warn' : ''}`}
            onClick={() => setHealthy(false)}
          >
            Plaque Buildup
          </button>
        </div>
      </div>

      <div className="artery-canvas">
        <svg viewBox="0 0 320 96" className="artery-svg" aria-label="Animated blood flow through coronary artery">
          <rect x="0" y="14" width="320" height="68" rx="6" fill="#FEE2E2" />
          <line x1="0" y1="14" x2="320" y2="14" stroke="#B91C1C" strokeWidth="4" />
          <line x1="0" y1="82" x2="320" y2="82" stroke="#B91C1C" strokeWidth="4" />

          {!healthy && (
            <>
              <path
                d="M95,16 Q160,44 225,16 Z"
                fill="#FBBF24"
                stroke="#D97706"
                strokeWidth="1.5"
              />
              <path
                d="M105,80 Q160,52 215,80 Z"
                fill="#FBBF24"
                stroke="#D97706"
                strokeWidth="1.5"
              />
            </>
          )}

          {cells.map((idx) => (
            <g
              key={idx}
              style={{
                animation: `blood-flow ${healthy ? '2.4s' : '4.6s'} linear infinite`,
                animationDelay: `${idx * (healthy ? 0.34 : 0.65)}s`,
              }}
            >
              <ellipse
                cx="0"
                cy={healthy ? 34 + (idx % 3) * 14 : 48}
                rx="9"
                ry="5.5"
                fill="#DC2626"
                stroke="#991B1B"
                strokeWidth="1"
              />
            </g>
          ))}
        </svg>
      </div>

      <p className="artery-caption">
        {healthy
          ? 'Smooth, unobstructed lumen allows oxygen-rich blood cells to nourish the heart muscle freely.'
          : 'Cholesterol plaque narrows the lumen, slowing blood flow and triggering angina during exertion. Stenting restores open flow.'}
      </p>
    </div>
  );
}

interface VitalItem {
  icon: LucideIcon;
  label: string;
  value: string;
  unit: string;
  tip: string;
  color: string;
}

export function HeartHealthVitalsGrid() {
  const vitals: VitalItem[] = [
    {
      icon: HeartPulse,
      label: 'Optimal Blood Pressure',
      value: '< 120 / 80',
      unit: 'mmHg',
      tip: 'Measure seated after 5 minutes of rest with arm supported at heart level.',
      color: '#C81E3A',
    },
    {
      icon: Activity,
      label: 'Weekly Aerobic Target',
      value: '150 min',
      unit: 'per week',
      tip: 'Brisk walking, cycling, or swimming strengthens the left ventricle and lowers resting BPM.',
      color: '#0D9488',
    },
    {
      icon: Droplets,
      label: 'LDL Cholesterol Goal',
      value: '< 70–100',
      unit: 'mg/dL',
      tip: 'Lower LDL prevents arterial plaque formation. High-risk patients target under 70 mg/dL.',
      color: '#2563EB',
    },
    {
      icon: ShieldCheck,
      label: 'Daily Sodium Limit',
      value: '< 1,500',
      unit: 'mg/day',
      tip: 'Reducing processed foods eases fluid retention and lowers systolic pressure by 5–8 mmHg.',
      color: '#D97706',
    },
  ];

  return (
    <div className="vitals-grid">
      {vitals.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="card vital-card">
            <div className="vital-icon-wrap" style={{ color: item.color, backgroundColor: `${item.color}14` }}>
              <Icon size={22} />
            </div>
            <div className="vital-label">{item.label}</div>
            <div className="vital-value font-mono">
              {item.value} <span className="vital-unit">{item.unit}</span>
            </div>
            <p className="vital-tip">{item.tip}</p>
          </div>
        );
      })}
    </div>
  );
}
