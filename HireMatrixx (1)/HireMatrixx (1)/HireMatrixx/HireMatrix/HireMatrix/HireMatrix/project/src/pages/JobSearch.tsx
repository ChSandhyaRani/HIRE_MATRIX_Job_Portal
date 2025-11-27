import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase"; // Import Firebase

interface Job {
  type: string;
  company: string;
  role: string;
  location: string;
  salary: string;
  description: string;
  requirements: string[];
  applyUrl: string;
}

const governmentJobs: Job[] = [
  {
    type: 'government',
    company: 'Federal Bureau',
    role: 'Financial Analyst',
    location: 'Washington, D.C.',
    salary: '$75,000 - $90,000/year',
    description: 'As a member of the Federal Bureau, you will play a key role in shaping public policy, analyzing complex data, and contributing to the development of legislative measures that impact the nation.',
    requirements: [
      'Master\'s degree in Public Administration or related field.',
      'Strong analytical and research skills.',
      'Ability to communicate complex ideas to a broad audience.'
    ],
    applyUrl: 'https://www.fbi.gov'
  },
  {
    type: 'government',
    company: 'Department of State',
    role: 'Policy Advisor',
    location: 'New York, NY',
    salary: '$85,000 - $100,000/year',
    description: 'Seeking an experienced policy advisor to develop international relations strategies.',
    requirements: [
      'Experience in foreign relations, political science, or international law.',
      'Excellent communication and negotiation skills.',
      'Experience with U.S. federal government operations.'
    ],
    applyUrl: 'https://www.state.gov/careers/'
  },
  {
    type: 'government',
    company: 'National Security Agency',
    role: 'Cybersecurity Analyst',
    location: 'Fort Meade, MD',
    salary: '$95,000 - $120,000/year',
    description: 'Seeking a cybersecurity analyst to protect national security interests.',
    requirements: [
      'Strong knowledge of cybersecurity principles.',
      'Experience with network security tools.',
      'Ability to analyze and mitigate cyber threats.'
    ],
    applyUrl: 'https://www.nsa.gov/careers/'
  },
  {
    type: 'government',
    company: 'FBI',
    role: 'Special Agent',
    location: 'Chicago, IL',
    salary: '$80,000 - $100,000/year',
    description: 'Investigate and solve national security and criminal cases.',
    requirements: [
      'Degree in Criminal Justice or related field.',
      'Strong analytical and problem-solving skills.',
      'Ability to handle sensitive, confidential information.'
    ],
    applyUrl: 'https://www.fbi.gov'
  },
  {
    type: 'government',
    company: 'U.S. Marshals',
    role: 'Law Enforcement',
    location: 'Miami, FL',
    salary: '$85,000 - $110,000/year',
    description: 'Law enforcement role in protecting witnesses and apprehending fugitives.',
    requirements: [
      'Experience in law enforcement or criminal justice.',
      'Ability to work in high-pressure situations.',
      'Strong knowledge of federal law enforcement practices.'
    ],
    applyUrl: 'https://www.usmarshals.gov'
  }

  // Add other government jobs here
];

const privateJobs: Job[] = [
  {
    type: 'private',
    company: 'Google',
    role: 'Software Engineer',
    location: 'Mountain View, CA',
    salary: '$120,000 - $150,000/year',
    description: 'Develop and optimize scalable systems, services, and applications to support Google\'s infrastructure. Work closely with cross-functional teams to innovate and deliver high-impact projects.',
    requirements: [
      'Experience in Python, Java, or C++.',
      'Strong background in algorithms and data structures.',
      'Experience with cloud platforms such as Google Cloud, AWS, or Azure.'
    ],
    applyUrl: 'https://careers.google.com'
  },
  {
    type: 'private',
    company: 'Amazon',
    role: 'Data Scientist',
    location: 'Seattle, WA',
    salary: '$100,000 - $130,000/year',
    description: 'Data scientist to support machine learning research and development.',
    requirements: [
      'Master\'s degree in Data Science, Statistics, or related field.',
      'Strong knowledge of machine learning algorithms and Python/R.',
      'Experience with big data tools like Hadoop and Spark.'
    ],
    applyUrl: 'https://www.amazon.jobs'
  },
  {
    type: 'private',
    company: 'Microsoft',
    role: 'Product Manager',
    location: 'Redmond, WA',
    salary: '$115,000 - $145,000/year',
    description: 'Product manager for Azure cloud services.',
    requirements: [
      '5+ years of product management experience.',
      'Experience with cloud computing and SaaS products.',
      'Strong leadership and communication skills.'
    ],
    applyUrl: 'https://careers.microsoft.com'
  },
  {
    type: 'private',
    company: 'Tesla',
    role: 'Electrical Engineer',
    location: 'Palo Alto, CA',
    salary: '$100,000 - $130,000/year',
    description: 'Electrical engineer to work on battery technology for electric vehicles.',
    requirements: [
      'Bachelor\'s degree in Electrical Engineering or related field.',
      'Experience with battery management systems and energy storage.',
      'Strong knowledge of circuit design and modeling.'
    ],
    applyUrl: 'https://www.tesla.com/careers'
  },
  {
    type: 'private',
    company: 'Apple',
    role: 'UX/UI Designer',
    location: 'Cupertino, CA',
    salary: '$110,000 - $140,000/year',
    description: 'UX/UI designer to create intuitive and aesthetically pleasing interfaces for Apple devices.',
    requirements: [
      'Experience in UX/UI design, particularly for mobile applications.',
      'Proficiency in design tools like Sketch, Figma, or Adobe XD.',
      'Strong understanding of design principles and user-centered design.'
    ],
    applyUrl: 'https://www.apple.com/careers'
  }
  // Add other private jobs here
];

const recommendedWebsites = {
  government: [
    { name: 'India Government Jobs', url: 'https://www.indgovtjobs.in/' },
    { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs' },
    { name: 'FreeJobAlert', url: 'https://www.freejobalert.com/' },
    { name: 'UPSC', url: 'https://upsc.gov.in/' },
    { name: 'Employment News', url: 'https://www.employmentnews.gov.in/' },
    { name: 'Sarkari Result', url: 'https://www.sarkariresult.com/' }
  ],
  private: [
    { name: 'Naukri.com', url: 'https://www.naukri.com/' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/jobs/' },
    { name: 'Monster', url: 'https://www.foundit.in/' },
    { name: 'Shine.com', url: 'https://www.shine.com/' },
    { name: 'TimesJobs', url: 'https://www.timesjobs.com/' },
    { name: 'Upwork', url: 'https://www.upwork.com/' }
  ]
};

const JobCard: React.FC<{ job: Job }> = ({ job }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      <h3 className="text-xl font-semibold text-gray-800">{job.company}</h3>
      <p className="text-gray-600">Role: {job.role}</p>
      <p className="text-gray-600">{job.description}</p>
      <p className="text-gray-600"><strong>Location:</strong> {job.location}</p>
      <p className="text-gray-600"><strong>Salary:</strong> {job.salary}</p>

      <div className="mt-4 flex gap-4">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          {showDetails ? 'Hide Details' : 'View Details'}
        </button>
        <a
          href={job.applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
        >
          Apply
        </a>
      </div>

      {showDetails && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold mb-2">Requirements:</h4>
          <ul className="list-disc pl-5">
            {job.requirements.map((req, index) => (
              <li key={index} className="text-gray-600">{req}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default function JobSearch() {
  const [jobType, setJobType] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([...governmentJobs, ...privateJobs]);
  const [fetchedJobs, setFetchedJobs] = useState<Job[]>([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "jobs"));
        const jobs: Job[] = [];
        querySnapshot.forEach((doc) => {
          jobs.push(doc.data() as Job);
        });
        setFetchedJobs(jobs);
        setFilteredJobs([...governmentJobs, ...privateJobs, ...jobs]);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };

    fetchJobs();
  }, []);

  const handleSearch = () => {
    const filtered = [...governmentJobs, ...privateJobs, ...fetchedJobs].filter(job => {
      const matchType = !jobType || job.type === jobType;
      const matchCompany = !company || job.company.toLowerCase().includes(company.toLowerCase());
      const matchLocation = !location || job.location.toLowerCase().includes(location.toLowerCase());
      return matchType && matchCompany && matchLocation;
    });
    setFilteredJobs(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Recommended Job Websites
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Government Jobs</h3>
              <div className="grid grid-cols-2 gap-4">
                {recommendedWebsites.government.map((site, index) => (
                  <a
                    key={index}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    {site.name}
                  </a>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Private Jobs</h3>
              <div className="grid grid-cols-2 gap-4">
                {recommendedWebsites.private.map((site, index) => (
                  <a
                    key={index}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    {site.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Job Search</h2>
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="job-type" className="block text-sm font-medium text-gray-700 mb-2">
                  Job Type
                </label>
                <select
                  id="job-type"
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                >
                  <option value="">Select Type</option>
                  <option value="government">Government</option>
                  <option value="private">Private</option>
                </select>
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company Name"
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location"
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="mt-6 text-center">
              <button
                onClick={handleSearch}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Search
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job, index) => (
                <JobCard key={index} job={job} />
              ))
            ) : (
              <div className="col-span-2 text-center text-gray-600">
                No jobs found matching your criteria
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
