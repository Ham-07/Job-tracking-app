// src/components/JobCard.tsx

import type { Job } from '../context/JobContext'
import { useJobs } from '../context/JobContext'
import { Link } from 'react-router-dom'

interface JobCardProps {
  job: Job
}

export default function JobCard({ job }: JobCardProps) {
  const { deleteJob } = useJobs()

  return (
    <div className="border p-4 mb-4 rounded">
      <h2 className="text-xl font-bold">{job.position}</h2>
      <p>{job.company} - {job.location} </p>
      <p>{job.status} &nbsp; &nbsp; {job.type}</p>

      <div className="flex gap-4 mt-2">
        <Link to={`/user/${job.id}`} className="text-blue-500 underline">Edit</Link>
        <button
          onClick={() => deleteJob(job.id)}
          className="text-red-500"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

