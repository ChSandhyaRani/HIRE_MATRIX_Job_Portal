import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../../config/firebase'; // Relative path
// Use relative path
 // Absolute path (if tsconfig.json supports it)

import { format } from 'date-fns';
import { Trash2 } from 'lucide-react';

interface Feedback {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: {
    seconds: number;
  };
}

export  function FeedbackSection() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'feedbacks'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const feedbackData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Feedback[];
        setFeedbacks(feedbackData);
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching feedbacks:', error);
        setError('Failed to load feedbacks. Please try again later.');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center text-red-600 p-4">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-6 border-b flex justify-between items-center">
        <h2 className="text-2xl font-bold">Feedbacks</h2>
        <div className="text-sm text-gray-500">
          Total Feedbacks: {feedbacks.length}
        </div>
      </div>
      
      <div className="p-6">
        {feedbacks.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No feedbacks available
          </div>
        ) : (
          <div className="space-y-4">
            {feedbacks.map((feedback) => (
              <div key={feedback.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold">{feedback.name}</h3>
                    <p className="text-sm text-gray-500">{feedback.email}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-500">
                      {format(new Date(feedback.createdAt.seconds * 1000), 'PPP')}
                    </span>
                    <button 
                      className="text-red-500 hover:text-red-700 transition-colors"
                      title="Delete feedback"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-gray-700 whitespace-pre-wrap">{feedback.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}