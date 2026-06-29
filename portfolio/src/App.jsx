import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Internship from './components/Internship';
import Certifications from './components/Certifications';
import Volunteering from './components/Volunteering';
import SoftSkills from './components/SoftSkills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticlesBackground from './components/ParticlesBackground';

export default function App() {
  return (
    <div className="relative min-h-screen bg-darkBg text-gray-100 overflow-hidden font-sans">
      {/* Dynamic Particle constallation background */}
      <ParticlesBackground />
      
      {/* Navigation bar */}
      <Navbar />

      {/* Main content flow */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Internship />
        <Certifications />
        <Volunteering />
        <SoftSkills />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
