import { Fragment, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Company } from '../types';
import Header from '../components/Header';
interface CompanyCarouselProps {
  companies: Company[];
}

export function CompanyCarousel({ companies }: CompanyCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((current) => 
      current === 0 ? companies.length - 1 : current - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((current) => 
      current === companies.length - 1 ? 0 : current + 1
    );
  };

  return (
  <div>
    <Header/>
    <div className="container mx-auto px-4 py-8">
      
      <h2 className="text-3xl font-bold text-center mb-8">Top Companies</h2>
      
      <div className="relative bg-white rounded-lg shadow-lg p-8">
        <div className="overflow-hidden">
          <div className="transition-transform duration-300 ease-in-out">
            {companies[activeIndex].content}
          </div>
          
          <div className="mt-4 text-center">
            <a 
              href={companies[activeIndex].wikiLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              Learn more about {companies[activeIndex].name}
            </a>
          </div>
        </div>

        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white shadow-lg hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white shadow-lg hover:bg-gray-100 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
    </div>
  );
}
