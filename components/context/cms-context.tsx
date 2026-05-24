"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  DEFAULT_CMS_DATA,
  PortfolioCMSData,
  ProfileData,
  SkillItem,
  ProjectItem,
  ExperienceItem,
  CertificationItem,
} from "@/constants";

interface CMSContextType {
  cmsData: PortfolioCMSData;
  updateProfile: (profile: ProfileData) => void;
  updateSkills: (skills: SkillItem[]) => void;
  updateProjects: (projects: ProjectItem[]) => void;
  updateExperiences: (experiences: ExperienceItem[]) => void;
  updateCertifications: (certifications: CertificationItem[]) => void;
  updateAllData: (data: PortfolioCMSData) => void;
  resetToDefault: () => void;
  importConfig: (data: PortfolioCMSData) => boolean;
  isLoaded: boolean;
  isSaving: boolean;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cmsData, setCmsData] = useState<PortfolioCMSData>(DEFAULT_CMS_DATA);
  const [rowId, setRowId] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // ── Load from our secure API route on mount ───────────────────────────────
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch("/api/cms");
        const json = await res.json();

        if (json.error) {
          console.error("CMS API error:", json.error);
        } else if (json.data) {
          setRowId(json.id);
          setCmsData(json.data as PortfolioCMSData);
        }
        // If json.data is null → table empty, use DEFAULT_CMS_DATA (already set)
      } catch (e) {
        console.error("Failed to load CMS data:", e);
      } finally {
        setIsLoaded(true);
      }
    };

    loadData();
  }, []);

  // ── Save via our secure API route ─────────────────────────────────────────
  const saveAndSetData = async (newData: PortfolioCMSData) => {
    setCmsData(newData);
    setIsSaving(true);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: rowId, data: newData }),
      });
      const json = await res.json();

      if (json.error) {
        console.error("CMS save error:", json.error);
        alert("❌ Failed to save: " + json.error);
      } else if (json.id && !rowId) {
        // First insert — store the auto-generated id
        setRowId(json.id);
      }
    } catch (e) {
      console.error("Save request failed:", e);
    } finally {
      setIsSaving(false);
    }
  };

  // ── Individual update helpers ─────────────────────────────────────────────
  const updateProfile      = (profile: ProfileData)                 => saveAndSetData({ ...cmsData, profile });
  const updateSkills       = (skills: SkillItem[])                  => saveAndSetData({ ...cmsData, skills });
  const updateProjects     = (projects: ProjectItem[])              => saveAndSetData({ ...cmsData, projects });
  const updateExperiences  = (experiences: ExperienceItem[])        => saveAndSetData({ ...cmsData, experiences });
  const updateCertifications = (certifications: CertificationItem[]) => saveAndSetData({ ...cmsData, certifications });
  const updateAllData      = (data: PortfolioCMSData)               => saveAndSetData(data);
  const resetToDefault     = ()                                      => saveAndSetData(DEFAULT_CMS_DATA);

  const importConfig = (data: PortfolioCMSData): boolean => {
    if (data?.profile && data?.skills && data?.projects && data?.experiences && data?.certifications) {
      saveAndSetData(data);
      return true;
    }
    return false;
  };

  return (
    <CMSContext.Provider
      value={{
        cmsData,
        updateProfile,
        updateSkills,
        updateProjects,
        updateExperiences,
        updateCertifications,
        updateAllData,
        resetToDefault,
        importConfig,
        isLoaded,
        isSaving,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (context === undefined) {
    throw new Error("useCMS must be used within a CMSProvider");
  }
  return context;
};
