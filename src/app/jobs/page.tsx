// src/app/jobs/page.tsx
"use client"; 
import JobCard from '@/components/ui/JobCard';
import { jobs } from '@/lib/dummy-jobs.tsx';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default function JobsPage() {
  const listContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, 
      },
    },
  };

  const listItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* 
        REFACTORED SECTION:
        This section now uses Flexbox to place the title on the left
        and the "Post a Job" button on the right for a cleaner look.
      */}
      <section className="flex flex-col md:flex-row justify-between items-center mb-12">
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold mb-2">Find Your Dream Job</h1>
          <p className="text-gray-600">Browse thousands of job openings from top companies.</p>
        </div>
        <Link 
          href="/jobs/post-a-job" 
          className="mt-6 md:mt-0 flex-shrink-0 bg-white text-red-500 border-2 border-red-500 font-bold py-3 px-6 rounded-lg hover:bg-red-500 hover:text-white transition-colors flex items-center gap-2"
        >
          <Plus size={20} />
          Post a Job
        </Link>
      </section>

      {/* 
        NOTE: The dedicated search bar section is removed to simplify the UI.
        Search functionality can be a separate, more focused component later.
      */}

      {/* Job Listing Section with Animation (This part is correct and remains unchanged) */}
      <motion.section 
        className="space-y-6"
        variants={listContainerVariants}
        initial="hidden"
        animate="visible"
      >
        {jobs.map((job) => (
          <motion.div key={job.id} variants={listItemVariants}>
            <JobCard job={job} />
          </motion.div>
        ))}
      </motion.section>
    </main>
  );
}