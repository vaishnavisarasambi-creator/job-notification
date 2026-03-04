import { UserPreferences, Job } from '@/types';

const PREFERENCES_KEY = 'jobTrackerPreferences';
const SAVED_JOBS_KEY = 'jobTrackerSavedJobs';

export function getPreferences(): UserPreferences | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem(PREFERENCES_KEY);
  return stored ? JSON.parse(stored) : null;
}

export function savePreferences(preferences: UserPreferences): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
}

export function getSavedJobs(): string[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(SAVED_JOBS_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveJob(jobId: string): void {
  if (typeof window === 'undefined') return;
  const saved = getSavedJobs();
  if (!saved.includes(jobId)) {
    localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify([...saved, jobId]));
  }
}

export function removeSavedJob(jobId: string): void {
  if (typeof window === 'undefined') return;
  const saved = getSavedJobs();
  localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(saved.filter(id => id !== jobId)));
}

export function isJobSaved(jobId: string): boolean {
  if (typeof window === 'undefined') return false;
  return getSavedJobs().includes(jobId);
}

export function calculateMatchScore(job: Job, preferences: UserPreferences | null): number {
  if (!preferences) return 0;

  let score = 0;
  const roleKeywords = preferences.roleKeywords.toLowerCase().split(',').map(k => k.trim()).filter(Boolean);
  const userSkills = preferences.skills.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);

  // +25 if any roleKeyword appears in job.title
  if (roleKeywords.length > 0) {
    const titleLower = job.title.toLowerCase();
    if (roleKeywords.some(kw => titleLower.includes(kw))) {
      score += 25;
    }
  }

  // +15 if any roleKeyword appears in job.description
  if (roleKeywords.length > 0) {
    const descLower = job.description.toLowerCase();
    if (roleKeywords.some(kw => descLower.includes(kw))) {
      score += 15;
    }
  }

  // +15 if job.location matches preferredLocations
  if (preferences.preferredLocations.length > 0) {
    if (preferences.preferredLocations.includes(job.location)) {
      score += 15;
    }
  }

  // +10 if job.mode matches preferredMode
  if (preferences.preferredMode.length > 0) {
    if (preferences.preferredMode.includes(job.mode)) {
      score += 10;
    }
  }

  // +10 if job.experience matches experienceLevel
  if (preferences.experienceLevel && job.experience === preferences.experienceLevel) {
    score += 10;
  }

  // +15 if overlap between job.skills and user.skills
  if (userSkills.length > 0) {
    const jobSkillsLower = job.skills.map(s => s.toLowerCase());
    const hasOverlap = userSkills.some(skill => 
      jobSkillsLower.some(js => js.includes(skill) || skill.includes(js))
    );
    if (hasOverlap) {
      score += 15;
    }
  }

  // +5 if postedDaysAgo <= 2
  if (job.postedDaysAgo <= 2) {
    score += 5;
  }

  // +5 if source is LinkedIn
  if (job.source === 'LinkedIn') {
    score += 5;
  }

  // Cap at 100
  return Math.min(score, 100);
}

export function getMatchScoreColor(score: number): string {
  if (score >= 80) return 'bg-[#4A7C59] text-white';
  if (score >= 60) return 'bg-[#B8860B] text-white';
  if (score >= 40) return 'bg-[#6B6B6B] text-white';
  return 'bg-[#E0DED9] text-[#6B6B6B]';
}

export function getMatchScoreLabel(score: number): string {
  if (score >= 80) return 'Excellent Match';
  if (score >= 60) return 'Good Match';
  if (score >= 40) return 'Fair Match';
  return 'Low Match';
}

export function formatPostedDays(days: number): string {
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  return `${days} days ago`;
}

export function getTodayKey(): string {
  return new Date().toISOString().split('T')[0];
}

export function getDigestKey(): string {
  return `jobTrackerDigest_${getTodayKey()}`;
}
