import React from "react";

const About: React.FC = () => {
  return (
    <section className="bg-gray-50 min-h-screen flex items-center justify-center px-4">
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          About JobTracker
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          JobTracker is your personal tool for managing job applications in one place.  
          Keep track of every job you’ve applied to, from the initial application  
          to interviews and offers — all in an organized, easy-to-use dashboard.
        </p>
        <p className="text-gray-600 text-base leading-relaxed">
          Whether you’re applying to internships, remote jobs, or your dream  
          company, JobTracker helps you stay on top of deadlines, avoid  
          missed opportunities, and visualize your job search progress.
        </p>
      </div>
    </section>
  );
};

export default About;
