// src/app/jobs/post-a-job/page.tsx
"use client";
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Briefcase } from 'lucide-react';

export default function PostAJobPage() {
  return (
    <main className="bg-gray-50/50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <Briefcase className="mx-auto h-12 w-12 text-red-500" />
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900">Post a New Job</h1>
          <p className="mt-2 text-lg text-gray-600">Fill out the form below to find your next great hire.</p>
        </div>

        {/* Form */}
        <form className="bg-white p-8 border rounded-lg shadow-sm space-y-8">
          {/* Section 1: Job Details */}
          <div className="border-b pb-8">
            <h2 className="text-xl font-semibold text-gray-800">Job Details</h2>
            <p className="text-sm text-gray-500">Provide the main details about the job.</p>
            <div className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-6">
              <Input id="job-title" label="Job Title" placeholder="e.g., Senior Frontend Developer" required />
              <Input id="company-name" label="Company Name" placeholder="e.g., Tech Innovators Inc." required />
              <Input id="location" label="Location" placeholder="e.g., Yangon, Myanmar (Remote)" required />
              
              <div>
                <label htmlFor="job-type" className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
                <select id="job-type" name="job-type" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm h-10 px-2 border">
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>

              <Input id="salary" label="Salary / Compensation (Optional)" placeholder="e.g., $4,000 - $6,000 / month" />
            </div>
          </div>

          {/* Section 2: Job Description */}
          <div className="border-b pb-8">
            <h2 className="text-xl font-semibold text-gray-800">Job Description</h2>
            <p className="text-sm text-gray-500">Describe the role, responsibilities, and requirements.</p>
            <div className="mt-6">
              <Textarea 
                id="job-description" 
                label="Description" 
                placeholder="Describe the main responsibilities of the role..."
                required 
              />
            </div>
          </div>
          
          {/* Form Submission */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-red-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-red-600 transition-colors text-lg"
            >
              Post Job
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}