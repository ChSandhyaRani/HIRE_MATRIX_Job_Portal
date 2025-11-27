import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">What We Do</h3>
            <p className="mb-2 hover:text-blue-400 cursor-pointer">Career</p>
            <p className="mb-2 hover:text-blue-400 cursor-pointer">Opportunities</p>
            <p className="mb-2 hover:text-blue-400 cursor-pointer">Jobs</p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Who We Are</h3>
            <p className="mb-2 hover:text-blue-400 cursor-pointer">Advisors</p>
            <p className="mb-2 hover:text-blue-400 cursor-pointer">Partners</p>
            <p className="mb-2 hover:text-blue-400 cursor-pointer">Consultants</p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Need Help?</h3>
            <p className="mb-2 hover:text-blue-400 cursor-pointer">Assistance</p>
            <p className="mb-2 hover:text-blue-400 cursor-pointer">Support</p>
            <p className="mb-2 hover:text-blue-400 cursor-pointer">Contact</p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <Link to="/about-us" className="block mb-2 hover:text-blue-400">
              About us
            </Link>
            <Link to="/job-search" className="block mb-2 hover:text-blue-400">
              Job search
            </Link>
            <Link to="/feedback" className="block mb-2 hover:text-blue-400">
              Feedback
            </Link>
          </div>
        </div>

        <div className="flex justify-center space-x-6 mb-8">
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            <Facebook className="h-6 w-6" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            <Twitter className="h-6 w-6" />
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            <Instagram className="h-6 w-6" />
          </a>
        </div>

        <div className="text-center text-gray-400">
          <p>&copy; 2025 Online Job Portal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}