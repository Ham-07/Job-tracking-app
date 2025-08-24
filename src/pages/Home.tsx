import { useJobs } from "../context/JobContext";
import JobCard from "../components/JobCard";

export default function Home(){
  
const { jobs } = useJobs();

return (
  <div>
  {jobs.length === 0 ? (
  <p className="text-2xl text-center text-orange-300">No jobs yet!</p>
) : (
  jobs.map(job => <JobCard key={job.id} job={job} />)
)}
  </div>
);

}













