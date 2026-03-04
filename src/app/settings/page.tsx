'use client';

import { useState, useEffect } from 'react';
import { UserPreferences } from '@/types';
import { getPreferences, savePreferences } from '@/lib/utils';
import { locations, modes, experiences } from '@/lib/jobsData';

export default function Settings() {
  const [preferences, setPreferences] = useState<UserPreferences>({
    roleKeywords: '',
    preferredLocations: [],
    preferredMode: [],
    experienceLevel: '',
    skills: '',
    minMatchScore: 40,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = getPreferences();
    if (stored) {
      setPreferences(stored);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    savePreferences(preferences);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLocationToggle = (location: string) => {
    setPreferences(prev => ({
      ...prev,
      preferredLocations: prev.preferredLocations.includes(location)
        ? prev.preferredLocations.filter(l => l !== location)
        : [...prev.preferredLocations, location]
    }));
  };

  const handleModeToggle = (mode: 'Remote' | 'Hybrid' | 'Onsite') => {
    setPreferences(prev => ({
      ...prev,
      preferredMode: prev.preferredMode.includes(mode)
        ? prev.preferredMode.filter(m => m !== mode)
        : [...prev.preferredMode, mode]
    }));
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3] py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-semibold text-[#111111] mb-2">Settings</h1>
          <p className="text-[#6B6B6B]">Configure your job preferences for intelligent matching</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Role Keywords */}
          <div className="bg-white border border-[#E0DED9] rounded-lg p-6">
            <label className="block font-serif text-lg font-semibold text-[#111111] mb-2">
              Role Keywords
            </label>
            <p className="text-sm text-[#6B6B6B] mb-4">
              Enter keywords for roles you are interested in (comma-separated)
            </p>
            <input
              type="text"
              value={preferences.roleKeywords}
              onChange={(e) => setPreferences(prev => ({ ...prev, roleKeywords: e.target.value }))}
              placeholder="e.g., Software Engineer, Frontend, React"
              className="w-full px-4 py-3 border border-[#E0DED9] rounded text-[#111111] focus:outline-none focus:border-[#8B0000]"
            />
          </div>

          {/* Preferred Locations */}
          <div className="bg-white border border-[#E0DED9] rounded-lg p-6">
            <label className="block font-serif text-lg font-semibold text-[#111111] mb-2">
              Preferred Locations
            </label>
            <p className="text-sm text-[#6B6B6B] mb-4">
              Select cities where you would like to work
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {locations.map((location) => (
                <label
                  key={location}
                  className="flex items-center space-x-3 p-3 border border-[#E0DED9] rounded cursor-pointer hover:border-[#8B0000] transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={preferences.preferredLocations.includes(location)}
                    onChange={() => handleLocationToggle(location)}
                    className="w-4 h-4 text-[#8B0000] border-[#E0DED9] rounded focus:ring-[#8B0000]"
                  />
                  <span className="text-[#111111]">{location}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Preferred Mode */}
          <div className="bg-white border border-[#E0DED9] rounded-lg p-6">
            <label className="block font-serif text-lg font-semibold text-[#111111] mb-2">
              Preferred Work Mode
            </label>
            <p className="text-sm text-[#6B6B6B] mb-4">
              Select your preferred work arrangements
            </p>
            <div className="flex flex-wrap gap-3">
              {modes.map((mode) => (
                <label
                  key={mode}
                  className="flex items-center space-x-3 px-4 py-3 border border-[#E0DED9] rounded cursor-pointer hover:border-[#8B0000] transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={preferences.preferredMode.includes(mode as 'Remote' | 'Hybrid' | 'Onsite')}
                    onChange={() => handleModeToggle(mode as 'Remote' | 'Hybrid' | 'Onsite')}
                    className="w-4 h-4 text-[#8B0000] border-[#E0DED9] rounded focus:ring-[#8B0000]"
                  />
                  <span className="text-[#111111]">{mode}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Experience Level */}
          <div className="bg-white border border-[#E0DED9] rounded-lg p-6">
            <label className="block font-serif text-lg font-semibold text-[#111111] mb-2">
              Experience Level
            </label>
            <p className="text-sm text-[#6B6B6B] mb-4">
              Select your target experience level
            </p>
            <select
              value={preferences.experienceLevel}
              onChange={(e) => setPreferences(prev => ({ ...prev, experienceLevel: e.target.value }))}
              className="w-full px-4 py-3 border border-[#E0DED9] rounded text-[#111111] focus:outline-none focus:border-[#8B0000] bg-white"
            >
              <option value="">Select experience level</option>
              {experiences.map((exp) => (
                <option key={exp} value={exp}>{exp}</option>
              ))}
            </select>
          </div>

          {/* Skills */}
          <div className="bg-white border border-[#E0DED9] rounded-lg p-6">
            <label className="block font-serif text-lg font-semibold text-[#111111] mb-2">
              Your Skills
            </label>
            <p className="text-sm text-[#6B6B6B] mb-4">
              Enter your technical skills (comma-separated)
            </p>
            <input
              type="text"
              value={preferences.skills}
              onChange={(e) => setPreferences(prev => ({ ...prev, skills: e.target.value }))}
              placeholder="e.g., JavaScript, React, Node.js, Python"
              className="w-full px-4 py-3 border border-[#E0DED9] rounded text-[#111111] focus:outline-none focus:border-[#8B0000]"
            />
          </div>

          {/* Minimum Match Score */}
          <div className="bg-white border border-[#E0DED9] rounded-lg p-6">
            <label className="block font-serif text-lg font-semibold text-[#111111] mb-2">
              Minimum Match Score
            </label>
            <p className="text-sm text-[#6B6B6B] mb-4">
              Only show jobs with a match score above this threshold
            </p>
            <div className="flex items-center space-x-4">
              <input
                type="range"
                min="0"
                max="100"
                value={preferences.minMatchScore}
                onChange={(e) => setPreferences(prev => ({ ...prev, minMatchScore: parseInt(e.target.value) }))}
                className="flex-1 h-2 bg-[#E0DED9] rounded-lg appearance-none cursor-pointer accent-[#8B0000]"
              />
              <span className="text-lg font-semibold text-[#8B0000] w-16 text-right">
                {preferences.minMatchScore}%
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex items-center space-x-4">
            <button
              type="submit"
              className="px-8 py-3 text-base font-medium bg-[#8B0000] text-white rounded hover:bg-[#6B0000] transition-colors"
            >
              Save Preferences
            </button>
            {saved && (
              <span className="text-[#4A7C59] font-medium">
                Preferences saved successfully!
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
