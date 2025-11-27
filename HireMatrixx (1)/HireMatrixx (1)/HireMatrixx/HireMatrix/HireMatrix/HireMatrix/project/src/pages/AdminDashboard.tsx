import { useState, useEffect } from 'react';
import { Sidebar } from '../components/admin/SideBar';
import { JobForm } from '../components/admin/JobForm';
import { InternshipForm } from '../components/admin/InternshipForm';
import { Job, Internship, Employer } from '../types/admin';
import { FeedbackSection } from '../components/admin/FeedbackSection';
import { EmployerList } from '../components/admin/EmployerList';
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";
import { db } from "../config/firebase"; // Import Firebase

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState('jobs');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [internships, setInternships] = useState<Internship[]>([]);
  const [employers, setEmployers] = useState<Employer[]>([]);
  const [jobToEdit, setJobToEdit] = useState<Job | null>(null);
  const [internshipToEdit, setInternshipToEdit] = useState<Internship | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [jobsSnapshot, internshipsSnapshot] = await Promise.all([
          getDocs(collection(db, "jobs")),
          getDocs(collection(db, "internships"))
        ]);

        const jobsData = jobsSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Job[];

        const internshipsData = internshipsSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Internship[];

        setJobs(jobsData);
        setInternships(internshipsData);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("Failed to fetch data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleJobSubmit = (job: Job) => {
    setJobs(prev => {
      const index = prev.findIndex(j => j.id === job.id);
      if (index >= 0) {
        const newJobs = [...prev];
        newJobs[index] = job;
        return newJobs;
      }
      return [...prev, job];
    });
    setJobToEdit(null);
  };

  const handleInternshipSubmit = (internship: Internship) => {
    setInternships(prev => {
      const index = prev.findIndex(i => i.id === internship.id);
      if (index >= 0) {
        const newInternships = [...prev];
        newInternships[index] = internship;
        return newInternships;
      }
      return [...prev, internship];
    });
    setInternshipToEdit(null);
  };

  const handleDeleteJob = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      try {
        await deleteDoc(doc(db, "jobs", id));
        setJobs(prev => prev.filter(job => job.id !== id));
      } catch (error) {
        console.error("Error deleting job:", error);
        setError("Failed to delete job. Please try again.");
      }
    }
  };

  const handleDeleteInternship = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this internship?")) {
      try {
        await deleteDoc(doc(db, "internships", id));
        setInternships(prev => prev.filter(internship => internship.id !== id));
      } catch (error) {
        console.error("Error deleting internship:", error);
        setError("Failed to delete internship. Please try again.");
      }
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />

      <main className="flex-1 p-8">
        {activeSection === 'jobs' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Manage Post a Job</h2>
            <JobForm
              jobToEdit={jobToEdit}
              onSubmit={handleJobSubmit}
              onCancel={() => setJobToEdit(null)}
              onDelete={handleDeleteJob}
            />

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Existing Jobs</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map(job => (
                  <div key={job.id} className="bg-white p-6 rounded-lg shadow">
                    <h4 className="text-lg font-semibold mb-2">{job.jobTitle}</h4>
                    <p className="text-gray-600 mb-2">{job.companyName}</p>
                    <p className="text-gray-600 mb-2">Last Date: {job.lastDate}</p>
                    <p className="text-gray-600 mb-2">Salary: {job.salary}</p>
                    <p className="text-gray-600 mb-2">Eligibility: {job.eligibility}</p>
                    <p className="text-gray-600 mb-2">Location: {job.location}</p>
                    <p className="text-gray-600 mb-2">Description: {job.description}</p>
                    <a href={job.applyLink} className="text-blue-500 hover:underline">
                      Apply Here
                    </a>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => setJobToEdit(job)}
                        className="text-blue-500 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteJob(job.id)}
                        className="text-red-500 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'internships' && (
          <div>
            <InternshipForm
              internshipToEdit={internshipToEdit}
              onSubmit={handleInternshipSubmit}
              onCancel={() => setInternshipToEdit(null)}
              onDelete={handleDeleteInternship}
            />

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Existing Internships</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {internships.map(internship => (
                  <div key={internship.id} className="bg-white p-6 rounded-lg shadow">
                    <h4 className="text-lg font-semibold mb-2">{internship.title}</h4>
                    <p className="text-gray-600 mb-2">{internship.companyName}</p>
                    <p className="text-gray-600 mb-2">Type: {internship.type}</p>
                    <p className="text-gray-600 mb-2">Last Date: {internship.lastDate}</p>
                    <p className="text-gray-600 mb-2">Location: {internship.location}</p>
                    <p className="text-gray-600 mb-2">Description: {internship.description}</p>
                    <a href={internship.applyLink} className="text-blue-500 hover:underline">
                      Apply Here
                    </a>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => setInternshipToEdit(internship)}
                        className="text-blue-500 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteInternship(internship.id)}
                        className="text-red-500 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'feedback' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Feedback Management</h2>
            <FeedbackSection />
          </div>
        )}

        {activeSection === 'employers' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Registered Employers</h2>
            <EmployerList />
          </div>
        )}
      </main>
    </div>
  );
}
