"use client";

import { motion, Variants } from "framer-motion";
import { useCMS } from "@/components/context/cms-context";
import { AcademicCapIcon, BriefcaseIcon, TrophyIcon, StarIcon } from "@heroicons/react/24/solid";

export const Experience = () => {
  const { cmsData, isLoaded } = useCMS();

  if (!isLoaded) return null;

  const { experiences, certifications } = cmsData;

  // Alternate side alignments for timeline items
  const cardVariantsLeft: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
  };

  const cardVariantsRight: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
  };

  return (
    <section id="experience" className="relative flex flex-col items-center justify-center py-20 px-6 md:px-20 z-[30] overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-500/10 blur-[150px] rounded-full -z-10 pointer-events-none"></div>

      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10 text-center">
        Experience & Achievements
      </h1>
      
      {/* Vertical Timeline Container */}
      <div className="relative w-full max-w-[900px] mt-10">
        {/* Central glowing vertical timeline line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[3px] bg-gradient-to-b from-purple-600 via-pink-500 to-cyan-400 shadow-[0_0_15px_rgba(168,85,247,0.5)]"></div>

        {/* Timeline Items */}
        <div className="flex flex-col gap-12 relative">
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            const Icon = idx === 0 ? TrophyIcon : idx === 1 ? StarIcon : BriefcaseIcon;

            return (
              <div key={exp.title + idx} className="flex flex-col md:flex-row w-full justify-between items-center relative">
                {/* Timeline node in center */}
                <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#030014] border-2 border-purple-500 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(168,85,247,0.8)]">
                  <Icon className="h-5 w-5 text-purple-400" />
                </div>

                {/* Left Card Placeholder / Real Card */}
                <div className={`w-full md:w-[42%] flex ${isEven ? "justify-end" : "justify-start md:order-last"}`}>
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={isEven ? cardVariantsLeft : cardVariantsRight}
                    className="w-full bg-[rgba(15,10,40,0.55)] border border-[rgba(112,66,248,0.25)] p-6 rounded-2xl backdrop-blur-md hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(118,75,255,0.2)] transition duration-300 shadow-xl"
                  >
                    <span className="text-cyan-400 font-bold text-xs uppercase tracking-wider">{exp.date}</span>
                    <h3 className="text-xl font-bold text-white mt-1">{exp.title}</h3>
                    <h4 className="text-sm font-semibold text-purple-300 mt-0.5">{exp.organization}</h4>
                    
                    <ul className="list-disc pl-5 mt-4 text-sm text-gray-300 space-y-2">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Blank side spacer for MD layout */}
                <div className="hidden md:block w-[42%]"></div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Certifications Subsection */}
      <div className="w-full max-w-[1100px] mt-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10 tracking-wide">
          Certifications & Accreditations
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.name + idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-[rgba(10,5,30,0.45)] border border-cyan-500/20 hover:border-cyan-400/50 p-5 rounded-2xl backdrop-blur-md transition-all duration-300 shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center mb-4">
                  <AcademicCapIcon className="h-6 w-6 text-cyan-400" />
                </div>
                <h4 className="font-bold text-white text-base leading-snug line-clamp-2">{cert.name}</h4>
                <p className="text-xs text-purple-300 mt-2 font-medium">{cert.issuer}</p>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-gray-400 border-t border-[rgba(255,255,255,0.05)] pt-3">
                <span>Accredited</span>
                <span className="font-bold text-cyan-400">{cert.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
