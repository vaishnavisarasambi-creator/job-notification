'use client';

import { useState, useMemo, useEffect } from 'react';
import { jobsData } from '@/lib/jobsData';
import { JobCard } from '@/components/JobCard';
import { getSavedJobs } from '@/lib/utils';

export default function Saved() {
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    setSavedJobIds(getSavedJobs());
  }, [refreshKey]);

  const savedJobs = useMemo(() => {
    return jobsData.filter(job => savedJobIds.includes(job.id));
  }, [savedJobIds]);

  const handleSaveToggle = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-semibold text-[#111111] mb-2">Saved Jobs</h1>
          <p className="text-[#6B6B6B]">Opportunities you have bookmarked for later</p>
        </div>

        {savedJobs.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#E0DED9] flex items-center justify-center">
              <svg className="w-8 h-8 text-[#6B6B6B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#111111] mb-2">
              No saved jobs yet
            </h3>
            <p className="text-[#6B6B6B] max-w-md mx-auto">
              Browse the dashboard and click Save on jobs that interest you. 
              They will appear here for easy access.
            </p>
          </div>
        ) : (
          <>
            <p className="text-[#6B6B6B] mb-6">
              {savedJobs.length} saved job{savedJobs.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {savedJobs.map((job) => (
                <JobCard key={job.id} job={job} onSaveToggle={handleSaveToggle} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
