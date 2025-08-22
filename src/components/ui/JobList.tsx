// src/components/ui/JobList.tsx
"use client";

import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react'; 
import { motion } from 'framer-motion';
import JobCard from './JobCard';

const GET_JOBS_QUERY = gql`
  query GetJobs {
    jobs {
      id
      title
      companyName
      location
      type
      salary
    }
  }
`;

export default function JobList() {
  const { loading, error, data } = useQuery(GET_JOBS_QUERY);

  const listContainerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const listItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (loading) return <p className="text-center my-12 animate-pulse">Loading jobs...</p>;
  if (error) return <p className="text-center my-12 text-red-500">Error fetching jobs: {error.message}</p>;
  
  const jobs = data?.jobs || [];

  if (jobs.length === 0) {
    return <p className="text-center text-gray-500">No jobs posted yet. Be the first!</p>;
  }

  return (
    <motion.div
      className="space-y-6"
      variants={listContainerVariants}
      initial="hidden"
      animate="visible"
    >
      {jobs.map((job: any) => (
        <motion.div key={job.id} variants={listItemVariants}>
          <JobCard job={job} />
        </motion.div>
      ))}
    </motion.div>
  );
}