'use client';

import { JobFilters } from '@/types/job';

interface FilterPanelProps {
  filters: JobFilters;
  onFiltersChange: (filters: JobFilters) => void;
}

export default function FilterPanel({ filters, onFiltersChange }: FilterPanelProps) {
  const updateFilter = (key: keyof JobFilters, value: string | number) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6 mb-6">
      <div className="flex items-center space-x-3 mb-6">
        <span className="text-2xl">🎛️</span>
        <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Smart Filters & Search
        </h3>
        <span className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
          Find Your Perfect Match
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Search */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
            <span>🔍</span>
            <span>Search Jobs</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
              placeholder="Company, title, location..."
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-white/50 backdrop-blur-sm"
            />
            {filters.search && (
              <button
                onClick={() => updateFilter('search', '')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Min Score */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
            <span>⭐</span>
            <span>Min Score: {filters.minScore}</span>
          </label>
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max="100"
              value={filters.minScore}
              onChange={(e) => updateFilter('minScore', parseInt(e.target.value))}
              className="w-full h-3 bg-gradient-to-r from-red-200 via-yellow-200 to-green-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>0 🔴</span>
              <span>50 🟡</span>
              <span>100 🟢</span>
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
            <span>📋</span>
            <span>Application Status</span>
          </label>
          <select
            value={filters.status}
            onChange={(e) => updateFilter('status', e.target.value)}
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-white/50 backdrop-blur-sm"
          >
            <option value="all">🌟 All Statuses</option>
            <option value="not_applied">⚪ Not Applied</option>
            <option value="applied">🔵 Applied</option>
            <option value="interviewing">🟡 Interviewing</option>
            <option value="rejected">🔴 Rejected</option>
            <option value="offer">🟢 Offer</option>
          </select>
        </div>

        {/* Work Arrangement */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
            <span>🏠</span>
            <span>Work Arrangement</span>
          </label>
          <select
            value={filters.workArrangement}
            onChange={(e) => updateFilter('workArrangement', e.target.value)}
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-white/50 backdrop-blur-sm"
          >
            <option value="all">🌍 All Types</option>
            <option value="remote">🏠 Remote</option>
            <option value="hybrid">🔄 Hybrid</option>
            <option value="onsite">🏢 On-site</option>
          </select>
        </div>
      </div>

      {/* Salary Range */}
      <div className="mt-6 space-y-3">
        <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
          <span>💰</span>
          <span>Salary Range: €{filters.salaryMin.toLocaleString()} - €{filters.salaryMax.toLocaleString()}</span>
        </label>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Minimum Salary</label>
            <input
              type="range"
              min="0"
              max="200000"
              step="5000"
              value={filters.salaryMin}
              onChange={(e) => updateFilter('salaryMin', parseInt(e.target.value))}
              className="w-full h-3 bg-gradient-to-r from-green-200 to-blue-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div>
            <label className="text-xs text-gray-600 mb-1 block">Maximum Salary</label>
            <input
              type="range"
              min="0"
              max="200000"
              step="5000"
              value={filters.salaryMax}
              onChange={(e) => updateFilter('salaryMax', parseInt(e.target.value))}
              className="w-full h-3 bg-gradient-to-r from-blue-200 to-purple-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>💸 €0</span>
          <span>💼 €100k</span>
          <span>💎 €200k</span>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center space-x-2 mb-3">
          <span>⚡</span>
          <span className="text-sm font-semibold text-gray-700">Quick Filters</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => updateFilter('minScore', 90)}
            className="px-4 py-2 bg-gradient-to-r from-green-100 to-green-200 text-green-800 rounded-xl text-sm font-medium hover:from-green-200 hover:to-green-300 transition-all duration-300 transform hover:scale-105 shadow-sm"
          >
            🌟 Exceptional (90+)
          </button>
          <button
            onClick={() => updateFilter('minScore', 80)}
            className="px-4 py-2 bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 rounded-xl text-sm font-medium hover:from-blue-200 hover:to-blue-300 transition-all duration-300 transform hover:scale-105 shadow-sm"
          >
            ⭐ Excellent (80+)
          </button>
          <button
            onClick={() => updateFilter('workArrangement', 'remote')}
            className="px-4 py-2 bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 rounded-xl text-sm font-medium hover:from-purple-200 hover:to-purple-300 transition-all duration-300 transform hover:scale-105 shadow-sm"
          >
            🏠 Remote Only
          </button>
          <button
            onClick={() => updateFilter('status', 'not_applied')}
            className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 rounded-xl text-sm font-medium hover:from-gray-200 hover:to-gray-300 transition-all duration-300 transform hover:scale-105 shadow-sm"
          >
            📝 Not Applied
          </button>
          <button
            onClick={() => onFiltersChange({
              minScore: 0,
              status: 'all',
              workArrangement: 'all',
              search: '',
              salaryMin: 0,
              salaryMax: 200000
            })}
            className="px-4 py-2 bg-gradient-to-r from-red-100 to-red-200 text-red-800 rounded-xl text-sm font-medium hover:from-red-200 hover:to-red-300 transition-all duration-300 transform hover:scale-105 shadow-sm"
          >
            🔄 Clear All
          </button>
        </div>
      </div>
    </div>
  );
}

