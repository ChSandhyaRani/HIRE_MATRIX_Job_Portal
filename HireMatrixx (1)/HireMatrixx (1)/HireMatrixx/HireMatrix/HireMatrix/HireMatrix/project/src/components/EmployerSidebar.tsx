import React from 'react';
import { Briefcase, Users , Home} from 'lucide-react';
import { Link, useLocation, Outlet } from 'react-router-dom';

const EmployerSidebar = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const menuItems = [
    { icon: Briefcase, label: 'Post Job', path: '/employer/post-job' },
    { icon: Users, label: 'Job Seekers', path: '/employer/job-seekers' },
    { icon: Home, label: 'logout', path: '/dashboard' },
  ];

  return (
    <div className="flex">
      <div className="w-64 bg-white h-screen shadow-lg">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
        </div>
        <nav className="mt-6">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-6 py-4 ${
                isActive(item.path)
                  ? 'bg-blue-50 border-r-4 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon className="w-5 h-5 mr-3" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
      
    </div>
    
  );
};

export default EmployerSidebar;