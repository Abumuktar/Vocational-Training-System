export const BRAND = {
  name: 'SkillForge',
  tagline: 'Master Real Skills, Virtually',
  description: 'Digital Vocational Skills Training and Simulation Platform',
};

export const LEVELS = [
  { id: 1, name: 'Foundation', description: 'Introduction to the trade, basic terminology, safety and tool identification' },
  { id: 2, name: 'Intermediate', description: 'Basic practical procedures, equipment handling and simple troubleshooting' },
  { id: 3, name: 'Advanced', description: 'Complex practical tasks, diagnostics, problem-solving and multi-stage procedures' },
  { id: 4, name: 'Professional', description: 'Integrated practical challenges, workplace scenarios and occupational readiness' },
];

export const SUBSCRIPTION_PLANS = [
  {
    id: 'free',
    name: 'Explorer',
    price: 0,
    period: 'forever',
    features: [
      'Access to 1 vocational course',
      '2 simulations per month',
      'Basic learning materials',
      'Progress tracking',
    ],
  },
  {
    id: 'monthly',
    name: 'Apprentice',
    price: 4999,
    period: 'month',
    features: [
      'Access to all vocational courses',
      'Unlimited simulations',
      'AI learning assistant',
      'Full progress tracking',
      'Digital certificates',
      'Practical assessments',
    ],
    popular: true,
  },
  {
    id: 'quarterly',
    name: 'Craftsman',
    price: 12999,
    period: 'quarter',
    features: [
      'Everything in Apprentice',
      'Priority AI assistance',
      'Advanced simulations',
      'Competency records',
      'Downloadable resources',
      'Offline learning',
    ],
  },
  {
    id: 'annual',
    name: 'Master',
    price: 39999,
    period: 'year',
    features: [
      'Everything in Craftsman',
      'All premium resources',
      'Expert mentorship access',
      'Industry certification prep',
      'Career guidance',
      'Early access to new courses',
    ],
  },
];

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Explore Skills', path: '/explore' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
];

export const DASHBOARD_NAV = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Academy', path: '/dashboard/academy', icon: 'GraduationCap' },
  { label: 'My Courses', path: '/dashboard/courses', icon: 'BookOpen' },
  { label: 'Workshop', path: '/dashboard/workshop', icon: 'Wrench' },
  { label: 'Assessments', path: '/dashboard/assessments', icon: 'ClipboardCheck' },
  { label: 'Progress', path: '/dashboard/progress', icon: 'TrendingUp' },
  { label: 'Certificates', path: '/dashboard/certificates', icon: 'Award' },
  { label: 'Achievements', path: '/dashboard/achievements', icon: 'Trophy' },
];
