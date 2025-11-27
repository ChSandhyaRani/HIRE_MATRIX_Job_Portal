import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPaperPlane,
  faBriefcase,
  faEnvelope,
  faUsers,
  faHome,
  faSignOutAlt
} from '@fortawesome/free-solid-svg-icons';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <div className="w-64 bg-blue-700 min-h-screen flex flex-col">
      <div className="p-4 text-white">
        <h1 className="text-xl font-bold">Hire Matrix Admin</h1>
      </div>
      
      <nav className="flex-1">
        <ul className="space-y-2 py-4">
          {[
            { id: 'jobs', icon: faPaperPlane, label: 'Manage Post a Job' },
            { id: 'internships', icon: faBriefcase, label: 'Manage Internships' },
            { id: 'feedback', icon: faEnvelope, label: 'Feedbacks' },
            { id: 'employers', icon: faUsers, label: 'Employer Participants' }
          ].map(item => (
            <li key={item.id}>
              <button
                onClick={() => onSectionChange(item.id)}
                className={`w-full flex items-center px-6 py-3 text-gray-300 hover:bg-gray-700 hover:text-white ${
                  activeSection === item.id ? 'bg-gray-700 text-white' : ''
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="w-5 h-5 mr-3" />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
          
          <li>
            <Link
              to="/"
              className="w-full flex items-center px-6 py-3 text-gray-300 hover:bg-gray-700 hover:text-white"
            >
              <FontAwesomeIcon icon={faHome} className="w-5 h-5 mr-3" />
              <span>View Main Page</span>
            </Link>
          </li>
        </ul>
      </nav>
      
      <Link
        to="/"
        className="p-4 flex items-center text-gray-200 hover:text-white hover:bg-gray-700"
      >
        <FontAwesomeIcon icon={faSignOutAlt} className="w-5 h-5 mr-3" />
        <span>Logout</span>
      </Link>
    </div>
  );
}