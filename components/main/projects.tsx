"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowTopRightOnSquareIcon, CodeBracketIcon } from "@heroicons/react/24/solid";
import { useCMS } from "@/components/context/cms-context";

export const Projects = () => {
  const { cmsData, isLoaded } = useCMS();

  if (!isLoaded) return null;

  const { projects } = cmsData;

  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-20 px-6 md:px-20 relative"
    >
      {/* Background glow */}
      <div className="absolute top-[10%] right-[10%] w-[350px] h-[350px] bg-cyan-500/8 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10 text-center">
        My Projects
      </h1>

      <div className="w-full max-w-[1100px] grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title + idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15, duration: 0.6 }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="group relative overflow-hidden rounded-2xl border border-[rgba(112,66,248,0.2)] bg-[rgba(10,5,30,0.55)] backdrop-blur-md shadow-xl hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(112,66,248,0.15)] transition-all duration-300 flex flex-col"
          >
            {/* Top gradient line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Image placeholder with gradient overlay */}
            <div className="relative w-full h-48 bg-gradient-to-br from-purple-900/40 to-cyan-900/30 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_rgba(112,66,248,0.4),_transparent_70%)]"></div>
              <CodeBracketIcon className="h-16 w-16 text-purple-400/50 group-hover:text-purple-400/80 transition duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,5,30,0.9)] via-transparent to-transparent"></div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-3 p-6 flex-1">
              <h2 className="text-xl font-bold text-white group-hover:text-purple-300 transition duration-200">
                {project.title}
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed flex-1 line-clamp-4">
                {project.description}
              </p>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[rgba(255,255,255,0.05)]">
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2 py-2 px-4 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] hover:bg-purple-500/20 hover:border-purple-500/50 text-gray-300 hover:text-white text-xs font-semibold transition duration-200"
                >
                  <CodeBracketIcon className="h-4 w-4" />
                  View Code
                </Link>
                {project.live && project.live !== "#" && (
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-2 py-2 px-4 rounded-xl bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/30 hover:border-purple-500/80 text-purple-300 hover:text-white text-xs font-semibold transition duration-200"
                  >
                    <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                    Live Demo
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
