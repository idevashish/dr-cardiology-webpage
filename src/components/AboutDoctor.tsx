import { GraduationCap, CheckCircle2, Stethoscope, Trophy } from 'lucide-react';
import { doctorProfile, doctorAchievements } from '../data/cardiologyData';

export default function AboutDoctor() {
  return (
    <section id="about" className="section">
      <div className="container doctor-grid">
        <div>
          <div className="doctor-photo-card">
            <img
              src="/images/dr-john-dave.jpg"
              alt="Dr. John Dave, MD, FACC, Interventional Cardiologist in Boston, USA"
              className="doctor-photo"
            />
            <div className="doctor-photo-caption">
              <h3>{doctorProfile.name}</h3>
              <p>{doctorProfile.title}</p>
              <p style={{ marginTop: '6px', fontWeight: 600, color: 'var(--accent-crimson)' }}>
                {doctorProfile.hospital} • {doctorProfile.region}
              </p>
            </div>
          </div>

          <div className="card" style={{ marginTop: '20px' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <CheckCircle2 size={18} color="var(--accent-teal)" />
              US Board Certifications &amp; Fellowships
            </h4>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '8px', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
              {doctorProfile.certifications.map((cert) => (
                <li key={cert}>• {cert}</li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <span className="section-kicker">
            <Stethoscope size={15} />
            About Your Cardiologist
          </span>
          <h2 className="section-title">
            Trusted Cardiovascular Leadership &amp; Clinical Excellence
          </h2>
          <p className="section-subtitle">{doctorProfile.bio}</p>

          <div className="degree-timeline">
            {doctorProfile.education.map((edu) => (
              <div key={edu.degree} className="degree-item">
                <div className="degree-year">{edu.year}</div>
                <div>
                  <h4>
                    <GraduationCap size={15} style={{ display: 'inline', marginRight: '6px', verticalAlign: '-2px' }} />
                    {edu.degree}
                  </h4>
                  <div className="degree-inst">{edu.institution}</div>
                  <div className="degree-note">{edu.note}</div>
                </div>
              </div>
            ))}
          </div>

          <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>
            Core Clinical Specializations
          </h3>
          <div className="specs-grid">
            {doctorProfile.specializations.map((spec) => (
              <div key={spec} className="spec-pill">
                <CheckCircle2 size={16} color="var(--accent-crimson)" style={{ flexShrink: 0 }} />
                <span>{spec}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div style={{ marginTop: '48px', marginBottom: '18px' }}>
          <span className="section-kicker" style={{ marginBottom: '6px' }}>
            <Trophy size={15} />
            Clinical Outcomes &amp; National Recognition
          </span>
          <h3 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)' }}>
            Achievements &amp; Cardiovascular Milestones
          </h3>
        </div>

        <div className="achievements-strip" style={{ marginTop: 0 }}>
          {doctorAchievements.map((item) => (
            <div key={item.title} className="achievement-card">
              <div className="achievement-metric">{item.metric}</div>
              <div className="achievement-title">{item.title}</div>
              <p className="achievement-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
