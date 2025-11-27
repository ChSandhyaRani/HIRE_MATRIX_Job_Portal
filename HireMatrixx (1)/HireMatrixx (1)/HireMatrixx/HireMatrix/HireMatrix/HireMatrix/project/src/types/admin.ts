export interface Job {
    id: string;
    companyName: string;
    jobTitle: string;
    lastDate: string;
    salary: string;
    eligibility: string;
    location: string;
    description: string;
    applyLink: string;
  }
  
  export interface Internship {
    id: string;
    companyName: string;
    title: string;
    type: 'Paid' | 'Unpaid' | 'Stipend';
    description: string;
    location: string;
    lastDate: string;
    applyLink: string;
  }
  
  export interface Feedback {
    id: string;
    message: string;
    date: string;
    email: string;
  }
  
  export interface Employer {
    id: string;
    name: string;
    email: string;
    phone: string;
    companyName: string;
    companyWebsite: string;
    location: string;
    registrationDate: string;
    
  }