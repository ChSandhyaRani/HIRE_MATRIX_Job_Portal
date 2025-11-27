import React, { useState } from 'react';
import Header from '../components/Header';
interface Course {
  title: string;
  image: string;
  description: string;
  learnLink: string;
  classesLink?: string;
}

const privateCourses: Course[] = [
  {
    title: "Coding Languages",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&auto=format&fit=crop&q=80",
    description: "Coding languages are formal languages used to write instructions that a computer can execute.",
    learnLink: "https://www.codecademy.com/",
    classesLink: "https://www.youtube.com/@BroCodez"
  },
  {
    title: "Data Structures",
    image: "https://media.istockphoto.com/id/1035982516/photo/file-sharing-concept-data-transferring.webp?a=1&b=1&s=612x612&w=0&k=20&c=KUYRvADZjc6Psj_dgP8pPdPrilW_yGrdNQodRr5Ngmc=",
    description: "Data structures are organized ways of storing and managing data to facilitate efficient access and modification.",
    learnLink: "https://www.codecademy.com/resources/blog/introducing-cs102/",
    classesLink: "https://youtu.be/pkYVOmU3MgA?si=nwbwNwdPTnFDdZMK"
  },
  {
    title: "Web Development",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&auto=format&fit=crop&q=80",
    description: "Web development involves creating and maintaining websites through frontend and backend development.",
    learnLink: "https://www.codecademy.com/catalog/subject/web-development",
    classesLink: "https://youtu.be/zJSY8tbf_ys?si=EJbuXWhCGE9JO3rA"
  },
  {
    title: "React.js",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80",
    description: "Codecademy offers courses on React and Angular to help you build interactive web apps.",
    learnLink: "https://www.codecademy.com/learn/react-101",
    classesLink: "https://youtu.be/bMknfKXIFA8?si=bmS2TkeUps6PbA7G"
  },
  {
    title: "Frontend Development",
    image: "https://media.istockphoto.com/id/1224339637/photo/online-shop-website-on-home-office-setup.jpg?s=612x612&w=0&k=20&c=sPmF5_KvgsoR1AYRWXBdAf3qHGAeiGvkHE3_0O4OA3g=",
    description: "Codecademy offers a comprehensive curriculum for learning HTML, CSS, and JavaScript for free.",
    learnLink: "https://www.codecademy.com/learn/paths/front-end-engineer-career-path",
    classesLink: "https://youtu.be/zJSY8tbf_ys?si=EJbuXWhCGE9JO3rA"
  },
  {
    title: "Backend Development",
    image: "https://media.istockphoto.com/id/1292214467/photo/backend-development-concept-for-programming-on-laptop-display.jpg?s=612x612&w=0&k=20&c=K3bQreezHocSY4P1uk2Dn54B2KmtcVpWjkj1A-gDcVQ=",
    description: "Codecademy provides a dedicated course to learn backend web development using Node.js and Express.js",
    learnLink: "https://www.codecademy.com/learn/learn-node-js",
    classesLink: "https://youtu.be/jBzwzrDvZ18?si=mXlY1ECVLQNeqsfn"
  },
  {
    title: "Database Management",
    image: "https://media.istockphoto.com/id/1800292591/photo/sql-structured-query-language-technology-concept-icon-virtual-screen.webp?a=1&b=1&s=612x612&w=0&k=20&c=FnWQJ_Zz00GNeeKLaFAkXxzGM6gsSVx0Lh3yO5joptM=",
    description: "Khan Academy offers free interactive lessons on SQL, helping you get comfortable with relational databases.",
    learnLink: "https://www.khanacademy.org/computing/computer-programming/sql",
    classesLink: "https://youtu.be/HXV3zeQKqGY?si=Tfu9f3BtXiCLUEdr"
  },
  {
    title: "Data Analysis with Python",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
    description: "Kaggle offers free courses and tutorials on data science tools like Python, Pandas, and NumPy.",
    learnLink: "https://www.kaggle.com/learn",
    classesLink: "https://youtu.be/r-uOLxNrNk8?si=CN9xSxIrmglpZ-e1"
  },
  {
    title: "Machine Learning",
    image: "https://media.istockphoto.com/id/966248982/photo/robot-with-education-hud.jpg?s=612x612&w=0&k=20&c=9eoZYRXNZsuU3edU87PksxN4Us-c9rB6IR7U_IGZ-U8=",
    description: "Coursera's famous Machine Learning course by Andrew Ng provides a solid foundation in machine learning techniques.",
    learnLink: "https://www.coursera.org/learn/machine-learning?action=enroll",
    classesLink: "https://youtu.be/i_LwzRVP7bg?si=KJurFzgpOe45UU74"
  },
  {
    title: "Big Data",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
    description: "Codecademy offers Big Data courses with real-world applications, focusing on tools like Hadoop and Spark.",
    learnLink: "https://www.codecademy.com/learn/big-data-pyspark",
    classesLink: "https://youtu.be/PHsC_t0j1dU?si=rZYXphuqCFxoSp89"
  },
  {
    title: "Cybersecurity",
    image: "https://media.istockphoto.com/id/1346294748/photo/cyber-security-icon-rotating-wheel-concept.webp?a=1&b=1&s=612x612&w=0&k=20&c=ixA2peieQb_kLSZtCBxsPuAdCFIpSYEnKMOp7rxLOoM=",
    description: "Cybersecurity is the practice of protecting systems, networks, and data from digital attacks, unauthorized access, and damage.",
    learnLink: "https://www.codecademy.com/learn/introduction-to-cybersecurity",
    classesLink: "https://youtu.be/hXSFdwIOfnE?si=HdE2Gt5VtlP56QMt"
  },
  {
    title: "Infosys Springboard",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop&q=80",
    description: "Infosys Springboard is an online learning platform offering free courses and resources to help individuals build skills in technology and business",
    learnLink: "https://infyspringboard.onwingspan.com/web/en/login"
  }
];

const governmentCourses: Course[] = [
  {
    title: "APSDC (Andhra Pradesh State Skill Development Corporation)",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80",
    description: "APSDC offers various skill development programs and training courses to enhance employability of youth in Andhra Pradesh. They provide industry-relevant training in sectors like IT, manufacturing, and services.",
    learnLink: "http://engineering.apssdc.in/"
  },
  {
    title: "NSDC (National Skill Development Corporation)",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80",
    description: "NSDC is a public-private partnership that helps build skill development capacity and promotes skill development initiatives across India. They offer various training programs and certification courses.",
    learnLink: "https://nsdcindia.org/"
  },
  {
    title: "MSME (Micro, Small & Medium Enterprises)",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=80",
    description: "MSME Development Institute provides entrepreneurship and skill development training. They offer programs for starting and managing small businesses, including technical and management training.",
    learnLink: "https://msme.gov.in/"
  },
  {
    title: "NGO (Non-Governmental Organizations)",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&auto=format&fit=crop&q=80",
    description: "Various NGOs provide skill development and vocational training programs. These organizations work towards empowering communities through education and skill development initiatives.",
    learnLink: "https://ngodarpan.gov.in/"
  },
  {
    title: "Startup India",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&auto=format&fit=crop&q=80",
    description: "A government initiative that provides training, mentorship, and resources for aspiring entrepreneurs. Offers various learning programs and startup support services.",
    learnLink: "https://www.startupindia.gov.in/"
  },
  {
    title: "Skill India",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&auto=format&fit=crop&q=80",
    description: "A national campaign that aims to train over 40 crore people in India in different skills by 2022. Provides various vocational training programs and certification courses.",
    learnLink: "https://skillindia.nsdcindia.org/"
  }
];

const CourseCard: React.FC<Course> = ({ title, image, description, learnLink, classesLink }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-4">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="flex gap-4">
          <a
            href={learnLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            {title.includes("APSDC") || title.includes("NSDC") || title.includes("MSME") || 
             title.includes("NGO") || title.includes("Startup") || title.includes("Skill") 
              ? "Practice" : "Learn"}
          </a>
          {classesLink && (
            <a
              href={classesLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
            >
              Classes
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const JobCourses: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'private' | 'government'>('private');

  return (
    <div>
      <Header/>
    <div className="min-h-screen bg-gray-100">
      <main className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-center mb-8">Explore Our Job Courses</h2>
        
        <div className="flex justify-center gap-4 mb-8">
          <button
            className={`px-6 py-2 rounded-lg font-medium ${
              activeSection === 'private' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'
            }`}
            onClick={() => setActiveSection('private')}
          >
            Private
          </button>
          <button
            className={`px-6 py-2 rounded-lg font-medium ${
              activeSection === 'government' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'
            }`}
            onClick={() => setActiveSection('government')}
          >
            Government
          </button>
        </div>

        {activeSection === 'private' && (
          <div>
            <p className="text-center mb-8">
              Here are some job related courses which helps to get ready for the job. There are many websites like{' '}
              <a href="https://www.w3schools.com/" className="text-blue-600 hover:underline">w3 schools</a>,{' '}
              <a href="https://www.tpointtech.com/" className="text-blue-600 hover:underline">Javatpoint</a>,{' '}
              <a href="https://www.geeksforgeeks.org/" className="text-blue-600 hover:underline">GeeksforGeeks</a>{' '}
              and many more offering free courses.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {privateCourses.map((course, index) => (
                <CourseCard key={index} {...course} />
              ))}
            </div>
          </div>
        )}

        {activeSection === 'government' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {governmentCourses.map((course, index) => (
              <CourseCard key={index} {...course} />
            ))}
          </div>
        )}
      </main>
    </div>
    </div>
  );
};

export default JobCourses;