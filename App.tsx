
import React, { useState, useMemo } from 'react';
import { Job } from './types';
import { mockJobs } from './constants';
import { JobList } from './components/JobList';
import { JobDetailsAndGenerator } from './components/JobDetailsAndGenerator';
import { LogoIcon } from './components/Icons';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedJob, setSelectedJob] = useState<Job | null>(mockJobs[0]);

  const filteredJobs = useMemo(() => {
    if (!searchTerm) {
      return mockJobs;
    }
    return mockJobs.filter(
      (job) =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleSelectJob = (job: Job) => {
    setSelectedJob(job);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
             <div className="flex items-center space-x-3">
               <LogoIcon />
               <h1 className="text-xl font-bold text-slate-800">Job-Assistent</h1>
            </div>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Job List */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="bg-white p-4 rounded-lg shadow-md sticky top-24">
              <h2 className="text-lg font-semibold mb-4 text-slate-700">Stellenausschreibungen</h2>
              <input
                type="text"
                placeholder="Jobtitel, Firma suchen..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
              />
              <div className="h-[calc(100vh-220px)] overflow-y-auto pr-2">
                <JobList
                  jobs={filteredJobs}
                  selectedJob={selectedJob}
                  onSelectJob={handleSelectJob}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Job Details & Generator */}
          <div className="lg:col-span-8 xl:col-span-9">
            {selectedJob ? (
              <JobDetailsAndGenerator key={selectedJob.id} job={selectedJob} />
            ) : (
              <div className="flex items-center justify-center h-full bg-white p-8 rounded-lg shadow-md">
                <p className="text-slate-500 text-center">
                  Wählen Sie links einen Job aus, um die Details anzuzeigen und Ihr Anschreiben zu erstellen.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
