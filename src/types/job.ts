export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description?: string;
  requirements?: string[];
  responsibilities?: string[];
  benefits?: string[];
  salary_min?: number;
  salary_max?: number;
  salary_display: string;
  work_arrangement: 'remote' | 'hybrid' | 'onsite';
  location_priority: number;
  application_url: string;
  source: string;
  platform: string;
  posted_date: string;
  created_at: string;
  updated_at: string;
  
  // Scoring
  overall_match_score: number;
  experience_score: number;
  skills_score: number;
  domain_score: number;
  location_score: number;
  culture_score: number;
  growth_score: number;
  
  // Application tracking
  application_status: 'not_applied' | 'applied' | 'interviewing' | 'rejected' | 'offer';
  application_date?: string;
  notes?: string;
  is_starred: boolean;
  is_hidden: boolean;
  
  // Analysis
  match_explanation?: string;
  competitive_advantages?: string[];
  talking_points?: string[];
  application_strategy?: string;
  estimated_competition?: string;
  application_difficulty?: string;
}

export interface JobFilters {
  minScore: number;
  status: string;
  workArrangement: string;
  search: string;
  salaryMin: number;
  salaryMax: number;
}

export interface JobStats {
  totalJobs: number;
  exceptionalJobs: number;
  appliedJobs: number;
  recentJobs: number;
  scoreRanges: {
    exceptional: number;
    excellent: number;
    veryGood: number;
    good: number;
    moderate: number;
  };
  statusCounts: {
    not_applied: number;
    applied: number;
    interviewing: number;
    rejected: number;
    offer: number;
  };
}

export interface UserProfile {
  name: string;
  email: string;
  location: string;
  experience_years: number;
  skills: string[];
  preferred_roles: string[];
  salary_min: number;
  salary_max: number;
  work_preferences: {
    remote_priority: number;
    hybrid_priority: number;
    onsite_priority: number;
  };
  location_priorities: {
    remote_anywhere: number;
    remote_barcelona: number;
    remote_spain: number;
    hybrid_barcelona: number;
    hybrid_spain: number;
    onsite_barcelona_madrid: number;
  };
}

