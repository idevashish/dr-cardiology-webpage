import { useState } from 'react';
import { Heart, AlertTriangle, ClipboardCheck, Activity } from 'lucide-react';
import {
  heartDiseases,
  patientInstructions,
  healthyHeartPillars,
  type DiseaseCategory,
  type InstructionTabKey,
} from '../data/cardiologyData';
import { ArteryFlowAnimation, HeartHealthVitalsGrid } from './HeartAnimations';

type FilterCategory = 'All' | DiseaseCategory;

const CATEGORIES: FilterCategory[] = ['All', 'Vascular', 'Rhythm', 'Muscle', 'Preventive', 'Structural'];

interface InstructionTabItem {
  key: InstructionTabKey;
  label: string;
}

const INSTRUCTION_TABS: InstructionTabItem[] = [
  { key: 'beforeVisit', label: 'Before Your Visit' },
  { key: 'preProcedure', label: 'Pre-Procedure Prep' },
  { key: 'postRecovery', label: 'Post-Procedure Recovery' },
  { key: 'emergency', label: 'Emergency Signs (911)' },
];

export default function HeartHealthSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [activeTab, setActiveTab] = useState<InstructionTabKey>('beforeVisit');
  const [age, setAge] = useState<number>(42);

  const maxHr = Math.max(110, 220 - age);
  const moderateLow = Math.round(maxHr * 0.55);
  const moderateHigh = Math.round(maxHr * 0.7);
  const cardioLow = Math.round(maxHr * 0.7);
  const cardioHigh = Math.round(maxHr * 0.85);

  const filteredDiseases =
    selectedCategory === 'All'
      ? heartDiseases
      : heartDiseases.filter((d) => d.category === selectedCategory);

  const currentInst = patientInstructions[activeTab];

  return (
    <section id="heart-health" className="section section-tinted">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <Heart size={15} />
            Heart Health, Diseases &amp; Patient Care
          </span>
          <h2 className="section-title">
            Understanding Your Heart, Conditions &amp; Daily Care
          </h2>
          <p className="section-subtitle">
            Evidence-based cardiovascular benchmarks, interactive arterial flow
            education, and clear clinical instructions for every stage of your care.
          </p>
        </div>

        <HeartHealthVitalsGrid />

        {/* Healthy Heart Lifestyle Pillars */}
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.75rem)', marginBottom: '6px' }}>
            4 Pillars of a Healthy Heart
          </h3>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: '20px' }}>
            Daily evidence-based habits recommended by Dr. John Dave to protect your arteries and longevity.
          </p>
          <div className="healthy-pillars-grid">
            {healthyHeartPillars.map((pillar) => (
              <div key={pillar.title} className="card">
                <span className="pillar-badge">{pillar.badge}</span>
                <h4 style={{ fontSize: '1.12rem', marginBottom: '8px' }}>{pillar.title}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: '10px' }}>
                  {pillar.summary}
                </p>
                <p style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                  Tip: {pillar.actionTip}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Target Heart Rate Calculator */}
        <div className="hr-calc-box">
          <div>
            <span className="section-kicker" style={{ color: '#5EEAD4', marginBottom: '8px' }}>
              <Activity size={15} />
              Healthy Exercise Zone Calculator
            </span>
            <h3 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.7rem)', color: '#FFFFFF', marginBottom: '8px' }}>
              Find Your Safe Cardio Heart Rate
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#CBD5E1', marginBottom: '16px' }}>
              Adjust your age to estimate your American Heart Association target training zones.
            </p>
            <label htmlFor="ageSlider" style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '8px' }}>
              Your Age: <span className="font-mono" style={{ color: '#5EEAD4' }}>{age} years</span>
            </label>
            <input
              id="ageSlider"
              type="range"
              min={18}
              max={85}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#0D9488', cursor: 'pointer' }}
            />
          </div>

          <div className="hr-zones-grid">
            <div className="hr-zone-pill">
              <span className="font-mono" style={{ fontSize: '0.72rem', color: '#94A3B8' }}>ESTIMATED MAX HR</span>
              <strong>{maxHr} BPM</strong>
              <span style={{ fontSize: '0.8rem', color: '#CBD5E1' }}>Upper physiological ceiling</span>
            </div>
            <div className="hr-zone-pill">
              <span className="font-mono" style={{ fontSize: '0.72rem', color: '#94A3B8' }}>FAT BURN / ZONE 2</span>
              <strong>{moderateLow}–{moderateHigh} BPM</strong>
              <span style={{ fontSize: '0.8rem', color: '#CBD5E1' }}>Brisk walking &amp; endurance</span>
            </div>
            <div className="hr-zone-pill">
              <span className="font-mono" style={{ fontSize: '0.72rem', color: '#94A3B8' }}>CARDIO FITNESS</span>
              <strong>{cardioLow}–{cardioHigh} BPM</strong>
              <span style={{ fontSize: '0.8rem', color: '#CBD5E1' }}>Aerobic heart strengthening</span>
            </div>
          </div>
        </div>

        <ArteryFlowAnimation />

        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '1.75rem', marginBottom: '14px' }}>
            Heart Diseases We Diagnose &amp; Treat
          </h3>
          <div className="filter-row" role="group" aria-label="Filter heart conditions by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-chip ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="diseases-grid">
          {filteredDiseases.map((disease) => (
            <article key={disease.id} className="card disease-card">
              <div className="disease-card-top">
                <span className="disease-cat">{disease.category}</span>
                <span className="disease-urgency">{disease.urgency}</span>
              </div>
              <h3>{disease.name}</h3>
              <p className="disease-summary">{disease.summary}</p>
              <div className="disease-list-title">Common Symptoms</div>
              <ul className="disease-symptoms">
                {disease.symptoms.map((sym) => (
                  <li key={sym}>{sym}</li>
                ))}
              </ul>
              <div className="disease-treatment">
                <strong>Care Approach:</strong> {disease.treatment}
              </div>
            </article>
          ))}
        </div>

        <div id="instructions" className="instructions-box">
          <div className="inst-tabs" role="tablist" aria-label="Patient care instructions">
            {INSTRUCTION_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                className={`inst-tab ${activeTab === tab.key ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="inst-content">
            <h3>{currentInst.title}</h3>
            <p className="inst-sub">{currentInst.subtitle}</p>
            <ul className="inst-list">
              {currentInst.items.map((item) => (
                <li
                  key={item}
                  className={`inst-item ${activeTab === 'emergency' ? 'is-emergency' : ''}`}
                >
                  {activeTab === 'emergency' ? (
                    <AlertTriangle size={19} color="var(--accent-crimson)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  ) : (
                    <ClipboardCheck size={19} color="var(--accent-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
