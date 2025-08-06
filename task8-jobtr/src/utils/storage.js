// src/utils/storage.js

const STORAGE_KEY = 'jobs_data';

export function saveJobsToStorage(jobs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
}

export function getJobsFromStorage() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function clearJobsStorage() {
  localStorage.removeItem(STORAGE_KEY);
}
