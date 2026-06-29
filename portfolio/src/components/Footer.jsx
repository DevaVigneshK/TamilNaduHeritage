import { FaHeart, FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[#050811] py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo / Developer Identity */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="text-lg font-bold bg-gradient-to-r from-accentIndigo via-accentPurple to-accentCyan bg-clip-text text-transparent">
            Devavignesh K
          </span>
          <span className="text-xs text-gray-500 font-mono">
            B.Tech Information Technology & MERN Developer
          </span>
        </div>

        {/* Heart icon credits */}
        <div className="text-sm text-gray-400 flex items-center gap-1.5 order-last md:order-none">
          <span>Made with</span>
          <FaHeart className="text-red-500 animate-pulse text-xs" />
          <span>using React & Tailwind</span>
        </div>

        {/* Social connections */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/DevaVigneshK"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
            title="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/devavignesh-k-52b217277/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
            title="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://leetcode.com/u/DEVA_VIGNESH_K/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
            title="LeetCode"
          >
            <FaCode />
          </a>
        </div>

      </div>

      {/* copyright */}
      <div className="text-center mt-8 text-[11px] text-gray-600 font-mono">
        &copy; {currentYear} Devavignesh K. All rights reserved.
      </div>
    </footer>
  );
}
