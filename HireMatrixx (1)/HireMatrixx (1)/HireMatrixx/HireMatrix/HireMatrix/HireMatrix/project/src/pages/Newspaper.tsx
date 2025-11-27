import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

// Import the newspaper images from the assets folder
import sakshi from '../assets/Sakshi_np.png';
import eenadu from '../assets/eenadu-logo.jpg';
import andhraJyothi from '../assets/andhrajoythi.png';
import vaartha from '../assets/vartha.png';
import theHindu from '../assets/hindu.jpg';
import prajaShakti from '../assets/praja.jpg';
import surya from '../assets/surya.png';
import teluguPrabha from '../assets/telugu.png';
import namastheTelangana from '../assets/namasthe.jpg';
import greatAndhra from '../assets/great.png';
import dainikJagran from '../assets/Dainik_Jagran_newspaper_logo.jpg';
import dainikBhaskar from '../assets/dainik-bhaskar.jpg';
import amarUjala from '../assets/amar.webp';
import navbharatTimes from '../assets/nbt.png';
import rashtriyaSahara from '../assets/sahara.avif';
import hindustan from '../assets/hq720.jpg';
import hindustanTimes from '../assets/times.webp';
import timesOfIndia from '../assets/Times-of-India.png';

interface NewspaperCard {
  title: string;
  description: string;
  imageUrl: string;
  visitUrl: string;
}

const teluguNewspapers: NewspaperCard[] = [
  {
    title: 'Sakshi',
    description: 'Sakshi provides detailed news on career opportunities, government job alerts, recruitment updates, and career advice for job seekers.',
    imageUrl: sakshi,
    visitUrl: 'https://www.sakshi.com'
  },
  {
    title: 'Eenadu',
    description: 'Eenadu offers extensive coverage of job openings in government, private sectors, and technology with a focus on competitive exams and interview schedules.',
    imageUrl: eenadu,
    visitUrl: 'https://www.eenadu.net'
  },
  {
    title: 'Andhra Jyothi',
    description: 'Andhra Jyothi gives updates on government recruitment, competitive exams, and job openings from both public and private sectors.',
    imageUrl: andhraJyothi,
    visitUrl: 'https://www.andhrajyothy.com'
  },
  {
    title: 'Vaartha',
    description: 'Vaartha covers job-related notifications and details on recruitment exams, government jobs, and private sector vacancies.',
    imageUrl: vaartha,
    visitUrl: 'https://www.vaarthe.com'
  },
  {
    title: 'The Hindu',
    description: 'The Telugu edition of The Hindu shares government job notifications, career development advice, and information on entrance exams.',
    imageUrl: theHindu,
    visitUrl: 'https://www.thehindu.com/telugu'
  },
  {
    title: 'Praja Shakti',
    description: 'Praja Shakti focuses on local and national job opportunities, government job recruitment, exam schedules, and interview guidance.',
    imageUrl: prajaShakti,
    visitUrl: 'https://www.prajasakti.com'
  },
  {
    title: 'Surya',
    description: 'Surya offers updates on recruitment news across various sectors, including government job openings, employment trends, and career advice.',
    imageUrl: surya,
    visitUrl: 'https://www.suryanews.com'
  },
  {
    title: 'Telugu Prabha',
    description: 'Telugu Prabha provides detailed sections on job news, exam results, and recruitment drives in government and private sectors.',
    imageUrl: teluguPrabha,
    visitUrl: 'https://www.telugunews.com'
  },
  {
    title: 'Namasthe Telangana',
    description: 'Namasthe Telangana offers regular updates on job openings, government job notices, exam details, and interview tips for job seekers.',
    imageUrl: namastheTelangana,
    visitUrl: 'https://www.ntnews.com'
  },
  {
    title: 'Great Andhra',
    description: 'Great Andhra covers a range of topics related to job opportunities, government and private sector vacancies, and recruitment notices.',
    imageUrl: greatAndhra,
    visitUrl: 'https://www.greatandhra.com'
  }
];

const hindiNewspapers: NewspaperCard[] = [
  {
    title: 'Dainik Jagran',
    description: 'Dainik Jagran features job vacancies, government recruitment updates, and private sector job openings, along with career counseling advice.',
    imageUrl: dainikJagran,
    visitUrl: 'https://www.jagran.com'
  },
  {
    title: 'Dainik Bhaskar',
    description: 'Dainik Bhaskar’s career section provides the latest job alerts, government exams, recruitment news, and career tips.',
    imageUrl: dainikBhaskar,
    visitUrl: 'https://www.bhaskar.com'
  },
  {
    title: 'Amar Ujala',
    description: 'Amar Ujala offers job updates, recruitment drives, government vacancies, and timely information on exams and interviews.',
    imageUrl: amarUjala,
    visitUrl: 'https://www.amarujala.com'
  },
  {
    title: 'Navbharat Times',
    description: 'Navbharat Times delivers news on government and private job openings, job fairs, and provides career tips and exam updates.',
    imageUrl: navbharatTimes,
    visitUrl: 'https://www.navbharattimes.indiatimes.com'
  },
  {
    title: 'Rashtriya Sahara',
    description: 'Rashtriya Sahara provides updates on government jobs, private vacancies, and recruitment exams, along with job interview tips.',
    imageUrl: rashtriyaSahara,
    visitUrl: 'https://www.rashtriyasahara.com'
  },
  {
    title: 'Hindustan',
    description: 'Hindustan’s career section features job openings, recruitment news, exam notifications, and career advice for job seekers.',
    imageUrl: hindustan,
    visitUrl: 'https://www.livehindustan.com'
  },
  {
    title: 'Hindustan Times',
    description: 'Hindustan Times provides detailed job-related content, including recruitment updates, private job openings, and exam results.',
    imageUrl: hindustanTimes,
    visitUrl: 'https://www.hindustantimes.com'
  },
  {
    title: 'The Times of India',
    description: 'The Times of India features a wide range of job-related content, including government job exams, recruitment notifications, and career advice.',
    imageUrl: timesOfIndia,
    visitUrl: 'https://www.timesofindia.indiatimes.com'
  }
];

const NewspaperCard: React.FC<NewspaperCard> = ({ title, description, imageUrl, visitUrl }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
    <div className="h-48 overflow-hidden">
      <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>
      <a
        href={visitUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        Visit
      </a>
    </div>
  </div>
);

export default function JobNewsNewspapers() {
  const [activeTab, setActiveTab] = useState<'telugu' | 'hindi'>('telugu');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Top Job Newspapers</h1>
          <p className="text-lg text-gray-600">Stay updated with the latest job openings and career advice</p>
        </div>

        <div className="flex justify-center space-x-4 mb-8">
          <button onClick={() => setActiveTab('telugu')} className={`px-6 py-3 rounded-md ${activeTab === 'telugu' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'}`}>Telugu Newspapers</button>
          <button onClick={() => setActiveTab('hindi')} className={`px-6 py-3 rounded-md ${activeTab === 'hindi' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'}`}>Hindi Newspapers</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeTab === 'telugu' ? teluguNewspapers.map((newspaper, i) => <NewspaperCard key={i} {...newspaper} />) : hindiNewspapers.map((newspaper, i) => <NewspaperCard key={i} {...newspaper} />)}
        </div>
      </div>
    </div>
  );
}
