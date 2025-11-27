import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Book, Brain, Code, GraduationCap, Keyboard, Globe, ScrollText, Focus, FileText, Settings, Library, Network, LineChart, MessageSquare, Shield, Building2
} from 'lucide-react';
import Header from '../components/Header';

// Import the images from the assets folder
import quantitativeAptitude from '../assets/Quantitative-Aptitude.avif';
import verbalAbility from '../assets/verbal.jpg';
import logicalReasoning from '../assets/logical.jpg';
import coding from '../assets/coding.avif';
import writingSpeed from '../assets/typing.jpg';
import vocabularyBuilding from '../assets/vocabulary.jpg';
import comprehensionSkills from '../assets/how-to-improve-reading-comprehension.png';
import essayStructure from '../assets/Improving_your_Essay_Writing_Skills-1024x512px.jpg';
import focusConcentration from '../assets/FOCUS-acronym.jpeg';
import group1Exam from '../assets/grp-1.jpg';
import group2Exam from '../assets/grp-2.avif';
import group3Exam from '../assets/appsc-group-3-poster.webp';
import bankingExam from '../assets/upcoming-bank-jobs-.webp';
import upscExam from '../assets/upsc.jpg';
import defenseExam from '../assets/india.jpg';
import sscExam from '../assets/SSC-JE-Score-Card-2024.webp';
import currentAffairs from '../assets/man-hand-showing-current-affairs.webp';
import computerLiteracy from '../assets/computerliteracy.png';
import networkInteraction from '../assets/what-is-networking.webp';

interface SkillCard {
  title: string;
  description: string;
  icon: React.FC<any>;
  imageUrl: string;
  practiceUrl: string;
}

const privateSkills: SkillCard[] = [
  {
    title: 'Quantitative Aptitude',
    description: 'Includes arithmetic, algebra, geometry, percentages, ratios, and basic number theory. Data Interpretation: Interpreting data from tables, bar charts, pie charts, and line graphs.',
    icon: LineChart,
    imageUrl: quantitativeAptitude,
    practiceUrl: 'https://youtu.be/ucdPVVR9Wjs?si=uQVFCc9jr07jZzX9'
  },
  {
    title: 'Verbal Ability',
    description: 'Reading Comprehension: Understanding and analyzing written passages. Sentence Correction: Identifying errors in grammar, punctuation, and sentence structure.',
    icon: MessageSquare,
    imageUrl: verbalAbility,
    practiceUrl: 'https://www.youtube.com/@schandacademy'
  },
  {
    title: 'Logical Reasoning',
    description: 'Syllogisms: Deductive reasoning problems involving logical conclusions based on premises. Puzzles: Solving problems related to seating arrangements, blood relations, and directions.',
    icon: Brain,
    imageUrl: logicalReasoning,
    practiceUrl: 'https://www.youtube.com/@schandacademy'
  },
  {
    title: 'Coding',
    description: 'Sharpen your coding skills by working on exercises and practicing algorithmic problem-solving.',
    icon: Code,
    imageUrl: coding,
    practiceUrl: 'https://www.hackerrank.com/'
  },
  {
    title: 'Writing Speed',
    description: 'Practice writing under time pressure to improve your writing speed and accuracy.',
    icon: Keyboard,
    imageUrl: writingSpeed,
    practiceUrl: 'https://www.typing.com'
  },
  {
    title: 'Vocabulary Building',
    description: 'Improve your vocabulary through systematic practice with word lists and exercises.',
    icon: Book,
    imageUrl: vocabularyBuilding,
    practiceUrl: 'https://www.vocabulary.com'
  },
  {
    title: 'Comprehension Skills',
    description: 'Enhance your reading comprehension abilities with targeted practice and techniques.',
    icon: ScrollText,
    imageUrl: comprehensionSkills,
    practiceUrl: 'https://www.readingrockets.org'
  },
  {
    title: 'Essay Structure',
    description: 'Master the art of organizing your thoughts clearly and effectively in essays.',
    icon: FileText,
    imageUrl: essayStructure,
    practiceUrl: 'https://www.scribbr.com/academic-essay/essay-structure/'
  },
  {
    title: 'Focus and Concentration',
    description: 'Develop techniques to improve your focus and concentration during study and exams.',
    icon: Focus,
    imageUrl: focusConcentration,
    practiceUrl: 'https://www.headspace.com'
  }
];

const governmentSkills: SkillCard[] = [
  {
    title: 'Group 1 Exam Preparation',
    description: 'Comprehensive preparation for Group 1 exams covering History, Polity, Economy, and Current Affairs. Follow standard textbooks and attempt mock tests.',
    icon: GraduationCap,
    imageUrl: group1Exam,
    practiceUrl: 'https://www.youtube.com/watch?v=RhJwMdWIvGQ'
  },
  {
    title: 'Group 2 Exam Preparation',
    description: 'Focused preparation for administrative and analytical skills through subjects like History, Polity, and Aptitude.',
    icon: Library,
    imageUrl: group2Exam,
    practiceUrl: 'https://www.youtube.com/watch?v=QuUlWbsUbrc'
  },
  {
    title: 'Group 3 Exam Preparation',
    description: 'Specialized preparation for clerical and technical roles, focusing on General Studies and Aptitude.',
    icon: Book,
    imageUrl: group3Exam,
    practiceUrl: 'https://www.youtube.com/watch?v=X6HCTs7AqOQ'
  },
  {
    title: 'Banking Exam Preparation',
    description: 'Comprehensive preparation for banking exams covering Quantitative Aptitude, Reasoning, English, and General Awareness.',
    icon: Building2,
    imageUrl: bankingExam,
    practiceUrl: 'https://www.youtube.com/watch?v=z9aTXW8tZuM'
  },
  {
    title: 'UPSC Exam Preparation',
    description: 'In-depth preparation for Civil Services covering History, Polity, Economy, and Current Affairs for IAS, IPS, and IFS roles.',
    icon: GraduationCap,
    imageUrl: upscExam,
    practiceUrl: 'https://www.youtube.com/c/unacademyUPSC'
  },
  {
    title: 'Defense Exam Preparation',
    description: 'Specialized preparation for NDA, CDS, and AFCAT covering General Knowledge, Mathematics, and Physical Fitness.',
    icon: Shield,
    imageUrl: defenseExam,
    practiceUrl: 'https://www.youtube.com/watch?v=5ysZi__M7XY'
  },
  {
    title: 'SSC Exam Preparation',
    description: 'Comprehensive preparation for SSC exams (CGL, CHSL, MTS) covering Quantitative Aptitude, Reasoning, English, and General Awareness.',
    icon: Book,
    imageUrl: sscExam,
    practiceUrl: 'https://www.youtube.com/c/SscAdda247'
  },
  {
    title: 'Current Affairs',
    description: 'Stay updated with current events, government policies, and general knowledge essential for competitive exams.',
    icon: Globe,
    imageUrl: currentAffairs,
    practiceUrl: 'https://www.insightsonindia.com'
  },
  {
    title: 'Computer Literacy',
    description: 'Master essential computer skills and technology awareness required for government positions.',
    icon: Settings,
    imageUrl: computerLiteracy,
    practiceUrl: 'https://www.khanacademy.org'
  },
  {
    title: 'Network and Interaction Skills',
    description: 'Develop professional networking and communication abilities for workplace success.',
    icon: Network,
    imageUrl: networkInteraction,
    practiceUrl: 'https://www.toastmasters.org/'
  }
];

const SkillCard: React.FC<SkillCard> = ({ title, description, icon: Icon, imageUrl, practiceUrl }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
    <div className="h-48 overflow-hidden">
      <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
    </div>
    <div className="p-6">
      <div className="flex items-center mb-4">
        <Icon className="h-6 w-6 text-indigo-600 mr-2" />
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      </div>
      <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>
      <a
        href={practiceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        Practice Now
      </a>
    </div>
  </div>
);

export default function WrittenExamSkills() {
  const [activeTab, setActiveTab] = useState<'private' | 'government'>('private');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Written Exam Skills</h1>
          <p className="text-lg text-gray-600">Master the essential skills needed for success in competitive exams</p>
        </div>

        <div className="flex justify-center space-x-4 mb-8">
          <button onClick={() => setActiveTab('private')} className={`px-6 py-3 rounded-md ${activeTab === 'private' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'}`}>Private Sector</button>
          <button onClick={() => setActiveTab('government')} className={`px-6 py-3 rounded-md ${activeTab === 'government' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'}`}>Government Sector</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeTab === 'private' ? privateSkills.map((skill, i) => <SkillCard key={i} {...skill} />) : governmentSkills.map((skill, i) => <SkillCard key={i} {...skill} />)}
        </div>
      </div>
    </div>
  );
}
