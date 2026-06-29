import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const navItems = [
  { name: 'Home', id: '#home' },
  { name: 'About', id: '#about' },
  { name: 'Skills', id: '#skills' },
  { name: 'Projects', id: '#projects' },
  { name: 'Experience', id: '#experience' },
  { name: 'Certifications', id: '#certifications' },
  { name: 'Contact', id: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      // Background styling toggle
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Active section calculation
      const scrollPosition = window.scrollY + 100;
      for (const item of navItems) {
        const el = document.querySelector(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e, id) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsOpen(false);
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#080c16]/80 backdrop-blur-lg border-b border-white/10 shadow-lg py-4' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => handleClick(e, '#home')}
            className="text-2xl font-bold tracking-wider font-sans bg-gradient-to-r from-accentIndigo via-accentPurple to-accentCyan bg-clip-text text-transparent cursor-pointer flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <span>⚡ Devavignesh K</span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.id}
                onClick={(e) => handleClick(e, item.id)}
                className={`relative text-sm font-medium tracking-wide transition-colors duration-300 hover:text-white ${
                  activeSection === item.id ? 'text-white font-semibold' : 'text-gray-400'
                }`}
              >
                {item.name}
                {activeSection === item.id && (
                  <motion.div 
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-accentIndigo to-accentCyan"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Social Links & CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="https://github.com/DevaVigneshK" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white text-xl transition-colors"
            >
              <FaGithub />
            </a>
            <a 
              href="https://www.linkedin.com/in/devavignesh-k-52b217277/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white text-xl transition-colors"
            >
              <FaLinkedin />
            </a>
            <a
              href="#contact"
              onClick={(e) => handleClick(e, '#contact')}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg border border-accentIndigo/50 bg-accentIndigo/10 text-white hover:bg-accentIndigo hover:border-accentIndigo transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.2)] hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-white text-2xl focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[70px] left-0 w-full h-[calc(100vh-70px)] z-40 bg-[#080c16]/95 backdrop-blur-xl flex flex-col justify-center items-center gap-8 md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.id}
                onClick={(e) => handleClick(e, item.id)}
                className={`text-2xl font-semibold tracking-wide transition-colors ${
                  activeSection === item.id ? 'text-accentCyan' : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.name}
              </a>
            ))}
            <div className="flex gap-6 mt-4 text-3xl">
              <a 
                href="https://github.com/DevaVigneshK" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FaGithub />
              </a>
              <a 
                href="https://www.linkedin.com/in/devavignesh-k-52b217277/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FaLinkedin />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
