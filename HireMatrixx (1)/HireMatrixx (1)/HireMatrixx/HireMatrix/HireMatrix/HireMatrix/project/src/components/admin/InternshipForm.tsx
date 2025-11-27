import React, { useState, useEffect } from 'react';
import { collection, setDoc, getDoc, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../../config/firebase"; // Import Firebase

interface InternshipData {
  id: string;
  companyName: string;
  title: string;
  type: "Paid" | "Unpaid" | "Stipend";
  description: string;
  location: string;
  lastDate: string;
  applyLink: string;
}

interface InternshipFormProps {
  internshipToEdit: InternshipData | null; // Allow null as a valid value
  onSubmit: (internship: InternshipData) => void;
  onCancel: () => void;
  onDelete?: (id: string) => void;
}

export const InternshipForm: React.FC<InternshipFormProps> = ({ internshipToEdit, onSubmit, onCancel, onDelete }) => {
  const [currentInternship, setCurrentInternship] = useState<InternshipData>({
    id: '',
    companyName: '',
    title: '',
    type: "Paid",
    description: '',
    location: '',
    lastDate: '',
    applyLink: ''
  });

  useEffect(() => {
    if (internshipToEdit) {
      setCurrentInternship(internshipToEdit);
    }
  }, [internshipToEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      console.log("Attempting to save internship with ID:", currentInternship.id);

      if (currentInternship.id) {
        // Check if the document exists before updating
        const internshipRef = doc(db, "internships", currentInternship.id);
        const docSnap = await getDoc(internshipRef);

        if (docSnap.exists()) {
          console.log("Updating internship with ID:", currentInternship.id);
          await updateDoc(internshipRef, {
            ...currentInternship,
          });
        } else {
          // Document does not exist, create a new one
          console.log("Document does not exist, creating a new internship with ID:", currentInternship.id);
          await setDoc(internshipRef, {
            ...currentInternship,
          });
        }
      } else {
        // Add new internship with a specific ID
        const newInternshipRef = doc(collection(db, "internships"));
        console.log("Adding new internship with ID:", newInternshipRef.id);
        await setDoc(newInternshipRef, {
          ...currentInternship,
          id: newInternshipRef.id, // Use Firestore's auto-generated ID
        });
        // Update the state with the new ID
        setCurrentInternship((prev) => ({ ...prev, id: newInternshipRef.id }));
      }
      onSubmit(currentInternship);
      resetForm();
      alert('Internship saved successfully!');
    } catch (error) {
      console.error("Error saving internship:", error);
      alert('Error saving internship. Please try again.');
    }
  };

  const resetForm = () => {
    setCurrentInternship({
      id: '',
      companyName: '',
      title: '',
      type: "Paid",
      description: '',
      location: '',
      lastDate: '',
      applyLink: ''
    });
  };

  const handleDelete = async () => {
    if (currentInternship.id && onDelete) {
      try {
        const internshipRef = doc(db, "internships", currentInternship.id);
        console.log("Deleting internship with ID:", currentInternship.id);
        await deleteDoc(internshipRef);
        onDelete(currentInternship.id);
        resetForm();
        alert('Internship deleted successfully!');
      } catch (error) {
        console.error("Error deleting internship:", error);
        alert('Error deleting internship. Please try again.');
      }
    } else {
      console.error("Delete function is not provided or internship ID is missing.");
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Manage Internships</h2>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-6">{currentInternship.id ? 'Edit Internship' : 'Post an Internship'}</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
            <input
              type="text"
              value={currentInternship.companyName}
              onChange={(e) => setCurrentInternship({ ...currentInternship, companyName: e.target.value })}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
              required
              placeholder="Enter company name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Internship Title</label>
            <input
              type="text"
              value={currentInternship.title}
              onChange={(e) => setCurrentInternship({ ...currentInternship, title: e.target.value })}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
              required
              placeholder="Enter internship title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
            <select
              value={currentInternship.type}
              onChange={(e) => setCurrentInternship({ ...currentInternship, type: e.target.value as "Paid" | "Unpaid" | "Stipend" })}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
              <option value="Stipend">Stipend</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            value={currentInternship.description}
            onChange={(e) => setCurrentInternship({ ...currentInternship, description: e.target.value })}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 h-32"
            required
            placeholder="Enter internship description"
          />
        </div>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              value={currentInternship.location}
              onChange={(e) => setCurrentInternship({ ...currentInternship, location: e.target.value })}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
              required
              placeholder="Enter Location"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Last Date to Apply</label>
          <input
            type="date"
            value={currentInternship.lastDate}
            onChange={(e) => setCurrentInternship({ ...currentInternship, lastDate: e.target.value })}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Apply Link</label>
          <input
            type="url"
            value={currentInternship.applyLink}
            onChange={(e) => setCurrentInternship({ ...currentInternship, applyLink: e.target.value })}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
            required
            placeholder="Enter application URL"
          />
        </div>
        <div className="flex gap-4 mt-6">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            {currentInternship.id ? 'Update Internship' : 'Save Internship'}
          </button>
          <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
            Cancel
          </button>
          {currentInternship.id && (
            <button type="button" onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
              Delete Internship
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
