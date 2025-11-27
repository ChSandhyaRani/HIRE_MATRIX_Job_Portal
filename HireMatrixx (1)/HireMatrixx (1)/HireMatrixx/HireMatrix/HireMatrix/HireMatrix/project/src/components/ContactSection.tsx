import React from 'react';
import { Mail, Phone } from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Contact Us
        </h2>
        <div className="flex justify-center items-center space-x-8">
          <div className="flex items-center">
            <Mail className="h-5 w-5 text-blue-600 mr-2" />
            <span>support@hirematrix.com</span>
          </div>
          <div className="flex items-center">
            <Phone className="h-5 w-5 text-blue-600 mr-2" />
            <span>1234567890</span>
          </div>
        </div>
      </div>
    </section>
  );
}