'use client';

import { locations, modes, experiences, sources } from '@/lib/jobsData';

interface FilterBarProps {
  keyword: string;
  setKeyword: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  mode: string;
  setMode: (value: string) => void;
  experience: string;
  setExperience: (value: string) => void;
  source: string;
  setSource: (value: string) => void;
  sortBy: string;
  setSortBy: (value: string) => void;
}

export function FilterBar({
  keyword,
  setKeyword,
  location,
  setLocation,
  mode,
  setMode,
  experience,
  setExperience,
  source,
  setSource,
  sortBy,
  setSortBy,
}: FilterBarProps) {
  return (
    <div className="bg-white border border-[#E0DED9] rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#6B6B6B] mb-2">
            Search
          </label>
          <input
            type="text"
            placeholder="Keyword or company..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full px-3 py-2 border border-[#E0DED9] rounded text-sm focus:outline-none focus:border-[#8B0000]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#6B6B6B] mb-2">
            Location
          </label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-3 py-2 border border-[#E0DED9] rounded text-sm focus:outline-none focus:border-[#8B0000] bg-white"
          >
            <option value="">All Locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#6B6B6B] mb-2">
            Mode
          </label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="w-full px-3 py-2 border border-[#E0DED9] rounded text-sm focus:outline-none focus:border-[#8B0000] bg-white"
          >
            <option value="">All Modes</option>
            {modes.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#6B6B6B] mb-2">
            Experience
          </label>
          <select
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full px-3 py-2 border border-[#E0DED9] rounded text-sm focus:outline-none focus:border-[#8B0000] bg-white"
          >
            <option value="">All Levels</option>
            {experiences.map((exp) => (
              <option key={exp} value={exp}>{exp}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#6B6B6B] mb-2">
            Source
          </label>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full px-3 py-2 border border-[#E0DED9] rounded text-sm focus:outline-none focus:border-[#8B0000] bg-white"
          >
            <option value="">All Sources</option>
            {sources.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#6B6B6B] mb-2">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-3 py-2 border border-[#E0DED9] rounded text-sm focus:outline-none focus:border-[#8B0000] bg-white"
          >
            <option value="latest">Latest</option>
            <option value="matchScore">Match Score</option>
            <option value="salary">Salary (High to Low)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
