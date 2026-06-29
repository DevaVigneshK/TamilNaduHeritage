import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa';

export default function Internship() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#080c16]">
      {/* Background neon dots */}
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-accentIndigo/5 rounded-full blur-[100px]" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold tracking-tight"
          >
            Work{' '}
            <span className="bg-gradient-to-r from-accentIndigo to-accentPurple bg-clip-text text-transparent">
              Experience
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-accentIndigo mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Timeline container */}
        <div className="relative border-l-2 border-dashed border-white/10 ml-4 md:ml-32 pl-8 pb-4">
          
          {/* Card Indicator dot */}
          <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-[#080c16] border-2 border-accentIndigo flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-accentCyan animate-ping" />
          </div>

          {/* Experience Item */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-6 md:p-8 relative group hover:border-accentIndigo/30 transition-all duration-300 shadow-xl"
          >
            {/* Left side floating dates for desktop */}
            <div className="hidden md:block absolute -left-40 top-8 text-right w-32">
              <span className="text-sm font-semibold text-accentCyan flex items-center justify-end gap-2">
                <FaCalendarAlt /> Dec 2025
              </span>
              <span className="text-xs text-gray-500 font-mono block mt-1">Internship</span>
            </div>

            {/* Mobile Title Details */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white group-hover:text-accentIndigo transition-colors duration-300 flex items-center gap-2">
                  <FaBriefcase className="text-accentIndigo text-lg md:text-xl" />
                  Frontend Developer Intern
                </h3>
                <h4 className="text-base font-semibold text-gray-300 mt-1">
                  YoungRbots
                </h4>
              </div>
              <span className="md:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-accentCyan bg-accentCyan/5 border border-accentCyan/20 px-2.5 py-1 rounded-full self-start">
                <FaCalendarAlt /> December 2025
              </span>
            </div>

            {/* Job Description Points */}
            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-4">
              During my winter internship tenure at YoungRbots, I worked closely with engineering and UI/UX design teams to implement modular, component-driven responsive structures.
            </p>

            <ul className="flex flex-col gap-2.5 text-gray-400 text-sm md:text-base">
              <li className="flex items-start gap-2">
                <span className="text-accentCyan font-bold mt-1">▹</span>
                <span>Designed highly responsive and scalable React interfaces focusing on modern UI/UX and seamless responsive viewing.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accentCyan font-bold mt-1">▹</span>
                <span>Structured reusable, modular UI buttons, form sections, and data dashboards utilizing styled component architectures.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accentCyan font-bold mt-1">▹</span>
                <span>Collaborated with Git and GitHub version controls to review codebase updates and debug frontend layout constraints.</span>
              </li>
            </ul>

            {/* Core Tech badging */}
            <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/5">
              {['React JS', 'CSS3', 'Tailwind CSS', 'Figma', 'Git & GitHub'].map((item) => (
                <span key={item} className="text-xs font-semibold px-2 py-0.5 bg-accentIndigo/10 text-accentIndigo border border-accentIndigo/20 rounded-md">
                  {item}
                </span>
              ))}
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
