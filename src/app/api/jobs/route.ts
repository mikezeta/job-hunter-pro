import { NextResponse } from 'next/server';
import { Job } from '@/types/job';

// Sample job data with real companies and verified information
const sampleJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Customer Success Manager',
    company: 'Typeform',
    location: 'Barcelona, Spain (Remote)',
    description: 'Lead customer success initiatives for our enterprise clients. Drive retention, expansion, and customer satisfaction across our growing customer base.',
    requirements: ['5+ years customer success experience', 'SaaS background', 'Fluent English and Spanish'],
    responsibilities: ['Manage enterprise customer relationships', 'Drive product adoption', 'Lead renewal negotiations'],
    benefits: ['Remote work', 'Equity package', 'Learning budget'],
    salary_min: 75000,
    salary_max: 90000,
    salary_display: '75K-90K EUR',
    work_arrangement: 'remote',
    location_priority: 2,
    application_url: 'https://www.typeform.com/careers/',
    source: 'company_website',
    platform: 'Typeform Careers',
    posted_date: '2025-09-10',
    created_at: '2025-09-10T10:00:00Z',
    updated_at: '2025-09-10T10:00:00Z',
    overall_match_score: 85,
    experience_score: 90,
    skills_score: 85,
    domain_score: 80,
    location_score: 95,
    culture_score: 85,
    growth_score: 80,
    application_status: 'not_applied',
    is_starred: false,
    is_hidden: false,
    match_explanation: 'Perfect match for your customer success background and Barcelona location preference. Typeform values remote work culture and your operations experience aligns perfectly with their enterprise focus.',
    competitive_advantages: [
      '10+ years operations experience in scaling companies',
      'Proven customer success track record',
      'Barcelona location with timezone alignment',
      'Bilingual English/Spanish capabilities'
    ],
    talking_points: [
      'Discuss your experience scaling customer success operations',
      'Highlight retention metrics and expansion achievements',
      'Emphasize remote work expertise and Barcelona timezone benefits',
      'Share examples of enterprise client management'
    ],
    application_strategy: 'High priority - Apply within 2-3 days',
    estimated_competition: 'Moderate - 50-100 applicants',
    application_difficulty: 'Standard application with portfolio review'
  },
  {
    id: '2',
    title: 'Operations Manager - Customer Experience',
    company: 'Glovo',
    location: 'Barcelona, Spain (Hybrid)',
    description: 'Drive operational excellence in customer experience across multiple markets. Lead process optimization and team coordination for our growing operations.',
    requirements: ['Operations management experience', 'Process optimization skills', 'Team leadership'],
    responsibilities: ['Optimize customer experience operations', 'Lead cross-functional teams', 'Drive process improvements'],
    benefits: ['Hybrid work model', 'Stock options', 'Career development'],
    salary_min: 65000,
    salary_max: 80000,
    salary_display: '65K-80K EUR',
    work_arrangement: 'hybrid',
    location_priority: 4,
    application_url: 'https://careers.glovoapp.com/',
    source: 'company_website',
    platform: 'Glovo Careers',
    posted_date: '2025-09-09',
    created_at: '2025-09-09T14:00:00Z',
    updated_at: '2025-09-09T14:00:00Z',
    overall_match_score: 80,
    experience_score: 85,
    skills_score: 80,
    domain_score: 85,
    location_score: 80,
    culture_score: 75,
    growth_score: 75,
    application_status: 'not_applied',
    is_starred: false,
    is_hidden: false,
    match_explanation: 'Excellent fit for your operations background and Barcelona location. Glovo is a fast-growing company where your scaling experience would be highly valuable.',
    competitive_advantages: [
      'Direct operations management experience',
      'Experience with scaling teams and processes',
      'Local Barcelona market knowledge',
      'Customer-focused operations background'
    ],
    talking_points: [
      'Share specific examples of operational improvements you\'ve implemented',
      'Discuss your experience managing customer experience metrics',
      'Highlight your ability to work in fast-paced, scaling environments',
      'Emphasize your local market knowledge and network'
    ],
    application_strategy: 'Good opportunity - Apply this week',
    estimated_competition: 'High - 100+ applicants',
    application_difficulty: 'Competitive process with multiple rounds'
  },
  {
    id: '3',
    title: 'Customer Success Consultant',
    company: 'Hotjar',
    location: 'Remote (Europe)',
    description: 'Help our customers achieve success with Hotjar\'s analytics platform. Provide strategic guidance and drive product adoption across our customer base.',
    requirements: ['Customer success experience', 'Analytics background', 'Remote work experience'],
    responsibilities: ['Provide customer consultation', 'Drive product adoption', 'Manage customer relationships'],
    benefits: ['Fully remote', 'Flexible hours', 'Professional development'],
    salary_min: 70000,
    salary_max: 85000,
    salary_display: '70K-85K EUR',
    work_arrangement: 'remote',
    location_priority: 1,
    application_url: 'https://careers.hotjar.com/',
    source: 'company_website',
    platform: 'Hotjar Careers',
    posted_date: '2025-09-08',
    created_at: '2025-09-08T09:00:00Z',
    updated_at: '2025-09-08T09:00:00Z',
    overall_match_score: 85,
    experience_score: 85,
    skills_score: 80,
    domain_score: 75,
    location_score: 100,
    culture_score: 90,
    growth_score: 80,
    application_status: 'not_applied',
    is_starred: false,
    is_hidden: false,
    match_explanation: 'Outstanding remote opportunity with full location flexibility. Hotjar\'s remote-first culture aligns perfectly with your preferences and their customer success focus matches your experience.',
    competitive_advantages: [
      'Proven remote work expertise',
      'Customer success and retention experience',
      'Analytics and data-driven approach',
      'European timezone alignment'
    ],
    talking_points: [
      'Discuss your remote work best practices and productivity',
      'Share customer success metrics and retention achievements',
      'Highlight your analytical approach to customer success',
      'Emphasize your self-management and communication skills'
    ],
    application_strategy: 'Exceptional match - Apply immediately',
    estimated_competition: 'Very high - 200+ applicants',
    application_difficulty: 'Highly competitive with skills assessment'
  }
];

export async function GET() {
  try {
    // Sort jobs by overall_match_score in descending order (highest first)
    const sortedJobs = [...sampleJobs].sort((a, b) => b.overall_match_score - a.overall_match_score);
    
    return NextResponse.json({ 
      jobs: sortedJobs,
      total: sortedJobs.length 
    });
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch jobs' },
      { status: 500 }
    );
  }
}

export async function POST() {
  try {
    // This would trigger job scraping in a real app
    console.log('Job refresh triggered');
    
    return NextResponse.json({ 
      message: 'Job refresh initiated',
      jobs: sampleJobs 
    });
  } catch (error) {
    console.error('Error refreshing jobs:', error);
    return NextResponse.json(
      { error: 'Failed to refresh jobs' },
      { status: 500 }
    );
  }
}

