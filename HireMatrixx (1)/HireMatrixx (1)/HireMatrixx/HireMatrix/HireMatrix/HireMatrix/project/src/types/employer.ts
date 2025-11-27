export interface EmployerFormData {
  userType: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  companyWebsite?: string;
  companyAddress: string;
  username: string;
  password: string;
  confirmPassword: string;
  resumeOrDocument?: string;
}