import React, { useState, useEffect } from 'react';
import { collection, deleteDoc, setDoc, getDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import axios from 'axios';

interface JobData {
  id: string;
  jobTitle: string;
  companyName: string;
  description: string;
  location: string;
  lastDate: string;
  salary: string;
  eligibility: string;
  applyLink: string;
}

interface JobFormProps {
  jobToEdit: JobData | null;
  onSubmit: (job: JobData) => void;
  onCancel: () => void;
  onDelete?: (id: string) => void;
}

export const JobForm: React.FC<JobFormProps> = ({ jobToEdit, onSubmit, onCancel, onDelete }) => {
  const [currentJob, setCurrentJob] = useState<JobData>({
    id: '',
    jobTitle: '',
    companyName: '',
    description: '',
    location: '',
    lastDate: '',
    salary: '',
    eligibility: '',
    applyLink: ''
  });

  useEffect(() => {
    if (jobToEdit) {
      setCurrentJob(jobToEdit);
    }
  }, [jobToEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (currentJob.id) {
        // Update existing job
        const jobRef = doc(db, 'jobs', currentJob.id);
        await updateDoc(jobRef, { ...currentJob });
      } else {
        // Create new job with a generated ID
        const jobsCollectionRef = collection(db, 'jobs');
        const newJobRef = doc(jobsCollectionRef);
        await setDoc(newJobRef, { ...currentJob, id: newJobRef.id, timestamp: new Date() });
        setCurrentJob((prev) => ({ ...prev, id: newJobRef.id }));
      }

      // Send notification after saving the job
      await axios.post('http://localhost:3001/api/send-notifications', currentJob);

      onSubmit(currentJob);
      resetForm();
      alert('Job saved and notifications sent successfully!');
    } catch (error) {
      console.error('Error saving job or sending notifications:', error);
      alert('Error saving job or sending notifications. Please check the server logs for more details.');
    }
  };

  const resetForm = () => {
    setCurrentJob({
      id: '',
      jobTitle: '',
      companyName: '',
      description: '',
      location: '',
      lastDate: '',
      salary: '',
      eligibility: '',
      applyLink: ''
    });
  };

  const handleDelete = async () => {
    if (currentJob.id && onDelete) {
      try {
        const jobRef = doc(db, 'jobs', currentJob.id);
        await deleteDoc(jobRef);
        onDelete(currentJob.id);
        resetForm();
        alert('Job deleted successfully!');
      } catch (error) {
        console.error('Error deleting job:', error);
        alert('Error deleting job. Please try again.');
      }
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Manage Jobs</h2>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-6">{currentJob.id ? 'Edit Job' : 'Post a Job'}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
            <input
              type="text"
              value={currentJob.jobTitle}
              onChange={(e) => setCurrentJob({ ...currentJob, jobTitle: e.target.value })}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
              required
              placeholder="Enter job title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
            <input
              type="text"
              value={currentJob.companyName}
              onChange={(e) => setCurrentJob({ ...currentJob, companyName: e.target.value })}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
              required
              placeholder="Enter company name"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            value={currentJob.description}
            onChange={(e) => setCurrentJob({ ...currentJob, description: e.target.value })}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 h-32"
            required
            placeholder="Enter job description"
          />
        </div>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              value={currentJob.location}
              onChange={(e) => setCurrentJob({ ...currentJob, location: e.target.value })}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
              required
              placeholder="Enter Location"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Last Date to Apply</label>
            <input
              type="date"
              value={currentJob.lastDate}
              onChange={(e) => setCurrentJob({ ...currentJob, lastDate: e.target.value })}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Salary</label>
            <input
              type="text"
              value={currentJob.salary}
              onChange={(e) => setCurrentJob({ ...currentJob, salary: e.target.value })}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
              required
              placeholder="Enter Salary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Eligibility</label>
            <input
              type="text"
              value={currentJob.eligibility}
              onChange={(e) => setCurrentJob({ ...currentJob, eligibility: e.target.value })}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
              required
              placeholder="Enter Eligibility"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Apply Link</label>
          <input
            type="url"
            value={currentJob.applyLink}
            onChange={(e) => setCurrentJob({ ...currentJob, applyLink: e.target.value })}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
            required
            placeholder="Enter application URL"
          />
        </div>
        <div className="flex gap-4 mt-6">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            {currentJob.id ? 'Update Job' : 'Save Job'}
          </button>
          <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
            Cancel
          </button>
          {currentJob.id && (
            <button type="button" onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
              Delete Job
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
