import React, { useState, useEffect } from 'react';
import { Link } from './Link';
import Header from '../components/Header';
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase"; // Import Firebase

interface InternshipFilter {
  type: 'all' | 'government' | 'private';
  payment: 'all' | 'paid' | 'stipend';
}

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

const InternshipCard: React.FC<{ internship: InternshipData }> = ({ internship }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      <h3 className="text-xl font-semibold text-gray-800">{internship.companyName}</h3>
      <p className="text-gray-600">Title: {internship.title}</p>
      <p className="text-gray-600">{internship.description}</p>
      <p className="text-gray-600"><strong>Location:</strong> {internship.location}</p>
      <p className="text-gray-600"><strong>Last Date:</strong> {internship.lastDate}</p>
      <p className="text-gray-600"><strong>Type:</strong> {internship.type}</p>
      <a
        href={internship.applyLink}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors mt-4 inline-block"
      >
        Apply
      </a>
    </div>
  );
};

export default function Internships() {
  const [filters, setFilters] = useState<InternshipFilter>({
    type: 'all',
    payment: 'all',
  });
  const [internships, setInternships] = useState<InternshipData[]>([]);
  const [filteredInternships, setFilteredInternships] = useState<InternshipData[]>([]);

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "internships"));
        const internshipsData: InternshipData[] = [];
        querySnapshot.forEach((doc) => {
          internshipsData.push(doc.data() as InternshipData);
        });
        setInternships(internshipsData);
        setFilteredInternships(internshipsData);
      } catch (error) {
        console.error("Error fetching internships:", error);
      }
    };

    fetchInternships();
  }, []);

  useEffect(() => {
    const filtered = internships.filter(internship => {
      const matchType = filters.type === 'all' || internship.type.toLowerCase() === filters.type;
      const matchPayment = filters.payment === 'all' || internship.type.toLowerCase() === filters.payment;
      return matchType && matchPayment;
    });
    setFilteredInternships(filtered);
  }, [filters, internships]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Internship Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">Private Internships</h2>
            <ul className="space-y-4">
              <li>
                <Link href="https://internshala.com/" external>
                  Internshala
                </Link>
              </li>
              <li>
                <Link href="https://angel.co/" external>
                  AngelList
                </Link>
              </li>
              <li>
                <Link href="https://www.linkedin.com/jobs/internships/" external>
                  LinkedIn Internships
                </Link>
              </li>
              <li>
                <Link href="https://www.glassdoor.com/Job/internships-jobs-SRCH_KO0,11.htm" external>
                  Glassdoor
                </Link>
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">Public Internships</h2>
            <ul className="space-y-4">
              <li>
                <Link href="https://www.niti.gov.in/internship" external>
                  NITI Aayog Internship
                </Link>
              </li>
              <li>
                <Link href="https://internship.aicte-india.org/" external>
                  AICTE Internship
                </Link>
              </li>
              <li>
                <Link href="https://www.drdo.gov.in/drdo-internship" external>
                  DRDO Internship
                </Link>
              </li>
              <li>
                <Link href="https://www.isro.gov.in/Internship.html" external>
                  ISRO Internship
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-6">Filter Internships</h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                Internship Type:
              </label>
              <select
                id="type"
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value as InternshipFilter['type'] })}
              >
                <option value="all">All Internships</option>
                <option value="government">Government</option>
                <option value="private">Private</option>
              </select>
            </div>

            <div>
              <label htmlFor="payment" className="block text-sm font-medium text-gray-700 mb-2">
                Payment Type:
              </label>
              <select
                id="payment"
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                value={filters.payment}
                onChange={(e) => setFilters({ ...filters, payment: e.target.value as InternshipFilter['payment'] })}
              >
                <option value="all">All</option>
                <option value="paid">Paid</option>
                <option value="stipend">Stipend-based</option>
                <option value="unpaid">unpaid</option>
              </select>
            </div>
          </form>
        </div>

        {/* Internship Listings */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-6">Available Internships</h2>
          <div id="internshipList" className="grid md:grid-cols-2 gap-8">
            {filteredInternships.length > 0 ? (
              filteredInternships.map((internship, index) => (
                <InternshipCard key={index} internship={internship} />
              ))
            ) : (
              <div className="text-center text-gray-600">
                No internships found matching your criteria
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
