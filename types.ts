export interface NavItem {
  label: string;
  path: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon: any; 
}

export interface Department {
  id: string;
  name: string;
  description: string;
  image: string;
  hod: string;
}

export interface NewsItem {
  id: number;
  date: string;
  title: string;
  category: 'Academic' | 'Event' | 'Placement';
}

export interface PlacementStat {
  year: string;
  placed: number;
  highestPackage: number; // in LPA
  averagePackage: number; // in LPA
}

export enum UserRole {
  GUEST = 'GUEST',
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN'
}

export interface Student {
  id: string; // Roll Number
  name: string;
  email: string;
  department: string; // e.g., 'CSE', 'ECE'
  year: number;
  cgpa: number;
  attendance: number; // Percentage
  feesStatus: 'Paid' | 'Pending' | 'Overdue';
  image: string;
  phone: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  role: UserRole;
  user: Student | null; // Null if admin
}