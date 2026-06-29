import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaCode, FaDownload } from 'react-icons/fa';

export default function Hero() {
  const words = ['MERN Stack Developer', 'B.Tech IT Student', 'Problem Solver'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer;
    const handleTyping = () => {
      const fullText = words[currentWordIndex];
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  const handleDownloadResume = () => {
    const resumeUrl = '/Devavignesh_K_resume%20(2).pdf';
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'Devavignesh_K_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-grid-pattern"
    >
      {/* Background gradients for aesthetics */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accentIndigo/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accentCyan/10 rounded-full blur-[100px]" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 flex flex-col items-center">
        {/* Subtitle Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accentPurple/30 bg-accentPurple/5 text-accentPurple text-xs font-semibold uppercase tracking-wider mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-accentPurple animate-pulse" />
          Welcome to my portfolio
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4"
        >
          Hi, I am{' '}
          <span className="bg-gradient-to-r from-accentIndigo via-accentPurple to-accentCyan bg-clip-text text-transparent">
            Devavignesh K
          </span>
        </motion.h1>

        {/* Typing Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-3xl font-medium text-gray-300 min-h-[40px] mb-6 flex items-center justify-center"
        >
          <span>I am a&nbsp;</span>
          <span className="text-accentCyan font-semibold border-r-2 border-accentCyan pr-1 animate-pulse">
            {currentText}
          </span>
        </motion.div>

        {/* Intro sentence */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-gray-400 text-base md:text-lg max-w-2xl mb-10 leading-relaxed"
        >
          Passionate MERN Stack Developer focused on building scalable web applications, creating IoT monitoring dashboards, and learning modern technologies.
        </motion.p>

        {/* Buttons CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <a
            href="#projects"
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-accentIndigo to-accentPurple text-white font-medium shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] hover:scale-[1.03] transition-all duration-300"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 text-gray-200 font-medium hover:bg-white/10 hover:text-white hover:scale-[1.03] transition-all duration-300"
          >
            Contact Me
          </a>
          <a
            href="/Devavignesh_K_resume%20(2).pdf"
            download="Devavignesh_K_Resume.pdf"
            onClick={handleDownloadResume}
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-accentCyan/30 bg-accentCyan/5 text-accentCyan font-medium hover:bg-accentCyan hover:text-[#080c16] hover:scale-[1.03] transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
          >
            <FaDownload /> Download Resume
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center gap-6"
        >
          <a
            href="https://github.com/DevaVigneshK"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-gray-400 hover:text-white hover:scale-125 transition-all duration-350"
            title="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/devavignesh-k-52b217277/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-gray-400 hover:text-white hover:scale-125 transition-all duration-350"
            title="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://leetcode.com/u/DEVA_VIGNESH_K/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-gray-400 hover:text-white hover:scale-125 transition-all duration-350"
            title="LeetCode"
          >
            <FaCode />
          </a>
        </motion.div>
      </div>

      {/* Floating Scroll Guide */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-gray-500 tracking-widest uppercase">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-5 h-8 border-2 border-gray-600 rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-2 bg-accentCyan rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
