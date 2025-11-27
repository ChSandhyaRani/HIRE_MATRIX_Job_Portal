import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, User } from 'lucide-react';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { initializeApp, getApps } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyDXm_lnJc3R36WAB7wCTrj-qbdjfsSyI6g",
  authDomain: "job-4aef7.firebaseapp.com",
  projectId: "job-4aef7",
  storageBucket: "job-4aef7.firebasestorage.app",
  messagingSenderId: "87979659611",
  appId: "1:87979659611:web:cd366f1ca9c43f5d108a7e"
};

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const db = getFirestore(app);

// Define the JobSeeker type
interface JobSeeker {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  location?: string;
  image?: string;
  title?: string;
  gender?: string;
  resume?: string;
}

const JobSeekerList: React.FC = () => {
  const [jobSeekers, setJobSeekers] = useState<JobSeeker[]>([]);

  useEffect(() => {
    const fetchJobSeekers = async () => {
      const jobSeekersCollection = collection(db, 'jobseekers');
      const jobSeekersSnapshot = await getDocs(jobSeekersCollection);
      const jobSeekersList = jobSeekersSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as JobSeeker[];
      setJobSeekers(jobSeekersList);
    };

    fetchJobSeekers();
  }, []);

  const getDefaultImage = (gender?: string) => {
    if (gender?.toLowerCase() === 'male') {
      return 'https://via.placeholder.com/150?text=M';
    } else if (gender?.toLowerCase() === 'female') {
      return 'https://via.placeholder.com/150?text=F';
    } else {
      return 'https://via.placeholder.com/150?text=U';
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Job Seekers</h2>
      <div className="grid gap-6">
        {jobSeekers.map((seeker) => (
          <div
            key={seeker.id}
            className="bg-white rounded-lg shadow-md p-6 flex items-start space-x-4"
          >
            <img
              src={seeker.image || getDefaultImage(seeker.gender)}
              alt={seeker.firstName}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">{seeker.firstName} {seeker.lastName}</h3>
              <p className="text-blue-600 font-medium">{seeker.title || 'Job Seeker'}</p>
              <div className="mt-4 space-y-2">
                <div className="flex items-center text-gray-600">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>{seeker.email}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>{seeker.contact}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{seeker.location || 'Not specified'}</span>
                </div>
                {seeker.resume && (
                  <div className="flex items-center text-gray-600">
                    <User className="w-4 h-4 mr-2" />
                    <a href={seeker.resume} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                      View Resume
                    </a>
                  </div>
                )}
              </div>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200">
              Contact
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobSeekerList;