import React, { useState, useRef } from 'react';
import { Link } from './Link';
import Header from '../components/Header';
import  jsPDF  from 'jspdf';

interface ResumeFormData {
  fullName: string;
  email: string;
  phone: string;
  summary: string;
  jobTitle: string;
  companyName: string;
  location: string;
  jobDescription: string;
  sscName: string;
  sscPassout: string;
  sscGrade: string;
  intermediateName: string;
  intermediatePassout: string;
  intermediateGrade: string;
  engineeringName: string;
  engineeringPassout: string;
  engineeringGrade: string;
  certificationName: string;
  certificationIssuer: string;
  certificationDate: string;
  projectTitle: string;
  projectLink: string;
  projectDescription: string;
  skills: string;
}

export function ResumeBuilder() {
  const [formData, setFormData] = useState<ResumeFormData>({
    fullName: '',
    email: '',
    phone: '',
    summary: '',
    jobTitle: '',
    companyName: '',
    location: '',
    jobDescription: '',
    sscName: '',
    sscPassout: '',
    sscGrade: '',
    intermediateName: '',
    intermediatePassout: '',
    intermediateGrade: '',
    engineeringName: '',
    engineeringPassout: '',
    engineeringGrade: '',
    certificationName: '',
    certificationIssuer: '',
    certificationDate: '',
    projectTitle: '',
    projectLink: '',
    projectDescription: '',
    skills: '',
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const atsScoreRef = useRef<HTMLParagraphElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create Resume Preview
    const resumePreview = `
      <center><h2>${formData.fullName}</h2></center>
      <p>Email: ${formData.email} | Phone: ${formData.phone}</p>
      <h3>Summary</h3>
      <p>${formData.summary}</p>

      <h3>Work Experience</h3>
      <p><strong>${formData.jobTitle}</strong> at <strong>${formData.companyName}</strong> | ${formData.location}</p>
      <p>${formData.jobDescription}</p>

      <h3>Education</h3>
      <h4>SSC</h4>
      <p><strong>School Name:</strong> ${formData.sscName}</p>
      <p><strong>Passout Year:</strong> ${formData.sscPassout}</p>
      <p><strong>Grade:</strong> ${formData.sscGrade}</p>

      <h4>Intermediate/Diploma</h4>
      <p><strong>Institute Name:</strong> ${formData.intermediateName}</p>
      <p><strong>Passout Year:</strong> ${formData.intermediatePassout}</p>
      <p><strong>Grade:</strong> ${formData.intermediateGrade}</p>

      <h4>Engineering</h4>
      <p><strong>College/University Name:</strong> ${formData.engineeringName}</p>
      <p><strong>Passout Year:</strong> ${formData.engineeringPassout}</p>
      <p><strong>Grade:</strong> ${formData.engineeringGrade}</p>

      <h3>Certifications</h3>
      <p><strong>${formData.certificationName}</strong> - Issuer: ${formData.certificationIssuer} | Date: ${formData.certificationDate}</p>

      <h3>Projects</h3>
      <p><strong>${formData.projectTitle}</strong> - <a href="${formData.projectLink}" target="_blank">View Project</a></p>
      <p>${formData.projectDescription}</p>

      <h3>Skills</h3>
      <p>${formData.skills}</p>
    `;

    // Display the preview
    const resumeOutput = document.getElementById("resume-output");
    if (resumeOutput) {
      resumeOutput.innerHTML = resumePreview;
    }

    // Show the download button
    const downloadBtn = document.getElementById("download-btn");
    if (downloadBtn) {
      downloadBtn.style.display = "block";
    }
  };

  const analyzeResume = () => {
    if (fileInputRef.current?.files?.length === 0) {
      alert('Please upload a resume file.');
      return;
    }

    const fileName = fileInputRef.current?.files?.[0].name;
    console.log("Analyzing: " + fileName);

    // Simulating ATS scoring logic
    const score = Math.floor(Math.random() * 100) + 1; // Random score for now

    if (atsScoreRef.current) {
      atsScoreRef.current.innerText = `Your ATS Score: ${score}/100`;
    }
  };

  const downloadResume = () => {
    const doc = new jsPDF();
    let y = 10;

    // Add resume content to PDF
    doc.text(formData.fullName, 10, y);
    y += 10;
    doc.text(`Email: ${formData.email} | Phone: ${formData.phone}`, 10, y);
    y += 20;
    doc.text("Summary", 10, y);
    y += 10;
    doc.text(formData.summary, 10, y);
    y += 20;

    doc.text("Work Experience", 10, y);
    y += 10;
    doc.text(`${formData.jobTitle} at ${formData.companyName} | ${formData.location}`, 10, y);
    y += 10;
    doc.text(formData.jobDescription, 10, y);
    y += 20;

    doc.text("Education", 10, y);
    y += 10;
    doc.text(`SSC - ${formData.sscName} (${formData.sscPassout}) - Grade: ${formData.sscGrade}`, 10, y);
    y += 10;
    doc.text(`Intermediate - ${formData.intermediateName} (${formData.intermediatePassout}) - Grade: ${formData.intermediateGrade}`, 10, y);
    y += 10;
    doc.text(`Engineering - ${formData.engineeringName} (${formData.engineeringPassout}) - Grade: ${formData.engineeringGrade}`, 10, y);
    y += 20;

    doc.text("Certifications", 10, y);
    y += 10;
    doc.text(`${formData.certificationName} - ${formData.certificationIssuer} (${formData.certificationDate})`, 10, y);
    y += 20;

    doc.text("Projects", 10, y);
    y += 10;
    doc.text(`${formData.projectTitle} - ${formData.projectLink}`, 10, y);
    y += 10;
    doc.text(formData.projectDescription, 10, y);
    y += 20;

    doc.text("Skills", 10, y);
    y += 10;
    doc.text(formData.skills, 10, y);

    // Save PDF
    doc.save("resume.pdf");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Side */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-6">Steps for Resume Development</h2>
              <ol className="list-decimal pl-6 space-y-4">
                <li>Choose the Right Resume Format</li>
                <li>Include Contact Information</li>
                <li>Write a Strong Resume Summary</li>
                <li>Highlight Work Experience</li>
                <li>Showcase Skills and Certifications</li>
                <li>Customize for Each Job</li>
              </ol>
              <div className="mt-6">
                <Link href="https://resumeworded.com/score" external>
                  Resume Worded
                </Link>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4">Want to build a resume elsewhere?</h3>
              <div className="space-y-2">
                <div>
                  <Link href="https://www.overleaf.com" external>
                    Overleaf - LaTeX Resume Templates
                  </Link>
                </div>
                <div>
                  <Link href="https://zety.com" external>
                    Zety - Resume Builder & ATS Scorer
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4">Upload Resume for ATS Score</h3>
              <input type="file" id="resumeInput" ref={fileInputRef} accept=".pdf, .doc, .docx" className="mb-4" />
              <button onClick={analyzeResume} className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors duration-150">
                Analyze
              </button>
              <p id="atsScore" ref={atsScoreRef} className="score mt-4"></p>
            </div>
          </div>

          {/* Right Side - Resume Builder Form */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">Resume Builder</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="full-name" className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label htmlFor="summary" className="block text-sm font-medium text-gray-700">
                  Summary
                </label>
                <textarea
                  id="summary"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                  value={formData.summary}
                  onChange={handleChange}
                />
              </div>

              {/* Work Experience */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Work Experience</h3>
                <div>
                  <label htmlFor="job-title" className="block text-sm font-medium text-gray-700">
                    Job Title
                  </label>
                  <input
                    type="text"
                    id="jobTitle"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="company-name" className="block text-sm font-medium text-gray-700">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    value={formData.companyName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                    Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="job-description" className="block text-sm font-medium text-gray-700">
                    Job Description
                  </label>
                  <textarea
                    id="jobDescription"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    value={formData.jobDescription}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Education</h3>
                <div>
                  <h4 className="text-md font-medium mb-2">SSC</h4>
                  <div>
                    <label htmlFor="ssc-name" className="block text-sm font-medium text-gray-700">
                      School Name
                    </label>
                    <input
                      type="text"
                      id="sscName"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      value={formData.sscName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="ssc-passout" className="block text-sm font-medium text-gray-700">
                      Passout Year
                    </label>
                    <input
                      type="text"
                      id="sscPassout"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      value={formData.sscPassout}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="ssc-grade" className="block text-sm font-medium text-gray-700">
                      Grade
                    </label>
                    <input
                      type="text"
                      id="sscGrade"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      value={formData.sscGrade}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div>
                  <h4 className="text-md font-medium mb-2">Intermediate/Diploma</h4>
                  <div>
                    <label htmlFor="intermediate-name" className="block text-sm font-medium text-gray-700">
                      Institute Name
                    </label>
                    <input
                      type="text"
                      id="intermediateName"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      value={formData.intermediateName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="intermediate-passout" className="block text-sm font-medium text-gray-700">
                      Passout Year
                    </label>
                    <input
                      type="text"
                      id="intermediatePassout"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      value={formData.intermediatePassout}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="intermediate-grade" className="block text-sm font-medium text-gray-700">
                      Grade
                    </label>
                    <input
                      type="text"
                      id="intermediateGrade"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      value={formData.intermediateGrade}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div>
                  <h4 className="text-md font-medium mb-2">Engineering</h4>
                  <div>
                    <label htmlFor="engineering-name" className="block text-sm font-medium text-gray-700">
                      College/University Name
                    </label>
                    <input
                      type="text"
                      id="engineeringName"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      value={formData.engineeringName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="engineering-passout" className="block text-sm font-medium text-gray-700">
                      Passout Year
                    </label>
                    <input
                      type="text"
                      id="engineeringPassout"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      value={formData.engineeringPassout}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="engineering-grade" className="block text-sm font-medium text-gray-700">
                      Grade
                    </label>
                    <input
                      type="text"
                      id="engineeringGrade"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      value={formData.engineeringGrade}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Certifications</h3>
                <div>
                  <label htmlFor="certification-name" className="block text-sm font-medium text-gray-700">
                    Certification Name
                  </label>
                  <input
                    type="text"
                    id="certificationName"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    value={formData.certificationName}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label htmlFor="certification-issuer" className="block text-sm font-medium text-gray-700">
                    Issuer Name
                  </label>
                  <input
                    type="text"
                    id="certificationIssuer"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    value={formData.certificationIssuer}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label htmlFor="certification-date" className="block text-sm font-medium text-gray-700">
                    Certification Date
                  </label>
                  <input
                    type="text"
                    id="certificationDate"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    value={formData.certificationDate}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Projects</h3>
                <div>
                  <label htmlFor="project-title" className="block text-sm font-medium text-gray-700">
                    Project Title
                  </label>
                  <input
                    type="text"
                    id="projectTitle"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    value={formData.projectTitle}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label htmlFor="project-link" className="block text-sm font-medium text-gray-700">
                    Project Link
                  </label>
                  <input
                    type="text"
                    id="projectLink"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    value={formData.projectLink}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label htmlFor="project-description" className="block text-sm font-medium text-gray-700">
                    Project Description
                  </label>
                  <textarea
                    id="projectDescription"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    value={formData.projectDescription}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Skills</h3>
                <div>
                  <label htmlFor="skills" className="block text-sm font-medium text-gray-700">
                    Skills
                  </label>
                  <input
                    type="text"
                    id="skills"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    value={formData.skills}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors duration-150"
              >
                Create Resume
              </button>
            </form>

            <div className="resume-preview mt-8">
              <h1 className="text-2xl font-bold mb-4">Preview</h1>
              <div id="resume-output" className="border p-4 rounded-lg shadow-md"></div>
              <button
                id="download-btn"
                onClick={downloadResume}
                className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors duration-150 mt-4"
                style={{ display: 'none' }}
              >
                Download Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
