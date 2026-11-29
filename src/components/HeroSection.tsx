import { Calendar, ArrowRight, Award } from 'lucide-react';
import { BeatingHeartMonitor } from './HeartAnimations';

export default function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="hero-eyebrow">
            <Award size={15} />
            Board-Certified USA Cardiovascular Specialist
          </div>
          <h1 className="hero-title">
            Precision Cardiac Care for a <span>Stronger</span> Heart.
          </h1>
          <p className="hero-desc">
            Led by <strong>Dr. John Dave, MD, FACC, FSCAI</strong> at Beacon Heart &amp;
            Vascular Institute in Boston, Massachusetts. Comprehensive heart disease
            diagnosis, minimally invasive procedures, and lifelong preventive care.
          </p>

          <div className="hero-cta-row">
            <a href="#contact" className="btn btn-primary">
              <Calendar size={18} />
              Schedule Appointment
            </a>
            <a href="#heart-health" className="btn btn-secondary">
              Explore Heart Health &amp; Care
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>18+ Years</strong>
              <span>Clinical Cardiology Experience</span>
            </div>
            <div className="hero-stat">
              <strong>4,500+</strong>
              <span>Catheter &amp; Valve Procedures</span>
            </div>
            <div className="hero-stat">
              <strong>24 / 7</strong>
              <span>Cardiac Emergency Coverage</span>
            </div>
          </div>
        </div>

        <div>
          <BeatingHeartMonitor />
        </div>
      </div>
    </section>
  );
}
