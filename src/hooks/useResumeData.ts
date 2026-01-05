import { useState, useEffect, useCallback } from 'react';
import { ResumeData, ResumeSettings, defaultResumeData, defaultSettings } from '@/types/resume';

const STORAGE_KEY = 'resumeforge_data';
const SETTINGS_KEY = 'resumeforge_settings';

export function useResumeData() {
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultResumeData;
    } catch {
      return defaultResumeData;
    }
  });

  const [settings, setSettings] = useState<ResumeSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      return saved ? JSON.parse(saved) : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  // Autosave to localStorage
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [resumeData]);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  const updatePersonal = useCallback((data: Partial<ResumeData['personal']>) => {
    setResumeData(prev => ({
      ...prev,
      personal: { ...prev.personal, ...data },
    }));
  }, []);

  const updateExperience = useCallback((experience: ResumeData['experience']) => {
    setResumeData(prev => ({ ...prev, experience }));
  }, []);

  const updateEducation = useCallback((education: ResumeData['education']) => {
    setResumeData(prev => ({ ...prev, education }));
  }, []);

  const updateSkills = useCallback((skills: ResumeData['skills']) => {
    setResumeData(prev => ({ ...prev, skills }));
  }, []);

  const updateProjects = useCallback((projects: ResumeData['projects']) => {
    setResumeData(prev => ({ ...prev, projects }));
  }, []);

  const updateSettings = useCallback((newSettings: Partial<ResumeSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const resetData = useCallback(() => {
    setResumeData(defaultResumeData);
    setSettings(defaultSettings);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SETTINGS_KEY);
  }, []);

  return {
    resumeData,
    settings,
    updatePersonal,
    updateExperience,
    updateEducation,
    updateSkills,
    updateProjects,
    updateSettings,
    resetData,
  };
}
