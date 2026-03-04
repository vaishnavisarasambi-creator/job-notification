export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  mode: 'Remote' | 'Hybrid' | 'Onsite';
  experience: 'Fresher' | '0-1' | '1-3' | '3-5';
  skills: string[];
  source: 'LinkedIn' | 'Naukri' | 'Indeed';
  postedDaysAgo: number;
  salaryRange: string;
  applyUrl: string;
  description: string;
}

export interface UserPreferences {
  roleKeywords: string;
  preferredLocations: string[];
  preferredMode: ('Remote' | 'Hybrid' | 'Onsite')[];
  experienceLevel: string;
  skills: string;
  minMatchScore: number;
}

export interface DigestJob {
  job: Job;
  matchScore: number;
}

export interface DailyDigest {
  date: string;
  jobs: DigestJob[];
}
