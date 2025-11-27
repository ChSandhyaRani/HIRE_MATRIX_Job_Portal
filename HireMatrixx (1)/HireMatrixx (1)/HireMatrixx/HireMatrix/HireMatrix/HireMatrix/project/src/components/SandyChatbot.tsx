import React, { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComments, faPaperPlane, faRobot } from '@fortawesome/free-solid-svg-icons';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import './SandyChatbot.css';

// Prevent FontAwesome from adding its CSS since we're doing it manually
config.autoAddCss = false;

interface Message {
    sender: string;
    text: string;
    suggestedResponses?: string[];
}

interface WebsiteInfoResponse {
    response: string;
    suggestedResponses: string[];
}

interface ChatContext {
    currentTopic: string | null;
    lastQuestion: string | null;
    userType: 'job_seeker' | 'employer' | null;
    followUpRequired: boolean;
    suggestedQuestions: string[];
}

type WebsiteInfoResponseMap = {
    [key: string]: WebsiteInfoResponse;
};

const SandyChatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([{
        sender: 'Sandy',
        text: "Hello! 😊 I'm Sandy, your HireMatrix assistant. How can I help you today?",
        suggestedResponses: ["Learn more", "Looking for jobs", "Need hiring help"]
    }]);
    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [context, setContext] = useState<ChatContext>({
        currentTopic: null,
        lastQuestion: null,
        userType: null,
        followUpRequired: false,
        suggestedQuestions: []
    });
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const updateContext = (updates: Partial<ChatContext>) => {
        setContext(prev => ({
            ...prev,
            ...updates
        }));
    };

    const scrollToBottom = () => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ 
                behavior: "smooth",
                block: "end"
            });
        }
    };

    const getGreetingResponse = (message: string): WebsiteInfoResponse | null => {
        const messageLower = message.toLowerCase();
        
        // Greetings
        if (messageLower.includes('hi') || messageLower.includes('hello') || messageLower.includes('hey')) {
            const greetings = [
                {
                    response: "Hi there! 👋 How can I help you today?",
                    suggestedResponses: ["about portal", "I need help", "Show features"]
                },
                {
                    response: "Hello! 😊 Great to meet you! What brings you to HireMatrix today?",
                    suggestedResponses: ["Learn more", "Looking for jobs", "Need hiring help"]
                },
                {
                    response: "Hey! 👋 I'm Sandy, your friendly assistant. How can I make your day better?",
                    suggestedResponses: ["about platform", "Help me find jobs", "I'm hiring"]
                }
            ];
            return greetings[Math.floor(Math.random() * greetings.length)];
        }

        // Goodbyes
        if (messageLower.includes('bye') || messageLower.includes('goodbye')) {
            const goodbyes = [
                {
                    response: "Goodbye! 👋 It was great chatting with you. Have a wonderful day!",
                    suggestedResponses: ["Start new chat"]
                },
                {
                    response: "Take care! 😊 Feel free to come back if you need anything else!",
                    suggestedResponses: ["Start new chat"]
                },
                {
                    response: "Bye for now! 👋 Wishing you success in your journey!",
                    suggestedResponses: ["Start new chat"]
                }
            ];
            return goodbyes[Math.floor(Math.random() * goodbyes.length)];
        }

        // Thank you responses
        if (messageLower.includes('thank') || messageLower.includes('thanks')) {
            const thanks = [
                {
                    response: "You're welcome! 😊 I'm really glad I could help! Anything else you'd like to know?",
                    suggestedResponses: ["Yes, one more thing", "No, that's all"]
                },
                {
                    response: "It's my pleasure! 💫 Don't hesitate to ask if you need anything else!",
                    suggestedResponses: ["I have another question", "That's all for now"]
                },
                {
                    response: "Anytime! 🌟 I'm here to help whenever you need me!",
                    suggestedResponses: ["Ask another question", "Goodbye"]
                }
            ];
            return thanks[Math.floor(Math.random() * thanks.length)];
        }

        // Help responses
        if (messageLower.includes('help') || messageLower.includes('assist')) {
            const help = [
                {
                    response: "Of course! I'd love to help you! 💫 What can I assist you with today?",
                    suggestedResponses: ["about website", "Find jobs", "Hiring help", "See features"]
                },
                {
                    response: "I'm here for you! 🤝 What kind of help are you looking for?",
                    suggestedResponses: ["Learn about platform", "Job search", "Hiring process", "Get support"]
                },
                {
                    response: "Sure thing! 😊 I can help with lots of things. What's on your mind?",
                    suggestedResponses: ["platform info", "Job search", "Hiring", "Support"]
                }
            ];
            return help[Math.floor(Math.random() * help.length)];
        }

        return null;
    };

    const handleSuggestedResponse = (response: string) => {
        if (!isTyping) {
            handleNewMessage(response);
        }
    };

    const handleNewMessage = async (messageText: string) => {
        const userMessage: Message = {
            sender: 'You',
            text: messageText
        };
        setMessages(prev => [...prev, userMessage]);
        setInputMessage('');
        setIsTyping(true);
        scrollToBottom();

        setTimeout(() => {
            const response = generateDynamicResponse(messageText, context);
            const sandyMessage: Message = {
                sender: 'Sandy',
                text: response.response,
                suggestedResponses: response.suggestedResponses
            };
            setMessages(prev => [...prev, sandyMessage]);
            setIsTyping(false);
            scrollToBottom();
        }, 1000);
    };

    const handleSendMessage = () => {
        if (inputMessage.trim() && !isTyping) {
            handleNewMessage(inputMessage.trim());
        }
    };

    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handleSendMessage();
        }
    };

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputMessage(event.target.value);
    };

    const handleToggleChat = () => {
        setIsOpen(!isOpen);
        if (!isOpen && messages.length === 0) {
            setTimeout(() => {
                handleNewMessage("Hi");
            }, 500);
        }
    };

    const handleMinimize = () => {
        setIsOpen(false);
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const generateDynamicResponse = (userMessage: string, currentContext: ChatContext): WebsiteInfoResponse => {
        // First check for conversational responses
        const conversationalResponse = getGreetingResponse(userMessage);
        if (conversationalResponse) {
            return conversationalResponse;
        }

        const messageLower = userMessage.toLowerCase();

        // Process the user's question to identify key topics
        const topics = {
            platform: messageLower.includes('platform') || messageLower.includes('hirematrix') || messageLower.includes('website') || messageLower.includes('portal') || messageLower.includes('about'),
            features: messageLower.includes('feature') || messageLower.includes('offer') || messageLower.includes('do'),
            jobsearch: messageLower.includes('jobsearch') || messageLower.includes('jobs') || messageLower.includes('filter'),
            companies: messageLower.includes('companies') || messageLower.includes('mncs') || messageLower.includes('company'),
            jobcourses: messageLower.includes('jobcourses') || messageLower.includes('courses') || messageLower.includes('skills'),
            jobnewspapers: messageLower.includes('jobnewspapers') || messageLower.includes('newspapers') || messageLower.includes('updates'),
            interview: messageLower.includes('interview') || messageLower.includes('interviewskills') || messageLower.includes('tips'),
            resume: messageLower.includes('resume') || messageLower.includes('building') || messageLower.includes('create'),
            written: messageLower.includes('written') || messageLower.includes('exams') || messageLower.includes('written exams'),
            services: messageLower.includes('services') || messageLower.includes('offered') || messageLower.includes('learn'),
            pricing: messageLower.includes('price') || messageLower.includes('cost') || messageLower.includes('plan'),
            process: messageLower.includes('how') || messageLower.includes('process') || messageLower.includes('work'),
            benefits: messageLower.includes('benefits') || messageLower.includes('advantages') || messageLower.includes('why'),
            employers: messageLower.includes('employer') || messageLower.includes('company') || messageLower.includes('hiring'),
            jobSeekers: messageLower.includes('job') || messageLower.includes('career') || messageLower.includes('seeker'),
            technical: messageLower.includes('tech') || messageLower.includes('ai') || messageLower.includes('system'),
            support: messageLower.includes('support') || messageLower.includes('help') || messageLower.includes('contact')
        };

        if (topics.platform) {
            return {
                response: "🌟 Welcome to HireMatrix - Revolutionizing Recruitment! 🌟\n\n" +
                        "We're not just another job platform - we're your comprehensive recruitment partner powered by cutting-edge AI technology.\n\n" +
                        "🎯 Our Core Strengths:\n" +
                        "• User-Friendly interface\n" +
                        "• Advanced Job search\n" +
                        "• Comprehensive ATS: State-of-the-art Applicant Tracking System\n" +
                        "• Resume upload and storage\n" +
                        "• Real time chat bot assistance\n\n" +
                        "💫 What Makes Us Different:\n" +
                        "• 60% faster time reduction\n" +
                        "• 60% faster hiring process\n" +
                        "• 40% cost reduction\n" +
                        "• 85% better matches and access to all different types of platforms\n\n" +
                        "Would you like to explore any of these features in detail?",
                suggestedResponses: ["benefits", "services", "employers", "jobSeekers", "Analytics"]
            };
        }

        if (topics.services) {
            return {
                response: "🌟 Welcome to HireMatrix - Revolutionizing Recruitment! 🌟\n\n" +
                        "There are some services we are offering for the growth of the job seekers.\n\n" +
                        "🎯 Offered services\n" +
                        "• Job Search\n" +
                        "• Latest updates of MNC's\n" +
                        "• Job cources\n" +
                        "• Job Newspapers\n" +
                        "• Interview Tips and Skills\n" +
                        "• Resume building\n" +
                        "• Internships\n" +
                        "• Written exam skills\n\n" +
                        "Would you like to explore any of these features in detail?",
                suggestedResponses: ["jobsearch", "companies", "jobcourses", "jobnewspapers", "interview", "resume", "Written exam skills"]
            };
        }

        if (topics.jobsearch) {
            return {
                response: "🌟 Welcome to HireMatrix - Job Search! 🌟\n\n" +
                        "We offer job search which suites for you.\n\n" +
                        "🎯 Job Search\n" +
                        "• Filterning based on company, location\n" +
                        "• Employers posted jobs\n" +
                        "• Government related job portal navigations\n" +
                        "• Private related job portal navigations\n\n" +
                        "Would you like to explore any of these features in detail?",
                suggestedResponses: ["jobsearch", "companies", "jobcourses", "jobnewspapers", "interview", "resume", "Written exam skills"]
            };
        }

        if (topics.companies) {
            return {
                response: "🌟 Welcome to HireMatrix - About MNC's! 🌟\n\n" +
                        "We are providing insights of companies.\n\n" +
                        "🎯 MNC's\n" +
                        "• Infosys\n" +
                        "• TCS\n" +
                        "• Wipro\n" +
                        "• IBM\n\n" +
                        "Would you like to explore any of these features in detail?",
                suggestedResponses: ["jobsearch", "companies", "jobcourses", "jobnewspapers", "interview", "resume", "Written exam skills"]
            };
        }

        if (topics.jobcourses) {
            return {
                response: "🌟 Welcome to HireMatrix - About Job Courses! 🌟\n\n" +
                        "We are providing some useful job courses.\n\n" +
                        "🎯 Job Couses\n" +
                        "• Data Structures\n" +
                        "• Full Stack Development\n" +
                        "• Machine Learning\n" +
                        "• React\n" +
                        "• Database\n" +
                        "• Big Data\n\n" +
                        "Would you like to explore any of these features in detail?",
                suggestedResponses: ["jobsearch", "companies", "jobcourses", "jobnewspapers", "interview", "resume", "Written exam skills"]
            };
        }

        if (topics.jobnewspapers) {
            return {
                response: "🌟 Welcome to HireMatrix - About Job Newspapers! 🌟\n\n" +
                        "We are providing some newspaper websites to help the jobseeker stay update and know more about the society.\n\n" +
                        "🎯 Job Newspapers\n" +
                        "• Sakshi\n" +
                        "• Enadu\n" +
                        "• Time of India\n" +
                        "• The Hindhu\n" +
                        "• Andhra Jyothi\n" +
                        "• Hindusthan\n\n" +
                        "Would you like to explore any of these features in detail?",
                suggestedResponses: ["jobsearch", "companies", "jobcourses", "jobnewspapers", "interview", "resume", "Written exam skills"]
            };
        }

        if (topics.interview) {
            return {
                response: "🌟 Welcome to HireMatrix - Interview Tips and Skills! 🌟\n\n" +
                        "We are providing several interview tips and skills to help the jobseeker stay updated.\n\n" +
                        "🎯 Interview\n" +
                        "• Private Interview tips\n" +
                        "• Government Interview tips\n" +
                        "• Questionaries\n\n" +
                        "Would you like to explore any of these features in detail?",
                suggestedResponses: ["jobsearch", "companies", "jobcourses", "jobnewspapers", "interview", "resume", "Written exam skills"]
            };
        }

        if (topics.resume) {
            return {
                response: "🌟 Welcome to HireMatrix - Resume Building! 🌟\n\n" +
                        "We have create a resume creator tool also to check your ATS score.\n\n" +
                        "🎯 Resume Building\n" +
                        "• Step for resume building\n" +
                        "• Create resume and preview\n" +
                        "• You can also download your resume\n" +
                        "• Check your ATS score\n" +
                        "• Other platform naviations to build an ats friendly resume\n\n" +
                        "Would you like to explore any of these features in detail?",
                suggestedResponses: ["jobsearch", "companies", "jobcourses", "jobnewspapers", "interview", "resume", "Written exam skills"]
            };
        }

        if (topics.written) {
            return {
                response: "🌟 Welcome to HireMatrix - Written exam skills! 🌟\n\n" +
                        "Instead of you we have search for sources to make you ready and crack any type of written test for Jobs.\n\n" +
                        "🎯 Written Exam Skills\n" +
                        "• Quantitative Apptitude practice and videos navigation\n" +
                        "• Reasoning\n" +
                        "• Verbal\n" +
                        "• Private and government related written exams skills have been include go and learn now.\n\n" +
                        "Would you like to explore any of these features in detail?",
                suggestedResponses: ["jobsearch", "companies", "jobcourses", "jobnewspapers", "interview", "resume", "Written exam skills"]
            };
        }

        if (topics.benefits) {
            return {
                response: "🌟 Why Choose HireMatrix? Let me show you!\n\n" +
                        "💼 For Employers:\n" +
                        "• Reduced Time-to-Hire: Cut hiring time by 60%\n" +
                        "• Cost Efficiency: Save up to 40% on recruitment costs\n" +
                        "• Better Matches: 85% improvement in candidate quality\n" +
                        "• Streamlined Process: Everything in one platform\n" +
                        "• Data-Driven Decisions: Advanced analytics and insights\n\n" +
                        "👔 For Job Seekers:\n" +
                        "• Smart Job Matching: Find roles that truly fit your profile\n" +
                        "• Career Growth: AI-powered career path suggestions\n" +
                        "• Skill Development: Identify and improve key skills\n" +
                        "• Time Saving: One-click applications and tracking\n" +
                        "• Better Opportunities: Access to quality employers\n\n" +
                        "🎯 For Everyone:\n" +
                        "• User-Friendly Interface\n" +
                        "• 24/7 Support\n" +
                        "• Regular Updates\n" +
                        "• Data Security\n\n" +
                        "Which benefits would you like to learn more about?",
                suggestedResponses: ["employers", "jobSeekers", "support", "services"]
            };
        }

        if (topics.employers) {
            return {
                response: "👔 Welcome to HireMatrix for Employers!\n\n" +
                        "Transform your hiring process with our comprehensive suite of tools:\n\n" +
                        "🎯 Recruitment Tools:\n" +
                        "• Smart Job Post Builder: AI-assisted job descriptions\n" +
                        "• Candidate Matching: AI-powered talent sourcing\n" +
                        "• Automated Screening: Save 80% screening time\n" +
                        "• Video Interviews: Remote hiring made easy\n\n" +
                        "📊 Management Features:\n" +
                        "• Pipeline Management: Track candidates effortlessly\n" +
                        "• Team Collaboration: Real-time feedback sharing\n" +
                        "• Analytics Dashboard: Data-driven insights\n" +
                        "• Custom Workflows: Tailored to your needs\n\n" +
                        "🤝 Support & Integration:\n" +
                        "• Dedicated Support Team\n" +
                        "• API Access (Enterprise)\n" +
                        "• Custom Integrations\n" +
                        "• Regular Training\n\n" +
                        "What aspect of employer features interests you?",
                suggestedResponses: ["jobSeekers", "services", "pricing", "contact"]
            };
        }

        if (topics.jobSeekers) {
            return {
                response: "👋 Welcome to HireMatrix for Job Seekers!\n\n" +
                        "Let's help you find your dream job with our smart features:\n\n" +
                        "📝 Profile Building:\n" +
                        "• Resume Builder: Create ATS-optimized resumes\n" +
                        "• Skill Assessment: Showcase your abilities\n" +
                        "• Portfolio Tools: Highlight your work\n" +
                        "• Professional Branding: Stand out to employers\n\n" +
                        "🎯 Job Search:\n" +
                        "• Smart Matching: AI-powered job recommendations\n" +
                        "• One-Click Apply: Quick application process\n\n" +
                        "📈 Career Growth:\n" +
                        "• Skill Gap Analysis: Identify improvement areas\n" +
                        "• Learning Resources: Targeted skill development\n" +
                        "• Career Path Planning: Future growth opportunities\n" +
                        "• Industry Insights: Stay informed about trends\n\n" +
                        "What would you like to explore first?",
                        suggestedResponses: ["JobSearch", "companies", "Jobcources", "JobNewspapers", "Interview", "Resume building", "Internships", "Written exam skills"]
            };
        }

        if (topics.support) {
            return {
                response: "🤝 HireMatrix Support - We're Here to Help!\n\n" +
                        "Get assistance through multiple channels:\n\n" +
                        "📱 Immediate Support:\n" +
                        "• 24/7 Chat Support\n" +
                        "• Comprehensive Help Center\n" +
                        "• Video Tutorials\n" +
                        "• FAQ Database\n\n" +
                        "👥 Personal Assistance:\n" +
                        "• Email Support\n" +
                        "• Phone Support (Enterprise)\n" +
                        "• Dedicated Account Manager (Enterprise)\n" +
                        "• Training Sessions\n\n" +
                        "🛠 Technical Support:\n" +
                        "• Platform Issues\n" +
                        "• Integration Help\n" +
                        "• Data Migration\n" +
                        "• Security Concerns\n\n" +
                        "How can we assist you today?",
                suggestedResponses: ["Contact support", "about website", "help", "services"]
            };
        }

        // Check for direct matches in websiteInfoResponses
        for (const [key, value] of Object.entries(websiteInfoResponses)) {
            if (messageLower.includes(key)) {
                return value;
            }
        }

        // Intelligent fallback response
        return {
            response: "I understand you're asking about " + userMessage + ". Here are our main features:\n\n" +
                     "🎯 Core Features:\n" +
                     "• Smart Job Matching\n" +
                     "• Resume Parser & ATS\n" +
                     "• Video Interview Platform\n" +
                     "• Assessment Tests\n" +
                     "• Analytics Dashboard\n\n" +
                     "What would you like to know more about?",
            suggestedResponses: ["Job Matching", "Resume Parser", "Video Interviews", "Assessment Tests"]
        };
    };

    const websiteInfoResponses: WebsiteInfoResponseMap = {
        'about': {
            response: "🌟 Welcome to HireMatrix - Your AI-Powered Recruitment Partner! 🌟\n\n" +
                    "HireMatrix is a revolutionary recruitment platform that combines cutting-edge artificial intelligence with human-centric design to transform the hiring landscape. Our mission is to bridge the gap between talented individuals and their dream careers while helping companies build exceptional teams.\n\n" +
                    "🎯 What Sets Us Apart:\n" +
                    "• State-of-the-art AI matching algorithms that understand both technical skills and cultural fit\n" +
                    "• Comprehensive end-to-end recruitment solution from job posting to onboarding\n" +
                    "• Data-driven insights for better hiring decisions\n" +
                    "• Focus on candidate experience and employer branding\n\n" +
                    "💡 Key Benefits:\n" +
                    "• 60% faster hiring process\n" +
                    "• 40% reduction in recruitment costs\n" +
                    "• 85% better candidate-job matches\n" +
                    "• Improved hiring success rate\n\n" +
                    "🤝 Who We Serve:\n" +
                    "• Job Seekers: From fresh graduates to experienced professionals\n" +
                    "• Employers: Startups to Fortune 500 companies\n" +
                    "• Recruiters: Independent recruiters to large agencies\n\n" +
                    "Would you like to learn more about any specific aspect of HireMatrix?",
            suggestedResponses: ["How does it work?", "Key features", "Success stories", "Pricing plans"]
        },
        'features': {
            response: "🚀 Discover HireMatrix's Powerful Features!\n\n" +
                    "💼 For Employers:\n" +
                    "• Smart Job Post Builder: AI-assisted job description creation\n" +
                    "• Candidate Pipeline Management: Track and manage candidates effortlessly\n" +
                    "• Team Collaboration Tools: Real-time feedback and evaluation sharing\n" +
                    "• Advanced Analytics Dashboard: Data-driven hiring insights\n" +
                    "• Custom Workflow Builder: Tailor the hiring process to your needs\n" +
                    "• Automated Communication: Smart templates and scheduling\n\n" +
                    "👔 For Job Seekers:\n" +
                    "• Resume Builder: Create ATS-optimized resumes\n" +
                    "• Smart Job Recommendations: Personalized job matches\n" +
                    "• Career Path Planning: AI-driven career development suggestions\n" +
                    "• Skill Gap Analysis: Identify and improve key skills\n" +
                    "• Interview Preparation Tools: AI-powered mock interviews\n" +
                    "• Application Tracking: Real-time status updates\n\n" +
                    "What aspect would you like to explore further?",
            suggestedResponses: ["Employer tools", "Job seeker tools", "Assessment features", "Analytics capabilities"]
        },
        'pricing': {
            response: "💎 HireMatrix Pricing Plans - Find Your Perfect Fit!\n\n" +
                    "We offer flexible, scalable pricing plans designed to grow with your organization:\n\n" +
                    "🌱 Starter Plan (Free)\n" +
                    "Perfect for small businesses or individual recruiters:\n" +
                    "• Up to 3 active job postings\n" +
                    "• Basic AI matching\n" +
                    "• Standard job templates\n" +
                    "• Basic analytics\n" +
                    "• Email support\n\n" +
                    "💫 Professional Plan ($49/month)\n" +
                    "Ideal for growing companies:\n" +
                    "• Unlimited job postings\n" +
                    "• Advanced AI matching\n" +
                    "• Custom job templates\n" +
                    "• Video interview platform\n" +
                    "• Full analytics suite\n" +
                    "• Priority support\n" +
                    "• Team collaboration tools\n\n" +
                    "🏢 Enterprise Plan (Custom pricing)\n" +
                    "Built for large organizations:\n" +
                    "• Custom AI models\n" +
                    "• API access\n" +
                    "• White-labeling options\n" +
                    "• Dedicated account manager\n" +
                    "• Custom integrations\n" +
                    "• SLA guarantees\n" +
                    "• Advanced security features\n\n" +
                    "All plans include:\n" +
                    "• Regular feature updates\n" +
                    "• 99.9% uptime guarantee\n" +
                    "• Basic security features\n\n" +
                    "Would you like to learn more about a specific plan?",
            suggestedResponses: ["Compare plans", "Enterprise features", "Start free trial", "Contact sales"]
        },
        'how it works': {
            response: "🎯 HireMatrix: Streamlining Recruitment Through Innovation\n\n" +
                    "Let me walk you through our intelligent hiring process:\n\n" +
                    "👔 For Employers:\n\n" +
                    "1. Job Creation & Setup\n" +
                    "   • Create detailed job posts with our AI assistant\n" +
                    "   • Set custom screening criteria\n" +
                    "   • Define your ideal candidate profile\n\n" +
                    "2. Candidate Sourcing\n" +
                    "   • AI matches your jobs with qualified candidates\n" +
                    "   • Smart talent pool searching\n" +
                    "   • Automated candidate outreach\n\n" +
                    "3. Screening & Assessment\n" +
                    "   • Automated initial screening\n" +
                    "   • Skills assessment tests\n" +
                    "   • Video interview scheduling\n\n" +
                    "4. Interview & Selection\n" +
                    "   • Structured interview guides\n" +
                    "   • Team collaboration tools\n" +
                    "   • Data-driven decision support\n\n" +
                    "👨‍💼 For Job Seekers:\n\n" +
                    "1. Profile Creation\n" +
                    "   • Build/upload your resume\n" +
                    "   • Complete skill assessments\n" +
                    "   • Set job preferences\n\n" +
                    "2. Job Discovery\n" +
                    "   • Get AI-powered job matches\n" +
                    "   • Receive smart job alerts\n" +
                    "   • Track market trends\n\n" +
                    "3. Application Process\n" +
                    "   • One-click apply\n" +
                    "   • Track application status\n" +
                    "   • Schedule interviews\n\n" +
                    "4. Career Growth\n" +
                    "   • Skill development suggestions\n" +
                    "   • Career path planning\n" +
                    "   • Industry insights\n\n" +
                    "Would you like to explore any specific part of the process?",
            suggestedResponses: ["Employer process", "Job seeker process", "Assessment details", "Success stories"]
        },
        'contact': {
            response: "Need help? Here's how to reach us: 📞\n\n" +
                    "📧 Email: support@hirematrix.com\n" +
                    "💬 Live Chat: Available 24/7\n" +
                    "📱 Phone: 1-800-HIRE-MTX\n\n" +
                    "🏢 Office Hours:\n" +
                    "Monday-Friday: 9 AM - 6 PM EST\n\n" +
                    "For enterprise inquiries:\n" +
                    "enterprise@hirematrix.com",
            suggestedResponses: ["Technical support", "Sales inquiry", "Report issue", "Schedule demo"]
        },
        'success stories': {
            response: "Here are some success stories from our users: 🌟\n\n" +
                    "🏢 TechCorp Inc.\n" +
                    "• Reduced hiring time by 60%\n" +
                    "• Found perfect matches for 15 positions\n" +
                    "• Saved $50,000 in recruitment costs\n\n" +
                    "👨‍💼 John's Journey\n" +
                    "• Found dream job in 2 weeks\n" +
                    "• Perfect skill match\n" +
                    "• Seamless interview process\n\n" +
                    "🏪 RetailGiant\n" +
                    "• Hired 100+ employees\n" +
                    "• 90% retention rate\n" +
                    "• Improved team diversity",
            suggestedResponses: ["Read more stories", "Start your journey", "View testimonials", "Contact sales"]
        }
    };

    return (
        <div className="sandy-chatbot">
            <div className="chat-icon" onClick={handleToggleChat}>
                <FontAwesomeIcon icon={faComments} className="chat-icon-svg" />
            </div>
            {isOpen && (
                <div className="chat-window">
                    <div className="chat-header">
                        <div className="header-content">
                            <div className="header-title">
                                <FontAwesomeIcon icon={faComments} className="header-icon" />
                                <h3>Sandy - HireMatrix Assistant</h3>
                            </div>
                            <div className="online-status">
                                <span className="status-dot"></span>
                                <span className="status-text">Online</span>
                            </div>
                        </div>
                        <button className="minimize-btn" onClick={handleMinimize} type="button">×</button>
                    </div>
                    <div className="chat-messages">
                        {messages.map((message, index) => (
                            <div key={index} className={`message ${message.sender.toLowerCase()}-message`}>
                                <div className="message-content">
                                    <div className="message-header">
                                        {message.sender === 'Sandy' && (
                                            <img 
                                                src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iIzAwNjZmZiI+PHBhdGggZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6bTAgMThjLTQuNDEgMC04LTMuNTktOC04czMuNTktOCA4LTggOCAzLjU5IDggOC0zLjU5IDgtOCA4em0wLTEyYy0yLjIxIDAtNCAxLjc5LTQgNHMxLjc5IDQgNCA0IDQtMS43OSA0LTQtMS43OS00LTQtNHptMCA2Yy0xLjEgMC0yLS45LTItMnMuOS0yIDItMiAyIC45IDIgMi0uOSAyLTIgMnptMCAyYy0yLjIxIDAtNCAxLjc5LTQgNGguNzVjMC0xLjc5IDEuNDYtMy4yNSAzLjI1LTMuMjVzMy4yNSAxLjQ2IDMuMjUgMy4yNWguNzVjMC0yLjIxLTEuNzktNC00LTR6Ii8+PC9zdmc+" 
                                                alt="Sandy" 
                                                className="avatar"
                                            />
                                        )}
                                        <span className="sender">{message.sender}</span>
                                    </div>
                                    <div className="message-text">
                                        {message.text.split('\n').map((line, i) => (
                                            <p key={i}>{line}</p>
                                        ))}
                                    </div>
                                    {message.suggestedResponses && message.sender === 'Sandy' && (
                                        <div className="suggested-responses">
                                            {message.suggestedResponses.map((response, idx) => (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    className="suggested-response-btn"
                                                    onClick={() => handleSuggestedResponse(response)}
                                                    disabled={isTyping}
                                                >
                                                    {response}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="message sandy-message">
                                <div className="message-content">
                                    <div className="message-header">
                                        <img 
                                            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iIzAwNjZmZiI+PHBhdGggZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6bTAgMThjLTQuNDEgMC04LTMuNTktOC04czMuNTktOCA4LTggOCAzLjU5IDggOC0zLjU5IDgtOCA4em0wLTEyYy0yLjIxIDAtNCAxLjc5LTQgNHMxLjc5IDQgNCA0IDQtMS43OSA0LTQtMS43OS00LTQtNHptMCA2Yy0xLjEgMC0yLS45LTItMnMuOS0yIDItMiAyIC45IDIgMi0uOSAyLTIgMnptMCAyYy0yLjIxIDAtNCAxLjc5LTQgNGguNzVjMC0xLjc5IDEuNDYtMy4yNSAzLjI1LTMuMjVzMy4yNSAxLjQ2IDMuMjUgMy4yNWguNzVjMC0yLjIxLTEuNzktNC00LTR6Ii8+PC9zdmc+" 
                                                alt="Sandy" 
                                                className="avatar"
                                            />
                                        <span className="sender">Sandy</span>
                                    </div>
                                    <div className="typing-indicator">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} style={{ height: '1px', width: '100%' }} />
                    </div>
                    <div className="chat-input">
                        <input
                            type="text"
                            value={inputMessage}
                            onChange={handleInputChange}
                            onKeyPress={handleKeyPress}
                            placeholder="Type your message..."
                            disabled={isTyping}
                            className={isTyping ? 'input-disabled' : ''}
                        />
                        <button 
                            type="button"
                            onClick={handleSendMessage}
                            disabled={isTyping || !inputMessage.trim()}
                            className={`send-button ${isTyping || !inputMessage.trim() ? 'button-disabled' : ''}`}
                            aria-label="Send message"
                        >
                            <FontAwesomeIcon icon={faPaperPlane} className="send-icon" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SandyChatbot;
