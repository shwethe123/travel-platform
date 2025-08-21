// src/components/ui/JobCard.tsx
import React from 'react';
import { Job } from '@/lib/dummy-jobs';
import { MapPin, Briefcase } from 'lucide-react';
import Link from 'next/link';

interface JobCardProps {
  job: Job;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  return (
    <Link href={`/jobs/${job.id}`} className="block border rounded-lg p-6 flex flex-col md:flex-row gap-6 hover:shadow-md hover:border-red-500/50 transition-all duration-300">
      {/* Company Icon */}
      <div className="flex-shrink-0 h-16 w-16 bg-gray-100 rounded-lg flex items-center justify-center text-red-500">
        {React.cloneElement(job.icon, { size: 32 })}
      </div>
      
      {/* Job Details */}
      <div className="flex-grow">
        <p className="font-semibold text-gray-500">{job.companyName}</p>
        <h3 className="text-xl font-bold text-gray-800 my-1">{job.title}</h3>
        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center space-x-1">
            <MapPin size={14} />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Briefcase size={14} />
            <span>{job.type}</span>
          </div>
        </div>
        {job.salary && <p className="text-green-600 font-semibold">{job.salary}</p>}
      </div>

      {/* Apply Button */}
      <div className="flex-shrink-0 flex items-center">
        {/* The button inside a link will not trigger navigation by itself, which is fine here */}
        <div className="bg-red-500 text-white font-bold py-2 px-6 rounded-lg group-hover:bg-red-600 transition-colors">
          Apply
        </div>
      </div>
    </Link>
  );
};

export default JobCard;