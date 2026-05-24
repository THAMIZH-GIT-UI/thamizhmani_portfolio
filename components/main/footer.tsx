"use client";

import Link from "next/link";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";
import { EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/solid";
import { useCMS } from "@/components/context/cms-context";

export const Footer = () => {
  const { cmsData, isLoaded } = useCMS();
  const profile = cmsData.profile;

  return (
    <footer className="w-full bg-[rgba(3,0,20,0.75)] backdrop-blur-md border-t border-[rgba(112,66,248,0.2)] text-gray-300 py-12 px-6 md:px-20 mt-10">
      <div className="max-w-[1100px] mx-auto flex flex-col gap-10">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">

          {/* Branding */}
          <div className="flex flex-col gap-4 max-w-[350px]">
            <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">
              {isLoaded ? profile.name : "Thamizh mani T"}
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              {isLoaded ? profile.title : "Junior Data Science / AI Engineer"}
            </p>
            <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
              {isLoaded ? profile.bio.slice(0, 160) + "..." : "Aspiring Data Scientist and AI Engineer..."}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-2">Quick Links</h3>
            {[
              { label: "About Me", href: "#about-me" },
              { label: "Skills", href: "#skills" },
              { label: "Experience", href: "#experience" },
              { label: "Projects", href: "#projects" },
              { label: "Admin Portal", href: "/cms" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm text-gray-400 hover:text-purple-400 transition duration-200"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-2">Get In Touch</h3>
            <Link
              href={`mailto:${isLoaded ? profile.email : "thamizh02042005@gmail.com"}`}
              className="flex items-center gap-3 text-sm text-gray-400 hover:text-cyan-400 transition duration-200"
            >
              <EnvelopeIcon className="h-4 w-4 text-cyan-400" />
              {isLoaded ? profile.email : "thamizh02042005@gmail.com"}
            </Link>
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <PhoneIcon className="h-4 w-4 text-purple-400" />
              {isLoaded ? profile.phone : "+91 63836 18570"}
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-5 mt-3">
              <Link
                href={isLoaded ? profile.linkedin : "https://www.linkedin.com/in/thamizhmani02"}
                target="_blank"
                rel="noreferrer noopener"
                title="LinkedIn"
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition duration-200"
              >
                <RxLinkedinLogo className="h-6 w-6" />
                LinkedIn
              </Link>
              <Link
                href={isLoaded ? profile.github : "https://github.com/THAMIZH-GIT-UI"}
                target="_blank"
                rel="noreferrer noopener"
                title="GitHub"
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-purple-400 transition duration-200"
              >
                <RxGithubLogo className="h-6 w-6" />
                GitHub
              </Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <span>
            &copy; {new Date().getFullYear()} {isLoaded ? profile.name : "Thamizh mani T"}. All rights reserved.
          </span>
          <span className="text-purple-400/60 font-medium">
            Built with Next.js · Three.js · Framer Motion · Local CMS
          </span>
        </div>

      </div>
    </footer>
  );
};
