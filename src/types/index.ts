export interface ParsedResume {
  personal_info: {
    name?: string;
    email?: string;
    phone?: string;
    linkedin?: string;
    github?: string;
  };
  summary?: string;
  education: Array<{
    institution?: string;
    degree?: string;
    date?: string;
  }>;
  experience: Array<{
    company?: string;
    title?: string;
    dates?: string;
    description?: string[];
  }>;
  projects: Array<{
    name?: string;
    description?: string[];
  }>;
  skills: string[];
  certifications: string[];
  achievements: string[];
}

export interface ParsedJD {
  title: string;
  skills: {
    required: string[];
    preferred: string[];
  };
  responsibilities: string[];
  qualifications: string[];
}

export interface AnalysisResponse {
  overall_score: number;
  ats_score: number;
  keyword_score: number;
  section_score: number;
  format_score: number;
  matched_skills: string[];
  missing_skills: string[];
  recommendations: string[];
}
