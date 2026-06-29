import { motion } from 'framer-motion';
import { FaBrain, FaHandshake, FaSyncAlt, FaGraduationCap } from 'react-icons/fa';

const softSkillsData = [
  {
    title: 'Problem Solving',
    description: 'Deconstructing complex engineering problems, debugging server issues, and writing clean, optimized algorithms.',
    icon: <FaBrain />,
    color: 'from-accentCyan to-blue-500'
  },
  {
    title: 'Team Collaboration',
    description: 'Working alongside product managers, designers, and developer peers with clear, transparent communication.',
    icon: <FaHandshake />,
    color: 'from-accentIndigo to-accentPurple'
  },
  {
    title: 'Adaptability',
    description: 'Rapidly grasping new programming paradigms, system requirements, and evolving project specifications.',
    icon: <FaSyncAlt />,
    color: 'from-accentPurple to-pink-500'
  },
  {
    title: 'Continuous Learning',
    description: 'Consistently learning modern web architectures, reviewing updates, and improving coding standards.',
    icon: <FaGraduationCap />,
    color: 'from-emerald-500 to-teal-500'
  }
];

export default function SoftSkills() {
  return (
    <section id="soft-skills" className="py-20 relative overflow-hidden bg-[#080c16]">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold tracking-tight"
          >
            Core{' '}
            <span className="bg-gradient-to-r from-accentCyan to-accentPurple bg-clip-text text-transparent">
              Soft Skills
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-accentCyan mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Soft Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {softSkillsData.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card rounded-2xl p-6 border border-white/10 relative group hover:border-white/20 transition-all duration-300 shadow-md"
            >
              <div className="flex gap-4 items-start">
                {/* Icon bubble */}
                <div className={`p-3.5 rounded-xl bg-gradient-to-r ${skill.color} text-white text-xl group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {skill.icon}
                </div>
                
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-accentCyan transition-colors duration-300">
                    {skill.title}
                  </h3>
                  <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
