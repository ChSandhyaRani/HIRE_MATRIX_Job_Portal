import React, { useEffect, useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';
import { Building2, Mail, Phone, MapPin, Globe, User } from 'lucide-react';

interface EmployerData {
  name: string;
  email: string;
  phone: string;
  companyName: string;
  companyWebsite: string;
  location: string;
}

export const EmployerProfile: React.FC = () => {
  const [employerData, setEmployerData] = useState<EmployerData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<EmployerData | null>(null);

  useEffect(() => {
    const fetchEmployerData = async () => {
      if (auth.currentUser) {
        const employerDoc = await getDoc(doc(db, 'employers', auth.currentUser.uid));
        if (employerDoc.exists()) {
          setEmployerData(employerDoc.data() as EmployerData);
          setEditData(employerDoc.data() as EmployerData);
        }
      }
    };

    fetchEmployerData();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditData(prev => prev ? { ...prev, [name]: value } : null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (auth.currentUser && editData) {
      try {
        // Using setDoc instead of updateDoc to avoid type issues
        await setDoc(doc(db, 'employers', auth.currentUser.uid), {
          ...editData,
          updatedAt: new Date().toISOString() // Adding timestamp for tracking updates
        });
        setEmployerData(editData);
        setIsEditing(false);
        alert('Profile updated successfully!');
      } catch (error) {
        console.error('Error updating profile:', error);
        alert('Error updating profile. Please try again.');
      }
    }
  };

  if (!employerData) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Employer Profile</h1>

      {!isEditing ? (
        <div className="bg-white shadow rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center">
                <User className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">Name:</span>
                <span className="ml-2">{employerData.name}</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">Email:</span>
                <span className="ml-2">{employerData.email}</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">Phone:</span>
                <span className="ml-2">{employerData.phone}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center">
                <Building2 className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">Company Name:</span>
                <span className="ml-2">{employerData.companyName}</span>
              </div>
              <div className="flex items-center">
                <Globe className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">Company Website:</span>
                <a
                  href={employerData.companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  {employerData.companyWebsite}
                </a>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">Location:</span>
                <span className="ml-2">{employerData.location}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Edit Profile
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                name="name"
                value={editData?.name}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <input
                type="tel"
                name="phone"
                value={editData?.phone}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Company Name</label>
              <input
                type="text"
                name="companyName"
                value={editData?.companyName}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Company Website</label>
              <input
                type="url"
                name="companyWebsite"
                value={editData?.companyWebsite}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Location</label>
              <input
                type="text"
                name="location"
                value={editData?.location}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}
    </div>
  );
};