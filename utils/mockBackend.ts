import { Student, UserRole } from '../types';

// --- MOCK DATABASE ---

export const MOCK_STUDENTS: Student[] = [
  {
    id: "101",
    name: "Aarav Sharma",
    email: "aarav.s@gec.edu.in",
    department: "Computer Science",
    year: 3,
    cgpa: 8.9,
    attendance: 92,
    feesStatus: "Paid",
    image: "https://picsum.photos/200?random=101",
    phone: "9876500101"
  },
  {
    id: "102",
    name: "Priya Patel",
    email: "priya.p@gec.edu.in",
    department: "Electronics",
    year: 2,
    cgpa: 9.2,
    attendance: 88,
    feesStatus: "Paid",
    image: "https://picsum.photos/200?random=102",
    phone: "9876500102"
  },
  {
    id: "103",
    name: "Rohan Das",
    email: "rohan.d@gec.edu.in",
    department: "Mechanical",
    year: 4,
    cgpa: 7.5,
    attendance: 74,
    feesStatus: "Pending",
    image: "https://picsum.photos/200?random=103",
    phone: "9876500103"
  },
  {
    id: "104",
    name: "Isha Singh",
    email: "isha.s@gec.edu.in",
    department: "Civil",
    year: 3,
    cgpa: 8.1,
    attendance: 85,
    feesStatus: "Paid",
    image: "https://picsum.photos/200?random=104",
    phone: "9876500104"
  },
  {
    id: "105",
    name: "Vikram Malhotra",
    email: "vikram.m@gec.edu.in",
    department: "MBA",
    year: 1,
    cgpa: 7.8,
    attendance: 95,
    feesStatus: "Overdue",
    image: "https://picsum.photos/200?random=105",
    phone: "9876500105"
  },
  {
    id: "106",
    name: "Ananya Gupta",
    email: "ananya.g@gec.edu.in",
    department: "Computer Science",
    year: 2,
    cgpa: 9.5,
    attendance: 98,
    feesStatus: "Paid",
    image: "https://picsum.photos/200?random=106",
    phone: "9876500106"
  },
  {
    id: "107",
    name: "Karan Mehta",
    email: "karan.m@gec.edu.in",
    department: "Electronics",
    year: 4,
    cgpa: 6.9,
    attendance: 65,
    feesStatus: "Pending",
    image: "https://picsum.photos/200?random=107",
    phone: "9876500107"
  },
  {
    id: "108",
    name: "Sanya Roy",
    email: "sanya.r@gec.edu.in",
    department: "Civil",
    year: 2,
    cgpa: 8.4,
    attendance: 89,
    feesStatus: "Paid",
    image: "https://picsum.photos/200?random=108",
    phone: "9876500108"
  },
  {
    id: "109",
    name: "Rahul Verma",
    email: "rahul.v@gec.edu.in",
    department: "Mechanical",
    year: 3,
    cgpa: 7.2,
    attendance: 78,
    feesStatus: "Paid",
    image: "https://picsum.photos/200?random=109",
    phone: "9876500109"
  },
  {
    id: "110",
    name: "Neha Reddy",
    email: "neha.r@gec.edu.in",
    department: "MBA",
    year: 2,
    cgpa: 8.8,
    attendance: 91,
    feesStatus: "Paid",
    image: "https://picsum.photos/200?random=110",
    phone: "9876500110"
  }
];

// --- AUTH UTILS ---

export const generateCaptcha = () => {
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  return {
    question: `What is ${num1} + ${num2}?`,
    answer: num1 + num2
  };
};

export const sendMockOTP = () => {
  const otp = "1234"; // Mock OTP
  console.log("SENT OTP:", otp);
  return otp;
};

export const authenticateStudent = (rollNo: string, password: string): Student | null => {
  // Mock password check: password must be 'password' for all students
  if (password !== 'password') return null;
  return MOCK_STUDENTS.find(s => s.id === rollNo) || null;
};

export const getAllStudents = () => {
  return MOCK_STUDENTS;
};