import { Mail, MessageSquare, User } from 'lucide-react';
import React, { useState } from 'react';
import { InputField } from './InputField';
 // ✅ Importing Header Component
 import { db } from '../config/firebase';
 import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
interface FeedbackData {
  name: string;
  email: string;
  message: string;
}

export const FeedbackForm: React.FC = () => {
  const [formData, setFormData] = useState<FeedbackData>({
    name: '',
    email: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    try {
      await addDoc(collection(db, 'feedbacks'), {
        ...formData,
        createdAt: serverTimestamp() // Adds a timestamp
      });
  
      setFormData({ name: '', email: '', message: '' });
      alert('Thank you for your feedback!');
    } catch (error) {
      console.error('Error submitting feedback:', error);
      alert('Failed to submit feedback. Please try again.');
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ✅ Include Header at the Top */}
      
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white py-8 px-6 shadow rounded-lg sm:px-10">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
              Feedback Form
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <InputField
                id="name"
                name="name"
                label="Your Name"
                placeholder="Full Name"
                required
                icon={User}
                value={formData.name}
                onChange={handleInputChange}
              />

              <InputField
                id="email"
                name="email"
                type="email"
                label="Your Email"
                placeholder="eg: abc@gmail.com"
                required
                icon={Mail}
                value={formData.email}
                onChange={handleInputChange}
              />

              <div className="mb-4">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                  Your Message<span className="text-red-500 ml-1">*</span>
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="Enter your feedback..."
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                  <div className="absolute top-3 left-3 text-gray-400">
                    <MessageSquare size={18} />
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Submit Feedback
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
