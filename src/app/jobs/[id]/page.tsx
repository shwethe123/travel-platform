// src/app/jobs/[id]/page.tsx
import { jobs } from '@/lib/dummy-jobs'; // .tsx file ကို import လုပ်ပါ
import { notFound } from 'next/navigation';
import { MapPin, Briefcase, Building2, CheckCircle, DollarSign } from 'lucide-react';
import React from 'react';

export default function JobDetailPage({ params }: { params: { id: string } }) {
  // URL က id ကိုသုံးပြီး dummy data ထဲက သက်ဆိုင်ရာ job ကိုရှာပါ
  const job = jobs.find(j => j.id.toString() === params.id);

  // job ရှာမတွေ့ရင် 404 page ကိုပြပါ
  if (!job) {
    notFound();
  }

  return (
    <main className="bg-gray-50/50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <section className="bg-white border rounded-lg p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0 h-20 w-20 bg-gray-100 rounded-lg flex items-center justify-center text-red-500">
              {React.cloneElement(job.icon, { size: 40 })}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
              <p className="text-lg text-gray-600 mt-1">{job.companyName}</p>
              <div className="flex items-center flex-wrap gap-x-4 gap-y-2 text-gray-500 mt-3">
                <span className="flex items-center gap-1.5"><MapPin size={16} /> {job.location}</span>
                <span className="flex items-center gap-1.5"><Briefcase size={16} /> {job.type}</span>
                {job.salary && <span className="flex items-center gap-1.5"><DollarSign size={16} /> {job.salary}</span>}
              </div>
            </div>
          </div>
          <div className="flex-shrink-0 w-full md:w-auto">
            <button className="w-full bg-red-500 text-white font-bold py-3 px-10 rounded-lg hover:bg-red-600 transition-colors text-lg">
              Apply Now
            </button>
          </div>
        </section>

        {/* Main Content Section (2-column layout) */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Job Description & Requirements */}
          <div className="lg:col-span-2 bg-white border rounded-lg p-8">
            <h2 className="text-2xl font-semibold mb-4">Job Description</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We are looking for a talented and passionate {job.title} to join our dynamic team at {job.companyName}. In this role, you will be responsible for designing, developing, and maintaining high-quality software solutions. This is a fantastic opportunity to work on exciting projects and grow your career with a leading company in the industry.
            </p>

            <h2 className="text-2xl font-semibold mb-4">Key Responsibilities</h2>
            <ul className="space-y-3 text-gray-700 list-inside">
              <li className="flex items-start"><CheckCircle className="text-green-500 mr-3 mt-1 flex-shrink-0" size={18} /> Collaborate with cross-functional teams to define and design new features.</li>
              <li className="flex items-start"><CheckCircle className="text-green-500 mr-3 mt-1 flex-shrink-0" size={18} /> Write clean, scalable, and efficient code.</li>
              <li className="flex items-start"><CheckCircle className="text-green-500 mr-3 mt-1 flex-shrink-0" size={18} /> Troubleshoot, debug, and upgrade existing software.</li>
              <li className="flex items-start"><CheckCircle className="text-green-500 mr-3 mt-1 flex-shrink-0" size={18} /> Participate in code reviews to maintain high-quality code standards.</li>
            </ul>
          </div>

          {/* Right Column - About Company */}
          <div className="lg:col-span-1">
            <div className="bg-white border rounded-lg p-8">
              <h2 className="text-2xl font-semibold mb-4">About {job.companyName}</h2>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center text-red-500">
                  <Building2 size={24} />
                </div>
                <p className="font-bold text-lg">{job.companyName}</p>
              </div>
              <p className="text-gray-700 text-sm">
                {job.companyName} is a leading organization in its field, committed to innovation and excellence. We foster a collaborative and inclusive work environment where every employee can thrive. Join us to be a part of our exciting journey.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}