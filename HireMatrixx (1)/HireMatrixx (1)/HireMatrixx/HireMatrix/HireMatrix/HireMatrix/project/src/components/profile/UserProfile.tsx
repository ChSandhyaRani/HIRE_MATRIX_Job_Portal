import React, { useEffect, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../../config/firebase";
import { onAuthStateChanged } from "firebase/auth";
import {
  User,
  Book,
  Calendar,
  Percent,
  School,
  UserCheck,
  Mail,
  Phone,
} from "lucide-react";
import maleAvatar from "../../assets/male.jpg";
import femaleAvatar from "../../assets/female.jpg";

interface UserData {
    firstName: string;
    lastName: string;
    email: string;
    contact: string;
    gender: string;
    qualification: string;
    sscBoard: string;
    sscYear: string;
    sscCgpa: string;
    intermediateBoard?: string;
    intermediateYear?: string;
    intermediatePercentage?: string;
    diplomaCollege?: string;
    diplomaYear?: string;
    diplomaPercentage?: string;
    undergradUniversity?: string;
    undergradYear?: string;
    undergradCgpa?: string;
  }
  

export const UserProfile: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "jobseekers", user.uid));
          if (userDoc.exists()) {
            setUserData(userDoc.data() as UserData);
            setEditData(userDoc.data() as UserData);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe(); // Cleanup on unmount
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditData((prev) => (prev ? { ...prev, [name]: value } : null));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (auth.currentUser && editData) {
      try {
        await setDoc(doc(db, "jobseekers", auth.currentUser.uid), editData);
        setUserData(editData);
        setIsEditing(false);
        alert("Profile updated successfully!");
      } catch (error) {
        console.error("Error updating profile:", error);
        alert("Error updating profile. Please try again.");
      }
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (!userData) {
    return <div className="text-center py-8">No user data found.</div>;
  }

  const avatarImage = userData.gender === "male" ? maleAvatar : femaleAvatar;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">User Profile</h1>

      {!isEditing ? (
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex justify-center mb-4">
            <img src={avatarImage} alt="User" className="rounded-full w-24 h-24 object-cover" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center">
                <User className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">Name:</span>
                <span className="ml-2">
                  {userData.firstName} {userData.lastName}
                </span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">Email:</span>
                <span className="ml-2">{userData.email}</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">Contact:</span>
                <span className="ml-2">{userData.contact}</span>
              </div>
              <div className="flex items-center">
                <UserCheck className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">Gender:</span>
                <span className="ml-2">{userData.gender}</span>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t">
            <h3 className="text-lg font-semibold mb-4">Educational Details</h3>

            {/* SSC Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center">
                <School className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">SSC Board:</span>
                <span className="ml-2">{userData.sscBoard}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">SSC Year:</span>
                <span className="ml-2">{userData.sscYear}</span>
              </div>
              <div className="flex items-center">
                <Percent className="w-5 h-5 text-gray-500 mr-2" />
                <span className="font-medium">SSC CGPA:</span>
                <span className="ml-2">{userData.sscCgpa}</span>
              </div>
            </div>

            {/* Intermediate Details */}
            
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-4">Intermediate Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center">
                    <School className="w-5 h-5 text-gray-500 mr-2" />
                    <span className="font-medium">Board:</span>
                    <span className="ml-2">{userData.intermediateBoard}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 text-gray-500 mr-2" />
                    <span className="font-medium">Year:</span>
                    <span className="ml-2">{userData.intermediateYear}</span>
                  </div>
                  <div className="flex items-center">
                    <Percent className="w-5 h-5 text-gray-500 mr-2" />
                    <span className="font-medium">Percentage:</span>
                    <span className="ml-2">{userData.intermediatePercentage}%</span>
                  </div>
                </div>
              </div>
            

            {/* Diploma Details */}
            {userData.qualification === "diploma" && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-4">Diploma Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center">
                    <School className="w-5 h-5 text-gray-500 mr-2" />
                    <span className="font-medium">College:</span>
                    <span className="ml-2">{userData.diplomaCollege}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 text-gray-500 mr-2" />
                    <span className="font-medium">Year:</span>
                    <span className="ml-2">{userData.diplomaYear}</span>
                  </div>
                  <div className="flex items-center">
                    <Percent className="w-5 h-5 text-gray-500 mr-2" />
                    <span className="font-medium">Percentage:</span>
                    <span className="ml-2">{userData.diplomaPercentage}%</span>
                  </div>
                </div>
              </div>
            )}

            {/* Undergraduate Details */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-4">Undergraduate Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center">
                  <School className="w-5 h-5 text-gray-500 mr-2" />
                  <span className="font-medium">University:</span>
                  <span className="ml-2">{userData.undergradUniversity}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 text-gray-500 mr-2" />
                  <span className="font-medium">Year:</span>
                  <span className="ml-2">{userData.undergradYear}</span>
                </div>
                <div className="flex items-center">
                  <Percent className="w-5 h-5 text-gray-500 mr-2" />
                  <span className="font-medium">CGPA:</span>
                  <span className="ml-2">{userData.undergradCgpa}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Edit Profile
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">First Name</label>
              <input
                type="text"
                name="firstName"
                value={editData?.firstName || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={editData?.lastName || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                value={editData?.email || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Contact</label>
              <input
                type="text"
                name="contact"
                value={editData?.contact || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Gender</label>
              <select
                name="gender"
                value={editData?.gender || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Qualification</label>
              <select
                name="qualification"
                value={editData?.qualification || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300"
              >
                <option value="ssc">SSC</option>
                <option value="intermediate">Intermediate</option>
                <option value="diploma">Diploma</option>
                <option value="undergraduate">Undergraduate</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">SSC Board</label>
              <input
                type="text"
                name="sscBoard"
                value={editData?.sscBoard || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">SSC Year</label>
              <input
                type="text"
                name="sscYear"
                value={editData?.sscYear || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">SSC CGPA</label>
              <input
                type="text"
                name="sscCgpa"
                value={editData?.sscCgpa || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300"
              />
            </div>
            {editData?.qualification === "intermediate" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Intermediate Board</label>
                  <input
                    type="text"
                    name="intermediateBoard"
                    value={editData?.intermediateBoard || ""}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Intermediate Year</label>
                  <input
                    type="text"
                    name="intermediateYear"
                    value={editData?.intermediateYear || ""}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Intermediate Percentage</label>
                  <input
                    type="text"
                    name="intermediatePercentage"
                    value={editData?.intermediatePercentage || ""}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border-gray-300"
                  />
                </div>
              </>
            )}
            {editData?.qualification === "diploma" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Diploma College</label>
                  <input
                    type="text"
                    name="diplomaCollege"
                    value={editData?.diplomaCollege || ""}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Diploma Year</label>
                  <input
                    type="text"
                    name="diplomaYear"
                    value={editData?.diplomaYear || ""}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Diploma Percentage</label>
                  <input
                    type="text"
                    name="diplomaPercentage"
                    value={editData?.diplomaPercentage || ""}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border-gray-300"
                  />
                </div>
              </>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700">Undergraduate University</label>
              <input
                type="text"
                name="undergradUniversity"
                value={editData?.undergradUniversity || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Undergraduate Year</label>
              <input
                type="text"
                name="undergradYear"
                value={editData?.undergradYear || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Undergraduate CGPA</label>
              <input
                type="text"
                name="undergradCgpa"
                value={editData?.undergradCgpa || ""}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-4">
            <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 border">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
              Save Changes
            </button>
          </div>
        </form>
      )}
    </div>)}