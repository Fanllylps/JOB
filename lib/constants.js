export const STORAGE_KEYS = {
  jobs: 'lokermate_jobs',
  aiHistory: 'lokermate_ai_history',
  profile: 'lokermate_profile',
  settings: 'lokermate_settings'
};

export const JOB_STATUSES = ['belum dilamar', 'sudah dilamar', 'interview', 'ditolak', 'diterima'];

export const AI_TYPES = [
  { value: 'chat_hr', label: 'Chat HR' },
  { value: 'follow_up', label: 'Follow-up' },
  { value: 'job_analysis', label: 'Analisis Kecocokan' },
  { value: 'interview_prep', label: 'Persiapan Interview' },
  { value: 'cv_bullet', label: 'CV Bullet' },
  { value: 'intro', label: 'Perkenalan 30 detik' }
];

export const DEFAULT_PROFILE = {
  name: 'Muhammad Alfan Januar',
  education: 'SMK RPL',
  location: 'Bandung',
  interests: 'technology, gadget, retail, customer service',
  experience: '6-month internship',
  targetRoles: 'Product Consultant, Sales Counter HP, Retail Staff, Waiters'
};
