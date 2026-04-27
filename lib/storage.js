import { DEFAULT_PROFILE, STORAGE_KEYS } from '@/lib/constants';

const isBrowser = () => typeof window !== 'undefined';

const read = (key, fallback) => {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  if (!isBrowser()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
};

export const getJobs = () => read(STORAGE_KEYS.jobs, []);
export const saveJobs = (jobs) => write(STORAGE_KEYS.jobs, jobs);

export const addJob = (job) => {
  const jobs = getJobs();
  const created = { ...job, id: crypto.randomUUID(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  saveJobs([created, ...jobs]);
  return created;
};

export const updateJob = (id, updates) => {
  const jobs = getJobs();
  const next = jobs.map((j) => (j.id === id ? { ...j, ...updates, updatedAt: new Date().toISOString() } : j));
  saveJobs(next);
  return next.find((j) => j.id === id);
};

export const deleteJob = (id) => saveJobs(getJobs().filter((j) => j.id !== id));
export const getJobById = (id) => getJobs().find((j) => j.id === id);

export const searchJobs = (query = '', filters = {}) => {
  const q = query.toLowerCase();
  let list = getJobs().filter((j) => [j.company, j.position, j.location, j.platform, j.notes].join(' ').toLowerCase().includes(q));
  if (filters.status) list = list.filter((j) => j.status === filters.status);
  if (filters.platform) list = list.filter((j) => j.platform?.toLowerCase() === filters.platform.toLowerCase());
  if (filters.sort === 'oldest') list = list.slice().sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  return list;
};

export const getStats = () => {
  const jobs = getJobs();
  const stats = { total: jobs.length, 'belum dilamar': 0, 'sudah dilamar': 0, interview: 0, ditolak: 0, diterima: 0 };
  jobs.forEach((job) => { if (stats[job.status] !== undefined) stats[job.status] += 1; });
  const nearestFollowUp = jobs.filter((j) => j.followUpDate && j.followUpStatus !== 'sudah dikirim').sort((a, b) => new Date(a.followUpDate) - new Date(b.followUpDate))[0] || null;
  return { ...stats, nearestFollowUp };
};

export const getAIHistory = () => read(STORAGE_KEYS.aiHistory, []);
export const saveAIOutput = (output) => {
  const next = [{ ...output, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...getAIHistory()];
  write(STORAGE_KEYS.aiHistory, next);
  return next[0];
};
export const deleteAIOutput = (id) => write(STORAGE_KEYS.aiHistory, getAIHistory().filter((h) => h.id !== id));
export const clearAIHistory = () => write(STORAGE_KEYS.aiHistory, []);

export const getProfile = () => read(STORAGE_KEYS.profile, DEFAULT_PROFILE);
export const saveProfile = (profile) => write(STORAGE_KEYS.profile, profile);

export const exportAllData = () => ({ jobs: getJobs(), aiHistory: getAIHistory(), profile: getProfile(), settings: read(STORAGE_KEYS.settings, {}) });
export const importAllData = (json) => {
  if (json.jobs) saveJobs(json.jobs);
  if (json.aiHistory) write(STORAGE_KEYS.aiHistory, json.aiHistory);
  if (json.profile) saveProfile(json.profile);
  if (json.settings) write(STORAGE_KEYS.settings, json.settings);
};
export const resetAllData = () => {
  [STORAGE_KEYS.jobs, STORAGE_KEYS.aiHistory, STORAGE_KEYS.profile, STORAGE_KEYS.settings].forEach((key) => isBrowser() && window.localStorage.removeItem(key));
};
