import React, { useState } from 'react';
import { Link } from './Link';
interface InternshipFilter {
  type: 'all' | 'government' | 'private';
  payment: 'all' | 'paid' | 'stipend';
}
import Header from '../components/Header';
export function InterviewSkills() {
  const [activeSection, setActiveSection] = useState<'private' | 'government' | 'questions'>('private');
  const [filters, setFilters] = useState<InternshipFilter>({
    type: 'all',
    payment: 'all',
  });

  return (
    <div className="min-h-screen bg-gray-50 ">
      <Header/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Interview Skills and Tips</h1>
        
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setActiveSection('private')}
            className={`px-6 py-2 rounded-md font-medium transition-colors duration-150 ${
              activeSection === 'private'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Private Sector Interview Tips
          </button>
          <button
            onClick={() => setActiveSection('government')}
            className={`px-6 py-2 rounded-md font-medium transition-colors duration-150 ${
              activeSection === 'government'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Government Sector Interview Tips
          </button>
          <button
            onClick={() => setActiveSection('questions')}
            className={`px-6 py-2 rounded-md font-medium transition-colors duration-150 ${
              activeSection === 'questions'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Questionaries❔
          </button>
        </div>

        {activeSection === 'private' && (
          <div className="bg-white p-8 rounded-lg shadow-md" id="privateTips">
            <h2 className="text-2xl font-bold mb-4">Private Sector Interview Tips</h2>
            <p className="mb-6">Private sector interviews emphasize problem-solving, communication, teamwork, and leadership</p>
            
            <h3 className="text-xl font-semibold mb-4">1. Common Interview Patterns</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><strong>HR Round:</strong> Personality & company culture fit.</li>
              <li><strong>Technical/Domain Round:</strong> Industry-specific skills assessment.</li>
              <li><strong>Case Study & Group Discussion:</strong> Used in consulting, management, and finance roles.</li>
              <li><strong>Behavioral Interview:</strong> STAR (Situation, Task, Action, Result) method-based questions.</li>
            </ul>

            <h5 className="text-xl font-semibold mb-4">2. Key Interview Skills for Private Jobs</h5>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <h5 className="two text-xl font-semibold mb-4">2.1 Research the Company & Role</h5>
              <li><p>Understand the company’s vision, mission, and recent developments.</p></li>
              <li><p>Know the job description thoroughly.</p></li>
            </ul>

            <ul className="list-disc pl-6 mb-6 space-y-2">
              <h5 className="two text-xl font-semibold mb-4">2.2 Perfecting Behavioral Questions (STAR Method)</h5>
              <li><p><strong>Situation:</strong> Explain the context.</p></li>
              <li><p><strong>Task:</strong> Describe your role.</p></li>
              <li><p><strong>Action:</strong> Explain what you did.</p></li>
              <li><p><strong>Result:</strong> Highlight the impact of your actions.</p></li>
            </ul>

            <ul className="list-disc pl-6 mb-6 space-y-2">
              <h5 className="two text-xl font-semibold mb-4">2.3 Technical & Industry-Specific Preparation</h5>
              <li><p><strong>IT Sector:</strong> DSA, system design, project discussions</p></li>
              <li><p><strong>Finance:</strong> Financial modeling, market trends.</p></li>
              <li><p><strong>Marketing:</strong> SEO, branding, consumer psychology.</p></li>
            </ul>

            <ul className="list-disc pl-6 mb-6 space-y-2">
              <h5 className="two text-xl font-semibold mb-4">2.4 Confidence & Body Language</h5>
              <li><p>Dress appropriately for the role.</p></li>
              <li><p>Maintain eye contact, a firm handshake, and a positive attitude</p></li>
            </ul>

            <ul className="list-disc pl-6 mb-6 space-y-2">
              <h5 className="two text-xl font-semibold mb-4">2.5 Common Private Sector Interview Questions</h5>
              <li><p className="mb-6">“Tell me about yourself.”</p></li>
              <li><p className="mb-6">“Why should we hire you?”</p></li>
              <li><p className="mb-6">“Describe a time you faced a challenge at work.”</p></li>
              <li><p className="mb-6">“Where do you see yourself in 5 years?”</p></li>
            </ul>

            {/* Add more sections as needed */}
            
            <h3 className="text-xl font-semibold mb-4">3. Useful Links for Preparation</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>
                <Link href="https://www.glassdoor.com/" external>
                  Glassdoor (Company-Specific Interview Questions)
                </Link>
              </li>
              <li>
                <Link href="https://www.linkedin.com/learning/" external>
                  LinkedIn Learning (Interview Skills Courses)
                </Link>
              </li>
              <li>
                <Link href="https://hbr.org/" external>
                  Harvard Business Review (Interview & Soft Skills)
                </Link>
              </li>
              <li>
                <Link href="https://leetcode.com/" external>
                  LeetCode (Technical Interview Prep for IT Jobs)
                </Link>
              </li>
            </ul>
          </div>
        )}

        {/* Content for government sector interviews */}
        {activeSection === 'government' && (
          <div id="govtTips" className="bg-white p-8 rounded-lg shadow-md tips-section"  >
            <h2 className='text-3xl font-bold text-gray-900 mb-8'>Government Sector Interview Tips</h2>
            <p>Government job exams typically focus on aptitude, general knowledge, and subject-specific expertise.</p>
            <h5 className="text-xl font-semibold mb-4">1. Common Exam Patterns</h5>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><p><strong>Objective Type:</strong> Multiple-choice questions (MCQs)</p></li>
              <li><p><strong>Descriptive Type:</strong> Essay writing, précis, and comprehension</p></li>
              <li><p><strong>Skill-Based:</strong> Typing tests, translation, or domain-specific practical exams</p></li>
            </ul>

            <h5 className="text-xl font-semibold mb-4">2. Key Skills for Government Exams</h5>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <h5 className="two text-xl font-semibold mb-4">2.1 General Awareness & Current Affairs</h5>
              <li><p>Read newspapers daily (e.g., *The Hindu*, *Indian Express*).</p></li>
              <li><p>Follow reliable news apps or websites.</p></li>
              <li><p>Study government reports, policies, and budgets.</p></li>
            </ul>

            <ul className="list-disc pl-6 mb-6 space-y-2">
              <h5 className="two text-xl font-semibold mb-4">2.2 Quantitative Aptitude & Reasoning</h5>
              <li><p>Practice arithmetic, algebra, and data interpretation.</p></li>
              <li><p>Solve puzzles and logical reasoning problems.</p></li>
            </ul>

            <ul className="list-disc pl-6 mb-6 space-y-2">
              <h5 className="two text-xl font-semibold mb-4">2.3 English & Regional Language Proficiency</h5>
              <li><p>Focus on grammar, vocabulary, and reading comprehension.</p></li>
              <li><p>Practice essay writing on current issues.</p></li>
            </ul>

            <ul className="list-disc pl-6 mb-6 space-y-2">
              <h5 className="two text-xl font-semibold mb-4">2.4 Subject-Specific Preparation</h5>
              <li><p>Follow the official syllabus for exams like UPSC, SSC, or state PSCs.</p></li>
              <li><p>Use NCERT books and government-published materials.</p></li>
            </ul>

            <ul className="list-disc pl-6 mb-6 space-y-2">
              <h5 className="two text-xl font-semibold mb-4">2.5 Time Management & Strategy</h5>
              <li><p>Attempt mock tests regularly.</p></li>
              <li><p>Use the <strong>elimination method</strong> in MCQs.</p></li>
            </ul>

            <h5 className="two text-xl font-semibold mb-4">3. Useful Links for Preparation:</h5>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><p><strong>UPSC Official Website:</strong> <a href="https://www.upsc.gov.in/">Click Here</a></p></li>
              <li><p><strong>SSC Official Website:</strong> <a href="https://ssc.nic.in/">Click Here</a></p></li>
              <li><p><strong>Current Affairs by PIB:</strong> <a href="https://pib.gov.in/">Click Here</a></p></li>
              <li><p><strong>Mock Tests & Study Materials:</strong> <a href="https://testbook.com/">Click Here</a></p></li>
            </ul>
          </div>
        )}

        {/* Content for questionaries */}
        {activeSection === 'questions' && (
          <div id="quesTips"  className="bg-white p-8 rounded-lg shadow-md tips-section">
            <h5 className='text-3xl font-bold text-gray-900 mb-8'>Here are some sample questions that are asked in most of the interviews.</h5>
            <h5 className="two text-xl font-semibold mb-4">1. Tell me about yourself?</h5>
            <p className="two p">I’m a [your job title] with [X] years of experience in [industry]. I have a strong background in [specific skills], and I've successfully managed [mention relevant achievements or responsibilities]. I’m eager to apply my expertise and grow with a company that values innovation and teamwork.</p>

            <h5 className="two  text-xl font-semibold mb-4">2. Why do you want to work here?</h5>
            <p className="two p">I’ve always admired [company’s name] for its commitment to [values, innovation, growth, etc.]. I’m excited about the opportunity to contribute my skills in [specific area] and be part of a team that shares my passion for [related field/goal].</p>

            <h5 className="two text-xl font-semibold mb-4">3. What are your strengths?</h5>
            <p className="two p">One of my key strengths is [specific strength, e.g., communication, problem-solving, time management]. I’m able to [provide an example of how it has helped in past roles]. This strength has allowed me to effectively contribute to projects and collaborate well with my team.</p>

            <h5 className="two text-xl font-semibold mb-4">4. What are your weaknesses?</h5>
            <p className="two p">I’ve noticed that I can be overly detail-oriented, sometimes spending extra time perfecting tasks. However, I’ve been working on balancing quality with efficiency by setting clear deadlines and learning to delegate when appropriate.</p>

            <h5 className="two text-xl font-semibold mb-4">5. Tell me about a time you faced a challenge at work and how you handled it?</h5>
            <p className="two p">In my previous role, we faced a tight deadline on a high-priority project. I organized a task plan, communicated effectively with the team, and identified areas where we could work more efficiently. As a result, we completed the project on time and to a high standard.</p>

            <h5 className="two text-xl font-semibold mb-4">6. Where do you see yourself in five years?</h5>
            <p className="two p">In five years, I hope to be in a leadership position, overseeing larger projects and mentoring junior team members. I’d like to continue growing my skills in [specific field] and contribute to the strategic direction of the company.</p>

            <h5 className="two text-xl font-semibold mb-4">7. Why did you leave your last job?</h5>
            <p className="two p">I left my last job because I felt ready for new challenges and opportunities for growth. While I valued my time there, I’m looking for a position where I can expand my skills in [specific area] and contribute to a forward-thinking organization.</p>

            <h5 className="two text-xl font-semibold mb-4">8. How do you prioritize your work?</h5>
            <p className="two p">I prioritize my tasks by first identifying deadlines and the impact of each task. I use tools like [mention tool or method, e.g., to-do lists, project management software] to keep everything organized, and I focus on high-priority tasks first while staying flexible to adjust when urgent issues arise.</p>

            <h5 className="two text-xl font-semibold mb-4">9. How do you handle working under pressure?</h5>
            <p className="two p">I remain calm and focused by breaking down tasks into smaller, manageable steps. I communicate with my team to ensure everyone is on the same page, and I keep a clear head to meet deadlines, even in high-pressure situations.</p>

            <h5 className="two text-xl font-semibold mb-4">10. Do you have any questions for us?</h5>
            <p className="two p">Yes! I’m curious about how the team collaborates on [specific projects or tasks], and what the company’s plans are for [future initiatives or growth]. I’d love to hear more about the company culture and the opportunities for professional development here.</p>

            <h5 className="two text-xl font-semibold mb-4">11. How do you handle feedback and criticism?</h5>
            <p className="two p">I view feedback as an opportunity for growth. When I receive constructive criticism, I take time to reflect on it and apply it to improve my skills or approach. I appreciate clear, actionable suggestions and always strive to implement them.</p>

            <h5 className="two text-xl font-semibold mb-4">12. Tell me about a time when you worked as part of a team.</h5>
            <p className="two p">In my previous job, I collaborated with a cross-functional team on a product launch. We combined our different strengths to meet deadlines and achieve our goals. I contributed by coordinating communication and ensuring all tasks were aligned with the project timeline.</p>

            <h5 className="two text-xl font-semibold mb-4">13. What motivates you?</h5>
            <p className="two p">I’m motivated by challenges and the opportunity to continuously learn. I find it rewarding to set and achieve goals, especially when I can contribute to a team’s success or solve a complex problem that benefits the company.</p>

            <h5 className="two text-xl font-semibold mb-4">14. Describe a time when you had to learn something new quickly. How did you manage?</h5>
            <p className="two p">In my last position, I was tasked with using a new software within a short timeframe. I dedicated time to online tutorials and asked colleagues for tips. By immersing myself in the learning process and practicing regularly, I became proficient in a matter of days.</p>

            <h5 className="two text-xl font-semibold mb-4">15. How do you stay organized and manage multiple tasks?</h5>
            <p className="two p">I prioritize tasks by deadlines and importance using tools like to-do lists and project management software. I break larger tasks into smaller steps and regularly check my progress to ensure everything is on track and nothing is overlooked.</p>
          </div>
        )}
      </div>
    </div>
  );
};



        {/* Add Government and Questions sections similarly */}
      