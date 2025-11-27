import React from 'react';
import { Link } from 'react-router-dom';

interface FeatureCardProps {
  image: string;
  title: string;
  link: string;
}

export default function FeatureCard({ image, title, link }: FeatureCardProps) {
  return (
    <div className="relative overflow-hidden rounded-xl group">
      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-white text-center mb-4 px-4">
          Start your journey to find your dream job!
        </p>
        <Link
          to={link}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {title}
        </Link>
      </div>
    </div>
  );
}