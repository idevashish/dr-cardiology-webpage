import { useState, type FormEvent } from 'react';
import { MapPin, Clock, PhoneCall, Mail, CheckCircle2, Send } from 'lucide-react';

interface ConsultationFormData {
  fullName: string;
  phone: string;
  email: string;
  visitReason: string;
  preferredDate: string;
  notes: string;
}

const INITIAL_FORM: ConsultationFormData = {
  fullName: '',
  phone: '',
  email: '',
  visitReason: 'Preventive Heart Screening',
  preferredDate: '',
  notes: '',
};

export default function LocationAndContact() {
  const [formData, setFormData] = useState<ConsultationFormData>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="location" className="section section-navy">
      <div className="container location-contact-grid">
        <div>
          <span className="section-kicker">
            <MapPin size={15} />
            Hospital Location &amp; Hours
          </span>
          <h2 className="section-title" style={{ color: '#FFFFFF' }}>
            Visit Our Boston Heart Center
          </h2>
          <p className="section-subtitle" style={{ marginBottom: '28px' }}>
            Conveniently located in Back Bay, Boston with valet patient drop-off,
            wheelchair access, and direct Green Line MBTA transit.
          </p>

          <div className="location-card">
            <div className="loc-row">
              <MapPin size={20} className="loc-icon" />
              <div>
                <h4>Beacon Heart &amp; Vascular Institute</h4>
                <p>450 Beacon Street, Suite 300, Boston, MA 02115, USA</p>
              </div>
            </div>

            <div className="loc-row">
              <Clock size={20} className="loc-icon" />
              <div>
                <h4>Outpatient Clinic &amp; Diagnostic Hours</h4>
                <p>Monday – Friday: 8:00 AM – 6:00 PM EST</p>
                <p>Saturday: 9:00 AM – 1:00 PM EST (Echocardiography &amp; Follow-Ups)</p>
                <p style={{ color: '#FDA4AF', marginTop: '4px' }}>
                  24/7 Emergency Cardiac Catheterization Lab Open Daily
                </p>
              </div>
            </div>

            <div className="loc-row">
              <PhoneCall size={20} className="loc-icon" />
              <div>
                <h4>Direct Cardiology Desk</h4>
                <p>Appointments: (617) 555-0192 • Fax: (617) 555-0199</p>
              </div>
            </div>

            <div className="loc-row" style={{ marginBottom: 0 }}>
              <Mail size={20} className="loc-icon" />
              <div>
                <h4>Patient Care Coordinator</h4>
                <p>care@drjohndavecardiology.com</p>
              </div>
            </div>

            <div className="map-embed-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <div className="font-mono" style={{ fontSize: '0.75rem', color: '#94A3B8' }}>
                    GPS COORDINATES: 42.3522° N, 71.0840° W
                  </div>
                  <div style={{ fontSize: '0.92rem', color: '#E2E8F0', marginTop: '4px' }}>
                    On-site Patient Parking Garage • Validated for Clinic Visits
                  </div>
                </div>
                <a
                  href="https://maps.google.com/?q=450+Beacon+Street+Boston+MA+02115"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  style={{ padding: '9px 16px', fontSize: '0.84rem' }}
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        <div id="contact" className="contact-form-card">
          <span className="section-kicker" style={{ marginBottom: '8px' }}>
            Contact Us &amp; Appointments
          </span>
          <h3 style={{ fontSize: '1.75rem', marginBottom: '8px' }}>
            Request a Consultation with Dr. John Dave
          </h3>
          <p style={{ fontSize: '0.94rem', color: 'var(--ink-secondary)', marginBottom: '24px' }}>
            Most major US insurance plans accepted (Medicare, BlueCross BlueShield,
            Aetna, Cigna, UnitedHealthcare). Same-week urgent referrals available.
          </p>

          {submitted ? (
            <div className="form-success">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <CheckCircle2 size={24} color="var(--accent-teal)" />
                <h4 style={{ fontSize: '1.2rem' }}>Consultation Request Received</h4>
              </div>
              <p style={{ fontSize: '0.95rem', marginBottom: '14px' }}>
                Thank you, <strong>{formData.fullName}</strong>. Our cardiology intake
                coordinator at Beacon Heart &amp; Vascular Institute will call you at{' '}
                <strong>{formData.phone}</strong> within 1 business day to confirm your
                appointment for <em>{formData.visitReason}</em>.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setSubmitted(false);
                  setFormData(INITIAL_FORM);
                }}
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="fullName">Patient Full Name *</label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    placeholder="e.g., Robert Miller"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="phone">US Phone Number *</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="(617) 555-0140"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="robert.miller@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="preferredDate">Preferred Date</label>
                  <input
                    id="preferredDate"
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="visitReason">Reason for Consultation</label>
                <select
                  id="visitReason"
                  value={formData.visitReason}
                  onChange={(e) => setFormData({ ...formData, visitReason: e.target.value })}
                >
                  <option>Preventive Heart Screening</option>
                  <option>Coronary Artery Disease / Chest Pain Evaluation</option>
                  <option>Atrial Fibrillation / Arrhythmia</option>
                  <option>High Blood Pressure / Cholesterol Management</option>
                  <option>Heart Valve / TAVR Second Opinion</option>
                  <option>Post-Procedure Follow-Up</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="notes">Symptoms or Referring Physician Notes</label>
                <textarea
                  id="notes"
                  rows={3}
                  placeholder="Briefly share any symptoms, prior tests, or insurance provider..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={17} />
                Request Appointment with Dr. John Dave
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
