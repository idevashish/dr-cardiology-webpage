import { Building2, Users } from 'lucide-react';
import { hospitalServices, medicalStaff } from '../data/cardiologyData';

export default function HospitalAndStaff() {
  return (
    <section id="hospital" className="section">
      <div className="container">
        <div className="hospital-banner">
          <div>
            <span className="section-kicker">
              <Building2 size={15} />
              Hospital &amp; Cardiac Facilities
            </span>
            <h2 className="section-title">
              Beacon Heart &amp; Vascular Institute
            </h2>
            <p className="section-subtitle">
              Accredited by the Joint Commission and recognized by the American
              Heart Association for rapid heart-attack response, our Boston
              campus integrates advanced catheterization labs, non-invasive
              imaging, and compassionate outpatient recovery under one roof.
            </p>
          </div>
          <img
            src="/images/heart-hospital.jpg"
            alt="Beacon Heart and Vascular Institute hospital building in Boston, Massachusetts"
            className="hospital-img"
          />
        </div>

        <div className="services-grid">
          {hospitalServices.map((service) => (
            <div key={service.name} className="card">
              <span className="service-tag">{service.tag}</span>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{service.name}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '24px' }}>
          <div className="section-header" style={{ marginBottom: '32px' }}>
            <span className="section-kicker">
              <Users size={15} />
              Multidisciplinary Heart Team
            </span>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)' }}>
              Dedicated Specialists Alongside Dr. John Dave
            </h2>
          </div>

          <div className="staff-banner">
            <img
              src="/images/cardiac-team.jpg"
              alt="Dr. John Dave's multidisciplinary cardiac care team reviewing heart scans"
              className="staff-img"
            />
            <div className="staff-grid">
              {medicalStaff.map((member) => (
                <div key={member.name} className="staff-card">
                  <h4>{member.name}</h4>
                  <div className="staff-role">{member.role}</div>
                  <div className="staff-cred">{member.credentials}</div>
                  <div className="staff-focus">Focus: {member.focus}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
