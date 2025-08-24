import { useState } from "react";
import { v4 as uuidv4 } from 'uuid'
import { useJobs } from "../context/JobContext";
import type { Job } from "../context/JobContext";
import { useNavigate } from 'react-router-dom';


export default function JobForm() {

  const navigate = useNavigate();
  const {addJob}=useJobs();
  const [formData, setFormData] = useState<Job>({
    id:"",
    position: "",
    company: "",
    location: "",
    status: "Pending",
    type: "Full-Time",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = uuidv4();
const newJob = {
  ...formData,
  id,
  createdAt: new Date(),
}
    
    console.log("Form submitted:", formData);
    addJob(newJob);
    setFormData({
      id:"",
      position: "",
    company: "",
    location: "",
    status: "Pending",
    type: "Full-Time",})
    
    navigate("/");
  };

  return (
  <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-lg mt-12">
  <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center font-sans tracking-tight">
    📋 Add a New Job
  </h1>
  <form onSubmit={handleSubmit} className="space-y-5 text-gray-700 font-medium">

    <input
      type="text"
      name="position"
      placeholder="e.g. Frontend Developer"
      value={formData.position}
      onChange={handleChange}
      className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-500 focus:ring-1 rounded-xl px-5 py-3 placeholder-gray-400 text-base transition duration-150 ease-in-out"
    />

    <input
      type="text"
      name="company"
      placeholder="Company Name"
      value={formData.company}
      onChange={handleChange}
      className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-500 focus:ring-1 rounded-xl px-5 py-3 placeholder-gray-400 text-base"
    />

    <input
      type="text"
      name="location"
      placeholder="Job Location"
      value={formData.location}
      onChange={handleChange}
      className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-500 focus:ring-1 rounded-xl px-5 py-3 placeholder-gray-400 text-base"
    />

    <div className="flex gap-4">
      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
        className="flex-1 border border-gray-300 focus:border-blue-500 focus:ring-blue-500 focus:ring-1 rounded-xl px-5 py-3 text-base"
      >
       
        <option>Pending</option>
        <option>Interview</option>
        <option>Declined</option>
        <option>Hired</option>
      </select>

      <select
        name="type"
        value={formData.type}
        onChange={handleChange}
        className="flex-1 border border-gray-300 focus:border-blue-500 focus:ring-blue-500 focus:ring-1 rounded-xl px-5 py-3 text-base"
      >
        
        <option>Full-Time</option>
        <option>Part-Time</option>
        <option>Remote</option>
        <option>Internship</option>
      </select>
    </div>

    <button
      type="submit"
      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-lg tracking-wide transition-all duration-200 ease-in-out shadow-md"
    >
       Add Job
    </button>
  </form>
</div>

  );
}