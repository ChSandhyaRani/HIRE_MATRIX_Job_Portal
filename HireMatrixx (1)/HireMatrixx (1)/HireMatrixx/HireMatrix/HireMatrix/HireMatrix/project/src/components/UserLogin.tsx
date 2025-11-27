import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { Link } from 'react-router-dom';
import { Mail, Lock, Phone } from 'lucide-react';
export function Login() {
  const [userType, setUserType] = useState<'jobseeker' | 'employer'> ('jobseeker');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [extraInfo, setExtraInfo] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const userId = userCredential.user.uid;

      console.log(`User signed in: ${userId}`);

      const collectionName = userType === 'jobseeker' ? 'jobseekers' : 'employers';
      console.log(`Fetching Firestore document: ${collectionName}/${userId}`);
      const userDocRef = doc(db, collectionName, userId);
      console.log(`Fetching Firestore document: ${collectionName}/${userId}`);
      const userDocSnap = await getDoc(userDocRef);

      if (userDocSnap.exists()) {
        const userData = userDocSnap.data();
        console.log('User data:', userData);

        if (userData.userType !== userType) {
          setError('User type mismatch! Please select the correct type.');
          return;
        }

      
        if (userType === 'employer' && userData.companyName !== extraInfo) {
          setError('Company name does not match our records.');
          return;
        }

        navigate(userType === 'jobseeker' ? '/home' : '/employer/post-job');
      } else {
        console.log('Firestore record not found');
        setError('User record not found. Please check your details.');
      }
    } catch (error: any) {
      console.error('Login failed:', error);
      setError(`Login failed: ${error.message}`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-100 to-gray-300">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-xl">
        <h2 className="text-center text-3xl font-extrabold text-gray-900">Job Portal Login</h2>

        <div className="flex justify-center space-x-4 mb-6">
          <button
            type="button"
            className={`px-4 py-2 rounded-md transition duration-300 ease-in-out ${userType === 'jobseeker' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'} hover:bg-blue-700 hover:text-white`}
            onClick={() => setUserType('jobseeker')}
          >
            Jobseeker
          </button>
          <button
            type="button"
            className={`px-4 py-2 rounded-md transition duration-300 ease-in-out ${userType === 'employer' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'} hover:bg-blue-700 hover:text-white`}
            onClick={() => setUserType('employer')}
          >
            Employer
          </button>
        </div>

        {error && <p className="text-red-500 text-sm text-center font-semibold">{error}</p>}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="email"
              placeholder="Email address"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            </div>
            <div  className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="password"
              placeholder="Password"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-gray-400" />
              </div>
            <input
              type={userType === 'jobseeker' ? 'tel' : 'text'}
              placeholder={userType === 'jobseeker' ? 'Phone Number' : 'Company Name'}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={extraInfo}
              onChange={(e) => setExtraInfo(e.target.value)}
              required
            />
          </div>
          </div>
          <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300 ease-in-out">
            Login
          </button>
        </form>
        <p className="mt-6 text-center text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:text-blue-800 font-semibold">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
