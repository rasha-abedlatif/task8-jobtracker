import React, { createContext, useContext, useState, useEffect } from 'react';
import { saveJobsToStorage, getJobsFromStorage } from '../utils/storage';

const JobContext = createContext();
export const useJobContext = () => useContext(JobContext);

//  Use utility to get from storage
const initialJobs = getJobsFromStorage();

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState(initialJobs);

  useEffect(() => {
    saveJobsToStorage(jobs); //  Use utility to save to storage
  }, [jobs]);

  const addJob = (job) => setJobs([...jobs, job]);

  const updateJob = (id, updatedJob) => {
    setJobs(jobs.map((job) => (job.id === id ? updatedJob : job)));
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const exportJobs = () => {
    const dataStr = JSON.stringify(jobs, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'job-applications.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJobs = (jobArray) => {
    setJobs(jobArray);
  };

  const value = {
    jobs,
    addJob,
    updateJob,
    deleteJob,
    importJobs,
    exportJobs,
  };

  return <JobContext.Provider value={value}>{children}</JobContext.Provider>;
};
