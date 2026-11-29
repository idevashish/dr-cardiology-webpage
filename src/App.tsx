import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutDoctor from './components/AboutDoctor';
import HeartHealthSection from './components/HeartHealthSection';
import HospitalAndStaff from './components/HospitalAndStaff';
import LocationAndContact from './components/LocationAndContact';

export default function App() {
  return (
    <div>
      <Navbar />
      <main>
        <HeroSection />
        <AboutDoctor />
        <HeartHealthSection />
        <HospitalAndStaff />
        <LocationAndContact />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>Dr. John Dave, MD, FACC, FSCAI</strong> • Beacon Heart &amp; Vascular Institute (Boston, MA, USA)
          </div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About Dr. Dave</a>
            <a href="#heart-health">Heart Health</a>
            <a href="#instructions">Care Instructions</a>
            <a href="#hospital">Hospital &amp; Staff</a>
            <a href="#location">Location</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
