import React, { useState } from 'react';
import { Briefcase, Plus, MapPin, Calendar, Users, Eye, Edit, Trash2 } from 'lucide-react';
import { JobPosting, JobApplication } from '../types/alumni';

interface JobBoardProps {
  jobPostings: JobPosting[];
  onCreateJob: (job: Omit<JobPosting, 'id' | 'postedDate' | 'applications'>) => void;
  onUpdateJob: (jobId: string, updates: Partial<JobPosting>) => void;
  onDeleteJob: (jobId: string) => void;
}

export const JobBoard: React.FC<JobBoardProps> = ({
  jobPostings,
  onCreateJob,
  onUpdateJob,
  onDeleteJob
}) => {
  const [activeTab, setActiveTab] = useState<'my-jobs' | 'create' | 'applications'>('my-jobs');
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);

  const tabs = [
    { id: 'my-jobs' as const, label: 'My Job Posts', icon: Briefcase, count: jobPostings.length },
    { id: 'create' as const, label: 'Post New Job', icon: Plus, count: 0 },
    { id: 'applications' as const, label: 'Applications', icon: Users, count: jobPostings.reduce((sum, job) => sum + job.applications.length, 0) }
  ];

  const CreateJobForm = () => {
    const [formData, setFormData] = useState({
      title: '',
      company: '',
      location: '',
      type: 'full-time' as JobPosting['type'],
      description: '',
      requirements: [''],
      salary: '',
      applicationDeadline: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onCreateJob({
        ...formData,
        postedBy: 'current-user-id',
        requirements: formData.requirements.filter(req => req.trim() !== ''),
        applicationDeadline: new Date(formData.applicationDeadline),
        status: 'active'
      });
      setActiveTab('my-jobs');
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
            <input
              type="text"
              required
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as JobPosting['type'] })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="full-time">Full Time</option>
              <option value="part-time">Part Time</option>
              <option value="internship">Internship</option>
              <option value="contract">Contract</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Salary (Optional)</label>
            <input
              type="text"
              value={formData.salary}
              onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
              placeholder="e.g., $80,000 - $100,000"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Application Deadline</label>
            <input
              type="date"
              required
              value={formData.applicationDeadline}
              onChange={(e) => setFormData({ ...formData, applicationDeadline: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Job Description</label>
          <textarea
            required
            rows={6}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Requirements</label>
          {formData.requirements.map((req, index) => (
            <div key={index} className="flex space-x-2 mb-2">
              <input
                type="text"
                value={req}
                onChange={(e) => {
                  const newReqs = [...formData.requirements];
                  newReqs[index] = e.target.value;
                  setFormData({ ...formData, requirements: newReqs });
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter requirement"
              />
              {index === formData.requirements.length - 1 && (
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, requirements: [...formData.requirements, ''] })}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  +
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Post Job
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('my-jobs')}
            className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-teal-700 px-8 py-6">
        <h1 className="text-3xl font-bold text-white">Job & Internship Board</h1>
        <p className="text-green-100 mt-2">Share opportunities and help students launch their careers</p>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex space-x-8 px-8">
          {tabs.map(({ id, label, icon: Icon, count }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center space-x-2 py-4 border-b-2 font-medium transition-colors ${
                activeTab === id
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon size={18} />
              <span>{label}</span>
              {count > 0 && (
                <span className="bg-green-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                  {count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {activeTab === 'my-jobs' && (
          <div className="space-y-6">
            {jobPostings.length === 0 ? (
              <div className="text-center py-12">
                <Briefcase size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No job postings yet</h3>
                <p className="text-gray-500 mb-6">Create your first job posting to help students find opportunities</p>
                <button
                  onClick={() => setActiveTab('create')}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Post Your First Job
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {jobPostings.map((job) => (
                  <div key={job.id} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                        <p className="text-gray-600">{job.company}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                          <span className="flex items-center">
                            <MapPin size={14} className="mr-1" />
                            {job.location}
                          </span>
                          <span className="flex items-center">
                            <Calendar size={14} className="mr-1" />
                            {job.applicationDeadline.toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        job.status === 'active' ? 'bg-green-100 text-green-800' :
                        job.status === 'closed' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                      </span>
                    </div>

                    <p className="text-gray-700 text-sm mb-4 line-clamp-3">{job.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Users size={14} className="mr-1" />
                          {job.applications.length} applications
                        </span>
                        <span className="capitalize">{job.type.replace('-', ' ')}</span>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setSelectedJob(job)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Eye size={16} />
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => onDeleteJob(job.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'create' && <CreateJobForm />}

        {activeTab === 'applications' && (
          <div className="space-y-6">
            {jobPostings.filter(job => job.applications.length > 0).length === 0 ? (
              <div className="text-center py-12">
                <Users size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
                <p className="text-gray-500">Applications will appear here once students start applying to your job postings</p>
              </div>
            ) : (
              jobPostings.filter(job => job.applications.length > 0).map((job) => (
                <div key={job.id} className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{job.title} - {job.company}</h3>
                  <div className="space-y-4">
                    {job.applications.map((application) => (
                      <div key={application.id} className="bg-white rounded-lg p-4 flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{application.studentName}</h4>
                          <p className="text-sm text-gray-600">{application.studentEmail}</p>
                          <p className="text-xs text-gray-500">Applied on {application.appliedDate.toLocaleDateString()}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            application.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            application.status === 'reviewed' ? 'bg-blue-100 text-blue-800' :
                            application.status === 'shortlisted' ? 'bg-green-100 text-green-800' :
                            application.status === 'rejected' ? 'bg-red-100 text-red-800' :
                            'bg-purple-100 text-purple-800'
                          }`}>
                            {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                          </span>
                          <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};