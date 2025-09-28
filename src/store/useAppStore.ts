import { create } from 'zustand';
import { supabase } from '@/integrations/supabase/client';
import { User, Session } from '@supabase/supabase-js';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  job_type: 'full-time' | 'part-time' | 'contract' | 'remote';
  salary: string | null;
  description: string | null;
  requirements: string[];
  skills_required: string[];
  posted_date: string;
  expires_at: string | null;
  is_active: boolean;
  // Computed fields for UI
  matchScore?: number;
  aiInsights?: string[];
}

export interface ResumeAnalysis {
  id: string;
  fileName: string;
  uploadDate: string;
  overallScore: number;
  skills: string[];
  experience: string[];
  education: string[];
  aiInsights: {
    strengths: string[];
    weaknesses: string[];
    improvements: string[];
    atsOptimization: string[];
  };
  skillGaps: {
    missing: string[];
    toImprove: string[];
  };
}

export interface UserProfile {
  id: string;
  user_id: string;
  full_name: string | null;
  email: string | null;
  avatar_url: string | null;
  target_role: string | null;
  experience_level: string | null;
  preferred_location: string | null;
  skills: string[];
  created_at: string;
  updated_at: string;
}

interface AppState {
  // User and auth
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  isAuthenticated: boolean;
  
  // Jobs
  jobs: Job[];
  filteredJobs: Job[];
  savedJobIds: string[];
  jobFilters: {
    type: string[];
    location: string;
    salaryRange: [number, number];
    minMatchScore: number;
  };
  
  // Resume
  currentResume: ResumeAnalysis | null;
  isAnalyzing: boolean;
  analysisProgress: number;
  
  // UI state
  isLoading: boolean;
  activeTab: string;
  sidebarOpen: boolean;
  
  // Analytics
  analytics: {
    totalApplications: number;
    avgMatchScore: number;
    skillsProgress: Record<string, number>;
    jobTrends: Array<{ date: string; applications: number; interviews: number }>;
  };
}

interface AppActions {
  // Auth actions
  setAuth: (user: User | null, session: Session | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  
  // Job actions
  loadJobs: () => Promise<void>;
  setJobs: (jobs: Job[]) => void;
  filterJobs: (filters: Partial<AppState['jobFilters']>) => void;
  saveJob: (jobId: string) => Promise<void>;
  unsaveJob: (jobId: string) => Promise<void>;
  loadSavedJobs: () => Promise<void>;
  
  // Resume actions
  setCurrentResume: (resume: ResumeAnalysis | null) => void;
  startAnalysis: () => void;
  updateAnalysisProgress: (progress: number) => void;
  completeAnalysis: (analysis: ResumeAnalysis) => void;
  
  // UI actions
  setLoading: (loading: boolean) => void;
  setActiveTab: (tab: string) => void;
  toggleSidebar: () => void;
  
  // Analytics actions
  updateAnalytics: (analytics: Partial<AppState['analytics']>) => void;
}

// Calculate match score based on user skills and job requirements
const calculateMatchScore = (jobSkills: string[], userSkills: string[]): number => {
  if (!userSkills.length || !jobSkills.length) return 0;
  
  const matches = jobSkills.filter(skill => 
    userSkills.some(userSkill => 
      userSkill.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(userSkill.toLowerCase())
    )
  );
  
  return Math.round((matches.length / jobSkills.length) * 100);
};

// Generate AI insights based on match score and skills
const generateAIInsights = (matchScore: number, jobSkills: string[], userSkills: string[]): string[] => {
  const insights: string[] = [];
  
  if (matchScore >= 90) {
    insights.push('Excellent match! Your skills align perfectly with this role.');
  } else if (matchScore >= 75) {
    insights.push('Strong fit for your background and experience.');
  } else if (matchScore >= 60) {
    insights.push('Good potential match with some skill development opportunities.');
  } else {
    insights.push('Consider building additional skills for this role.');
  }
  
  const missingSkills = jobSkills.filter(skill => 
    !userSkills.some(userSkill => 
      userSkill.toLowerCase().includes(skill.toLowerCase())
    )
  );
  
  if (missingSkills.length > 0 && missingSkills.length <= 2) {
    insights.push(`Consider highlighting your ${missingSkills.join(' and ')} experience.`);
  }
  
  return insights;
};

const mockAnalytics = {
  totalApplications: 23,
  avgMatchScore: 82,
  skillsProgress: {
    'React': 95,
    'TypeScript': 88,
    'Node.js': 75,
    'AWS': 65,
    'Python': 45
  },
  jobTrends: [
    { date: '2024-01-01', applications: 3, interviews: 1 },
    { date: '2024-01-08', applications: 5, interviews: 2 },
    { date: '2024-01-15', applications: 4, interviews: 1 },
    { date: '2024-01-22', applications: 6, interviews: 3 },
  ]
};

export const useAppStore = create<AppState & AppActions>((set, get) => ({
  // Initial state
  user: null,
  session: null,
  profile: null,
  isAuthenticated: false,
  jobs: [],
  filteredJobs: [],
  savedJobIds: [],
  jobFilters: {
    type: [],
    location: '',
    salaryRange: [0, 300000],
    minMatchScore: 0,
  },
  currentResume: null,
  isAnalyzing: false,
  analysisProgress: 0,
  isLoading: false,
  activeTab: 'home',
  sidebarOpen: true,
  analytics: mockAnalytics,

  // Actions
  setAuth: (user, session) => set({ 
    user, 
    session, 
    isAuthenticated: !!user 
  }),
  
  setProfile: (profile) => set({ profile }),
  
  loadJobs: async () => {
    try {
      set({ isLoading: true });
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('is_active', true)
        .order('posted_date', { ascending: false });

      if (error) throw error;

      const { profile } = get();
      const userSkills = profile?.skills || [];
      
      // Transform jobs and calculate match scores
      const jobsWithScores = data.map(job => ({
        ...job,
        job_type: job.job_type as 'full-time' | 'part-time' | 'contract' | 'remote',
        matchScore: calculateMatchScore(job.skills_required, userSkills),
        aiInsights: generateAIInsights(
          calculateMatchScore(job.skills_required, userSkills),
          job.skills_required,
          userSkills
        )
      }));

      set({ jobs: jobsWithScores, filteredJobs: jobsWithScores });
    } catch (error) {
      console.error('Error loading jobs:', error);
    } finally {
      set({ isLoading: false });
    }
  },
  
  setJobs: (jobs) => set({ jobs, filteredJobs: jobs }),
  
  filterJobs: (filters) => {
    const { jobs, jobFilters } = get();
    const newFilters = { ...jobFilters, ...filters };
    
    const filtered = jobs.filter(job => {
      // Filter by type
      if (newFilters.type.length > 0 && !newFilters.type.includes(job.job_type)) {
        return false;
      }
      
      // Filter by location
      if (newFilters.location && !job.location.toLowerCase().includes(newFilters.location.toLowerCase())) {
        return false;
      }
      
      // Filter by match score
      if ((job.matchScore || 0) < newFilters.minMatchScore) {
        return false;
      }
      
      return true;
    });
    
    set({ jobFilters: newFilters, filteredJobs: filtered });
  },
  
  saveJob: async (jobId: string) => {
    const { user } = get();
    if (!user) return;

    try {
      const { error } = await supabase
        .from('saved_jobs')
        .insert({ user_id: user.id, job_id: jobId });

      if (error) throw error;

      set((state) => ({ 
        savedJobIds: [...state.savedJobIds, jobId] 
      }));
    } catch (error) {
      console.error('Error saving job:', error);
    }
  },
  
  unsaveJob: async (jobId: string) => {
    const { user } = get();
    if (!user) return;

    try {
      const { error } = await supabase
        .from('saved_jobs')
        .delete()
        .eq('user_id', user.id)
        .eq('job_id', jobId);

      if (error) throw error;

      set((state) => ({ 
        savedJobIds: state.savedJobIds.filter(id => id !== jobId) 
      }));
    } catch (error) {
      console.error('Error unsaving job:', error);
    }
  },

  loadSavedJobs: async () => {
    const { user } = get();
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('saved_jobs')
        .select('job_id')
        .eq('user_id', user.id);

      if (error) throw error;

      set({ savedJobIds: data.map(item => item.job_id) });
    } catch (error) {
      console.error('Error loading saved jobs:', error);
    }
  },
  
  setCurrentResume: (resume) => set({ currentResume: resume }),
  
  startAnalysis: () => set({ isAnalyzing: true, analysisProgress: 0 }),
  
  updateAnalysisProgress: (progress) => set({ analysisProgress: progress }),
  
  completeAnalysis: (analysis) => set({
    currentResume: analysis,
    isAnalyzing: false,
    analysisProgress: 100
  }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setActiveTab: (activeTab) => set({ activeTab }),
  
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  
  updateAnalytics: (analyticsUpdate) => {
    const currentAnalytics = get().analytics;
    set({ analytics: { ...currentAnalytics, ...analyticsUpdate } });
  },
}));