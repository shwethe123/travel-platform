// src/lib/dummy-jobs.ts
import { Briefcase, Building2, Code, Megaphone } from 'lucide-react';
import React from 'react';

export interface Job {
  id: number;
  title: string;
  companyName: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  salary?: string; // Optional salary
  icon: React.ReactElement;
}

export const jobs: Job[] = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    companyName: 'Tech Innovators Inc.',
    location: 'Yangon, Myanmar (Remote)',
    type: 'Full-time',
    salary: '$4,000 - $6,000 / month',
    icon: <Code />,
  },
  {
    id: 2,
    title: 'Digital Marketing Manager',
    companyName: 'Creative Solutions',
    location: 'Mandalay, Myanmar',
    type: 'Full-time',
    salary: '2,500,000 - 3,500,000 MMK',
    icon: <Megaphone />,
  },
  {
    id: 3,
    title: 'Project Manager',
    companyName: 'Global Builders Co.',
    location: 'Singapore',
    type: 'Contract',
    icon: <Briefcase />,
  },
  {
    id: 4,
    title: 'UI/UX Designer',
    companyName: 'Design Hub',
    location: 'Bangkok, Thailand (Hybrid)',
    type: 'Part-time',
    salary: '$25 - $40 / hour',
    icon: <Building2 />,
  },
];