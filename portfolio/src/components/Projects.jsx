import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFolderOpen } from 'react-icons/fa';

const projectsData = [
  {
    id: 1,
    title: 'NSS Activity Management Portal',
    description: 'A comprehensive, role-based MERN stack web application built to streamline National Service Scheme administrative workflows. Features secure JWT authentication, dynamic event scheduling, real-time attendance trackers, custom volunteer databases, and an analytical dashboard for visual stats.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Chart.js'],
    categories: ['mern'],
    github: 'https://github.com/DevaVigneshK',
    demo: '#contact'
  },
  {
    id: 2,
    title: 'Electricity Usage Monitoring Smart Plug',
    description: 'An innovative IoT application designed to measure and analyze appliance power consumption. Integrates hardware sensor measurements (current, voltage, power) with a cloud database, serving a real-time web portal with data visualizations, usage stats, and load-limit alerts.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'IoT Sensors', 'ESP8266'],
    categories: ['mern', 'iot'],
    github: 'https://github.com/DevaVigneshK',
    demo: '#contact'
  }
];

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = projectsData.filter(project => {
    if (filter === 'all') return true;
    return project.categories.includes(filter);
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#080c16]">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-accentCyan/5 rounded-full blur-[150px] -translate-y-1/2" />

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
            Featured{' '}
            <span className="bg-gradient-to-r from-accentIndigo via-accentPurple to-accentCyan bg-clip-text text-transparent">
              Projects
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-accentCyan mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          {['all', 'mern', 'iot'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold capitalize transition-all duration-350 ${
                filter === category
                  ? 'bg-gradient-to-r from-accentIndigo to-accentCyan text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                  : 'bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {category === 'mern' ? 'MERN Stack' : category === 'iot' ? 'IoT / Hardware' : 'All Projects'}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between relative group overflow-hidden border border-white/10 hover:border-accentCyan/30 transition-all duration-300 shadow-xl"
              >
                {/* Glowing edge highlight on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-accentIndigo/10 via-transparent to-accentCyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  {/* Folder Icon / Decorator */}
                  <div className="flex justify-between items-center mb-6">
                    <FaFolderOpen className="text-3xl text-accentCyan group-hover:scale-110 transition-transform duration-300" />
                    <div className="flex gap-4 text-xl">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white hover:scale-110 transition-all"
                        title="GitHub Codebase"
                      >
                        <FaGithub />
                      </a>
                      <a
                        href={project.demo}
                        className="text-gray-400 hover:text-white hover:scale-110 transition-all"
                        title="Live Demo"
                      >
                        <FaExternalLinkAlt />
                      </a>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-accentCyan transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed text-sm md:text-base mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-semibold font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-accentPurple"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
