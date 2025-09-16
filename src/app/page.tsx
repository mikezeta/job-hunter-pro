'use client';

import { useState, useEffect, useCallback } from 'react';
import JobCard from '@/components/JobCard';
import FilterPanel from '@/components/FilterPanel';
import StatsPanel from '@/components/StatsPanel';
import { Job, JobFilters } from '@/types/job';

export default function Dashboard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [filters, setFilters] = useState<JobFilters>({
    minScore: 0,
    status: 'all',
    workArrangement: 'all',
    search: '',
    salaryMin: 0,
    salaryMax: 200000
  });
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalJobs: 0,
    exceptionalJobs: 0,
    appliedJobs: 0,
    recentJobs: 0
  });

  useEffect(() => {
    loadJobs();
    loadStats();
  }, []);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/jobs');
      if (response.ok) {
        const data = await response.json();
        setJobs(data.jobs || []);
      }
    } catch (error) {
      console.error('Error loading jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const response = await fetch('/api/jobs/stats');
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const applyFilters = useCallback(() => {
    const filtered = jobs.filter(job => {
      // Score filter
      if (job.overall_match_score < filters.minScore) return false;
      
      // Status filter
      if (filters.status !== 'all' && job.application_status !== filters.status) return false;
      
      // Work arrangement filter
      if (filters.workArrangement !== 'all' && job.work_arrangement !== filters.workArrangement) return false;
      
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const searchableText = `${job.title} ${job.company} ${job.location} ${job.description || ''}`.toLowerCase();
        if (!searchableText.includes(searchLower)) return false;
      }
      
      // Salary filter
      const salary = job.salary_min || 0;
      if (salary < filters.salaryMin || salary > filters.salaryMax) return false;
      
      return true;
    });

    // Sort by score descending
    filtered.sort((a, b) => b.overall_match_score - a.overall_match_score);
    
    setFilteredJobs(filtered);
  }, [jobs, filters]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const refreshJobs = async () => {
    await fetch('/api/jobs/refresh', { method: 'POST' });
    loadJobs();
    loadStats();
  };

  const updateJobStatus = async (jobId: string, status: string) => {
    try {
      const response = await fetch(`/api/jobs/${jobId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      
      if (response.ok) {
        loadJobs();
        loadStats();
      }
    } catch (error) {
      console.error('Error updating job status:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">🎯</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Job Hunter Pro
                  </h1>
                  <p className="text-xs text-gray-500">Your AI-Powered Career Assistant</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={refreshJobs}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <span className="text-lg">🔄</span>
                <span className="font-medium">Refresh Jobs</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            🚀 Welcome to Your Job Hunting Dashboard
          </h2>
          <p className="text-lg text-gray-600">
            Discover amazing opportunities tailored to your profile and preferences
          </p>
        </div>

        {/* Stats Panel */}
        <StatsPanel stats={stats} />

        {/* Filter Panel - Prominently placed */}
        <div className="mb-8">
          <FilterPanel filters={filters} onFiltersChange={setFilters} />
        </div>

        {/* Results Section */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg border p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">💼</span>
              <h2 className="text-2xl font-bold text-gray-900">
                Job Opportunities
              </h2>
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                {filteredJobs.length} matches
              </span>
            </div>
            {filteredJobs.length > 0 && (
              <div className="text-sm text-gray-600 flex items-center space-x-2">
                <span>📊</span>
                <span>Sorted by match score</span>
              </div>
            )}
          </div>

          {loading ? (
            <div className="flex flex-col justify-center items-center py-16">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mb-4"></div>
              <p className="text-gray-600 font-medium">🔍 Finding your perfect opportunities...</p>
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-8xl mb-6">🔍</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">No jobs found</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Try adjusting your filters or search terms to discover more opportunities that match your profile.
              </p>
              <button
                onClick={() => setFilters({
                  minScore: 0,
                  status: 'all',
                  workArrangement: 'all',
                  search: '',
                  salaryMin: 0,
                  salaryMax: 200000
                })}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-medium"
              >
                🔄 Clear All Filters
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredJobs.map((job) => (
                <div key={job.id} className="transform transition-all duration-300 hover:scale-[1.02]">
                  <JobCard
                    job={job}
                    onStatusUpdate={updateJobStatus}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 py-8 border-t border-gray-200">
          <p className="text-gray-600 flex items-center justify-center space-x-2">
            <span>🤖</span>
            <span>Powered by AI • Built for your success</span>
            <span>✨</span>
          </p>
        </div>
      </div>
    </div>
  );
}
