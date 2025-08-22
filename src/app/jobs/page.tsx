// src/app/jobs/page.tsx
import Link from 'next/link';
import { Plus } from 'lucide-react';
import JobList from '@/components/ui/JobList'; 

export default function JobsPage() {
  return (
    <main className="container mx-auto px-4 sm:px-6 lg-px-8 py-12">
      <section className="flex flex-col md:flex-row justify-between items-center mb-12">
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold mb-2">Find Your Dream Job</h1>
          <p className="text-gray-600">Browse thousands of job openings.</p>
        </div>
        <Link 
          href="/jobs/post-a-job" 
          className="mt-6 md:mt-0 flex-shrink-0 bg-white text-red-500 border-2 border-red-500 font-bold py-3 px-6 rounded-lg hover:bg-red-500 hover:text-white transition-colors flex items-center gap-2"
        >
          <Plus size={20} />
          Post a Job
        </Link>
      </section>

      <section>
        <JobList />
      </section>
    </main>
  );
}