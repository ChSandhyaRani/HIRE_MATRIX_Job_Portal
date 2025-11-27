import React, { useState, useEffect } from 'react';
import { db } from '../../config/firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { Users } from 'lucide-react';

interface Participant {
  name: string;
  email: string;
  phone: string;
  companyName: string;
  companyWebsite: string;
  location: string;
  registrationDate: string;
}

export function ParticipantsSection() {
  console.log('ParticipantsSection component rendered');

  const [filters, setFilters] = useState({
    companyName: '',
    companyWebsite: '',
    location: '',
  });
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('useEffect triggered');

    const unsubscribe = onSnapshot(collection(db, 'employers'), (querySnapshot) => {
      console.log('Fetching participants in real-time...');
      if (querySnapshot.empty) {
        setError('No data found in the employers collection.');
        setLoading(false);
        return;
      }

      const participantsData: Participant[] = querySnapshot.docs.map(doc => {
        const data = doc.data();
        console.log('Fetched data:', data);
        return {
          name: `${data.firstName || ''} ${data.lastName || ''}`,
          email: data.email || '',
          phone: data.phone || '',
          companyName: data.companyName || '',
          companyWebsite: data.companyWebsite || '',
          location: data.companyAddress || '',
          registrationDate: data.createdAt ? new Date(data.createdAt).toLocaleDateString() : '',
        };
      });

      setParticipants(participantsData);
      setLoading(false);
      console.log('Participants data set:', participantsData);
    }, (error) => {
      console.error('Error fetching participants:', error);
      setError('Error fetching participants.');
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFilters(prev => ({ ...prev, [id]: value }));
  };

  const filteredParticipants = participants.filter(participant => {
    return (
      (filters.companyName === '' || participant.companyName === filters.companyName) &&
      (filters.companyWebsite === '' || participant.companyWebsite === filters.companyWebsite) &&
      (filters.location === '' || participant.location === filters.location)
    );
  });

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-6 border-b flex items-center">
        <Users className="h-6 w-6 text-blue-600 mr-2" />
        <h2 className="text-2xl font-bold">Employers Participants</h2>
      </div>
      
      {loading ? (
        <div className="p-6 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading participants data...</p>
        </div>
      ) : error ? (
        <div className="p-6 text-center text-red-500">{error}</div>
      ) : participants.length === 0 ? (
        <div className="p-6 text-center">
          <p className="text-gray-600">No employers registered yet.</p>
          <p className="mt-2 text-sm text-gray-500">Register as an employer to see data here.</p>
        </div>
      ) : (
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
              <select
                id="companyName"
                value={filters.companyName}
                onChange={handleFilterChange}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              >
                <option value="">All Companies</option>
                {Array.from(new Set(participants.map(p => p.companyName))).map((companyName, index) => (
                  <option key={index} value={companyName}>
                    {companyName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="companyWebsite" className="block text-sm font-medium text-gray-700 mb-1">Company Website</label>
              <select
                id="companyWebsite"
                value={filters.companyWebsite}
                onChange={handleFilterChange}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              >
                <option value="">All Websites</option>
                {Array.from(new Set(participants.map(p => p.companyWebsite).filter(Boolean))).map((website, index) => (
                  <option key={index} value={website}>
                    {website}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <select
                id="location"
                value={filters.location}
                onChange={handleFilterChange}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              >
                <option value="">All Locations</option>
                {Array.from(new Set(participants.map(p => p.location))).map((location, index) => (
                  <option key={index} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone Number</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company Website</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredParticipants.length > 0 ? (
                  filteredParticipants.map((participant, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 whitespace-nowrap">{participant.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{participant.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{participant.phone}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{participant.companyName}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {participant.companyWebsite ? (
                          <a href={participant.companyWebsite} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            {participant.companyWebsite}
                          </a>
                        ) : (
                          <span className="text-gray-400">N/A</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{participant.location}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{participant.registrationDate}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-4 text-center text-gray-500">No results match your filters</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}