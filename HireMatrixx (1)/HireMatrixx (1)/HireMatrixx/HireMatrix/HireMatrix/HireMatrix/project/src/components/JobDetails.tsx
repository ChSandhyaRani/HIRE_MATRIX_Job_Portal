import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from "firebase/firestore";
import { db } from "../config/firebase"; // Import Firebase

interface Job {
  id: string;
  title: string;
  companyName: string;
  jobTitle: string;
  lastDate: string;
  salary: string;
  eligibility: string;
  location: string;
  description: string;
  applyLink: string;
}

const JobDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("Job ID is missing.");
      setLoading(false);
      return;
    }

    const fetchJobDetails = async () => {
      try {
        const jobDoc = await getDoc(doc(db, "jobs", id));
        if (jobDoc.exists()) {
          const jobData = jobDoc.data();
          const formattedJob = {
            id: jobDoc.id,
            title: jobData.title || jobData.jobTitle,
            companyName: jobData.companyName || jobData.company,
            jobTitle: jobData.jobTitle || jobData.title,
            lastDate: jobData.lastDate,
            salary: jobData.salary,
            eligibility: jobData.eligibility,
            location: jobData.location,
            description: jobData.description || "No description available",
            applyLink: jobData.applyLink || jobData.applyUrl
          };
          setJob(formattedJob);
        } else {
          setError("Job not found.");
        }
      } catch (error) {
        setError("Error fetching job details.");
        console.error("Error fetching job details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails();
  }, [id]);

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (error) {
    return <div className="flex items-center justify-center h-screen text-red-500">{error}</div>;
  }

  if (!job) {
    return <div className="flex items-center justify-center h-screen">Job not found.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-lg my-8 border border-gray-200">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">{job.title}</h1>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">{job.companyName}</h2>
        <p className="text-gray-600"><strong>Location:</strong> {job.location}</p>
      </div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-3">Job Details</h3>
        <div className="space-y-2">
          <p className="text-gray-700"><strong>Job Title:</strong> {job.jobTitle}</p>
          <p className="text-gray-700"><strong>Salary:</strong> {job.salary}</p>
          <p className="text-gray-700"><strong>Eligibility:</strong> {job.eligibility}</p>
          <p className="text-gray-700"><strong>Last Date to Apply:</strong> {new Date(job.lastDate).toLocaleDateString()}</p>
        </div>
      </div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-3">Job Description</h3>
        <p className="text-gray-700">{job.description}</p>
      </div>
      <div className="mt-8 text-center">
        <a
          href={job.applyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
        >
          Apply Now
        </a>
      </div>
    </div>
  );
};

export default JobDetails;
