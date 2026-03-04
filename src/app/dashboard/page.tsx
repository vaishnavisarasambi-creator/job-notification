'use client';

import { useState, useMemo, useEffect } from 'react';
import { jobsData } from '@/lib/jobsData';
import { JobCard } from '@/components/JobCard';
import { FilterBar } from '@/components/FilterBar';
import { calculateMatchScore, getPreferences } from '@/lib/utils';
import { Job } from '@/types';

export default function Dashboard() {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [mode, setMode] = useState('');
  const [experience, setExperience] = useState('');
  const [source, setSource] = useState('');
  const [sortBy, setSortBy] = useState('latest');
  const [showOnlyMatches, setShowOnlyMatches] = useState(false);
  const [preferences, setPreferences] = useState(getPreferences());
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    setPreferences(getPreferences());
  }, []);

  const filteredJobs = useMemo(() => {
    let jobs = [...jobsData];

    // Apply filters with AND logic
    if (keyword) {
      const lowerKeyword = keyword.toLowerCase();
      jobs = jobs.filter(job => 
        job.title.toLowerCase().includes(lowerKeyword) ||
        job.company.toLowerCase().includes(lowerKeyword)
      );
    }

    if (location) {
      jobs = jobs.filter(job => job.location === location);
    }

    if (mode) {
      jobs = jobs.filter(job => job.mode === mode);
    }

    if (experience) {
      jobs = jobs.filter(job => job.experience === experience);
    }

    if (source) {
      jobs = jobs.filter(job => job.source === source);
    }

    // Apply match score filter
    if (showOnlyMatches && preferences) {
      jobs = jobs.filter(job => calculateMatchScore(job, preferences) >= preferences.minMatchScore);
    }

    // Apply sorting
    if (sortBy === 'latest') {
      jobs.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    } else if (sortBy === 'matchScore' && preferences) {
      jobs.sort((a, b) => calculateMatchScore(b, preferences) - calculateMatchScore(a, preferences));
    } else if (sortBy === 'salary') {
      // Simple numeric extraction for sorting
      jobs.sort((a, b) => {
        const getSalaryNum = (salary: string) => {
          const match = salary.match(/(\d+)/);
          return match ? parseInt(match[1]) : 0;
        };
        return getSalaryNum(b.salaryRange) - getSalaryNum(a.salaryRange);
      });
    }

    return jobs;
  }, [keyword, location, mode, experience, source, sortBy, showOnlyMatches, preferences, refreshKey]);

  const handleSaveToggle = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-semibold text-[#111111] mb-2">Dashboard</h1>
          <p className="text-[#6B6B6B]">Discover opportunities matched to your profile</p>
        </div>

        {!preferences && (
          <div className="mb-6 p-4 bg-[#B8860B]/10 border border-[#B8860B]/20 rounded-lg">
            <p className="text-[#B8860B]">
              Set your preferences to activate intelligent matching.
            </p>
          </div>
        )}

        <FilterBar
          keyword={keyword}
          setKeyword={setKeyword}
          location={location}
          setLocation={setLocation}
          mode={mode}
          setMode={setMode}
          experience={experience}
          setExperience={setExperience}
          source={source}
          setSource={setSource}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {preferences && (
          <div className="mb-6 flex items-center justify-between">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={showOnlyMatches}
                onChange={(e) => setShowOnlyMatches(e.target.checked)}
                className="w-4 h-4 text-[#8B0000] border-[#E0DED9] rounded focus:ring-[#8B0000]"
              />
              <span className="text-[#111111]">
                Show only jobs above my threshold ({preferences.minMatchScore}%)
              </span>
            </label>
            <span className="text-[#6B6B6B] text-sm">
              {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found
            </span>
          </div>
        )}

        {filteredJobs.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#E0DED9] flex items-center justify-center">
              <svg className="w-8 h-8 text-[#6B6B6B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#111111] mb-2">
              No jobs match your search
            </h3>
            <p className="text-[#6B6B6B]">
              Try adjusting your filters or search criteria
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} onSaveToggle={handleSaveToggle} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
