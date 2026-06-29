import { motion } from 'framer-motion';
import { FaUsers, FaRegClipboard, FaTrophy } from 'react-icons/fa';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#080c16]">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold tracking-tight"
          >
            About{' '}
            <span className="bg-gradient-to-r from-accentIndigo to-accentCyan bg-clip-text text-transparent">
              Me
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-accentIndigo mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image/SVG illustration */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-72 h-72 md:w-80 md:h-80">
              {/* Glowing background shapes */}
              <div className="absolute inset-0 bg-gradient-to-r from-accentIndigo via-accentPurple to-accentCyan rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
              
              {/* Main Avatar Container */}
              <div className="w-full h-full rounded-3xl overflow-hidden border border-white/10 bg-darkCard/80 backdrop-blur-md flex items-center justify-center p-6 shadow-2xl relative z-10 transition-transform duration-300 group-hover:scale-[1.02]">
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full text-indigo-400"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Laptop base */}
                  <rect x="30" y="130" width="140" height="8" rx="4" fill="#475569" />
                  <rect x="40" y="50" width="120" height="80" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
                  
                  {/* Screen Content */}
                  <rect x="48" y="58" width="104" height="64" rx="2" fill="#0f172a" />
                  
                  {/* Coder Avatar inside screen */}
                  <circle cx="100" cy="100" r="22" fill="#312e81" stroke="#4f46e5" strokeWidth="2" />
                  <path d="M72 122C72 110 82 108 100 108C118 108 128 110 128 122" fill="#312e81" stroke="#4f46e5" strokeWidth="2" />
                  
                  {/* Code brackets styling */}
                  <text x="54" y="80" fill="#a855f7" fontSize="12" fontWeight="bold" fontFamily="monospace">&lt;/&gt;</text>
                  <text x="124" y="80" fill="#06b6d4" fontSize="12" fontWeight="bold" fontFamily="monospace">{`{}`}</text>
                  
                  {/* Grid / Circuit lines background */}
                  <path d="M10 30 L50 30" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="2" />
                  <path d="M10 30 L10 70" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="2" />
                  <circle cx="50" cy="30" r="3" fill="#6366f1" />
                  
                  <path d="M190 170 L150 170" stroke="rgba(6, 182, 212, 0.2)" strokeWidth="2" />
                  <path d="M190 170 L190 130" stroke="rgba(6, 182, 212, 0.2)" strokeWidth="2" />
                  <circle cx="150" cy="170" r="3" fill="#06b6d4" />
                </svg>
                
                {/* Floating tags */}
                <div className="absolute top-4 right-4 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-[10px] px-2 py-0.5 rounded-full font-mono">
                  React.js
                </div>
                <div className="absolute bottom-4 left-4 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] px-2 py-0.5 rounded-full font-mono">
                  Node.js
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold text-white">
              B.Tech IT Student at{' '}
              <span className="text-accentCyan font-semibold">National Engineering College</span>
            </h3>
            
            <p className="text-gray-400 leading-relaxed text-base md:text-lg">
              I am a motivated learner and aspiring full-stack web developer. I love taking on challenging projects and turning complex problems into elegant, user-friendly digital solutions. With a solid foundation in modern JavaScript frameworks, I build responsive user interfaces and robust server endpoints.
            </p>

            <p className="text-gray-400 leading-relaxed text-base md:text-lg">
              My interest extends to IoT technologies, where I connect hardware sensors to web-based visual dashboards to monitor environmental metrics in real-time. I pride myself on being highly adaptable and bringing strong collaboration skills to development teams.
            </p>

            <p className="text-gray-400 leading-relaxed text-base md:text-lg">
              Outside of academics, I serve as the UBA and EPHS secretary and represent my department as the sports captain. I enjoy leading teams, organizing events, and bringing energy to both technical and extracurricular initiatives.
            </p>

            {/* Badges/Statistics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
              {/* CGPA Badge */}
              <div className="glass-card p-4 rounded-xl text-center">
                <span className="block text-3xl font-extrabold bg-gradient-to-r from-accentIndigo to-accentPurple bg-clip-text text-transparent">
                  8.03
                </span>
                <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                  CGPA
                </span>
              </div>

              {/* Projects count */}
              <div className="glass-card p-4 rounded-xl text-center">
                <span className="block text-3xl font-extrabold bg-gradient-to-r from-accentPurple to-accentCyan bg-clip-text text-transparent">
                  2+ Major
                </span>
                <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                  Projects Built
                </span>
              </div>

              {/* Focus area */}
              <div className="glass-card p-4 rounded-xl text-center col-span-2 sm:col-span-1">
                <span className="block text-xl font-extrabold text-accentCyan pt-2">
                  Full-Stack
                </span>
                <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider block mt-1">
                  Primary Interest
                </span>
              </div>
            </div>

            {/* Leadership Roles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-6">
              <div className="glass-card p-5 rounded-3xl border border-white/10 bg-white/5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-accentIndigo/10 text-accentIndigo mb-4">
                  <FaUsers className="text-xl" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">UBA Secretary</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Coordinating student activities and managing communication for the university body association.
                </p>
              </div>

              <div className="glass-card p-5 rounded-3xl border border-white/10 bg-white/5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-accentPurple/10 text-accentPurple mb-4">
                  <FaRegClipboard className="text-xl" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">EPHS Secretary</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Supporting event planning and helping run health and sports programs with discipline and teamwork.
                </p>
              </div>

              <div className="glass-card p-5 rounded-3xl border border-white/10 bg-white/5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-accentCyan/10 text-accentCyan mb-4">
                  <FaTrophy className="text-xl" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Department Sports Captain</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Leading the department’s sports teams, motivating peers, and organizing training sessions.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
