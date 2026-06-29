import { motion } from 'framer-motion';
import { FaAward, FaCertificate } from 'react-icons/fa';

const certsData = [
  {
    title: 'React JS Certificate',
    issuer: 'Unstop',
    color: 'from-cyan-500 to-indigo-500',
    type: 'Frontend'
  },
  {
    title: 'MySQL for Industries',
    issuer: 'Oracle Academy',
    color: 'from-orange-500 to-red-500',
    type: 'Database'
  },
  {
    title: 'Java for Developers',
    issuer: 'Scaler Academy',
    color: 'from-blue-500 to-indigo-500',
    type: 'Programming'
  },
  {
    title: 'Express JS Certificate',
    issuer: 'Unstop',
    color: 'from-purple-500 to-pink-500',
    type: 'Backend'
  },
  {
    title: 'MongoDB Certificate',
    issuer: 'Unstop',
    color: 'from-emerald-500 to-teal-500',
    type: 'Database'
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-[#080c16]">
      {/* Background neon elements */}
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-accentCyan/5 rounded-full blur-[100px]" />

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
            Professional{' '}
            <span className="bg-gradient-to-r from-accentCyan to-accentIndigo bg-clip-text text-transparent">
              Certifications
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-accentCyan mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certsData.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-xl overflow-hidden relative border border-white/10 group flex flex-col justify-between shadow-lg"
            >
              {/* Top border colored gradient */}
              <div className={`h-[4px] w-full bg-gradient-to-r ${cert.color}`} />
              
              <div className="p-6 flex items-start gap-4">
                {/* Badge Icon */}
                <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-accentCyan group-hover:bg-gradient-to-r group-hover:from-accentIndigo group-hover:to-accentCyan group-hover:text-white transition-all duration-300">
                  <FaCertificate className="text-xl" />
                </div>
                
                <div>
                  <span className="text-[10px] font-bold font-mono tracking-widest uppercase text-gray-500">
                    {cert.type}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1 group-hover:text-accentCyan transition-colors duration-300">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-400 mt-2 font-medium flex items-center gap-1.5">
                    <FaAward className="text-accentPurple" /> {cert.issuer}
                  </p>
                </div>
              </div>

              {/* Decorative background number */}
              <span className="absolute right-4 bottom-2 text-7xl font-bold font-mono text-white/[0.02] select-none pointer-events-none group-hover:text-white/[0.04] transition-colors">
                0{index + 1}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
