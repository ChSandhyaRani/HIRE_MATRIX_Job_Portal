import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const features = [
  {
    image: 'https://media.istockphoto.com/id/918365088/photo/african-american-man-browsing-work-online-using-job-search-computer-app.webp?a=1&b=1&s=612x612&w=0&k=20&c=CG4N-LSMdg8xpVpuRMQHaIsHZBHeD6kJ6Wde2iyWmpE=',
    title: 'Job Search',
    description: 'Start your journey to find your dream job!',
    link: '/login'
  },
  {
    image: 'https://media.istockphoto.com/id/1320148440/photo/businessman-writing-growth-increasing-arrow-with-chart-and-graph-it-is-symbol-of-business.jpg?s=612x612&w=0&k=20&c=7vpF-R3JDSO94qvw0n4buOjbqIeI49PhzZFObEONV-A=',
    title: 'Latest Updates of MNC companies',
    description: 'Start your journey to find your dream job!',
    link: '/login'
  },
  {
    image: 'https://media.istockphoto.com/id/1263424631/photo/e-learning-online-education-or-internet-encyclopedia-concept-open-laptop-and-book-compilation.jpg?s=612x612&w=0&k=20&c=2xih46TXLwHnvgU5FaY9FRRc3F62MpzL__S8O6v2jRU=',
    title: 'Job courses',
    description: 'Start your journey to find your dream job!',
    link: '/login'
  },
  {
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800',
    title: 'Jobs News Papers',
    description: 'Start your journey to find your dream job!',
    link: '/login'
  },
  {
    image: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800',
    title: 'Interview Tips and Skills',
    description: 'Start your journey to find your dream job!',
    link: '/login'
  },
  {
    image: 'https://media.istockphoto.com/id/1160804712/photo/interviewer-reading-a-resume-person-submits-job-application-person-describe-yourself-to.webp?a=1&b=1&s=612x612&w=0&k=20&c=eBg1EvrwvjbNKogEzy_2bzQhn6fwJ0iILWT0nBAPmPg=',
    title: 'Resume Building',
    description: 'Start your journey to find your dream job!',
    link: '/login'
  },
  {
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800',
    title: 'Internships',
    description: 'Start your journey to find your dream job!',
    link: '/login'
  },
  {
    image: 'https://media.istockphoto.com/id/1459283622/photo/survey-form-concept-questionnaire-with-checkboxes-filling-survey-form-online-answer-questions.jpg?s=612x612&w=0&k=20&c=qzh5-7voljN2o8JQHIZM33e8eiAwnjB39lLMjRw9hdQ=',
    title: 'Written Exam Skills',
    description: 'Start your journey to find your dream job!',
    link: '/login'
  }
];

const roles = [
  {
    title: 'Admin',
    description: 'Manage job postings, users, and analytics.',
    link: '/admin-login',
    buttonText: 'Go to Admin Panel',
    borderColor: 'border-yellow-500'
  },
  {
    title: 'Job Seeker',
    description: 'Find the best job opportunities and apply.',
    link: '/register',
    buttonText: 'Go to Job Seeker Dashboard',
    borderColor: 'border-green-500'
  },
  {
    title: 'Employer',
    description: 'Post jobs and review applications from candidates.',
    link: '/register',
    buttonText: 'Go to Employer Dashboard',
    borderColor: 'border-red-500'
  }
];

const aboutSections = [
  {
    text: 'At Hire Matrix, we believe in revolutionizing the job market. We are an innovative online platform that bridges the gap between job seekers and employers with advanced technology, efficient processes, and a user-friendly experience.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
    imagePosition: 'right'
  },
  {
    text: 'We offer a range of features to help job seekers find the right opportunities, and employers the right candidates. Our platform is equipped with job search filters, detailed job listings, resume building tools, and seamless application processes for job seekers. Employers can post job openings, review applications, and manage their hiring processes all in one place.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800',
    imagePosition: 'left'
  },
  {
    text: 'Our mission is to make the job search and recruitment process simpler, faster, and more effective. Whether you are an individual seeking a new career or a company looking for talented professionals, Hire Matrix is here to help.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
    imagePosition: 'right'
  }
];

const FeatureCard: React.FC<{
  image: string;
  title: string;
  description: string;
  link: string;
}> = ({ image, title, description, link }) => (
  <div className="relative overflow-hidden rounded-lg shadow-lg group transform transition-transform duration-300 hover:scale-105">
    <img
      src={image}
      alt={title}
      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <p className="text-white text-center mb-4 px-4">{description}</p>
      <Link
        to={link}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        {title}
      </Link>
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navbar */}
      <nav className="fixed w-full bg-blue-800 text-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Link to="/dashboard" className="flex items-center space-x-2">
                <span className="text-5xl font-bold text-blue-300">𝝜</span>
                <span className="text-2xl font-bold">𝝞Ɍ𝝚</span>
                <span className="text-5xl font-bold text-blue-300">𝝡</span>
                <span className="text-2xl font-bold">𝝖𝝩Ɍ𝝞𝝬</span>
              </Link>
              <div className="ml-10 flex items-center space-x-4">
                <a href="#about-us" className="text-gray-300 hover:text-white transition-colors">About Us</a>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
              </div>
            </div>
            <div className="flex items-center">
              <Link
                to="/login"
                className="px-4 py-2 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-24 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Hire Matrix</h1>
          <p className="text-xl text-gray-600">Connecting talent with the best opportunities</p>

          {/* Roles Section */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {roles.map((role, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-lg shadow-lg p-6 text-center transform transition-transform hover:scale-105 border-l-4 ${role.borderColor}`}
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{role.title}</h2>
                <p className="text-gray-600 mb-6">{role.description}</p>
                <Link
                  to={role.link}
                  className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {role.buttonText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            OFFERED FEATURES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-us" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">About Us</h2>
          <div className="space-y-16">
            {aboutSections.map((section, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  section.imagePosition === 'left' ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="md:w-1/2">
                  <p className="text-lg text-gray-600 leading-relaxed">{section.text}</p>
                </div>
                <div className="md:w-1/2">
                  <div className="relative">
                    <img
                      src={section.image}
                      alt="About section"
                      className="rounded-lg shadow-lg w-full h-64 object-cover transform transition-transform hover:scale-105"
                    />
                    <div className="absolute -inset-4 border-2 border-dashed border-gray-300 rounded-lg -z-10"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Contact Us</h2>
          <p className="text-center text-gray-600 mb-12">
            If you have any questions or need assistance, we're here to help! Reach out to us through any of the following channels:
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center transform transition-transform hover:scale-105">
              <Mail className="w-8 h-8 mx-auto text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-gray-600 mb-2">For inquiries or support, email us at:</p>
              <a href="mailto:support@hirematrix.com" className="text-blue-600 hover:text-blue-800">
                support@hirematrix.com
              </a>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center transform transition-transform hover:scale-105">
              <Phone className="w-8 h-8 mx-auto text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Phone</h3>
              <p className="text-gray-600 mb-2">Call us for immediate assistance:</p>
              <a href="tel:+1234567890" className="text-blue-600 hover:text-blue-800">
                +1234567890
              </a>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center transform transition-transform hover:scale-105">
              <MapPin className="w-8 h-8 mx-auto text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Address</h3>
              <p className="text-gray-600 mb-2">Visit our headquarters:</p>
              <p className="text-gray-800">Swarnandhra, Narsapuram.</p>
            </div>
          </div>

          <div className="text-center bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
            <p className="text-gray-600 mb-6">Stay connected and updated with us on our social media platforms:</p>
            <div className="flex justify-center space-x-6">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-blue-400 text-white rounded-full hover:bg-blue-500 transition-colors"
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-blue-800 text-white rounded-full hover:bg-blue-900 transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-pink-600 text-white rounded-full hover:bg-pink-700 transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}