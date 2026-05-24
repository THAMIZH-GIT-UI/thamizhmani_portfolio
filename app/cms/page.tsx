"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useCMS } from "@/components/context/cms-context";
import { 
  UserIcon, 
  WrenchScrewdriverIcon, 
  FolderIcon, 
  BriefcaseIcon, 
  AcademicCapIcon, 
  ArrowLeftIcon,
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  ArrowPathIcon,
  CheckIcon,
  PlusIcon,
  TrashIcon,
  LockClosedIcon
} from "@heroicons/react/24/solid";
import { PortfolioCMSData, SkillItem, ProjectItem, ExperienceItem, CertificationItem } from "@/constants";

type ActiveTabType = "profile" | "skills" | "projects" | "experience" | "certifications";

export default function CMSPage() {
  const { 
    cmsData, 
    updateAllData, 
    resetToDefault, 
    importConfig,
    isLoaded,
    isSaving
  } = useCMS();

  const [activeTab, setActiveTab] = useState<ActiveTabType>("profile");
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  // CMS Password Protection Wall State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState(false);

  // Local state forms representing CMS fields
  const [profileForm, setProfileForm] = useState(cmsData.profile);
  const [skillsForm, setSkillsForm] = useState<SkillItem[]>(cmsData.skills);
  const [projectsForm, setProjectsForm] = useState<ProjectItem[]>(cmsData.projects);
  const [experiencesForm, setExperiencesForm] = useState<ExperienceItem[]>(cmsData.experiences);
  const [certsForm, setCertsForm] = useState<CertificationItem[]>(cmsData.certifications);

  // Check session storage on mount
  useEffect(() => {
    const authStatus = sessionStorage.getItem("cms_authenticated");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  // Sync state with Context when hydrated
  useEffect(() => {
    if (isLoaded) {
      setProfileForm(cmsData.profile);
      setSkillsForm(cmsData.skills);
      setProjectsForm(cmsData.projects);
      setExperiencesForm(cmsData.experiences);
      setCertsForm(cmsData.certifications);
    }
  }, [cmsData, isLoaded]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "admin123") {
      sessionStorage.setItem("cms_authenticated", "true");
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
      setPasswordInput("");
    }
  };

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#020010] text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  // Render Password Wall if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#030014] text-white flex items-center justify-center px-4 relative overflow-hidden">
        {/* Neon back glow circles */}
        <div className="absolute w-[300px] h-[300px] bg-purple-600/20 blur-[120px] rounded-full top-1/4 left-1/4 animate-pulse"></div>
        <div className="absolute w-[300px] h-[300px] bg-cyan-600/20 blur-[120px] rounded-full bottom-1/4 right-1/4 animate-pulse duration-4000"></div>

        <div className="w-full max-w-[420px] bg-[rgba(15,10,38,0.7)] border border-[rgba(112,66,248,0.4)] rounded-3xl p-8 backdrop-blur-2xl shadow-2xl relative">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.25)]">
              <LockClosedIcon className="h-7 w-7" />
            </div>
            
            <div>
              <h1 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">
                CMS Access Restricted
              </h1>
              <p className="text-xs text-gray-400 mt-1">Please enter your administrator password to customize your portfolio.</p>
            </div>

            <form onSubmit={handleLogin} className="w-full flex flex-col gap-4 mt-2">
              <div className="flex flex-col gap-1.5 text-left">
                <input 
                  type="password"
                  placeholder="Enter Admin Password..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-3 px-4 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500/80 transition duration-200"
                  autoFocus
                />
                {authError && (
                  <p className="text-[11px] text-red-400 font-semibold ml-1 mt-0.5 animate-bounce">
                    Incorrect password. Please try again!
                  </p>
                )}
              </div>

              <button 
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-bold text-sm hover:shadow-[0_0_20px_rgba(168,85,247,0.45)] transition duration-300"
              >
                Unlock Dashboard
              </button>
            </form>

            <Link href="/" className="text-xs text-gray-500 hover:text-gray-300 mt-2 transition duration-200">
              ← Return to Portfolio Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Save changes
  const handleSave = () => {
    updateAllData({
      profile: profileForm,
      skills: skillsForm,
      projects: projectsForm,
      experiences: experiencesForm,
      certifications: certsForm,
    });
    
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // Reset default configuration
  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset your portfolio data to the default resume details? All unsaved modifications will be permanently cleared.")) {
      resetToDefault();
    }
  };

  // Export JSON backup
  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(cmsData, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${profileForm.name.toLowerCase().replace(/\s+/g, '_')}_portfolio_backup.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON configuration
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileReader = new FileReader();
    fileReader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string) as PortfolioCMSData;
        const success = importConfig(parsed);
        if (success) {
          alert("Portfolio configuration successfully uploaded and hot-reloaded!");
        } else {
          alert("Invalid backup configuration schema. Please verify the JSON file format.");
        }
      } catch (err) {
        alert("Failed to parse JSON backup configuration file. Please ensure it is a valid JSON file.");
      }
    };
    fileReader.readAsText(files[0]);
  };

  // Add Item Helpers
  const addSkill = () => {
    setSkillsForm([...skillsForm, { name: "New Skill", category: "Programming", level: "Intermediate" }]);
  };

  const removeSkill = (index: number) => {
    setSkillsForm(skillsForm.filter((_, i) => i !== index));
  };

  const addProject = () => {
    setProjectsForm([...projectsForm, { title: "New AI Project", description: "Project description...", image: "/projects/project-1.png", github: "#" }]);
  };

  const removeProject = (index: number) => {
    setProjectsForm(projectsForm.filter((_, i) => i !== index));
  };

  const addExperience = () => {
    setExperiencesForm([...experiencesForm, { title: "New Title", organization: "Organization Name", date: "2026", bullets: ["Task accomplishments..."] }]);
  };

  const removeExperience = (index: number) => {
    setExperiencesForm(experiencesForm.filter((_, i) => i !== index));
  };

  const addCert = () => {
    setCertsForm([...certsForm, { name: "New Certification", issuer: "Credential Issuer", year: "2026" }]);
  };

  const removeCert = (index: number) => {
    setCertsForm(certsForm.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-[#030014] text-white pt-24 pb-16 px-4 md:px-10 flex flex-col items-center">
      {/* Glow highlight */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none"></div>

      {/* Main CMS Card */}
      <div className="w-full max-w-[1100px] bg-[rgba(15,10,40,0.65)] border border-[rgba(112,66,248,0.35)] rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl relative">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[rgba(112,66,248,0.2)] pb-6 mb-8 gap-4">
          <div className="flex items-center gap-4">
            <Link 
              href="/" 
              className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center hover:bg-purple-500/20 hover:border-purple-500/50 transition duration-300"
            >
              <ArrowLeftIcon className="h-5 w-5 text-gray-300" />
            </Link>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">
                CMS Control Panel
              </h1>
              <p className="text-xs text-gray-400 mt-0.5">Customize your interactive portfolio contents dynamically</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={handleReset}
              className="flex items-center gap-2 py-2 px-4 rounded-xl bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 text-red-300 hover:text-white text-xs font-semibold transition duration-300"
              title="Reset configuration defaults"
            >
              <ArrowPathIcon className="h-4 w-4" />
              Reset
            </button>
            
            <button 
              onClick={handleExport}
              className="flex items-center gap-2 py-2 px-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-300 hover:text-white text-xs font-semibold transition duration-300"
              title="Download backup configuration file"
            >
              <ArrowDownTrayIcon className="h-4 w-4" />
              Export
            </button>

            <label className="flex items-center gap-2 py-2 px-4 rounded-xl bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 text-amber-300 hover:text-white text-xs font-semibold cursor-pointer transition duration-300" title="Upload backup configuration file">
              <ArrowUpTrayIcon className="h-4 w-4" />
              Import
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>

            <button 
              onClick={handleSave}
              disabled={isSaving}
              className={`flex items-center gap-2 py-2 px-5 rounded-xl text-xs font-bold transition duration-300 disabled:opacity-70 disabled:cursor-not-allowed ${
                saveSuccess 
                  ? "bg-green-600 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]" 
                  : isSaving
                  ? "bg-blue-600 text-white"
                  : "bg-purple-600 hover:bg-purple-500 text-white hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]"
              }`}
            >
              {isSaving ? (
                <>
                  <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving to Cloud...
                </>
              ) : saveSuccess ? (
                <>
                  <CheckIcon className="h-4 w-4" />
                  Saved!
                </>
              ) : (
                <>Save Changes</>
              )}
            </button>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap border-b border-[rgba(255,255,255,0.05)] mb-6 gap-2">
          {(["profile", "skills", "projects", "experience", "certifications"] as ActiveTabType[]).map((tab) => {
            const Icon = 
              tab === "profile" ? UserIcon :
              tab === "skills" ? WrenchScrewdriverIcon :
              tab === "projects" ? FolderIcon :
              tab === "experience" ? BriefcaseIcon : AcademicCapIcon;
            
            const isActive = activeTab === tab;

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 py-3 px-5 text-sm font-semibold capitalize border-b-2 transition duration-300 ${
                  isActive 
                    ? "border-purple-500 text-purple-300 bg-purple-500/5" 
                    : "border-transparent text-gray-400 hover:text-gray-200 hover:bg-[rgba(255,255,255,0.02)]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab === "experience" ? "Experience" : tab}
              </button>
            );
          })}
        </div>

        {/* Form Container */}
        <div className="min-h-[400px]">

          {/* PROFILE FORM */}
          {activeTab === "profile" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-400 uppercase font-semibold">Full Name</label>
                <input 
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-purple-500/80 transition duration-200"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-400 uppercase font-semibold">Professional Title</label>
                <input 
                  type="text"
                  value={profileForm.title}
                  onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-purple-500/80 transition duration-200"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-400 uppercase font-semibold">Email Address</label>
                <input 
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-purple-500/80 transition duration-200"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-400 uppercase font-semibold">Phone Number</label>
                <input 
                  type="text"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-purple-500/80 transition duration-200"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-400 uppercase font-semibold">Location</label>
                <input 
                  type="text"
                  value={profileForm.location}
                  onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-purple-500/80 transition duration-200"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-400 uppercase font-semibold">B.Tech CGPA</label>
                <input 
                  type="text"
                  value={profileForm.cgpa}
                  onChange={(e) => setProfileForm({ ...profileForm, cgpa: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-purple-500/80 transition duration-200"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-400 uppercase font-semibold">GitHub Profile URL</label>
                <input 
                  type="text"
                  value={profileForm.github}
                  onChange={(e) => setProfileForm({ ...profileForm, github: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-purple-500/80 transition duration-200"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-400 uppercase font-semibold">LinkedIn Profile URL</label>
                <input 
                  type="text"
                  value={profileForm.linkedin}
                  onChange={(e) => setProfileForm({ ...profileForm, linkedin: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-purple-500/80 transition duration-200"
                />
              </div>

              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-xs text-gray-400 uppercase font-semibold">Executive Biography</label>
                <textarea 
                  value={profileForm.bio}
                  onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                  rows={5}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-purple-500/80 transition duration-200 resize-none leading-relaxed"
                />
              </div>
            </div>
          )}

          {/* SKILLS FORM */}
          {activeTab === "skills" && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.05)] pb-4">
                <h3 className="text-lg font-bold text-gray-200">Skill List</h3>
                <button 
                  onClick={addSkill}
                  className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/30 hover:border-purple-500/80 text-purple-300 text-xs font-semibold transition duration-200"
                >
                  <PlusIcon className="h-4 w-4" />
                  Add Skill
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {skillsForm.map((skill, index) => (
                  <div key={index} className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-4 rounded-2xl flex items-center justify-between gap-3 shadow-sm hover:border-[rgba(112,66,248,0.25)] transition duration-200">
                    <div className="flex flex-col gap-1.5 w-4/5">
                      <input 
                        type="text"
                        value={skill.name}
                        onChange={(e) => {
                          const updated = [...skillsForm];
                          updated[index].name = e.target.value;
                          setSkillsForm(updated);
                        }}
                        className="bg-transparent font-semibold border-b border-transparent hover:border-gray-500 focus:border-purple-500 focus:outline-none pb-0.5 text-sm"
                      />
                      <select
                        value={skill.category}
                        onChange={(e) => {
                          const updated = [...skillsForm];
                          updated[index].category = e.target.value as SkillItem["category"];
                          setSkillsForm(updated);
                        }}
                        className="bg-[#0f0b25] border border-[rgba(255,255,255,0.1)] rounded-lg text-xs py-1 px-2 focus:outline-none"
                      >
                        <option value="Programming">Programming</option>
                        <option value="Tools & Technologies">Tools & Tech</option>
                        <option value="AI & Data Science">AI & Data Science</option>
                        <option value="Core Concepts">Core Concepts</option>
                        <option value="Soft Skills">Soft Skills</option>
                      </select>
                    </div>

                    <button 
                      onClick={() => removeSkill(index)}
                      className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center hover:bg-red-500/30 hover:border-red-500/80 text-red-400 transition duration-200"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROJECTS FORM */}
          {activeTab === "projects" && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.05)] pb-4">
                <h3 className="text-lg font-bold text-gray-200">Projects list</h3>
                <button 
                  onClick={addProject}
                  className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/30 hover:border-purple-500/80 text-purple-300 text-xs font-semibold transition duration-200"
                >
                  <PlusIcon className="h-4 w-4" />
                  Add Project
                </button>
              </div>

              <div className="flex flex-col gap-6">
                {projectsForm.map((project, index) => (
                  <div key={index} className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-5 rounded-2xl flex flex-col gap-4 relative shadow-sm hover:border-[rgba(112,66,248,0.25)] transition duration-200">
                    <button 
                      onClick={() => removeProject(index)}
                      className="absolute top-5 right-5 flex items-center gap-1.5 py-1 px-3 rounded-lg bg-red-500/10 border border-red-500/20 hover:bg-red-500/30 hover:border-red-500/80 text-red-400 text-xs font-semibold transition duration-200"
                    >
                      <TrashIcon className="h-3.5 w-3.5" />
                      Remove
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs text-gray-400 uppercase font-semibold">Project Title</label>
                        <input 
                          type="text"
                          value={project.title}
                          onChange={(e) => {
                            const updated = [...projectsForm];
                            updated[index].title = e.target.value;
                            setProjectsForm(updated);
                          }}
                          className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2 px-3 text-sm focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-xs text-gray-400 uppercase font-semibold">GitHub Repository URL</label>
                        <input 
                          type="text"
                          value={project.github}
                          onChange={(e) => {
                            const updated = [...projectsForm];
                            updated[index].github = e.target.value;
                            setProjectsForm(updated);
                          }}
                          className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2 px-3 text-sm focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="text-xs text-gray-400 uppercase font-semibold">Project Description</label>
                        <textarea 
                          value={project.description}
                          onChange={(e) => {
                            const updated = [...projectsForm];
                            updated[index].description = e.target.value;
                            setProjectsForm(updated);
                          }}
                          rows={3}
                          className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2 px-3 text-sm focus:outline-none leading-relaxed resize-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EXPERIENCE FORM */}
          {activeTab === "experience" && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.05)] pb-4">
                <h3 className="text-lg font-bold text-gray-200">Experiences & Accomplishments</h3>
                <button 
                  onClick={addExperience}
                  className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/30 hover:border-purple-500/80 text-purple-300 text-xs font-semibold transition duration-200"
                >
                  <PlusIcon className="h-4 w-4" />
                  Add Experience
                </button>
              </div>

              <div className="flex flex-col gap-6">
                {experiencesForm.map((exp, index) => (
                  <div key={index} className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-5 rounded-2xl flex flex-col gap-4 relative shadow-sm hover:border-[rgba(112,66,248,0.25)] transition duration-200">
                    <button 
                      onClick={() => removeExperience(index)}
                      className="absolute top-5 right-5 flex items-center gap-1.5 py-1 px-3 rounded-lg bg-red-500/10 border border-red-500/20 hover:bg-red-500/30 hover:border-red-500/80 text-red-400 text-xs font-semibold transition duration-200"
                    >
                      <TrashIcon className="h-3.5 w-3.5" />
                      Remove
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs text-gray-400 uppercase font-semibold">Title / Role</label>
                        <input 
                          type="text"
                          value={exp.title}
                          onChange={(e) => {
                            const updated = [...experiencesForm];
                            updated[index].title = e.target.value;
                            setExperiencesForm(updated);
                          }}
                          className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2 px-3 text-sm focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-xs text-gray-400 uppercase font-semibold">Organization / Event</label>
                        <input 
                          type="text"
                          value={exp.organization}
                          onChange={(e) => {
                            const updated = [...experiencesForm];
                            updated[index].organization = e.target.value;
                            setExperiencesForm(updated);
                          }}
                          className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2 px-3 text-sm focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-xs text-gray-400 uppercase font-semibold">Year / Date</label>
                        <input 
                          type="text"
                          value={exp.date}
                          onChange={(e) => {
                            const updated = [...experiencesForm];
                            updated[index].date = e.target.value;
                            setExperiencesForm(updated);
                          }}
                          className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2 px-3 text-sm focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2 md:col-span-3">
                        <label className="text-xs text-gray-400 uppercase font-semibold">Accomplishments (Enter as newline separated bullets)</label>
                        <textarea 
                          value={exp.bullets.join("\n")}
                          onChange={(e) => {
                            const updated = [...experiencesForm];
                            updated[index].bullets = e.target.value.split("\n");
                            setExperiencesForm(updated);
                          }}
                          rows={3}
                          className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-xl py-2.5 px-3 text-sm focus:outline-none leading-relaxed resize-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CERTIFICATIONS FORM */}
          {activeTab === "certifications" && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.05)] pb-4">
                <h3 className="text-lg font-bold text-gray-200">Certifications & Accreditations</h3>
                <button 
                  onClick={addCert}
                  className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/30 hover:border-purple-500/80 text-purple-300 text-xs font-semibold transition duration-200"
                >
                  <PlusIcon className="h-4 w-4" />
                  Add Certification
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certsForm.map((cert, index) => (
                  <div key={index} className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-4 rounded-2xl flex items-center justify-between gap-3 shadow-sm hover:border-[rgba(112,66,248,0.25)] transition duration-200">
                    <div className="grid grid-cols-2 gap-3 w-4/5">
                      <div className="flex flex-col gap-1 col-span-2">
                        <label className="text-[10px] text-gray-500 uppercase font-semibold">Credential Name</label>
                        <input 
                          type="text"
                          value={cert.name}
                          onChange={(e) => {
                            const updated = [...certsForm];
                            updated[index].name = e.target.value;
                            setCertsForm(updated);
                          }}
                          className="bg-transparent font-semibold border-b border-transparent hover:border-gray-500 focus:border-purple-500 focus:outline-none pb-0.5 text-sm"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] text-gray-500 uppercase font-semibold">Issuer</label>
                        <input 
                          type="text"
                          value={cert.issuer}
                          onChange={(e) => {
                            const updated = [...certsForm];
                            updated[index].issuer = e.target.value;
                            setCertsForm(updated);
                          }}
                          className="bg-transparent border-b border-transparent hover:border-gray-500 focus:border-purple-500 focus:outline-none pb-0.5 text-xs text-purple-300"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] text-gray-500 uppercase font-semibold">Year</label>
                        <input 
                          type="text"
                          value={cert.year}
                          onChange={(e) => {
                            const updated = [...certsForm];
                            updated[index].year = e.target.value;
                            setCertsForm(updated);
                          }}
                          className="bg-transparent border-b border-transparent hover:border-gray-500 focus:border-purple-500 focus:outline-none pb-0.5 text-xs text-cyan-400 font-bold"
                        />
                      </div>
                    </div>

                    <button 
                      onClick={() => removeCert(index)}
                      className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center hover:bg-red-500/30 hover:border-red-500/80 text-red-400 transition duration-200"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
