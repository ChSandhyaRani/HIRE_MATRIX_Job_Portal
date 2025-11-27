import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import JobSearch from './pages/JobSearch';
import { Login } from './components/UserLogin';
import WrittenExamSkills from './pages/WrittenSkills';
import Newspaper from './pages/Newspaper';
import PostJob from './pages/PostJob';
import Dashboard from './pages/Dashboard';
import Register from './pages/Register';
import { FeedbackForm } from './components/FeedbackForm';
import { InterviewSkills } from './pages/InterviewSkills';
import EmployerRegistration from './components/EmployerRegistration';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import Internships from './pages/Internships';
import { ResumeBuilder } from './pages/ResumeBuilder';
import JobCourses from './pages/JobCourses';
import { CompanyCarousel } from './pages/CompanyCarousel';
import { companies } from './data/companies';
import { UserProfile } from './components/profile/UserProfile';
import { EmployerProfile } from './components/profile/EmployerProfile';
import SandyChatbot from './components/SandyChatbot';
import EmployerSidebar from './components/EmployerSidebar';
import JobSeekerList from './components/JobSeekerList'; // Corrected import statement
import JobDetails from './components/JobDetails';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/home" element={<Home />} />
        <Route path="/job-search" element={<JobSearch />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/newspaper" element={<Newspaper />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/job-courses" element={<JobCourses />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/interview" element={<InterviewSkills />} />
        <Route path="/resume" element={<ResumeBuilder />} />
        <Route path="/feedback" element={<FeedbackForm />} />
        <Route path="/written-skills" element={<WrittenExamSkills />} />
        <Route path="/companies" element={<CompanyCarousel companies={companies} />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/profile/user" element={<UserProfile />} />
        <Route path="/profile/employer" element={<EmployerProfile />} />
        <Route path="/job/:id" element={<JobDetails />} />

        {/* Employer-specific routes */}
        <Route path="/employer" element={<EmployerSidebar />}>
          <Route path="post-job" element={<PostJob />} />
          <Route path="job-seekers" element={<JobSeekerList />} />
        </Route>
      </Routes>
      <SandyChatbot />
    </Router>
  );
}

export default App;
