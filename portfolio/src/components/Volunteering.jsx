import { motion } from 'framer-motion';
import { FaUsers, FaMapMarkerAlt, FaGlobe } from 'react-icons/fa';

export default function Volunteering() {
  return (
    <section id="volunteering" className="py-20 relative overflow-hidden bg-[#080c16]">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-accentPurple/5 rounded-full blur-[100px]" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold tracking-tight"
          >
            Volunteering &{' '}
            <span className="bg-gradient-to-r from-accentPurple to-accentCyan bg-clip-text text-transparent">
              Community
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-accentPurple mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Volunteering Card Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-6 md:p-8 max-w-3xl mx-auto border border-white/10 relative group hover:border-accentPurple/40 transition-all duration-300"
        >
          {/* Subtle Glowing Aura */}
          <div className="absolute inset-0 bg-gradient-to-r from-accentPurple/5 to-accentCyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />

          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Left side: Icon badge */}
            <div className="p-4 rounded-2xl bg-accentPurple/10 text-accentPurple border border-accentPurple/20 text-3xl group-hover:scale-115 transition-transform duration-300">
              <FaUsers />
            </div>

            {/* Right side: details */}
            <div className="flex-1">
              <span className="text-xs font-bold font-mono text-accentCyan uppercase tracking-widest">
                National Service Scheme (NSS)
              </span>
              <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-accentPurple transition-colors duration-300">
                Active NSS Volunteer
              </h3>
              <p className="text-gray-500 font-mono text-xs mt-1">Since 2023 — Present</p>

              <p className="text-gray-400 mt-4 leading-relaxed text-sm md:text-base">
                Engaged in numerous community development initiatives, disaster relief assistance, blood donation camps, and social awareness drives across rural areas. Developed strong communication and leadership qualities.
              </p>

              {/* Special highlight box for National Integration Camp */}
              <div className="mt-6 p-4 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
                    🌟 Selected for National Integration Camp (NIC 2025)
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                    <FaMapMarkerAlt /> Hyderabad, India
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 bg-accentCyan/10 text-accentCyan border border-accentCyan/20 rounded-md">
                  <FaGlobe /> Inter-state Delegate
                </span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
