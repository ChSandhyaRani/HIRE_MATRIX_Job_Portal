import React, { useState } from 'react';
import {
  Calendar,
  GraduationCap,
  Mail,
  Percent,
  Phone,
  School,
  User,
  UserCheck,
} from 'lucide-react';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';

import { InputField } from './InputField';
import { SelectField } from './SelectField';

import { Link, useNavigate } from 'react-router-dom';

const firebaseConfig = {
  apiKey: "AIzaSyDXm_lnJc3R36WAB7wCTrj-qbdjfsSyI6g",
  authDomain: "job-4aef7.firebaseapp.com",
  projectId: "job-4aef7",
  storageBucket: "job-4aef7.firebasestorage.app",
  messagingSenderId: "87979659611",
  appId: "1:87979659611:web:cd366f1ca9c43f5d108a7e"
};


const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  contact: string;
  gender: string;
  qualification: string;
  sscBoard: string;
  sscYear: string;
  sscCgpa: string;
  intermediateBoard?: string;
  intermediateYear?: string;
  intermediateCgpa?: string;
  diplomaBranch?: string;
  diplomaYear?: string;
  diplomaCgpa?: string;
  undergraduateDegree?: string;
  university?: string;
  undergraduateYear?: string;
  undergraduateCgpa?: string;
  resume: File | null;
}

export default function JobSeekerRegistration()  {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegistrationData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    contact: '',
    gender: '',
    qualification: '',
    sscBoard: '',
    sscYear: '',
    sscCgpa: '',
    resume: null,
  });


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, resume: file }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    try {
      // Create user in Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const userId = userCredential.user.uid;
  
      let resumeUrl = "";
      if (formData.resume) {
        const fileData = new FormData();
        fileData.append("file", formData.resume);
        fileData.append("upload_preset", "image_uploading"); // Replace with your Cloudinary upload preset
  
        const response = await fetch(`https://api.cloudinary.com/v1_1/duv9f5xs9/upload`, {
          method: "POST",
          body: fileData,
        });
  
        const data = await response.json();
        resumeUrl = data.secure_url;
      }
  
      // Store user data in Firestore
      await setDoc(doc(db, "jobseekers", userId), {
        ...formData,
        resume: resumeUrl,
        userType: "jobseeker",
        password: "", // Never store passwords in Firestore
      });
  
      console.log("User registered successfully!");
      alert("User registered successfully!")
      navigate('/login');

    } catch (error) {
      console.error("Error registering user:", error);
    }
  };
  
  const handleLogin = async (email: string, password: string, contact: string) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const userId = userCredential.user.uid;

        // Retrieve user document from Firestore
        const userDocRef = doc(db, "jobseekers", userId);
        const userDocSnap = await getDoc(userDocRef);

        if (userDocSnap.exists()) {
            const userData = userDocSnap.data();

            // Normalize and compare phone numbers
            const storedContact = String(userData.contact).trim().replace(/\D/g, ""); // Remove non-numeric characters
            const enteredContact = String(contact).trim().replace(/\D/g, ""); // Remove non-numeric characters

            console.log("🔥 Stored Contact in Firestore:", storedContact);
            console.log("🔥 Entered Contact from Input:", enteredContact);

            if (storedContact == enteredContact) {
                console.log("✅ Login successful!", userData);
                alert("Login successful!");
                navigate('/login')
                
                // Store session data (if needed)
                localStorage.setItem("user", JSON.stringify(userData));

                // Redirect to dashboard
                window.location.href = "/dashboard"; // Adjust based on routing
            } else {
                console.error("❌ Phone number does not match!");
                alert("Phone number does not match!");
            }
        } else {
            console.error("❌ User record not found.");
            alert("User record not found.");
        }
    } catch (error) {
        console.error("❌ Login failed:", error);
        alert("Login failed. Please check your credentials.");
    }
};

  
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white py-8 px-6 shadow rounded-lg sm:px-10">
          <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Job-Seeker Registration
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-gray-50 px-4 py-5 rounded-lg space-y-4">
              <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <InputField
                  id="firstName"
                  name="firstName"
                  label="First Name"
                  placeholder="Enter first name"
                  required
                  icon={User}
                  value={formData.firstName}
                  onChange={handleInputChange}
                />

                <InputField
                  id="lastName"
                  name="lastName"
                  label="Last Name"
                  placeholder="Enter last name"
                  required
                  icon={UserCheck}
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
              </div>

              <InputField
                id="email"
                name="email"
                type="email"
                label="Email Address"
                placeholder="eg: abc@gmail.com"
                required
                icon={Mail}
                value={formData.email}
                onChange={handleInputChange}
              />

              <InputField
                id="password"
                name="password"
                type="password"
                label="Password"
                placeholder="Enter password"
                required
                icon={Mail}
                value={formData.password}
                onChange={handleInputChange}
              />

              <InputField
                id="contact"
                name="contact"
                type="tel"
                label="Contact Number"
                placeholder="+91xxxxxxxxxx"
                pattern="[0-9]{10}"
                maxLength={10}
                required
                icon={Phone}
                value={formData.contact}
                onChange={handleInputChange}
              />

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Gender<span className="text-red-500 ml-1">*</span>
                </label>
                <div className="flex space-x-4">
                  {['Male', 'Female', 'Other'].map((option) => (
                    <label key={option} className="inline-flex items-center">
                      <input
                        type="radio"
                        name="gender"
                        value={option}
                        checked={formData.gender === option}
                        onChange={handleInputChange}
                        className="form-radio h-4 w-4 text-indigo-600"
                        required
                      />
                      <span className="ml-2 text-sm text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gray-50 px-4 py-5 rounded-lg space-y-4">
              <h2 className="text-xl font-semibold text-gray-900">Educational Information</h2>

              <div className="space-y-4">
                <InputField
                  id="sscBoard"
                  type="text"
                  name="sscBoard"
                  label="SSC Board"
                  placeholder="Enter SSC Board name"
                  required
                  icon={School}
                  value={formData.sscBoard}
                  onChange={handleInputChange}
                />

                <InputField
                  id="sscYear"
                  type="text"
                  name="sscYear"
                  label="Year of Completion"
                  placeholder="Enter SSC year of completion"
                  required
                  icon={Calendar}
                  value={formData.sscYear}
                  onChange={handleInputChange}
                />

                <InputField
                  id="sscCgpa"
                  type="text"
                  name="sscCgpa"
                  label="CGPA"
                  placeholder="Enter CGPA"
                  required
                  icon={Percent}
                  value={formData.sscCgpa}
                  onChange={handleInputChange}
                />

                <SelectField
                  id="qualification"
                  name="qualification"
                  label="Qualification"
                  required
                  options={[
                    { value: 'intermediate', label: 'Intermediate' },
                    { value: 'diploma', label: 'Diploma' },
                  ]}
                  icon={GraduationCap}
                  value={formData.qualification}
                  onChange={handleInputChange}
                />
                {formData.qualification === 'intermediate' && (
                  <div className="space-y-4">
                    <InputField
                      id="intermediateBoard"
                      type="text"
                      name="intermediateBoard"
                      label="Intermediate Board"
                      placeholder="Enter Intermediate Board name"
                      required
                      icon={School}
                      value={formData.intermediateBoard}
                      onChange={handleInputChange}
                    />

                    <InputField
                      id="intermediateYear"
                      type="text"
                      name="intermediateYear"
                      label="Year of Completion"
                      placeholder="Enter Intermediate year of completion"
                      required
                      icon={Calendar}
                      value={formData.intermediateYear}
                      onChange={handleInputChange}
                    />

                    <InputField
                      id="intermediateCgpa"
                      type="text"
                      name="intermediateCgpa"
                      label="CGPA"
                      placeholder="Enter CGPA"
                      required
                      icon={Percent}
                      value={formData.intermediateCgpa}
                      onChange={handleInputChange}
                    />
                  </div>
                )}

                {formData.qualification === 'diploma' && (
                  <div className="space-y-4">
                    <InputField
                      id="diplomaBranch"
                      type="text"
                      name="diplomaBranch"
                      label="Diploma Branch"
                      placeholder="Enter Diploma Branch"
                      required
                      icon={School}
                      value={formData.diplomaBranch}
                      onChange={handleInputChange}
                    />

                    <InputField
                      id="diplomaYear"
                      type="text"
                      name="diplomaYear"
                      label="Year of Completion"
                      placeholder="Enter Diploma year of completion"
                      required
                      icon={Calendar}
                      value={formData.diplomaYear}
                      onChange={handleInputChange}
                    />

                    <InputField
                      id="diplomaCgpa"
                      type="text"
                      name="diplomaCgpa"
                      label="CGPA"
                      placeholder="Enter CGPA"
                      required
                      icon={Percent}
                      value={formData.diplomaCgpa}
                      onChange={handleInputChange}
                    />
                  </div>
                )}
              </div>
            </div>
            {/* Undergraduate Details */}
      <div className="bg-gray-50 px-4 py-5 rounded-lg space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">Undergraduate Details</h2>

        <InputField
          id="undergraduateDegree"
          type="text"
          name="undergraduateDegree"
          label="Undergraduate Degree"
          placeholder="Enter degree (e.g., B.Tech, B.Sc)"
          required
          icon={GraduationCap}
          value={formData.undergraduateDegree}
          onChange={(e) => setFormData({ ...formData, undergraduateDegree: e.target.value })}
        />

        <InputField
          id="university"
          type="text"
          name="university"
          label="University"
          placeholder="Enter University Name"
          required
          icon={School}
          value={formData.university}
          onChange={(e) => setFormData({ ...formData, university: e.target.value })}
        />

        <InputField
          id="undergraduateYear"
          type="text"
          name="undergraduateYear"
          label="Year of Completion"
          placeholder="Enter Year of Completion"
          required
          icon={Calendar}
          value={formData.undergraduateYear}
          onChange={(e) => setFormData({ ...formData, undergraduateYear: e.target.value })}
        />

        <InputField
          id="undergraduateCgpa"
          type="text"
          name="undergraduateCgpa"
          label="CGPA"
          placeholder="Enter CGPA"
          required
          icon={Percent}
          value={formData.undergraduateCgpa}
          onChange={(e) => setFormData({ ...formData, undergraduateCgpa: e.target.value })}
        />
      </div>

            <div>
              <label htmlFor="resume" className="block text-sm font-medium text-gray-700">
                Upload Resume (PDF only)<span className="text-red-500 ml-1">*</span>
              </label>
              <input
                type="file"
                id="resume"
                accept=".pdf"
                required
                onChange={handleFileChange}
                className="mt-1"
              />
            </div>

            <div className="flex flex-col items-center">
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Register
              </button>
              <p className="mt-4 text-sm text-gray-600">
                Already have an account?{' '}
                <a href="/login" className="text-indigo-600 hover:text-indigo-500">
                  Login here
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
