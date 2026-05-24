"use client";

import { useEffect, useState } from "react";
import { SparklesIcon, AcademicCapIcon, TrophyIcon, MapPinIcon } from "@heroicons/react/24/solid";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCMS } from "@/components/context/cms-context";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";

const SPECIALTIES = [
  "Generative AI Engineer",
  "Natural Language Processing (NLP)",
  "Machine Learning Architect",
  "Data Scientist"
];

export const HeroContent = () => {
  const { cmsData, isLoaded } = useCMS();
  const [specialtyIndex, setSpecialtyIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const profile = cmsData.profile;

  // Typing Effect Logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentSpecialty = SPECIALTIES[specialtyIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(prev => prev.slice(0, -1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentSpecialty.slice(0, typedText.length + 1));
      }, 100);
    }

    if (!isDeleting && typedText === currentSpecialty) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setSpecialtyIndex((prev) => (prev + 1) % SPECIALTIES.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, specialtyIndex]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[500px] text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col lg:flex-row items-center justify-between px-6 md:px-20 mt-32 md:mt-40 w-full z-[20] gap-10"
    >
      {/* Bio Details */}
      <div className="h-full w-full lg:w-3/5 flex flex-col gap-5 justify-center text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[10px] border border-[#7042f88b] opacity-[0.9] flex items-center w-fit"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5 animate-pulse" />
          <h1 className="Welcome-text text-[13px] font-semibold text-purple-200 uppercase tracking-widest">
            {profile.title}
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-4 mt-6 text-4xl md:text-6xl font-extrabold text-white w-full"
        >
          <span>
            Hi, I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]">
              {profile.name}
            </span>
          </span>
          <div className="text-xl md:text-3xl text-gray-300 font-semibold h-[40px] flex items-center">
            <span>Specializing in&nbsp;</span>
            <span className="text-cyan-400 font-bold border-r-2 border-cyan-400 animate-blink pr-1">
              {typedText}
            </span>
          </div>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-base md:text-lg text-gray-400 my-4 max-w-[650px] leading-relaxed"
        >
          {profile.bio}
        </motion.p>

        {/* Dynamic Glassmorphism Stats Cards */}
        <motion.div 
          variants={slideInFromLeft(0.9)} 
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6 w-full max-w-[650px]"
        >
          <div className="flex items-center gap-3 bg-[rgba(15,10,40,0.45)] border border-[rgba(112,66,248,0.25)] rounded-2xl p-4 backdrop-blur-md shadow-inner shadow-purple-500/10 hover:border-purple-500/50 transition duration-300">
            <AcademicCapIcon className="h-8 w-8 text-purple-400 flex-shrink-0" />
            <div>
              <div className="text-xs text-gray-400 uppercase font-medium">B.Tech CGPA</div>
              <div className="text-lg font-bold text-white">{profile.cgpa} / 10</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[rgba(15,10,40,0.45)] border border-[rgba(112,66,248,0.25)] rounded-2xl p-4 backdrop-blur-md shadow-inner shadow-purple-500/10 hover:border-pink-500/50 transition duration-300">
            <TrophyIcon className="h-8 w-8 text-pink-400 flex-shrink-0" />
            <div>
              <div className="text-xs text-gray-400 uppercase font-medium">Certifications</div>
              <div className="text-lg font-bold text-white">{profile.certificationsCount}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[rgba(15,10,40,0.45)] border border-[rgba(112,66,248,0.25)] rounded-2xl p-4 backdrop-blur-md shadow-inner shadow-purple-500/10 hover:border-cyan-400/50 transition duration-300">
            <MapPinIcon className="h-8 w-8 text-cyan-400 flex-shrink-0" />
            <div>
              <div className="text-xs text-gray-400 uppercase font-medium">Location</div>
              <div className="text-sm font-bold text-white truncate max-w-[120px]">{profile.location.split(',')[1] || "India"}</div>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={slideInFromLeft(1.0)} className="flex items-center gap-4">
          <Link
            href="#projects"
            className="py-3 px-6 button-primary text-center text-white cursor-pointer rounded-xl font-medium tracking-wide transition duration-300 hover:shadow-[0_0_20px_rgba(112,66,248,0.6)]"
          >
            Explore Projects
          </Link>
          <Link
            href="#experience"
            className="py-3 px-6 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-center text-gray-200 hover:text-white cursor-pointer rounded-xl font-medium tracking-wide hover:bg-[rgba(255,255,255,0.1)] transition duration-300"
          >
            View Achievements
          </Link>
        </motion.div>
      </div>

      {/* Floating 3D Graphic Layout */}
      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full lg:w-2/5 h-full flex justify-center items-center relative"
      >
        <div className="relative w-[320px] h-[320px] md:w-[480px] md:h-[480px] flex items-center justify-center">
          {/* Pulsing Backglow Rings */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-cyan-500 opacity-20 blur-[80px] rounded-full animate-pulse duration-4000"></div>
          
          <Image
            src="/hero-bg.svg"
            alt="AI Space Graphic"
            height={500}
            width={500}
            draggable={false}
            className="select-none z-10 animate-spin duration-[60000ms]"
          />

          {/* Central Hologram Ring */}
          <div className="absolute w-[200px] h-[200px] border-2 border-dashed border-purple-500/30 rounded-full animate-spin duration-[20000ms] z-0"></div>
          <div className="absolute w-[260px] h-[260px] border border-cyan-400/20 rounded-full animate-reverse-spin duration-[15000ms] z-0"></div>
        </div>
      </motion.div>
    </motion.div>
  );
};
