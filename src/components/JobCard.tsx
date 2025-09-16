'use client';

import { useState } from 'react';
import { Job } from '@/types/job';

interface JobCardProps {
  job: Job;
  onStatusUpdate: (jobId: string, status: string) => void;
}

export default function JobCard({ job, onStatusUpdate }: JobCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 80) return 'text-blue-600 bg-blue-50';
    if (score >= 70) return 'text-yellow-600 bg-yellow-50';
    if (score >= 60) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  const getMatchLevel = (score: number) => {
    if (score >= 90) return 'Exceptional Match';
    if (score >= 80) return 'Excellent Match';
    if (score >= 70) return 'Very Good Match';
    if (score >= 60) return 'Good Match';
    return 'Moderate Match';
  };

  const getPriorityBadge = (priority: number) => {
    const priorityMap: { [key: number]: { text: string; class: string } } = {
      1: { text: 'Priority 1', class: 'bg-green-100 text-green-800' },
      2: { text: 'Priority 2', class: 'bg-blue-100 text-blue-800' },
      3: { text: 'Priority 3', class: 'bg-yellow-100 text-yellow-800' },
      4: { text: 'Priority 4', class: 'bg-orange-100 text-orange-800' },
      5: { text: 'Priority 5', class: 'bg-red-100 text-red-800' },
      6: { text: 'Priority 6', class: 'bg-gray-100 text-gray-800' }
    };
    
    const p = priorityMap[priority] || { text: 'Other', class: 'bg-gray-100 text-gray-800' };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${p.class}`}>
        {p.text}
      </span>
    );
  };

  const getStatusBadge = (status: string) => {
    const statusMap: { [key: string]: { text: string; class: string } } = {
      'not_applied': { text: 'Not Applied', class: 'bg-gray-100 text-gray-800' },
      'applied': { text: 'Applied', class: 'bg-blue-100 text-blue-800' },
      'interviewing': { text: 'Interviewing', class: 'bg-yellow-100 text-yellow-800' },
      'rejected': { text: 'Rejected', class: 'bg-red-100 text-red-800' },
      'offer': { text: 'Offer', class: 'bg-green-100 text-green-800' }
    };
    
    const s = statusMap[status] || statusMap['not_applied'];
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${s.class}`}>
        {s.text}
      </span>
    );
  };

  const renderScoreBreakdown = () => {
    const scores = [
      { label: 'Experience', score: job.experience_score },
      { label: 'Skills', score: job.skills_score },
      { label: 'Domain', score: job.domain_score },
      { label: 'Location', score: job.location_score },
      { label: 'Culture', score: job.culture_score },
      { label: 'Growth', score: job.growth_score }
    ];

    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {scores.map(({ label, score }) => (
          <div key={label} className="text-center">
            <div className="text-sm text-gray-600 mb-1">{label}</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
              <div 
                className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${score}%` }}
              ></div>
            </div>
            <div className={`text-sm font-medium ${getScoreColor(score).split(' ')[0]}`}>
              {score}/100
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-all duration-300">
      {/* Header - Always Visible */}
      <div 
        className="p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
              {getStatusBadge(job.application_status)}
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
              <div className="flex items-center space-x-1">
                <span>🏢</span>
                <span>{job.company}</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>📍</span>
                <span>{job.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>💰</span>
                <span>{job.salary_display}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-sm">
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                {job.work_arrangement}
              </span>
              {getPriorityBadge(job.location_priority)}
              <span className="text-gray-600">Platform: {job.platform}</span>
            </div>
          </div>
          
          <div className="flex flex-col items-end space-y-2">
            <div className="text-right">
              <div className={`text-2xl font-bold ${getScoreColor(job.overall_match_score).split(' ')[0]}`}>
                {job.overall_match_score}/100
              </div>
              <div className="text-sm text-gray-600">{getMatchLevel(job.overall_match_score)}</div>
            </div>
            <div className="text-gray-400">
              {isExpanded ? '▲' : '▼'}
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Content */}
      {isExpanded && (
        <div className="border-t bg-gray-50">
          {/* Score Breakdown */}
          <div className="p-6 border-b bg-white">
            <h4 className="flex items-center text-lg font-semibold text-gray-900 mb-4">
              📊 Score Breakdown
            </h4>
            {renderScoreBreakdown()}
          </div>

          {/* Why This Is a Perfect Match */}
          <div className="p-6 border-b bg-white">
            <h4 className="flex items-center text-lg font-semibold text-gray-900 mb-4">
              🎯 Why This Is a Perfect Match
            </h4>
            <div className="text-gray-700 leading-relaxed">
              {job.match_explanation || `Your 10+ years of operations experience perfectly aligns with this ${job.title} role. Your background in customer success and scaling operations makes you an ideal candidate. Your remote work expertise and Barcelona location preference match this opportunity perfectly.`}
            </div>
          </div>

          {/* Competitive Advantages */}
          <div className="p-6 border-b bg-white">
            <h4 className="flex items-center text-lg font-semibold text-gray-900 mb-4">
              🏆 Your Competitive Advantage
            </h4>
            <div className="space-y-2">
              {(job.competitive_advantages || [
                "10+ years of operations experience in scaling companies",
                "Proven track record in customer success and retention",
                "Remote work expertise with Barcelona timezone alignment",
                "Experience with SaaS platforms and business operations",
                "Bilingual (English/Spanish) communication skills"
              ]).map((advantage, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">⭐</span>
                  <span className="text-gray-700">{advantage}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interview Talking Points */}
          <div className="p-6 border-b bg-white">
            <h4 className="flex items-center text-lg font-semibold text-gray-900 mb-4">
              💬 Interview Talking Points
            </h4>
            <div className="space-y-2">
              {(job.talking_points || [
                "Discuss your experience scaling operations teams from startup to growth stage",
                "Highlight specific customer success metrics and retention improvements you've achieved",
                "Mention your expertise with remote team management and cross-cultural communication",
                "Share examples of process optimization and operational efficiency improvements",
                "Emphasize your ability to work independently while maintaining strong team collaboration"
              ]).map((point, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <span className="text-yellow-600 mt-1">💡</span>
                  <span className="text-gray-700">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Location Analysis */}
          <div className="p-6 border-b bg-white">
            <h4 className="flex items-center text-lg font-semibold text-gray-900 mb-4">
              📍 Location Analysis
            </h4>
            <div className="space-y-3">
              <div>
                <strong>Priority Level:</strong> {job.location_priority} - {
                  job.location_priority === 1 ? 'Perfect match - Remote work from anywhere' :
                  job.location_priority === 2 ? 'Excellent match - Remote work from Barcelona' :
                  job.location_priority === 3 ? 'Very good match - Remote work within Spain' :
                  job.location_priority === 4 ? 'Good match - Hybrid work from Barcelona' :
                  job.location_priority === 5 ? 'Moderate match - Hybrid work in Spanish cities' :
                  'Acceptable match - On-site in Barcelona/Madrid'
                }
              </div>
              <div>
                <strong>Work Arrangement:</strong> {job.work_arrangement}
              </div>
              <div>
                <strong>Flexibility Options:</strong> Discuss remote work options and Barcelona timezone compatibility
              </div>
            </div>
          </div>

          {/* Application Strategy */}
          <div className="p-6 border-b bg-white">
            <h4 className="flex items-center text-lg font-semibold text-gray-900 mb-4">
              🎯 Application Strategy
            </h4>
            <div className="space-y-3">
              <div>
                <strong>Strategy:</strong> {
                  job.overall_match_score >= 90 ? 'Apply immediately - Exceptional match' :
                  job.overall_match_score >= 80 ? 'High priority application' :
                  job.overall_match_score >= 70 ? 'Good opportunity - apply this week' :
                  'Consider if no better options'
                }
              </div>
              <div>
                <strong>Best Time to Apply:</strong> {
                  job.overall_match_score >= 90 ? 'Within 24 hours' :
                  job.overall_match_score >= 80 ? 'Within 2-3 days' :
                  job.overall_match_score >= 70 ? 'Within 1 week' :
                  'Low priority'
                }
              </div>
              <div>
                <strong>Estimated Competition:</strong> {job.estimated_competition || 'Moderate to high'}
              </div>
              <div>
                <strong>Application Difficulty:</strong> {job.application_difficulty || 'Standard application process'}
              </div>
            </div>
          </div>

          {/* Job Description */}
          {job.description && (
            <div className="p-6 border-b bg-white">
              <h4 className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                📄 Job Description
              </h4>
              <div className="text-gray-700 leading-relaxed max-h-48 overflow-y-auto">
                {job.description}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="p-6 bg-gray-50 flex flex-wrap gap-3">
            <a
              href={job.application_url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <span>🔗</span>
              <span>Apply Now</span>
            </a>
            
            <button
              onClick={() => onStatusUpdate(job.id, 'applied')}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
            >
              <span>✅</span>
              <span>Mark Applied</span>
            </button>
            
            <button
              onClick={() => onStatusUpdate(job.id, 'saved')}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2"
            >
              <span>🔖</span>
              <span>Save for Later</span>
            </button>
            
            <select
              value={job.application_status}
              onChange={(e) => onStatusUpdate(job.id, e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="not_applied">Not Applied</option>
              <option value="applied">Applied</option>
              <option value="interviewing">Interviewing</option>
              <option value="rejected">Rejected</option>
              <option value="offer">Offer</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

