import React, { useState } from 'react';
import JobSeekerRegistration from '../components/JobSeekerRegistration';
import EmployerRegistration from '../components/EmployerRegistration';

type UserType = 'jobseeker' | 'employer';

export default function Register() {
  const [userType, setUserType] = useState<UserType>('jobseeker');

  return (
    <div>
      <div className="max-w-md mx-auto mt-8 mb-8">
        <div className="flex gap-4">
          <button
            className={`flex-1 py-2 px-4 rounded-lg transition-colors ${
              userType === 'jobseeker'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            onClick={() => setUserType('jobseeker')}
          >
            Jobseeker
          </button>
          <button
            className={`flex-1 py-2 px-4 rounded-lg transition-colors ${
              userType === 'employer'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            onClick={() => setUserType('employer')}
          >
            Employer
          </button>
        </div>
      </div>

      {userType === 'jobseeker' ? <JobSeekerRegistration /> : <EmployerRegistration />}
    </div>
  );
}