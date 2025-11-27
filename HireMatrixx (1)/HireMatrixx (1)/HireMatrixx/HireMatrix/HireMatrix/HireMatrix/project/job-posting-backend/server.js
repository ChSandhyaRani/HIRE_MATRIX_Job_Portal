const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const { getDocs, collection } = require('firebase/firestore');
const { db } = require('./config/firebase');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendNotificationsToJobSeekers = async (job) => {
  try {
    console.log('Fetching job seekers from Firestore...');
    const jobSeekersSnapshot = await getDocs(collection(db, 'jobseekers'));

    if (jobSeekersSnapshot.empty) {
      throw new Error('No job seekers found in Firestore');
    }

    const jobSeekers = jobSeekersSnapshot.docs
      .map(doc => doc.data())
      .filter(seeker => seeker.email);

    console.log('Job Seekers:', jobSeekers);

    if (jobSeekers.length === 0) {
      throw new Error('No job seekers with valid email addresses found');
    }

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: jobSeekers.map(seeker => seeker.email).join(','),
      subject: 'New Job Opportunity Available',
      text: `A new job titled "${job.jobTitle}" has been posted. Apply now!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
          <h2 style="color: #2563eb; font-size: 24px; margin-bottom: 20px;">New Job Opportunity!</h2>
          <h3 style="font-size: 20px; margin-bottom: 10px;">${job.jobTitle}</h3>
          <p style="color: #555; margin-bottom: 20px;"><strong>Company:</strong> ${job.companyName}</p>
          <div style="margin-bottom: 20px;">
            <p style="color: #555;"><strong>Location:</strong> ${job.location}</p>
            <p style="color: #555;"><strong>Salary:</strong> ${job.salary}</p>
            <p style="color: #555;"><strong>Last Date to Apply:</strong> ${new Date(job.lastDate).toLocaleDateString()}</p>
            <p style="color: #555;"><strong>Eligibility:</strong> ${job.eligibility}</p>
          </div>
          <div style="margin-bottom: 20px;">
            <h4 style="font-size: 18px; margin-bottom: 10px;">Job Description:</h4>
            <p style="color: #555;">${job.description}</p>
          </div>
          <div style="text-align: center; margin-top: 30px;">
            <a href="${job.applyLink}" style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-size: 16px;">Apply Now</a>
          </div>
          <p style="font-size: 14px; color: #999; margin-top: 20px;">Best regards,<br>Your Company Name</p>
        </div>
      `,
    };

    console.log('Sending email to:', mailOptions.to);

    await transporter.sendMail(mailOptions);
    console.log('Notifications sent to job seekers');
  } catch (error) {
    console.error('Error sending notifications:', error);
    throw new Error('Failed to send notifications');
  }
};

app.post('/api/send-notifications', async (req, res) => {
  try {
    const job = req.body;
    console.log('Received job data:', job);
    await sendNotificationsToJobSeekers(job);
    res.status(200).send('Notifications sent successfully');
  } catch (error) {
    console.error('Error sending notifications:', error.message);
    res.status(500).send('Error sending notifications');
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
