import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell } from 'lucide-react';
import maleAvatar from '../assets/male.jpg';
import femaleAvatar from '../assets/female.jpg';
import { doc, getDoc, collection, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { auth, db } from "../config/firebase"; // Import Firebase

interface Job {
  id: string;
  jobTitle: string;
  companyName: string;
  description: string;
  location: string;
  lastDate: string;
  salary: string;
  eligibility: string;
  applyLink: string;
  timestamp?: any; // Add timestamp if you're using it
}

const Header: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [userGender, setUserGender] = useState('male');
  const [recentJobs, setRecentJobs] = useState<Job[]>([]);
  const [unreadNotifications, setUnreadNotifications] = useState(0); // New state for unread notifications
  const avatarImage = userGender === 'male' ? maleAvatar : femaleAvatar;

  useEffect(() => {
    const fetchUserGender = async () => {
      const user = auth.currentUser;
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "jobseekers", user.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUserGender(userData.gender);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }
    };

    const fetchRecentJobs = () => {
      try {
        const jobsCollection = collection(db, "jobs");
        const q = query(jobsCollection, orderBy("timestamp", "desc"), limit(5));
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
          const jobs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job));
          setRecentJobs(jobs);
          setUnreadNotifications(jobs.length); // Update unread notifications count
        });

        return () => unsubscribe(); // Cleanup listener on unmount
      } catch (error) {
        console.error("Error fetching recent jobs:", error);
      }
    };

    fetchUserGender();
    fetchRecentJobs();
  }, []);

  const handleNotificationClick = () => {
    setIsNotificationsOpen(!isNotificationsOpen);
    setUnreadNotifications(0); // Reset unread notifications count when clicked
  };

  return (
    <header className="bg-gray-800 text-white shadow-md py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bell className="h-8 w-8 text-blue-400" />
          <Link to="/" className="text-2xl font-bold text-gray-100">
            <span className="text-blue-400">𝝜</span>𝝞Ɍ𝝚{' '}
            <span className="text-blue-400">𝝡</span>𝝖𝝩Ɍ𝝞𝝬
          </Link>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/home" className="text-gray-300 hover:text-blue-400 transition-colors">
            Home
          </Link>
          <Link to="/job-search" className="text-gray-300 hover:text-blue-400 transition-colors">
            Job Search
          </Link>
          <Link to="/feedback" className="text-gray-300 hover:text-blue-400 transition-colors">
            Feedback
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="relative">
              <Bell
                className="h-6 w-6 text-gray-300 cursor-pointer"
                onClick={handleNotificationClick}
              />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">
                  {unreadNotifications}
                </span>
              )}
            </div>
            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-gray-700 rounded-lg shadow-lg py-2 z-10">
                <h3 className="px-4 py-2 text-gray-200 font-semibold border-b border-gray-600">Recent Job Posts</h3>
                {recentJobs.length > 0 ? (
                  recentJobs.map(job => (
                    <div
                      key={job.id}
                      className="block px-4 py-2 text-gray-200 hover:bg-gray-600"
                    >
                      <Link to={`/job/${job.id}`} className="font-semibold">{job.jobTitle}</Link>
                      <p className="text-sm text-gray-400">{job.companyName}</p>
                      <p className="text-sm text-gray-400">{job.location}</p>
                      <p className="text-sm text-gray-400">Last Date: {new Date(job.lastDate).toLocaleDateString()}</p>
                      <a href={job.applyLink} className="text-blue-400 text-sm mt-2 inline-block">
                        Apply Now
                      </a>
                    </div>
                  ))
                ) : (
                  <p className="px-4 py-2 text-gray-200">No recent job posts.</p>
                )}
              </div>
            )}
          </div>

          <Link
            to="/dashboard"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Logout
          </Link>

          <div className="relative">
            <img
              src={avatarImage}
              alt="User Avatar"
              className="w-10 h-10 rounded-full cursor-pointer"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            />

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-700 rounded-lg shadow-lg py-2 z-10">
                <Link
                  to="/profile/user"
                  className="block px-4 py-2 text-gray-200 hover:bg-gray-600"
                >
                  Edit Profile
                </Link>
                <Link
                  to="/dashboard"
                  className="block px-4 py-2 text-gray-200 hover:bg-gray-600"
                >
                  Logout
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
