import { createContext, useContext, useState, useEffect } from "react";

export type Job = {
  id:string,
  position: string;
  company: string;
  location: string;
  status: string;
  type: string;

};

type JobContextType = {
  jobs: Job[];
  addJob: (job: Job) => void;
  deleteJob:(id:string)=>void;
  updateJob:(updatedJob:Job)=>void;
};

const JobContext = createContext<JobContextType | null>(null);

export const JobProvider = ({ children }: { children: React.ReactNode }) => {
   const [jobs, setJobs] = useState<Job[]>(() => {
    // Load from localStorage only once on first render!
    const storedJobs = localStorage.getItem('jobs')
    return storedJobs ? JSON.parse(storedJobs) : []
  })

 

  // Save jobs to localStorage whenever jobs change
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (job:Job) => {
    setJobs((prev) => [...prev, job,]);
  };

const deleteJob = (id: string) => {
  setJobs(prev => {
    const updatedJobs = prev.filter(item => item.id !== id);
    localStorage.setItem("jobs", JSON.stringify(updatedJobs));
    return updatedJobs;
  });
};
const updateJob=(updatedJob:any)=>{
       setJobs(prev =>
    prev.map(job => (job.id === updatedJob.id ? updatedJob : job))
  );

     
}
  return (
    <JobContext.Provider value={{ jobs, addJob,deleteJob,updateJob }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) throw new Error("useJobs must be used within JobProvider");
  return context;
};














