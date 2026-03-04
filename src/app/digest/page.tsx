'use client';

import { useState, useEffect } from 'react';
import { jobsData } from '@/lib/jobsData';
import { calculateMatchScore, getPreferences, getTodayKey, getDigestKey } from '@/lib/utils';
import { DailyDigest, DigestJob } from '@/types';

export default function Digest() {
  const [digest, setDigest] = useState<DailyDigest | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    // Check if digest already exists for today
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(getDigestKey());
      if (stored) {
        setDigest(JSON.parse(stored));
      }
    }
  }, []);

  const generateDigest = () => {
    setIsGenerating(true);
    
    const preferences = getPreferences();
    
    // Calculate match scores and sort
    const jobsWithScores: DigestJob[] = jobsData.map(job => ({
      job,
      matchScore: calculateMatchScore(job, preferences)
    }));

    // Sort by matchScore descending, then by postedDaysAgo ascending
    jobsWithScores.sort((a, b) => {
      if (b.matchScore !== a.matchScore) {
        return b.matchScore - a.matchScore;
      }
      return a.job.postedDaysAgo - b.job.postedDaysAgo;
    });

    // Take top 10
    const topJobs = jobsWithScores.slice(0, 10);

    const newDigest: DailyDigest = {
      date: getTodayKey(),
      jobs: topJobs
    };

    // Save to localStorage
    localStorage.setItem(getDigestKey(), JSON.stringify(newDigest));
    setDigest(newDigest);
    setIsGenerating(false);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3] py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-semibold text-[#111111] mb-2">Daily Digest</h1>
          <p className="text-[#6B6B6B]">Your curated list of top opportunities</p>
        </div>

        {!digest ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#E0DED9] flex items-center justify-center">
              <svg className="w-8 h-8 text-[#6B6B6B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#111111] mb-2">
              No digest generated yet
            </h3>
            <p className="text-[#6B6B6B] mb-6 max-w-md mx-auto">
              Generate your personalized daily digest to see the top 10 jobs 
              matched to your preferences.
            </p>
            <button
              onClick={generateDigest}
              disabled={isGenerating}
              className="px-6 py-3 text-base font-medium bg-[#8B0000] text-white rounded hover:bg-[#6B0000] transition-colors disabled:opacity-50"
            >
              {isGenerating ? 'Generating...' : "Generate Today's 9AM Digest (Simulated)"}
            </button>
          </div>
        ) : (
          <div className="bg-white border border-[#E0DED9] rounded-lg overflow-hidden">
            {/* Email Header */}
            <div className="bg-[#F7F6F3] p-6 border-b border-[#E0DED9]">
              <h2 className="font-serif text-2xl font-semibold text-[#111111] mb-2">
                Top 10 Jobs For You — 9AM Digest
              </h2>
              <p className="text-[#6B6B6B]">{formatDate(digest.date)}</p>
            </div>

            {/* Job List */}
            <div className="divide-y divide-[#E0DED9]">
              {digest.jobs.map((item, index) => (
                <div key={item.job.id} className="p-6 hover:bg-[#F7F6F3]/50 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="w-8 h-8 flex items-center justify-center bg-[#8B0000] text-white text-sm font-semibold rounded-full">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-[#111111]">
                          {item.job.title}
                        </h3>
                        <p className="text-[#6B6B6B]">{item.job.company}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.matchScore >= 80 ? 'bg-[#4A7C59] text-white' :
                      item.matchScore >= 60 ? 'bg-[#B8860B] text-white' :
                      item.matchScore >= 40 ? 'bg-[#6B6B6B] text-white' :
                      'bg-[#E0DED9] text-[#6B6B6B]'
                    }`}>
                      {item.matchScore}% Match
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-[#6B6B6B] mb-4 ml-11">
                    <span>{item.job.location}</span>
                    <span>•</span>
                    <span>{item.job.mode}</span>
                    <span>•</span>
                    <span>{item.job.experience}</span>
                    <span>•</span>
                    <span>{item.job.salaryRange}</span>
                  </div>

                  <div className="ml-11">
                    <a
                      href={item.job.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 text-sm font-medium bg-[#8B0000] text-white rounded hover:bg-[#6B0000] transition-colors"
                    >
                      Apply Now
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="bg-[#F7F6F3] p-6 border-t border-[#E0DED9]">
              <p className="text-sm text-[#6B6B6B] text-center">
                This digest was generated based on your preferences.
              </p>
              <div className="mt-4 text-center">
                <button
                  onClick={generateDigest}
                  disabled={isGenerating}
                  className="text-sm text-[#8B0000] hover:underline disabled:opacity-50"
                >
                  Regenerate Digest
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
