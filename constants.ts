import { NavItem, Department, NewsItem, PlacementStat } from './types';
import { BookOpen, Trophy, Users, Globe, Building2, Briefcase } from 'lucide-react';

export const APP_NAME = "Gandhi Engineering College";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Academics', path: '/academics' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Placements', path: '/placements' },
  { label: 'Contact', path: '/contact' },
  { label: 'Admin', path: '/admin' }, // Hidden in real prod, visible for demo
];

export const HERO_STATS = [
  { value: "18+", label: "Years of Excellence", icon: Building2 },
  { value: "NAAC A+", label: "Accredited", icon: Trophy },
  { value: "95%", label: "Placement Record", icon: Briefcase },
  { value: "5000+", label: "Alumni Network", icon: Users },
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'cse',
    name: 'Computer Science & Engineering',
    description: 'Cutting-edge curriculum focusing on AI, ML, and Cloud Computing.',
    image: 'https://picsum.photos/800/600?random=1',
    hod: 'Dr. A. Kumar'
  },
  {
    id: 'ece',
    name: 'Electronics & Communication',
    description: 'Bridging the gap between hardware and software systems.',
    image: 'https://picsum.photos/800/600?random=2',
    hod: 'Dr. S. Mishra'
  },
  {
    id: 'mech',
    name: 'Mechanical Engineering',
    description: 'Innovation in robotics, automation, and thermal engineering.',
    image: 'https://picsum.photos/800/600?random=3',
    hod: 'Dr. R. Singh'
  },
  {
    id: 'civil',
    name: 'Civil Engineering',
    description: 'Building the infrastructure of tomorrow with sustainable practices.',
    image: 'https://picsum.photos/800/600?random=4',
    hod: 'Prof. P. Das'
  },
  {
    id: 'mba',
    name: 'Management Studies',
    description: 'Creating future leaders with strategic thinking and ethics.',
    image: 'https://picsum.photos/800/600?random=5',
    hod: 'Dr. M. Patnaik'
  }
];

export const LATEST_NEWS: NewsItem[] = [
  { id: 1, date: 'Oct 15, 2023', title: 'GEC achieves NAAC A+ Accreditation with 3.42 CGPA', category: 'Academic' },
  { id: 2, date: 'Oct 12, 2023', title: 'Placement Drive 2024 kicks off with 50+ recruiters', category: 'Placement' },
  { id: 3, date: 'Sep 28, 2023', title: 'International Conference on AI & Robotics scheduled for Dec', category: 'Event' },
];

export const PLACEMENT_STATS: PlacementStat[] = [
  { year: '2019', placed: 450, highestPackage: 7.5, averagePackage: 3.2 },
  { year: '2020', placed: 520, highestPackage: 9.0, averagePackage: 3.5 },
  { year: '2021', placed: 680, highestPackage: 12.0, averagePackage: 4.1 },
  { year: '2022', placed: 850, highestPackage: 18.5, averagePackage: 4.8 },
  { year: '2023', placed: 920, highestPackage: 24.0, averagePackage: 5.5 },
];

export const TESTIMONIALS = [
  {
    name: "Rahul Verma",
    role: "SDE @ Microsoft",
    batch: "2022",
    text: "GEC provided the perfect environment to grow. The coding culture here is top-notch."
  },
  {
    name: "Priya Das",
    role: "Analyst @ Deloitte",
    batch: "2023",
    text: "The faculty support and placement training helped me secure my dream job."
  }
];