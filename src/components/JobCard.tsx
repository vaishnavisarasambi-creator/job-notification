'use client';

import { useState } from 'react';
import { Job } from '@/types';
import { 
  calculateMatchScore, 
  getMatchScoreColor, 
  formatPostedDays,
  saveJob,
  removeSavedJob,
  isJobSaved,
  getPreferences
} from '@/lib/utils';
import { JobModal } from './JobModal';

interface JobCardProps {
  job: Job;
  onSaveToggle?: () => void;
}

export function JobCard({ job, onSaveToggle }: JobCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saved, setSaved] = useState(isJobSaved(job.id));
  const preferences = getPreferences();
  const matchScore = calculateMatchScore(job, preferences);

  const handleSave = () => {
    if (saved) {
      removeSavedJob(job.id);
    } else {
      saveJob(job.id);
    }
    setSaved(!saved);
    onSaveToggle?.();
  };

  const handleApply = () => {
    window.open(job.applyUrl, '_blank');
  };

  return (
    <>
      <div className="bg-white border border-[#E0DED9] rounded-lg p-6 transition-all duration-150 ease-in-out hover:border-[#8B0000]">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-serif text-xl font-semibold text-[#111111] mb-1">
              {job.title}
            </h3>
            <p className="text-[#6B6B6B] text-base">{job.company}</p>
          </div>
          {preferences && (
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getMatchScoreColor(matchScore)}`}>
              {matchScore}%
            </span>
          )}
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-[#6B6B6B] text-sm">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {job.location} • {job.mode}
          </div>
          <div className="flex items-center text-[#6B6B6B] text-sm">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {job.experience} • {job.salaryRange}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {job.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="px-2 py-1 bg-[#F7F6F3] text-[#6B6B6B] text-xs rounded"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 4 && (
            <span className="px-2 py-1 text-[#6B6B6B] text-xs">
              +{job.skills.length - 4} more
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#E0DED9]">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-[#6B6B6B]">{formatPostedDays(job.postedDaysAgo)}</span>
            <span className="px-2 py-1 bg-[#F7F6F3] text-[#6B6B6B] text-xs rounded">
              {job.source}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 text-sm font-medium text-[#6B6B6B] hover:text-[#111111] transition-colors"
            >
              View
            </button>
            <button
              onClick={handleSave}
              className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                saved
                  ? 'bg-[#8B0000] text-white'
                  : 'border border-[#E0DED9] text-[#6B6B6B] hover:border-[#8B0000] hover:text-[#8B0000]'
              }`}
            >
              {saved ? 'Saved' : 'Save'}
            </button>
            <button
              onClick={handleApply}
              className="px-4 py-2 text-sm font-medium bg-[#8B0000] text-white rounded hover:bg-[#6B0000] transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
      </div>

      <JobModal
        job={job}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        matchScore={matchScore}
      />
    </>
  );
}
