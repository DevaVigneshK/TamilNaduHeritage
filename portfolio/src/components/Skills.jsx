import { motion } from 'framer-motion';
import { 
  FaJava, FaReact, FaHtml5, FaCss3Alt, FaJs, 
  FaNodeJs, FaGitAlt, FaFigma, FaDatabase, FaPaintBrush, FaServer 
} from 'react-icons/fa';
import { SiMongodb, SiMysql, SiExpress } from 'react-icons/si';

const skillsData = [
  {
    category: 'Programming Languages',
    color: 'from-blue-500 to-indigo-500',
    skills: [
      { name: 'Java', level: 85, icon: <FaJava className="text-[#f89820]" /> }
    ]
  },
  {
    category: 'Frontend Development',
    color: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'React JS', level: 90, icon: <FaReact className="text-[#61dbfb] animate-spin-slow" /> },
      { name: 'JavaScript', level: 88, icon: <FaJs className="text-[#f7df1e]" /> },
      { name: 'HTML5', level: 95, icon: <FaHtml5 className="text-[#e34f26]" /> },
      { name: 'CSS3', level: 85, icon: <FaCss3Alt className="text-[#1572b6]" /> }
    ]
  },
  {
    category: 'Backend Development',
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'Node.js', level: 85, icon: <FaNodeJs className="text-[#3c873a]" /> },
      { name: 'Express.js', level: 80, icon: <SiExpress className="text-gray-300" /> }
    ]
  },
  {
    category: 'Database Management',
    color: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'MongoDB', level: 85, icon: <SiMongodb className="text-[#4db33d]" /> },
      { name: 'MySQL', level: 78, icon: <SiMysql className="text-[#00758f]" /> }
    ]
  },
  {
    category: 'Design & Version Control',
    color: 'from-orange-500 to-red-500',
    skills: [
      { name: 'Git & GitHub', level: 85, icon: <FaGitAlt className="text-[#f05032]" /> },
      { name: 'Figma', level: 75, icon: <FaFigma className="text-[#f24e1e]" /> },
      { name: 'Canva', level: 80, icon: <FaPaintBrush className="text-[#00c4cc]" /> }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#080c16]">
      {/* Glow backgrounds */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-accentPurple/5 rounded-full blur-[100px]" />
      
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
            Technical{' '}
            <span className="bg-gradient-to-r from-accentPurple to-accentCyan bg-clip-text text-transparent">
              Skills
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-accentPurple mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((cat, catIdx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-3 h-6 rounded-md bg-gradient-to-b ${cat.color}`} />
                  <h3 className="text-lg font-bold text-white tracking-wide">{cat.category}</h3>
                </div>

                {/* Skills progress list */}
                <div className="flex flex-col gap-5">
                  {cat.skills.map((skill, skillIdx) => (
                    <div key={skill.name} className="flex flex-col gap-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="flex items-center gap-2 text-gray-300 font-medium">
                          <span className="text-lg">{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className="text-gray-400 font-mono font-semibold">{skill.level}%</span>
                      </div>
                      
                      {/* Progress bar background */}
                      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                        {/* Animated fill */}
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + skillIdx * 0.1, ease: 'easeOut' }}
                          className={`h-full bg-gradient-to-r ${cat.color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
