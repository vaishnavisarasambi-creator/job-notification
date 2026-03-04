'use client';

import { Job } from '@/types';
import { getMatchScoreColor, formatPostedDays } from '@/lib/utils';

interface JobModalProps {
  job: Job;
  isOpen: boolean;
  onClose: () => void;
  matchScore: number;
}

export function JobModal({ job, isOpen, onClose, matchScore }: JobModalProps) {
  if (!isOpen) return null;

  const handleApply = () => {
    window.open(job.applyUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#111111] mb-2">
                {job.title}
              </h2>
              <p className="text-lg text-[#6B6B6B]">{job.company}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#6B6B6B] hover:text-[#111111] transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex items-center space-x-4 mb-6">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getMatchScoreColor(matchScore)}`}>
              {matchScore}% Match
            </span>
            <span className="text-sm text-[#6B6B6B]">{formatPostedDays(job.postedDaysAgo)}</span>
            <span className="px-2 py-1 bg-[#F7F6F3] text-[#6B6B6B] text-sm rounded">
              {job.source}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-[#F7F6F3] rounded-lg">
            <div>
              <p className="text-sm text-[#6B6B6B] mb-1">Location</p>
              <p className="font-medium text-[#111111]">{job.location}</p>
            </div>
            <div>
              <p className="text-sm text-[#6B6B6B] mb-1">Work Mode</p>
              <p className="font-medium text-[#111111]">{job.mode}</p>
            </div>
            <div>
              <p className="text-sm text-[#6B6B6B] mb-1">Experience</p>
              <p className="font-medium text-[#111111]">{job.experience}</p>
            </div>
            <div>
              <p className="text-sm text-[#6B6B6B] mb-1">Salary</p>
              <p className="font-medium text-[#111111]">{job.salaryRange}</p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-serif text-lg font-semibold text-[#111111] mb-3">Description</h3>
            <p className="text-[#6B6B6B] leading-relaxed">{job.description}</p>
          </div>

          <div className="mb-6">
            <h3 className="font-serif text-lg font-semibold text-[#111111] mb-3">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-[#F7F6F3] text-[#111111] text-sm rounded"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-[#E0DED9]">
            <button
              onClick={onClose}
              className="px-6 py-2 text-sm font-medium text-[#6B6B6B] hover:text-[#111111] transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleApply}
              className="px-6 py-2 text-sm font-medium bg-[#8B0000] text-white rounded hover:bg-[#6B0000] transition-colors"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
