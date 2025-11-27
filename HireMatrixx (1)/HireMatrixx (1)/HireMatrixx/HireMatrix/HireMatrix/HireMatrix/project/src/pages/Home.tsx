import React from 'react';
import Header from '../components/Header';
import FeatureCard from '../components/FeatureCard';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const features = [
  {
    image: 'https://media.istockphoto.com/id/918365088/photo/african-american-man-browsing-work-online-using-job-search-computer-app.webp?a=1&b=1&s=612x612&w=0&k=20&c=CG4N-LSMdg8xpVpuRMQHaIsHZBHeD6kJ6Wde2iyWmpE=',
    title: 'Job Search',
    link: '/job-search'
  },
  {
    image: 'https://media.istockphoto.com/id/1320148440/photo/businessman-writing-growth-increasing-arrow-with-chart-and-graph-it-is-symbol-of-business.jpg?s=612x612&w=0&k=20&c=7vpF-R3JDSO94qvw0n4buOjbqIeI49PhzZFObEONV-A=',
    title: 'Latest Updates of MNC companies',
    link: '/companies'
  },
  {
    image: 'https://media.istockphoto.com/id/1263424631/photo/e-learning-online-education-or-internet-encyclopedia-concept-open-laptop-and-book-compilation.jpg?s=612x612&w=0&k=20&c=2xih46TXLwHnvgU5FaY9FRRc3F62MpzL__S8O6v2jRU=',
    title: 'Job courses',
    link: '/job-courses'
  },
  {
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800',
    title: 'Jobs News Papers',
    link: '/newspaper'
  },
  {
    image: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800',
    title: 'Interview Tips and Skills',
    link: '/interview'
  },
  {
    image: 'https://media.istockphoto.com/id/1160804712/photo/interviewer-reading-a-resume-person-submits-job-application-person-describe-yourself-to.webp?a=1&b=1&s=612x612&w=0&k=20&c=eBg1EvrwvjbNKogEzy_2bzQhn6fwJ0iILWT0nBAPmPg=',
    title: 'Resume Building',
    link: '/resume'
  },
  {
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800',
    title: 'Internships',
    link: '/internships'
  },
  {
    image: 'https://media.istockphoto.com/id/1459283622/photo/survey-form-concept-questionnaire-with-checkboxes-filling-survey-form-online-answer-questions.jpg?s=612x612&w=0&k=20&c=qzh5-7voljN2o8JQHIZM33e8eiAwnjB39lLMjRw9hdQ=',
    title: 'Written Exam Skills',
    link: '/written-skills'
  }
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
              OFFERED FEATURES
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  image={feature.image}
                  title={feature.title}
                  link={feature.link}
                />
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}