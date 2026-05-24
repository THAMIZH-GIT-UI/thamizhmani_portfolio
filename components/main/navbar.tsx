'use client';
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { NAV_LINKS, SOCIALS } from "@/constants";
import { useCMS } from "@/components/context/cms-context";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cmsData, isLoaded } = useCMS();
  const profile = cmsData.profile;
  const router = useRouter();

  const handleSecretDoubleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const password = window.prompt("Enter Admin Access Password:");
    if (password === "admin123") {
      sessionStorage.setItem("cms_authenticated", "true");
      router.push("/cms");
    } else if (password !== null) {
      alert("Incorrect password!");
    }
  };

  return (
    <div className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001427] backdrop-blur-md z-50 px-4 md:px-10">
      <div className="w-full h-full flex items-center justify-between m-auto px-[10px]">
        {/* Logo + Name (Secret Portal Easter Egg: Double-click to unlock Admin CMS!) */}
        <Link 
          href="#about-me" 
          className="flex items-center gap-3 select-none"
          onDoubleClick={handleSecretDoubleClick}
        >
          <Image
            src="/logo.png"
            alt="Logo"
            width={50}
            height={50}
            draggable={false}
            className="cursor-pointer rounded-full border border-purple-500/30"
          />
          <div className="hidden md:flex font-bold text-gray-200 text-sm tracking-wide">
            {isLoaded ? profile.name : "Thamizh mani T"}
          </div>
        </Link>

        {/* Web Navbar */}
        <div className="hidden md:flex w-auto h-full flex-row items-center justify-between gap-4">
          <div className="flex items-center justify-between gap-6 h-auto border border-[rgba(112,66,248,0.38)] bg-[rgba(3,0,20,0.37)] px-[20px] py-[10px] rounded-full text-gray-200 text-sm">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-[rgb(112,66,248)] transition"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Social Icons */}
        <div className="hidden md:flex flex-row items-center gap-4">
          <Link
            href={isLoaded ? profile.linkedin : "#"}
            target="_blank"
            rel="noreferrer noopener"
            title="LinkedIn"
          >
            <RxLinkedinLogo className="h-5 w-5 text-white hover:text-cyan-400 transition" />
          </Link>
          <Link
            href={isLoaded ? profile.github : "#"}
            target="_blank"
            rel="noreferrer noopener"
            title="GitHub"
          >
            <RxGithubLogo className="h-5 w-5 text-white hover:text-purple-400 transition" />
          </Link>
        </div>

        {/* Hamburger Menu */}
        <button
          className="md:hidden text-white focus:outline-none text-3xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[65px] left-0 w-full bg-[#030014] border-t border-purple-500/20 p-5 flex flex-col items-center text-gray-300 md:hidden gap-4 z-50">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.title}
              href={link.link}
              className="cursor-pointer hover:text-purple-400 transition text-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.title}
            </Link>
          ))}
          <div className="flex justify-center gap-6 mt-2">
            <Link href={isLoaded ? profile.linkedin : "#"} target="_blank" rel="noreferrer noopener">
              <RxLinkedinLogo className="h-6 w-6 text-white hover:text-cyan-400 transition" />
            </Link>
            <Link href={isLoaded ? profile.github : "#"} target="_blank" rel="noreferrer noopener">
              <RxGithubLogo className="h-6 w-6 text-white hover:text-purple-400 transition" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};