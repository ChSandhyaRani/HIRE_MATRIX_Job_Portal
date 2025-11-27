import React, { useEffect, useState } from 'react';
import { Employer } from '../../types/admin';
import { collection, onSnapshot, doc, deleteDoc, DocumentData } from 'firebase/firestore';
import { db } from '../../config/firebase';

export const EmployerList: React.FC = () => {
  const [employers, setEmployers] = useState<Employer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    companyName: '',
    location: '',
    registrationDate: '',
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'employers'), (querySnapshot) => {
      if (querySnapshot.empty) {
        setError('No data found in the employers collection.');
        setLoading(false);
        return;
      }

      const employerData = querySnapshot.docs.map((doc: DocumentData) => {
        const data = doc.data();
        return {
          id: doc.id,
          name: `${data.firstName || ''} ${data.lastName || ''}.trim() || 'N/A'`,
          companyName: data.companyName || 'N/A',
          location: data.companyAddress || 'N/A',
          registrationDate: data.createdAt
            ? (typeof data.createdAt === "string"
                ? new Date(data.createdAt).toLocaleDateString()
                : new Date(data.createdAt.seconds * 1000).toLocaleDateString())
            : 'N/A',
          email: data.email || 'N/A',
          phone: data.phone || 'N/A',
          companyWebsite: data.companyWebsite || 'N/A',
        };
      }) as Employer[];

      setEmployers(employerData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching employers:', error);
      setError('Error fetching employers.');
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFilters(prev => ({ ...prev, [id]: value }));
  };

  const handleDeleteEmployer = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'employers', id));
      console.log('Employer deleted successfully');
    } catch (error) {
      console.error('Error deleting employer:', error);
      setError('Error deleting employer.');
    }
  };

  const filteredEmployers = employers.filter((employer) =>
    (searchTerm === '' || employer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employer.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employer.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filters.companyName === '' || employer.companyName === filters.companyName) &&
    (filters.location === '' || employer.location === filters.location) &&
    (filters.registrationDate === '' || employer.registrationDate === filters.registrationDate)
  );

  if (loading) return <p className="text-gray-500">Loading employers...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
      <h3 className="text-xl font-semibold mb-4">Employers</h3>
      <input
        type="text"
        placeholder="Search by name, company, or location"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mb-4 p-2 border border-gray-300 rounded-md w-full"
      />
      <div className="grid grid-cols-3 gap-4 mb-4">
        <select id="companyName" value={filters.companyName} onChange={handleFilterChange} className="p-2 border border-gray-300 rounded-md">
          <option value="">All Companies</option>
          {Array.from(new Set(employers.map(e => e.companyName))).map((company, index) => (
            <option key={index} value={company}>{company}</option>
          ))}
        </select>
        <select id="location" value={filters.location} onChange={handleFilterChange} className="p-2 border border-gray-300 rounded-md">
          <option value="">All Locations</option>
          {Array.from(new Set(employers.map(e => e.location))).map((loc, index) => (
            <option key={index} value={loc}>{loc}</option>
          ))}
        </select>
        <select id="registrationDate" value={filters.registrationDate} onChange={handleFilterChange} className="p-2 border border-gray-300 rounded-md">
          <option value="">All Dates</option>
          {Array.from(new Set(employers.map(e => e.registrationDate))).map((date, index) => (
            <option key={index} value={date}>{date}</option>
          ))}
        </select>
      </div>
      {filteredEmployers.length === 0 ? (
        <p className="text-gray-500">No employers found.</p>
      ) : (
        <table className="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Company Name</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Company Address</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Date of Registration</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Email</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Phone</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Website</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployers.map((employer) => (
              <tr key={employer.id} className="hover:bg-gray-100">
                <td className="border border-gray-300 px-4 py-2">{employer.name}</td>
                <td className="border border-gray-300 px-4 py-2">{employer.companyName}</td>
                <td className="border border-gray-300 px-4 py-2">{employer.location}</td>
                <td className="border border-gray-300 px-4 py-2">{employer.registrationDate}</td>
                <td className="border border-gray-300 px-4 py-2">{employer.email}</td>
                <td className="border border-gray-300 px-4 py-2">{employer.phone}</td>
                <td className="border border-gray-300 px-4 py-2">
                  <a href={employer.companyWebsite} target="_blank" rel="noopener noreferrer" className="text-blue-600">
                    {employer.companyWebsite}
                  </a>
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  <button
                    onClick={() => handleDeleteEmployer(employer.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};